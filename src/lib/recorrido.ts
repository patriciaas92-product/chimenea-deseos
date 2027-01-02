// Encuesta del recorrido (/opina): opciones cerradas que comparten la pantalla y el servidor.
// Las respuestas se guardan como texto en la tabla de opiniones, siempre en español, para leerlas en el panel.

export const HIZO = {
  abri: 'Abrió sus sobres',
  sinabrir: 'Aún no ha abierto sus sobres',
  vacia: 'No le dejaron sobres',
  empece: 'La empezó y no la terminó',
  no: 'No la hizo',
} as const;
export type Hizo = keyof typeof HIZO;

const NO_HIZO = {
  apetecia: 'no me apetecía', quien: 'no sabía a quién enviarla', correo: 'no quería dar mi correo', tiempo: 'no tuve tiempo',
  entendi: 'no entendí qué era', tarde: 'llegué tarde', otra: 'otra cosa',
} as const;

export const MOTIVOS: Record<Hizo, Record<string, string>> = {
  abri: { ilusion: 'ilusión', emocion: 'emoción', risa: 'risa', sorpresa: 'sorpresa', mas: 'me esperaba más' },
  sinabrir: { olvido: 'se me olvidó', codigo: 'no encuentro mi código', correo: 'no vi el correo', pronto: 'los abriré pronto', otra: 'otra cosa' },
  vacia: { compartir: 'no llegué a compartirla', corte: 'me dio corte pedirlo', nadie: 'la compartí y nadie dejó sobre', olvido: 'se me olvidó', otra: 'otra cosa' },
  empece: NO_HIZO,
  no: NO_HIZO,
};

export const PASOS = { portada: 'Portada', crear: 'Crear', compartir: 'Compartir', sobre: 'Dejar sobre', abrir: 'Abrir', pdf: 'PDF' } as const;
export type Paso = keyof typeof PASOS;

/** Pantallas que pudo ver cada persona. */
export const PASOS_DE: Record<Hizo, Paso[]> = {
  abri: ['portada', 'crear', 'compartir', 'sobre', 'abrir', 'pdf'],
  sinabrir: ['portada', 'crear', 'compartir', 'sobre'],
  vacia: ['portada', 'crear', 'compartir', 'sobre'],
  empece: ['portada', 'crear', 'sobre'],
  no: ['portada', 'crear', 'sobre'],
};

export const CARAS = { bien: 'bien', normal: 'normal', lie: 'me lié', deje: 'lo dejé aquí' } as const;
export type Cara = keyof typeof CARAS;
/** «Aquí lo dejé» solo se ofrece a quien no terminó su chimenea. */
export const carasDe = (h: Hizo): Cara[] => (h === 'empece' || h === 'no' ? ['bien', 'normal', 'lie', 'deje'] : ['bien', 'normal', 'lie']);

export const MAX_COMENTARIO = 280;

const tiene = <T extends object>(o: T, k: unknown): k is keyof T => typeof k === 'string' && Object.hasOwn(o, k);

/** Texto que se guarda. Devuelve '' si falta la primera respuesta; lo que no esté en las listas se ignora. */
export function textoRecorrido(r: { hizo?: unknown; motivo?: unknown; pasos?: unknown }, comentario: string) {
  if (!tiene(HIZO, r.hizo)) return '';
  const h = r.hizo;
  const pasos = (r.pasos && typeof r.pasos === 'object' ? r.pasos : {}) as Record<string, unknown>;
  const partes: string[] = [HIZO[h]];
  if (tiene(MOTIVOS[h], r.motivo)) partes.push(MOTIVOS[h][r.motivo]);
  for (const p of PASOS_DE[h]) {
    const c = Object.hasOwn(pasos, p) ? pasos[p] : undefined;
    if (tiene(CARAS, c) && carasDe(h).includes(c)) partes.push(`${PASOS[p]}: ${CARAS[c]}`);
  }
  return `[Recorrido] ${partes.join(' · ')}${comentario ? ` — ${comentario}` : ''}`;
}
