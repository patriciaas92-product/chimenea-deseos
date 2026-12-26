import { db, config, evento, cleanText, demasiados, ipDe, limitar, pareceRobot } from '@/lib/server';
import { COLORS, SEAL_COLORS, SIZES, SHAPES, FINISHES, SEALS, has, MAX_MSG, MAX_NAME } from '@/lib/catalogo';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const from = cleanText(b.from, MAX_NAME);
  const msg = cleanText(b.msg, MAX_MSG);
  const ok = typeof b.slug === 'string' && from && msg && has(SIZES, b.size) && has(SHAPES, b.shape) &&
    typeof b.color === 'string' && Object.hasOwn(COLORS, b.color) && has(FINISHES, b.finish) && has(SEALS, b.seal) &&
    typeof b.seal_color === 'string' && Object.hasOwn(SEAL_COLORS, b.seal_color);
  if (!ok) return Response.json({ error: 'datos' }, { status: 400 });
  if (pareceRobot(b)) return Response.json({ error: 'datos' }, { status: 400 });
  if (!(await limitar(`sobre:${ipDe(req)}`, 30, 3600)) || !(await limitar(`sobre:${ipDe(req)}:${b.slug}`, 15, 86400))) return demasiados();
  const { data, error } = await db().rpc('dejar_sobre', {
    p_slug: b.slug, p_from: from, p_msg: msg, p_size: b.size, p_shape: b.shape,
    p_color: b.color, p_finish: b.finish, p_seal: b.seal, p_seal_color: b.seal_color,
  });
  if (error) {
    const known = ['no_existe', 'cerrada', 'llena'].find((k) => error.message.includes(k));
    if (!known) console.error('[sobre]', error.message);
    return Response.json({ error: known || 'servidor' }, { status: known ? 409 : 500 });
  }
  await evento('sobre_ok', null, undefined, { req, canal: b.canal });
  // De serie: grande, rect, rosa, liso, corazón, rojo (ver Visit.tsx).
  const serie: Record<string, string> = { size: 'grande', shape: 'rect', color: 'rosa', finish: 'liso', seal: 'corazon', seal_color: 'rojo' };
  await config('sobre', {
    size: b.size, shape: b.shape, color: b.color, finish: b.finish, seal: b.seal, seal_color: b.seal_color,
    distintos: Object.keys(serie).filter((k) => b[k] !== serie[k]).length,
    toques: b.toques, largo: msg.length,
  });
  return Response.json({ id: data });
}
