import { connection } from 'next/server';
import { cronAutorizado, db, limitar, siteUrl } from '@/lib/server';
import { correosRecordatorio } from '@/lib/email';
import { isLang } from '@/lib/i18n';

// Recordatorio del 30/12 (y del 31 para quien no entró en la tanda): «quedan pocos días, vuelve a compartirla».
// Tandas de 25 (30 y 31/12: hasta 50 dueñas, las más antiguas primero). Prioridad a los correos de
// bienvenida con el código: quedan ~75 al día para ellos (Resend gratis, 100 al día). D24, D25.
const TANDA = 25;
export const maxDuration = 60;

export async function GET(req: Request) {
  await connection(); // siempre en el momento, nunca prerenderizada
  if (!cronAutorizado(req)) return new Response('no', { status: 401 }); // solo Vercel, con CRON_SECRET
  // Solo el 30 y el 31 de diciembre, aunque alguien llame a la ruta otro día.
  const ahora = Date.now();
  if (ahora < Date.UTC(2026, 11, 30) || ahora >= Date.UTC(2027, 0, 1)) return Response.json({ enviados: 0, motivo: 'fuera_de_fecha' });
  const secret = process.env.RECOVERY_SECRET || '';
  const { data, error } = await db().rpc('recordatorios_pendientes', { p_secret: secret, p_limit: TANDA });
  if (error) {
    console.error('[recordatorio]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  const items = (data as { slug: string; name: string; email: string; lang: string; n: number }[]) || [];
  if (items.length === 0) return Response.json({ enviados: 0 });
  if (!(await limitar('cron:recordatorio', 1, 20 * 3600))) return Response.json({ enviados: 0, motivo: 'ya_hoy' });
  const ok = await correosRecordatorio(
    items.map((x) => ({ to: x.email, lang: isLang(x.lang) ? x.lang : 'es', name: x.name, n: Number(x.n), slug: x.slug })),
    siteUrl(req),
  );
  if (!ok) return Response.json({ error: 'envio' }, { status: 502 });
  const { error: e2 } = await db().rpc('marcar_recordatorios', { p_secret: secret, p_slugs: items.map((x) => x.slug) });
  if (e2) console.error('[recordatorio] marcar', e2.message);
  return Response.json({ enviados: items.length });
}
