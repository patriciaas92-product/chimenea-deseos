import { after } from 'next/server';
import { randomBytes } from 'node:crypto';
import { db, siteUrl, validEmail, demasiados, ipDe, limitar } from '@/lib/server';
import { correoRecuperar } from '@/lib/email';
import { isLang } from '@/lib/i18n';

// Responde al momento y siempre igual, exista o no el correo, para no revelar quién tiene chimenea.
// El trabajo (enlace de un solo uso y correo) se hace después de responder. El código no cambia hasta que se pulsa el enlace.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!validEmail(b.email)) return Response.json({ error: 'datos' }, { status: 400 });
  const email = b.email.trim().toLowerCase();
  if (!(await limitar(`recuperar:${ipDe(req)}`, 5, 3600))) return demasiados();
  const base = siteUrl(req);
  const lang = isLang(b.lang) ? b.lang : 'es';
  after(async () => {
    if (!(await limitar(`recuperar-correo:${email}`, 3, 86400))) return;
    const secret = process.env.RECOVERY_SECRET || '';
    const client = db();
    const { data, error } = await client.rpc('chimeneas_de_correo', { p_email: email, p_secret: secret });
    if (error) console.error('[recuperar]', error.message);
    const list = (data as { slug: string; owner_name: string }[] | null) || [];
    if (!list.length) return;
    const items = [];
    for (const c of list.slice(0, 10)) {
      const token = randomBytes(24).toString('base64url');
      const r = await client.rpc('crear_token', { p_slug: c.slug, p_token: token, p_secret: secret });
      if (!r.error) items.push({ name: c.owner_name, link: `${base}/mi/recuperar?t=${token}` });
    }
    if (items.length) await correoRecuperar({ to: email, lang, items });
  });
  return Response.json({ ok: true });
}
