import { card, getChimenea } from '@/lib/cards';
import { isLang } from '@/lib/i18n';
import { siteUrl } from '@/lib/server';

// Imagen cuadrada con el enlace escrito, para descargarla y compartirla donde se quiera.
export async function GET(req: Request, ctx: RouteContext<'/c/[slug]/imagen'>) {
  const { slug } = await ctx.params;
  const ch = await getChimenea(slug);
  if (!ch) return new Response('No existe', { status: 404 });
  const l = new URL(req.url).searchParams.get('lang');
  return card(ch, 'square', { lang: isLang(l) ? l : undefined, link: `${siteUrl(req)}/c/${slug}` });
}
