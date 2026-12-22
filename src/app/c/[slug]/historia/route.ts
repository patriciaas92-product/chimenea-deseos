import { card, getChimenea } from '@/lib/cards';

export async function GET(_req: Request, ctx: RouteContext<'/c/[slug]/historia'>) {
  const { slug } = await ctx.params;
  const ch = await getChimenea(slug);
  if (!ch) return new Response('No existe', { status: 404 });
  return card(ch, 'story');
}
