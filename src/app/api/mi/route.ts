import { db, demasiados, ipDe, limitar } from '@/lib/server';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!(await limitar(`codigo:${ipDe(req)}`, 30, 600))) return demasiados();
  const code = typeof b.code === 'string' ? b.code.trim().toUpperCase() : '';
  if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) return Response.json({ error: 'codigo' }, { status: 400 });
  const { data, error } = await db().rpc('abrir_chimenea', { p_code: code });
  if (error) return Response.json({ error: 'servidor' }, { status: 500 });
  if (!data) return Response.json({ error: 'codigo' }, { status: 404 });
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
