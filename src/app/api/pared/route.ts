import { db, evento, demasiados, ipDe, limitar } from '@/lib/server';
import { WALLS, has } from '@/lib/catalogo';

// Cambia el papel de pared. Solo con el código privado del dueño.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!(await limitar(`codigo:${ipDe(req)}`, 30, 600))) return demasiados();
  const code = typeof b.code === 'string' ? b.code.trim().toUpperCase() : '';
  if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code) || !has(WALLS, b.wall)) return Response.json({ error: 'datos' }, { status: 400 });
  const { data, error } = await db().rpc('cambiar_pared', { p_code: code, p_wall: b.wall });
  if (error) return Response.json({ error: 'servidor' }, { status: 500 });
  if (!data) return Response.json({ error: 'codigo' }, { status: 404 });
  await evento('pared_cambio', b.wall, undefined, { req });
  return Response.json({ ok: true });
}
