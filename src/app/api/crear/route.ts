import { db, config, evento, huella, nuevoCodigo, nuevoSlug, siteUrl, validEmail, cleanText, demasiados, ipDe, limitar, pareceRobot } from '@/lib/server';
import { correoBienvenida } from '@/lib/email';
import { WALLS, has, MAX_NAME, CONSENT_TEXT, CONSENT_VERSION, temporadaCerrada } from '@/lib/catalogo';
import { randomBytes } from 'node:crypto';
import { isLang, type Lang } from '@/lib/i18n';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const name = cleanText(body.name, MAX_NAME);
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const wall = has(WALLS, body.wall) ? body.wall : 'madera';
  const lang: Lang = isLang(body.lang) ? body.lang : 'es';
  const tz = typeof body.tz === 'string' ? body.tz.slice(0, 64) : 'Europe/Madrid';
  if (!name || !validEmail(email)) return Response.json({ error: 'datos' }, { status: 400 });
  if (pareceRobot(body)) return Response.json({ error: 'datos' }, { status: 400 });
  // Desde el 1 de enero no se crean chimeneas: nacerían abiertas, vacías y se borrarían el 31.
  if (temporadaCerrada(new Date(), tz)) return Response.json({ error: 'cerrada' }, { status: 410 });
  if (!(await limitar(`crear:${ipDe(req)}`, 10, 3600)) || !(await limitar(`crear-correo:${email}`, 5, 86400))) return demasiados();

  for (let i = 0; i < 3; i++) {
    const slug = nuevoSlug(name), code = nuevoCodigo();
    const { error } = await db().rpc('crear_chimenea', {
      p_slug: slug, p_name: name, p_wall: wall, p_email: email, p_code: code, p_tz: tz, p_news: body.news === true, p_lang: lang,
    });
    if (error?.code === '23505') continue; // slug o código repetido: probar otro
    if (error) {
      console.error('[crear]', error.message);
      return Response.json({ error: 'servidor' }, { status: 500 });
    }
    const base = siteUrl(req);
    const link = `${base}/c/${slug}`;
    // Casilla de novedades: se guarda la prueba del consentimiento (fecha, texto exacto, versión, huella de IP).
    let unsub: string | undefined;
    if (body.news === true) {
      const token = randomBytes(24).toString('base64url');
      const { error: e2 } = await db().rpc('registrar_consentimiento', {
        p_email: email, p_name: name, p_lang: lang, p_slug: slug,
        p_text: CONSENT_TEXT[lang], p_version: CONSENT_VERSION,
        p_ip_hash: huella(ipDe(req)),
        p_ua: req.headers.get('user-agent') || '', p_token: token,
      });
      if (e2) {
        // Sin prueba del consentimiento no se puede escribir a esta persona: se anula la casilla.
        console.error('[crear] consentimiento', e2.message);
        await db().rpc('anular_novedades', { p_slug: slug });
      } else unsub = `${base}/baja?t=${token}`;
    }
    await config('chimenea', { wall, distintos: wall === 'madera' ? 0 : 1, toques: body.toques });
    await evento('crear_ok', body.origen === 'tras_sobre' ? 'tras_sobre' : 'directo', lang, { req, canal: body.canal });
    const sent = await correoBienvenida({ to: email, lang, name, code, link, mine: `${base}/mi?o=bienvenida#c=${encodeURIComponent(code)}`, image: `${link}/imagen?lang=${lang}`, unsub });
    return Response.json({ slug, code, link, emailSent: sent });
  }
  return Response.json({ error: 'servidor' }, { status: 500 });
}
