import { db } from '@/lib/server';

export async function GET(_req: Request, ctx: RouteContext<'/api/chimenea/[slug]'>) {
  const { slug } = await ctx.params;
  if (!/^[a-z0-9-]{4,40}$/.test(slug)) return Response.json({ error: 'no_existe' }, { status: 404 });
  const { data, error } = await db().rpc('ver_chimenea', { p_slug: slug });
  if (error) return Response.json({ error: 'servidor' }, { status: 500 });
  if (!data) return Response.json({ error: 'no_existe' }, { status: 404 });
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
