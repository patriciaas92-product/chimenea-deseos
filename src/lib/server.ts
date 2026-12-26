import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { randomInt, createHmac, createHash, timingSafeEqual } from 'node:crypto';

// El servidor habla con la base de datos con la clave secreta (solo en Vercel, nunca en el navegador):
// así las funciones solo se pueden llamar desde aquí, donde están los límites y la trampa para robots.
// Mientras no exista, usa la publicable (ver supabase/migrations/0011).
export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY');
  return createClient(url, key, { auth: { persistSession: false } });
}

// Sin letras ni números que se confundan (0/O, 1/I/L).
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const pick = (n: number) => Array.from({ length: n }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

/** Código privado tipo «VELA-48QT»: 8 caracteres aleatorios (~40 bits). */
export function nuevoCodigo() {
  return `${pick(4)}-${pick(4)}`;
}

export function nuevoSlug(name: string) {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 20) || 'chimenea';
  return `${base}-${pick(8).toLowerCase()}`;
}

export function siteUrl(req?: Request) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (req) return new URL(req.url).origin;
  return 'http://localhost:3000';
}

export const validEmail = (s: unknown): s is string =>
  typeof s === 'string' && s.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.trim());

/** Texto limpio de caracteres de control. Si se pasa del máximo devuelve '' (la ruta responde 400): nunca se recorta en silencio. */
export const cleanText = (s: unknown, max: number) => {
  if (typeof s !== 'string') return '';
  const t = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return [...t].length > max ? '' : t;
};

/** IP de quien hace la petición (Vercel la pone en x-forwarded-for). */
export function ipDe(req: Request) {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'desconocida';
}

/**
 * Limita intentos: como mucho `max` peticiones por `secs` segundos para cada clave.
 * Si la función de la base de datos falla, deja pasar (para no tumbar la web).
 */
/** Huella con clave del servidor (HMAC): sin la clave no se puede recorrer la lista de IP o correos para adivinar el original. */
export function huella(dato: string) {
  return createHmac('sha256', process.env.RECOVERY_SECRET || 'local').update(dato).digest('hex');
}

export async function limitar(clave: string, max: number, secs: number) {
  // Se guarda solo una huella de la clave (que incluye IP o correo), nunca el dato tal cual.
  const k = huella(clave);
  const { data, error } = await db().rpc('limite', { p_k: k, p_max: max, p_secs: secs });
  // Si la base de datos falla, los límites que protegen códigos, correos, altas, el panel y los envíos
  // masivos se cierran (mejor un error que quedarse sin protección); el resto se deja pasar.
  if (error) return !/^(codigo|recuperar|crear|cron|panel|aviso|baja|opinion|sobre)/.test(clave);
  // Para el panel de salud: se apunta qué límite saltó (solo el tipo, sin IP ni correo).
  if (data === false) await evento('limite', clave.split(':')[0].replace(/-/g, '_'));
  return data !== false;
}

export const demasiados = () => Response.json({ error: 'limite' }, { status: 429 });

/** Trampa para robots: el campo oculto «web» debe venir vacío y el formulario no puede enviarse en menos de 2 s. */
export function pareceRobot(b: { web?: unknown; t0?: unknown; ms?: unknown }) {
  if (typeof b.web === 'string' && b.web.trim()) return true;
  // ms: milisegundos que lleva abierto el formulario, medidos en el propio navegador.
  // Así no depende de que el reloj del navegador coincida con el del servidor (D19).
  if (typeof b.ms === 'number' && Number.isFinite(b.ms)) return b.ms < 2000;
  const t0 = typeof b.t0 === 'number' ? b.t0 : 0; // páginas abiertas antes del cambio
  return t0 <= 0 || Date.now() - t0 < 2000;
}

/** Personalización elegida, anónima, para saber qué gusta. Nunca rompe la petición. */
export async function config(tipo: 'sobre' | 'chimenea', c: Record<string, unknown>) {
  const s = (v: unknown) => (typeof v === 'string' ? v : null);
  const i = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : 0);
  try {
    await db().rpc('registrar_config', {
      p_tipo: tipo, p_wall: s(c.wall), p_size: s(c.size), p_shape: s(c.shape), p_color: s(c.color),
      p_finish: s(c.finish), p_seal: s(c.seal), p_seal_color: s(c.seal_color),
      p_distintos: i(c.distintos), p_toques: i(c.toques), p_largo: i(c.largo),
    });
  } catch {}
}

/** Analítica anónima: apunta que ha pasado algo, sin datos de nadie. Nunca rompe la petición. */
export async function evento(tipo: string, dato?: string | null, lang?: string, extra: { req?: Request; canal?: unknown; disp?: unknown } = {}) {
  try {
    const disp = extra.disp === 'movil' || extra.disp === 'ordenador' ? extra.disp
      : extra.req ? (/Mobi|Android|iPhone|iPad/i.test(extra.req.headers.get('user-agent') || '') ? 'movil' : 'ordenador') : null;
    const canal = typeof extra.canal === 'string' ? extra.canal : null;
    const { error } = await db().rpc('registrar_evento', { p_tipo: tipo, p_dato: dato ?? null, p_lang: lang ?? null, p_canal: canal, p_disp: disp });
    if (error && !/registrar_evento/.test(error.message)) console.error('[evento]', error.message);
  } catch {}
}

/** Las tareas programadas solo las puede lanzar Vercel: exige CRON_SECRET y, si falta, no se ejecutan. */
export function cronAutorizado(req: Request) {
  const cron = process.env.CRON_SECRET;
  if (!cron || cron.length < 16) return false;
  const a = createHash('sha256').update(req.headers.get('authorization') ?? '').digest();
  const b = createHash('sha256').update(`Bearer ${cron}`).digest();
  return timingSafeEqual(a, b);
}
