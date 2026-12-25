import { card, getChimenea } from '@/lib/cards';
import { isLang } from '@/lib/i18n';
import { siteUrl, limitar, ipDe, demasiados } from '@/lib/server';

export async function GET(req: Request, ctx: RouteContext<'/c/[slug]/historia'>) {
  if (!(await limitar(`img:${ipDe(req)}`, 60, 600))) return demasiados();
  const { slug } = await ctx.params;
  const ch = await getChimenea(slug);
  if (!ch) return new Response('No existe', { status: 404 });
  const l = new URL(req.url).searchParams.get('lang');
  return card(ch, 'story', { lang: isLang(l) ? l : undefined, link: `${siteUrl(req)}/c/${slug}` });
}
