import { evento, ipDe, limitar } from '@/lib/server';

const TIPOS = new Set(['portada', 'crear_inicio', 'compartir', 'visita', 'sobre_inicio', 'mi_entra', 'leidos_todos', 'apagada', 'desde_correo']);

/** Eventos de analítica que manda el navegador (los importantes se apuntan en el servidor). */
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (typeof b.tipo === 'string' && TIPOS.has(b.tipo) && (await limitar(`e:${ipDe(req)}`, 300, 3600))) {
    await evento(b.tipo, typeof b.dato === 'string' ? b.dato : null, typeof b.lang === 'string' ? b.lang : undefined, { req, canal: b.canal, disp: b.disp });
  }
  return new Response(null, { status: 204 });
}
