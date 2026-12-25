import { db, evento, cleanText, demasiados, ipDe, limitar, pareceRobot } from '@/lib/server';
import { OPINION_CONSENT } from '@/lib/catalogo';
import { isLang, type Lang } from '@/lib/i18n';

/** Opinión del 1 de enero. Sin correo ni chimenea: solo el texto y, si se marca la casilla, el nombre. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const texto = cleanText(b.texto, 500);
  const lang: Lang = isLang(b.lang) ? b.lang : 'es';
  const publicar = b.publicar === true;
  if (!texto || pareceRobot(b)) return Response.json({ error: 'datos' }, { status: 400 });
  if (!(await limitar(`opinion:${ipDe(req)}`, 5, 86400))) return demasiados();
  const { error } = await db().rpc('dejar_opinion', {
    p_texto: texto, p_nombre: publicar ? cleanText(b.nombre, 30) : null, p_publicar: publicar,
    p_consent: publicar ? OPINION_CONSENT[lang] : null, p_lang: lang,
  });
  if (error) {
    console.error('[opinion]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  await evento('opinion_ok', publicar ? 'publicable' : 'privada', lang, { req });
  return Response.json({ ok: true });
}
