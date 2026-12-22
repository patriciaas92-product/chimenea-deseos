import { db, nuevoCodigo, demasiados, ipDe, limitar } from '@/lib/server';

// Segundo paso de la recuperación: con el enlace del correo se crea un código nuevo.
export async function POST(req: Request) {
  if (!(await limitar(`codigo:${ipDe(req)}`, 30, 600))) return demasiados();
  const b = await req.json().catch(() => ({}));
  const token = typeof b.t === 'string' ? b.t : '';
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return Response.json({ error: 'enlace' }, { status: 400 });
  const code = nuevoCodigo();
  const { data, error } = await db().rpc('usar_token', { p_token: token, p_code: code, p_secret: process.env.RECOVERY_SECRET || '' });
  if (error) {
    console.error('[confirmar]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  if (!data) return Response.json({ error: 'enlace' }, { status: 410 });
  return Response.json({ code, ...(data as { slug: string; owner_name: string }) }, { headers: { 'Cache-Control': 'no-store' } });
}
