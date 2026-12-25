import { db, evento, demasiados, ipDe, limitar, siteUrl } from '@/lib/server';
import { deseosPdf } from '@/lib/pdf';
import { isLang } from '@/lib/i18n';
import type { Chimenea } from '@/lib/catalogo';

// Descarga de todos los deseos en PDF. Solo con el código y solo cuando la chimenea ya se ha abierto.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!(await limitar(`codigo:${ipDe(req)}`, 30, 600))) return demasiados();
  const code = typeof b.code === 'string' ? b.code.trim().toUpperCase() : '';
  if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) return Response.json({ error: 'codigo' }, { status: 400 });
  const { data, error } = await db().rpc('abrir_chimenea', { p_code: code });
  if (error) return Response.json({ error: 'servidor' }, { status: 500 });
  const ch = data as Chimenea | null;
  if (!ch) return Response.json({ error: 'codigo' }, { status: 404 });
  if (!ch.open) return Response.json({ error: 'cerrada' }, { status: 403 });
  const lang = isLang(b.lang) ? b.lang : 'es';
  await evento('pdf', null, lang, { req });
  const pdf = await deseosPdf(ch, lang, siteUrl(req));
  const file = lang === 'en' ? 'my-wishes-2027.pdf' : 'mis-deseos-2027.pdf';
  return new Response(new Uint8Array(pdf), {
    headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${file}"`, 'Cache-Control': 'no-store' },
  });
}
