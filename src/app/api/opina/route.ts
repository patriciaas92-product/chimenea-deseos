import { db, evento, cleanText, demasiados, ipDe, limitar, pareceRobot } from '@/lib/server';
import { OPINION_CONSENT } from '@/lib/catalogo';
import { isLang, type Lang } from '@/lib/i18n';
import { MAX_COMENTARIO, textoRecorrido } from '@/lib/recorrido';

/** Encuesta del recorrido (/opina). Anónima: se guarda como una opinión más, sin correo ni chimenea. */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) ?? {};
  const comentario = cleanText(b.comentario, MAX_COMENTARIO);
  const demasiadoLargo = typeof b.comentario === 'string' && b.comentario.trim() !== '' && !comentario;
  const texto = textoRecorrido(b, comentario);
  if (!texto || demasiadoLargo || pareceRobot(b)) return Response.json({ error: 'datos' }, { status: 400 });
  const lang: Lang = isLang(b.lang) ? b.lang : 'es';
  const publicar = b.publicar === true && comentario !== '';
  if (!(await limitar(`opinion-recorrido:${ipDe(req)}`, 5, 86400))) return demasiados();
  const { error } = await db().rpc('dejar_opinion', {
    p_texto: texto, p_nombre: publicar ? cleanText(b.nombre, 30) : null, p_publicar: publicar,
    p_consent: publicar ? OPINION_CONSENT[lang] : null, p_lang: lang,
  });
  if (error) {
    console.error('[opina]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  await evento('opinion_ok', 'recorrido', lang, { req });
  return Response.json({ ok: true });
}
