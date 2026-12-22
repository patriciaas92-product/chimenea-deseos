import { db, nuevoCodigo, siteUrl, validEmail } from '@/lib/server';
import { correoRecuperar } from '@/lib/email';
import { isLang } from '@/lib/i18n';

// Siempre responde lo mismo, exista o no el correo, para no revelar quién tiene chimenea.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!validEmail(b.email)) return Response.json({ error: 'datos' }, { status: 400 });
  const email = b.email.trim().toLowerCase();
  const secret = process.env.RECOVERY_SECRET || '';
  const client = db();
  const { data, error } = await client.rpc('chimeneas_de_correo', { p_email: email, p_secret: secret });
  if (error) console.error('[recuperar]', error.message);
  const list = (data as { slug: string; owner_name: string }[] | null) || [];
  if (list.length) {
    const base = siteUrl(req);
    const items = [];
    for (const c of list.slice(0, 10)) {
      const code = nuevoCodigo();
      const r = await client.rpc('nuevo_codigo', { p_slug: c.slug, p_code: code, p_secret: secret });
      if (!r.error) items.push({ name: c.owner_name, code, link: `${base}/c/${c.slug}`, mine: `${base}/mi?c=${encodeURIComponent(code)}` });
    }
    if (items.length) await correoRecuperar({ to: email, lang: isLang(b.lang) ? b.lang : 'es', items });
  }
  return Response.json({ ok: true });
}
