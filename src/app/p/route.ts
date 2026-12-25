import { connection } from 'next/server';
import { evento } from '@/lib/server';
import { BRAND } from '@/lib/catalogo';

const ORIGENES = new Set(['web', 'correo', 'pdf']);

/** Enlace a la web de Patricia: cuenta el clic (solo el origen) y redirige. */
export async function GET(req: Request) {
  await connection();
  const o = new URL(req.url).searchParams.get('o') || '';
  await evento('portfolio', ORIGENES.has(o) ? o : 'otro', undefined, { req });
  return Response.redirect(BRAND.url, 302);
}
