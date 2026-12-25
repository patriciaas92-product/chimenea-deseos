import { db, evento, huella, validEmail, demasiados, ipDe, limitar, pareceRobot, siteUrl } from '@/lib/server';
import { correoAviso } from '@/lib/email';
import { AVISO_TEXT, AVISO_VERSION } from '@/lib/catalogo';
import { randomBytes } from 'node:crypto';
import { isLang, type Lang } from '@/lib/i18n';

/** «Avísame»: cuando la temporada ha terminado, guarda el correo (con prueba del consentimiento) para avisar de la próxima chimenea. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const lang: Lang = isLang(body.lang) ? body.lang : 'es';
  const slug = typeof body.slug === 'string' && /^[a-z0-9-]{1,60}$/.test(body.slug) ? body.slug : null;
  if (!validEmail(email) || pareceRobot(body)) return Response.json({ error: 'datos' }, { status: 400 });
  if (!(await limitar(`aviso:${ipDe(req)}`, 10, 3600)) || !(await limitar(`aviso-correo:${email}`, 3, 86400))) return demasiados();

  const token = randomBytes(24).toString('base64url');
  const { error } = await db().rpc('registrar_consentimiento', {
    p_email: email, p_name: '', p_lang: lang, p_slug: slug,
    p_text: AVISO_TEXT[lang], p_version: AVISO_VERSION,
    p_ip_hash: huella(ipDe(req)),
    p_ua: req.headers.get('user-agent') || '', p_token: token,
  });
  if (error) {
    console.error('[avisame]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  await evento('aviso_ok', slug ? 'chimenea' : 'portada', lang, { req, canal: body.canal });
  await correoAviso({ to: email, lang, unsub: `${siteUrl(req)}/baja?t=${token}` });
  return Response.json({ ok: true });
}
