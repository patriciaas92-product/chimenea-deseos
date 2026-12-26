import { connection } from 'next/server';
import { db, limitar, siteUrl } from '@/lib/server';
import { correosApertura } from '@/lib/email';
import { isLang } from '@/lib/i18n';

// Tarea diaria (vercel.json), a las 11:00 UTC: mediodía en España, cuando la gente ya se ha despertado tras la Nochevieja. Cada día avisa como mucho a 80 dueñas: deja margen para los correos
// de bienvenida y de recuperación dentro del límite gratuito de Resend (~100 al día).
const TANDA = 80;
export const maxDuration = 60;

export async function GET(req: Request) {
  await connection(); // siempre en el momento, nunca prerenderizada
  // Si existe CRON_SECRET, Vercel lo manda; si no, el tope global de una tanda cada 20 h impide abusar.
  const cron = process.env.CRON_SECRET;
  if (cron && req.headers.get('authorization') !== `Bearer ${cron}`) return new Response('no', { status: 401 });
  const secret = process.env.RECOVERY_SECRET || '';
  const { data, error } = await db().rpc('avisos_pendientes', { p_secret: secret, p_limit: TANDA });
  if (error) {
    console.error('[aviso-apertura]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  const items = (data as { slug: string; name: string; email: string; lang: string; n: number }[]) || [];
  if (items.length === 0) return Response.json({ enviados: 0 });
  if (!(await limitar('cron:aviso-apertura', 1, 20 * 3600))) return Response.json({ enviados: 0, motivo: 'ya_hoy' });
  const ok = await correosApertura(
    items.map((x) => ({ to: x.email, lang: isLang(x.lang) ? x.lang : 'es', name: x.name, n: Number(x.n) })),
    `${siteUrl(req)}/mi?o=aviso`,
  );
  if (!ok) return Response.json({ error: 'envio' }, { status: 502 });
  const { error: e2 } = await db().rpc('marcar_avisos', { p_secret: secret, p_slugs: items.map((x) => x.slug) });
  if (e2) console.error('[aviso-apertura] marcar', e2.message);
  return Response.json({ enviados: items.length });
}
