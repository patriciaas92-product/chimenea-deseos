// Opciones de personalización compartidas por cliente y servidor.

export const WALLS = [
  { id: 'madera', label: 'Madera', light: false },
  { id: 'ladrillo', label: 'Ladrillo', light: false },
  { id: 'vichy', label: 'Vichy rosa', light: true },
  { id: 'rayas', label: 'Rayas oliva', light: false },
  { id: 'universo', label: 'Universo', light: false },
  { id: 'fiesta', label: 'Fiesta', light: false },
] as const;
export type Wall = (typeof WALLS)[number]['id'];

export const COLORS = {
  crema: { label: 'Crema', hex: '#EFE4CF', dark: false },
  rosa: { label: 'Rosa', hex: '#E7B7B0', dark: false },
  terracota: { label: 'Terracota', hex: '#C8664A', dark: true },
  burdeos: { label: 'Burdeos', hex: '#7A2638', dark: true },
  mostaza: { label: 'Mostaza', hex: '#D9A441', dark: false },
  salvia: { label: 'Salvia', hex: '#9BB09A', dark: false },
  noche: { label: 'Azul noche', hex: '#2D3E63', dark: true },
  lavanda: { label: 'Lavanda', hex: '#B7A8D6', dark: false },
} as const;
export type ColorId = keyof typeof COLORS;

export const SEAL_COLORS = {
  rojo: { label: 'Rojo lacre', hex: '#A3202C' },
  dorado: { label: 'Dorado', hex: '#B8862B' },
  verde: { label: 'Verde', hex: '#2F5D45' },
} as const;
export type SealColorId = keyof typeof SEAL_COLORS;

export const SIZES = [
  { id: 'grande', label: 'Grande' },
  { id: 'pequeno', label: 'Pequeño' },
] as const;
export const SHAPES = [
  { id: 'rect', label: 'Rectangular' },
  { id: 'cuadrado', label: 'Cuadrado' },
] as const;
export const FINISHES = [
  { id: 'liso', label: 'Liso' },
  { id: 'estampado', label: 'Estampado' },
  { id: 'satinado', label: 'Satinado' },
] as const;
export const SEALS = [
  { id: 'corazon', label: 'Corazón' },
  { id: 'estrella', label: 'Estrella' },
  { id: 'flor', label: 'Flor' },
  { id: 'ninguno', label: 'Sin lacre' },
] as const;

export type Sobre = {
  id: string;
  /** null hasta el 1 de enero: el nombre es sorpresa. */
  from_name: string | null;
  size: (typeof SIZES)[number]['id'];
  shape: (typeof SHAPES)[number]['id'];
  color: ColorId;
  finish: (typeof FINISHES)[number]['id'];
  seal: (typeof SEALS)[number]['id'];
  seal_color: SealColorId;
  msg?: string | null;
};

export type Chimenea = {
  slug: string;
  owner_name: string;
  wall: Wall;
  lang?: 'es' | 'en';
  unlock_at: string;
  open: boolean;
  sobres: Sobre[];
};

export const MAX_MSG = 500;
export const MAX_SOBRES = 25;
export const MAX_NAME = 30;

export const BRAND = {
  name: 'Patricia Álvarez',
  // UTM para que Patricia vea en su portfolio cuántas visitas llegan desde la chimenea.
  url: 'https://www.patriciaalvarezsuarez.com/?utm_source=chimenea&utm_medium=referral&utm_campaign=chimenea2027',
  contact: 'hola@chimeneadedeseos.app',
};

/** Texto exacto de la casilla de novedades. Se guarda tal cual como prueba del consentimiento. */
export const CONSENT_VERSION = 'v2-2026-12-25';
export const CONSENT_TEXT = {
  es: 'Quiero enterarme de los próximos proyectos de Patricia Álvarez. Es opcional. | Al crearla aceptas la política de privacidad y confirmas que tienes 14 años o más.',
  en: 'I want to hear about upcoming projects by Patricia Álvarez. Optional. | By creating it you accept the privacy policy and confirm you are 14 or older.',
} as const;

/** Texto exacto de la casilla para publicar una opinión con nombre. */
export const OPINION_CONSENT = {
  es: 'Puedes publicar mi comentario con mi nombre en tus redes y en tu portfolio. (opiniones-v1-2026-12-25)',
  en: 'You can publish my comment with my name on your social media and portfolio. (opiniones-v1-2026-12-25)',
} as const;

/** Texto exacto del formulario «Avísame» que sale cuando la temporada ya ha terminado. */
export const AVISO_VERSION = 'aviso-v1-2026-12-25';
export const AVISO_TEXT = {
  es: 'Avísame. | Te escribiremos para avisarte de la chimenea de 2028 y de los próximos proyectos de Patricia Álvarez. Puedes darte de baja con un clic. | Al apuntarte aceptas la política de privacidad y confirmas que tienes 14 años o más.',
  en: 'Let me know. | We will write to tell you about the 2028 fireplace and upcoming projects by Patricia Álvarez. You can unsubscribe in one click. | By signing up you accept the privacy policy and confirm you are 14 or older.',
} as const;

/**
 * La temporada termina el 1 de enero de 2027 a las 00:00. En el navegador se mira la hora local.
 * En el servidor se mira la zona que manda el navegador y, como tope, las 12:00 UTC del 1 de enero
 * (cuando ya es 1 de enero en todo el mundo), para que una zona inventada no alargue la temporada.
 */
export const FIN_TEMPORADA_UTC = Date.UTC(2027, 0, 1, 12);
export function temporadaCerrada(now = new Date(), tz?: string) {
  if (now.getTime() >= FIN_TEMPORADA_UTC) return true;
  if (!tz) return now.getTime() >= new Date(2027, 0, 1).getTime();
  try {
    const y = Number(new Intl.DateTimeFormat('en', { timeZone: tz, year: 'numeric' }).format(now));
    return y >= 2027;
  } catch {
    return now.getTime() >= Date.UTC(2026, 11, 31, 10); // zona no válida: la primera del mundo (UTC+14)
  }
}

export const has = <T extends readonly { id: string }[]>(list: T, v: unknown): v is T[number]['id'] =>
  typeof v === 'string' && list.some((x) => x.id === v);
