import { db, nuevoCodigo, nuevoSlug, siteUrl, validEmail, cleanText, demasiados, ipDe, limitar, pareceRobot } from '@/lib/server';
import { correoBienvenida } from '@/lib/email';
import { WALLS, has, MAX_NAME } from '@/lib/catalogo';
import { isLang } from '@/lib/i18n';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const name = cleanText(body.name, MAX_NAME);
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const wall = has(WALLS, body.wall) ? body.wall : 'madera';
  const lang = isLang(body.lang) ? body.lang : 'es';
  const tz = typeof body.tz === 'string' ? body.tz.slice(0, 64) : 'Europe/Madrid';
  if (!name || !validEmail(email)) return Response.json({ error: 'datos' }, { status: 400 });
  if (pareceRobot(body)) return Response.json({ error: 'datos' }, { status: 400 });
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
    const sent = await correoBienvenida({ to: email, lang, name, code, link, mine: `${base}/mi?c=${encodeURIComponent(code)}`, image: `${link}/imagen?lang=${lang}` });
    return Response.json({ slug, code, link, emailSent: sent });
  }
  return Response.json({ error: 'servidor' }, { status: 500 });
}
