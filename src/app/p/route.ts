import { connection } from 'next/server';
import { evento } from '@/lib/server';
import { BRAND } from '@/lib/catalogo';

const ORIGENES = new Set(['web', 'correo', 'pdf']);

/** Enlace a la web de Patricia: cuenta el clic (solo el origen) y redirige. */
export async function GET(req: Request) {
  await connection();
  const o = new URL(req.url).searchParams.get('o') || '';
  const origen = ORIGENES.has(o) ? o : 'otro';
  await evento('portfolio', origen, undefined, { req });
  const destino = new URL(BRAND.url);
  destino.searchParams.set('utm_content', origen);
  return Response.redirect(destino.toString(), 302);
}
