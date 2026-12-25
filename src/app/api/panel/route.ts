import { timingSafeEqual, createHash } from 'node:crypto';
import { db, demasiados, ipDe, limitar } from '@/lib/server';

const igual = (a: string, b: string) => {
  const ha = createHash('sha256').update(a).digest(), hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
};

/** Panel de KPIs: solo con PANEL_KEY (variable de Vercel que pone Patricia). */
export async function POST(req: Request) {
  if (!(await limitar(`panel:${ipDe(req)}`, 20, 600))) return demasiados();
  const b = await req.json().catch(() => ({}));
  const key = process.env.PANEL_KEY || '';
  if (key.length < 16 || typeof b.key !== 'string' || !igual(b.key, key)) return Response.json({ error: 'clave' }, { status: 401 });
  const { data, error } = await db().rpc('kpis', { p_secret: process.env.RECOVERY_SECRET || '' });
  if (error) {
    console.error('[panel]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
