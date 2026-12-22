import { useId } from 'react';
import { COLORS, SEAL_COLORS, type Sobre } from '@/lib/catalogo';

export type EnvelopeLook = Pick<Sobre, 'size' | 'shape' | 'color' | 'finish' | 'seal' | 'seal_color'>;

export function sealPath(kind: string) {
  if (kind === 'corazon') return 'M0 5 C-7 0 -6 -6 -3 -6 C-1.4 -6 0 -4.8 0 -3.6 C0 -4.8 1.4 -6 3 -6 C6 -6 7 0 0 5 Z';
  if (kind === 'estrella') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 2.6 : 6.2, a = -Math.PI / 2 + (i * Math.PI) / 5;
      d += `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)} `;
    }
    return d + 'Z';
  }
  if (kind === 'flor') {
    let d = '';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5, cx = 3.4 * Math.cos(a), cy = 3.4 * Math.sin(a), r = 2.4;
      d += `M${(cx - r).toFixed(2)} ${cy.toFixed(2)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 `;
    }
    return d;
  }
  return '';
}

/** Tamaño en px del sobre a escala 1 (en la repisa). */
export function envSize(e: EnvelopeLook, scale = 1) {
  const sq = e.shape === 'cuadrado';
  const base = sq ? (e.size === 'grande' ? 80 : 62) : e.size === 'grande' ? 96 : 76;
  const w = Math.round(base * scale);
  return { w, h: Math.round((w * (sq ? 100 : 68)) / 100), vh: sq ? 100 : 68 };
}

/**
 * Dibuja el sobre en un viewBox de 100 de ancho. `open` levanta la solapa.
 * Se usa dentro de otro <svg> o suelto con `standalone`.
 */
export function EnvelopeShape({ e, open = false }: { e: EnvelopeLook; open?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const c = COLORS[e.color], seal = SEAL_COLORS[e.seal_color];
  const { vh } = envSize(e);
  const sq = e.shape === 'cuadrado';
  return (
    <g>
      <defs>
        <pattern id={`p${uid}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.5" fill={c.dark ? 'rgba(255,255,255,0.45)' : 'rgba(80,40,30,0.22)'} />
        </pattern>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity={e.finish === 'satinado' ? 0.55 : 0} />
          <stop offset="0.75" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {open && <path d={`M1 1 L50 ${(-vh * 0.42).toFixed(1)} L99 1 Z`} fill={c.hex} stroke="rgba(0,0,0,0.25)" />}
      <rect x="1" y="1" width="98" height={vh - 2} rx="3" fill={c.hex} stroke="rgba(0,0,0,0.25)" />
      {e.finish === 'estampado' && <rect x="1" y="1" width="98" height={vh - 2} rx="3" fill={`url(#p${uid})`} />}
      <path d={`M1 ${vh - 1} L50 ${(vh * 0.5).toFixed(1)} L99 ${vh - 1}`} fill="none" stroke="rgba(0,0,0,0.2)" />
      {!open && <path d={`M1 1 L50 ${(vh * 0.56).toFixed(1)} L99 1 Z`} fill="rgba(0,0,0,0.07)" stroke="rgba(0,0,0,0.25)" />}
      <rect x="1" y="1" width="98" height={vh - 2} rx="3" fill={`url(#g${uid})`} />
      {!open && e.seal !== 'ninguno' && (
        <g transform={`translate(50 ${(vh * 0.56).toFixed(1)}) scale(${sq ? 1.15 : 1})`}>
          <circle r="11" fill={seal.hex} />
          <circle r="8.5" fill="none" stroke="rgba(255,235,210,0.6)" strokeWidth="1" />
          <path d={sealPath(e.seal)} fill="rgba(255,235,210,0.9)" />
        </g>
      )}
    </g>
  );
}

export function Envelope({ e, scale = 1, open = false, className }: { e: EnvelopeLook; scale?: number; open?: boolean; className?: string }) {
  const { w, h, vh } = envSize(e, scale);
  const top = open ? vh * 0.42 + 2 : 0;
  return (
    <svg
      className={className}
      width={w}
      height={Math.round(h * ((vh + top) / vh))}
      viewBox={`0 ${-top} 100 ${vh + top}`}
      aria-hidden="true"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <EnvelopeShape e={e} open={open} />
    </svg>
  );
}
