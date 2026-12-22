import { db, cleanText } from '@/lib/server';
import { COLORS, SEAL_COLORS, SIZES, SHAPES, FINISHES, SEALS, has, MAX_MSG, MAX_NAME } from '@/lib/catalogo';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const from = cleanText(b.from, MAX_NAME);
  const msg = cleanText(b.msg, MAX_MSG);
  const ok = typeof b.slug === 'string' && from && msg && has(SIZES, b.size) && has(SHAPES, b.shape) &&
    typeof b.color === 'string' && b.color in COLORS && has(FINISHES, b.finish) && has(SEALS, b.seal) &&
    typeof b.seal_color === 'string' && b.seal_color in SEAL_COLORS;
  if (!ok) return Response.json({ error: 'datos' }, { status: 400 });
  const { data, error } = await db().rpc('dejar_sobre', {
    p_slug: b.slug, p_from: from, p_msg: msg, p_size: b.size, p_shape: b.shape,
    p_color: b.color, p_finish: b.finish, p_seal: b.seal, p_seal_color: b.seal_color,
  });
  if (error) {
    const known = ['no_existe', 'cerrada', 'llena'].find((k) => error.message.includes(k));
    if (!known) console.error('[sobre]', error.message);
    return Response.json({ error: known || 'servidor' }, { status: known ? 409 : 500 });
  }
  return Response.json({ id: data });
}
