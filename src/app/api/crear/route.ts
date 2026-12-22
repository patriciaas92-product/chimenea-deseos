import { db, nuevoCodigo, nuevoSlug, siteUrl, validEmail, cleanText } from '@/lib/server';
import { correoBienvenida } from '@/lib/email';
import { WALLS, has, MAX_NAME } from '@/lib/catalogo';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const name = cleanText(body.name, MAX_NAME);
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const wall = has(WALLS, body.wall) ? body.wall : 'madera';
  const tz = typeof body.tz === 'string' ? body.tz.slice(0, 64) : 'Europe/Madrid';
  if (!name || !validEmail(email)) return Response.json({ error: 'datos' }, { status: 400 });

  for (let i = 0; i < 3; i++) {
    const slug = nuevoSlug(name), code = nuevoCodigo();
    const { error } = await db().rpc('crear_chimenea', {
      p_slug: slug, p_name: name, p_wall: wall, p_email: email, p_code: code, p_tz: tz, p_news: body.news === true,
    });
    if (error?.code === '23505') continue; // slug o código repetido: probar otro
    if (error) {
      console.error('[crear]', error.message);
      return Response.json({ error: 'servidor' }, { status: 500 });
    }
    const base = siteUrl(req);
    const link = `${base}/c/${slug}`;
    const sent = await correoBienvenida({ to: email, name, code, link, mine: `${base}/mi?c=${encodeURIComponent(code)}` });
    return Response.json({ slug, code, link, emailSent: sent });
  }
  return Response.json({ error: 'servidor' }, { status: 500 });
}
