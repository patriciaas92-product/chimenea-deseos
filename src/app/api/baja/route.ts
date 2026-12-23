import { db, demasiados, ipDe, limitar } from '@/lib/server';

/** Baja de «próximos proyectos». Va por POST para que los antivirus de correo que abren enlaces no den de baja a nadie. */
export async function POST(req: Request) {
  if (!(await limitar(`baja:${ipDe(req)}`, 20, 3600))) return demasiados();
  const body = await req.json().catch(() => ({}));
  const t = typeof body.t === 'string' ? body.t.slice(0, 100) : '';
  if (!t) return Response.json({ error: 'datos' }, { status: 400 });
  const { data, error } = await db().rpc('darse_de_baja', { p_token: t });
  if (error) {
    console.error('[baja]', error.message);
    return Response.json({ error: 'servidor' }, { status: 500 });
  }
  return Response.json({ ok: data === true });
}
