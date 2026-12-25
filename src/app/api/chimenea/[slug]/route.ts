import { db, demasiados, ipDe, limitar } from '@/lib/server';

export async function GET(req: Request, ctx: RouteContext<'/api/chimenea/[slug]'>) {
  if (!(await limitar(`ver:${ipDe(req)}`, 120, 600))) return demasiados();
  const { slug } = await ctx.params;
  if (!/^[a-z0-9-]{4,40}$/.test(slug)) return Response.json({ error: 'no_existe' }, { status: 404 });
  const { data, error } = await db().rpc('ver_chimenea', { p_slug: slug });
  if (error) return Response.json({ error: 'servidor' }, { status: 500 });
  if (!data) return Response.json({ error: 'no_existe' }, { status: 404 });
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
