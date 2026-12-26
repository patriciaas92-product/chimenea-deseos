import 'server-only';
import { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, RadialGradient, Rect, Stop, Svg, Text } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { COLORS, SEAL_COLORS, type Sobre, type Wall } from './catalogo';
import { GARLAND_CHARS, t as tr, type Lang } from './i18n';
import { envSize, sealPath, type EnvelopeLook } from '@/components/Envelope';

// Chimenea y sobres dibujados en vectores para el PDF, copiando la escena de la web
// (components/Scene.tsx, Garland.tsx y Envelope.tsx) para que salgan como cada persona los eligió.
// react-pdf no admite <pattern> ni <use>: los papeles de pared se dibujan repitiendo las piezas.

export type PdfFonts = { serif: string; display: string; displayWeight: number; sans: string };

const W = 1020, H = 860;
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];
const CREAM = '#FFEBD2';

/* ---------- Sobre ---------- */

function EnvelopeG({ e, uid }: { e: EnvelopeLook; uid: string }) {
  const c = COLORS[e.color] ?? COLORS.crema, seal = SEAL_COLORS[e.seal_color] ?? SEAL_COLORS.rojo;
  const { vh } = envSize(e);
  const sq = e.shape === 'cuadrado';
  const dots: ReactNode[] = [];
  if (e.finish === 'estampado')
    for (let y = 4.5; y + 1.5 <= vh - 1; y += 9)
      for (let x = 4.5; x < 99; x += 9)
        dots.push(<Circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} fill={c.dark ? '#FFFFFF' : '#50281E'} fillOpacity={c.dark ? 0.45 : 0.22} />);
  return (
    <G>
      <Rect x={1} y={1} width={98} height={vh - 2} rx={3} fill={c.hex} stroke="#000000" strokeOpacity={0.25} strokeWidth={1} />
      {dots}
      <Path d={`M1 ${vh - 1} L50 ${(vh * 0.5).toFixed(1)} L99 ${vh - 1}`} fill="none" stroke="#000000" strokeOpacity={0.2} strokeWidth={1} />
      <Path d={`M1 1 L50 ${(vh * 0.56).toFixed(1)} L99 1 Z`} fill="#000000" fillOpacity={0.07} stroke="#000000" strokeOpacity={0.25} strokeWidth={1} />
      {e.finish === 'satinado' && <Rect x={1} y={1} width={98} height={vh - 2} rx={3} fill={`url(#sat${uid})`} />}
      {e.seal !== 'ninguno' && (
        <G transform={`translate(50 ${(vh * 0.56).toFixed(1)}) scale(${sq ? 1.15 : 1})`}>
          <Circle cx={0} cy={0} r={11} fill={seal.hex} />
          <Circle cx={0} cy={0} r={8.5} fill="none" stroke={CREAM} strokeOpacity={0.6} strokeWidth={1} />
          {sealPath(e.seal) && <Path d={sealPath(e.seal)} fill={CREAM} fillOpacity={0.9} />}
        </G>
      )}
    </G>
  );
}

/** Degradado del satinado. react-pdf solo lee <Defs> como hijo directo de <Svg>. */
function satinDef(e: EnvelopeLook, uid: string) {
  if (e.finish !== 'satinado') return null;
  return (
    <LinearGradient key={uid} id={`sat${uid}`} x1="0" y1="0" x2="1" y2="1">
      <Stop offset="0.2" stopColor="#FFFFFF" stopOpacity={0} />
      <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.55} />
      <Stop offset="0.75" stopColor="#FFFFFF" stopOpacity={0} />
    </LinearGradient>
  );
}

/** Sobre suelto, al lado de cada deseo. `width` en puntos para un sobre grande; los pequeños salen proporcionalmente menores. */
export function PdfEnvelope({ e, uid, width }: { e: Sobre; uid: string; width: number }) {
  const k = envSize(e).w / envSize({ ...e, size: 'grande', shape: 'rect' }).w;
  const { vh } = envSize(e);
  const w = width * k;
  return (
    <Svg width={w} height={(w * vh) / 100} viewBox={`0 0 100 ${vh}`}>
      <Defs>{satinDef(e, uid)}</Defs>
      <EnvelopeG e={e} uid={uid} />
    </Svg>
  );
}

/* ---------- Papel de pared ---------- */

function WallG({ wall }: { wall: Wall }) {
  const out: ReactNode[] = [];
  if (wall === 'madera') {
    for (let x = 0; x < W; x += 150) {
      out.push(<Rect key={`a${x}`} x={x} y={0} width={150} height={H} fill="#7b5235" />);
      out.push(<Rect key={`b${x}`} x={x} y={0} width={74} height={H} fill="#86603f" />);
      out.push(<Rect key={`c${x}`} x={x + 74} y={0} width={2} height={H} fill="#4e321f" />);
      out.push(<Rect key={`d${x}`} x={x + 148} y={0} width={2} height={H} fill="#4e321f" />);
      out.push(<Path key={`e${x}`} transform={`translate(${x} 0)`} d="M20 0 C26 200 14 400 22 860 M48 0 C44 260 54 480 46 860 M100 0 C106 220 96 460 104 860 M126 0 C122 300 130 500 124 860" fill="none" stroke="#3C2314" strokeOpacity={0.25} strokeWidth={1.5} />);
    }
  } else if (wall === 'ladrillo') {
    out.push(<Rect key="bg" x={0} y={0} width={W} height={H} fill="#cdb79c" />);
    for (let y = 0; y < H; y += 48)
      for (let x = 0; x < W + 60; x += 120) {
        out.push(<Rect key={`a${x}-${y}`} x={x + 2} y={y + 2} width={116} height={20} rx={2} fill="#a5503a" />);
        out.push(<Rect key={`b${x}-${y}`} x={x - 58} y={y + 26} width={116} height={20} rx={2} fill="#994632" />);
        out.push(<Rect key={`c${x}-${y}`} x={x + 62} y={y + 26} width={116} height={20} rx={2} fill="#ad5a41" />);
      }
  } else if (wall === 'vichy') {
    out.push(<Rect key="bg" x={0} y={0} width={W} height={H} fill="#fcebee" />);
    for (let x = 0; x < W; x += 44) out.push(<Rect key={`v${x}`} x={x} y={0} width={22} height={H} fill="#E88AA0" fillOpacity={0.42} />);
    for (let y = 0; y < H; y += 44) out.push(<Rect key={`h${y}`} x={0} y={y} width={W} height={22} fill="#E88AA0" fillOpacity={0.42} />);
  } else if (wall === 'rayas') {
    out.push(<Rect key="bg" x={0} y={0} width={W} height={H} fill="#9aa275" />);
    for (let x = 0; x < W; x += 60) out.push(<Rect key={`r${x}`} x={x} y={0} width={30} height={H} fill="#7f8a58" />);
  } else if (wall === 'universo') {
    const stars = [[20, 30, 1.4], [80, 12, 0.9], [150, 44, 1.8], [200, 90, 1], [40, 120, 1.1], [110, 100, 0.8], [170, 160, 1.3], [64, 190, 1.7], [130, 206, 0.9]];
    out.push(<Rect key="bg" x={0} y={0} width={W} height={H} fill="#121637" />);
    for (let y = 0; y < H; y += 220)
      for (let x = 0; x < W; x += 220)
        stars.forEach(([sx, sy, r], i) => out.push(<Circle key={`${x}-${y}-${i}`} cx={x + sx} cy={y + sy} r={r} fill={i % 3 === 2 ? '#fff6d8' : '#ffffff'} />));
    out.push(<Rect key="neb" x={0} y={0} width={W} height={H} fill="url(#nebula)" />);
  } else {
    out.push(<Rect key="bg" x={0} y={0} width={W} height={H} fill="#1f2b4d" />);
    for (let y = 0; y < H; y += 170)
      for (let x = 0; x < W; x += 170)
        out.push(
          <G key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <Rect x={20} y={18} width={12} height={5} rx={1} fill="#f3c76b" transform="rotate(25 26 20)" />
            <Rect x={110} y={30} width={12} height={5} rx={1} fill="#f08aa6" transform="rotate(-30 116 32)" />
            <Circle cx={70} cy={60} r={4} fill="#5cc8b8" />
            <Rect x={140} y={96} width={12} height={5} rx={1} fill="#5cc8b8" transform="rotate(60 146 98)" />
            <Circle cx={30} cy={110} r={3.5} fill="#f3c76b" />
            <Rect x={80} y={130} width={12} height={5} rx={1} fill="#f3e6cf" transform="rotate(-50 86 132)" />
            <Path d="M130 150 q6 -10 12 0 t12 0" fill="none" stroke="#f08aa6" strokeWidth={2.5} strokeLinecap="round" />
          </G>,
        );
  }
  return <G>{out}</G>;
}

/* ---------- Guirnalda (copia de components/Garland.tsx) ---------- */

const STEP = 0.0844, T0 = 0.12;
function at(t: number) {
  const x = 10 + 1000 * t, y = 24 + 2 * t * (1 - t) * 146;
  const ang = (Math.atan((292 * (1 - 2 * t)) / 1000) * 180) / Math.PI;
  return `translate(${x.toFixed(1)} ${(y - 1).toFixed(1)}) rotate(${ang.toFixed(1)})`;
}
const lettersFor = (chars: string[]) => chars.flatMap((c, i) => (c ? [{ c, t: at(T0 + i * STEP) }] : [])).map((l, k) => ({ ...l, k }));
const mids: string[] = [];
for (let i = -1; i < 10; i++) {
  if (i === 4 || i === 5) continue;
  const tt = T0 + (i + 0.5) * STEP;
  if (tt > 0.03 && tt < 0.97) mids.push(at(tt));
}
const leaves: { t: string; r: string; fill: string }[] = [];
const hollies: string[] = [];
for (let tt = 0.02, k = 0; tt < 0.985; tt += 0.016, k++) {
  if (k % 7 === 3) {
    const x = 10 + 1000 * tt, y = 24 + 2 * tt * (1 - tt) * 146;
    const ang = (Math.atan((292 * (1 - 2 * tt)) / 1000) * 180) / Math.PI;
    hollies.push(`translate(${x.toFixed(1)} ${(y + 2).toFixed(1)}) rotate(${ang.toFixed(1)})`);
  } else leaves.push({ t: at(tt), r: `rotate(${k % 2 ? 35 : -35}) translate(${k % 2 ? 6 : -6} ${k % 2 ? 4 : -2})`, fill: k % 3 ? '#3f6b3a' : '#5b8a4c' });
}
const HOLLY_LEAF = 'M0 0 C4 -3 6 -2 9 -5 C9 -2 12 -1 15 -3 C14 0 16 2 18 2 C15 3 14 6 15 8 C12 6 9 7 9 10 C6 7 4 8 0 0 Z';
const discos = ([[0.05, 60], [T0 + 5 * STEP, 70], [0.95, 56]] as const).map(([tt, drop]) => ({ t: at(tt), drop }));
const CURVE = 'M10 24 Q510 170 1010 24';
const TRAD = ['#a3202c', '#f3e6cf', '#2f5d45'];
const PLANETS = ['#f3c76b', '#e8907a', '#8fd3fe', '#c3a6ff', '#f6f1e7'];

function Letter({ c, y, size, fill, f, sans, italic, stroke }: { c: string; y: number; size: number; fill: string; f: PdfFonts; sans?: boolean; italic?: boolean; stroke?: string }) {
  return (
    <Text
      x={0}
      y={y}
      textAnchor="middle"
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1 : undefined}
      style={{ fontFamily: sans ? f.sans : italic ? f.serif : f.display, fontSize: size, fontWeight: sans ? 700 : italic ? 500 : f.displayWeight, fontStyle: italic ? 'italic' : 'normal' }}
    >
      {c}
    </Text>
  );
}

function GarlandG({ wall, lang, f }: { wall: Wall; lang: Lang; f: PdfFonts }) {
  const letters = lettersFor(GARLAND_CHARS[lang]);
  if (wall === 'ladrillo')
    return (
      <G>
        <Path d={CURVE} fill="none" stroke="#151515" strokeWidth={3} />
        {mids.map((m, i) => (
          <G key={i} transform={m}>
            <Line x1={0} y1={0} x2={0} y2={16} stroke="#151515" strokeWidth={2} />
            <Circle cx={0} cy={32} r={20} fill="#FFBE5A" fillOpacity={0.28} />
            <Rect x={-5} y={14} width={10} height={8} fill="#3a3a3a" />
            <Ellipse cx={0} cy={32} rx={8} ry={11} fill="#ffd27a" stroke="#c98a2b" strokeWidth={1} />
          </G>
        ))}
        {letters.map((l) => (
          <G key={l.k} transform={l.t}>
            <Line x1={0} y1={0} x2={0} y2={12} stroke="#151515" strokeWidth={1.5} />
            <Rect x={-21} y={12} width={42} height={48} rx={3} fill="#1b1b1b" stroke="#777777" strokeWidth={1.5} />
            <Circle cx={0} cy={18} r={2} fill="#777777" />
            <Letter c={l.c} y={50} size={26} fill="#f2efe8" f={f} sans />
          </G>
        ))}
      </G>
    );
  if (wall === 'vichy')
    return (
      <G>
        <Path d={CURVE} fill="none" stroke="#7A2638" strokeWidth={2} />
        {mids.map((m, i) => (
          <G key={i} transform={m}>
            <Path d="M0 14 C-9 7 -8 -1 -4 -1 C-2 -1 0 1 0 3 C0 1 2 -1 4 -1 C8 -1 9 7 0 14 Z" fill="#7A2638" transform="translate(0 6)" />
          </G>
        ))}
        {letters.map((l) => {
          const bg = l.k % 2 ? '#7A2638' : '#ffffff', ink = l.k % 2 ? '#ffffff' : '#7A2638';
          return (
            <G key={l.k} transform={l.t}>
              <Path d="M-25 0 L25 0 L25 40 Q12.5 54 0 40 Q-12.5 54 -25 40 Z" fill={bg} stroke="#7A2638" strokeWidth={1.2} />
              <Path d="M-21 4 L21 4 L21 37 Q10.5 49 0 37 Q-10.5 49 -21 37 Z" fill="none" stroke={ink} strokeWidth={0.8} strokeDasharray="2 2" strokeOpacity={0.6} />
              <Letter c={l.c} y={30} size={25} fill={ink} f={f} italic />
            </G>
          );
        })}
      </G>
    );
  if (wall === 'rayas')
    return (
      <G>
        <Path d={CURVE} fill="none" stroke="#5c4a2e" strokeWidth={2} />
        {leaves.map((l, i) => (
          <G key={i} transform={l.t}><Ellipse cx={0} cy={0} rx={12} ry={5} fill={l.fill} transform={l.r} /></G>
        ))}
        {hollies.map((h, i) => (
          <G key={`h${i}`} transform={h}>
            <Path d={HOLLY_LEAF} fill="#2f5a2c" transform="rotate(-150) translate(0 -2)" />
            <Path d={HOLLY_LEAF} fill="#3d6e36" transform="rotate(-30) translate(0 -2)" />
            <Circle cx={-3} cy={6} r={4} fill="#b3202c" /><Circle cx={4} cy={7} r={4} fill="#c8303a" /><Circle cx={0.5} cy={1} r={4} fill="#a3202c" />
            <Circle cx={-4} cy={4.5} r={1.1} fill="#ffffff" fillOpacity={0.6} /><Circle cx={3} cy={5.5} r={1.1} fill="#ffffff" fillOpacity={0.6} />
          </G>
        ))}
        {letters.map((l) => (
          <G key={l.k} transform={l.t}>
            <Line x1={0} y1={0} x2={0} y2={12} stroke="#5c4a2e" strokeWidth={1.5} />
            <Circle cx={0} cy={36} r={24} fill="#f1e2c4" stroke="#8a6a43" strokeWidth={2} />
            <Circle cx={0} cy={36} r={19} fill="none" stroke="#8a6a43" strokeWidth={0.8} strokeOpacity={0.5} />
            <Letter c={l.c} y={45} size={24} fill="#2f4a26" f={f} />
          </G>
        ))}
      </G>
    );
  if (wall === 'universo')
    return (
      <G>
        <Path d={CURVE} fill="none" stroke="#cfd3ff" strokeWidth={1.5} strokeDasharray="2 6" strokeLinecap="round" />
        {mids.map((m, i) => (
          <G key={i} transform={m}><Path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#fff6d8" transform="translate(0 18)" /></G>
        ))}
        {letters.map((l) => (
          <G key={l.k} transform={l.t}>
            <Line x1={0} y1={0} x2={0} y2={12} stroke="#cfd3ff" strokeWidth={1} />
            <Circle cx={0} cy={36} r={23} fill={PLANETS[l.k % 5]} />
            {l.k % 3 === 1 && <Ellipse cx={0} cy={36} rx={34} ry={8} fill="none" stroke="#f6f1e7" strokeWidth={2} strokeOpacity={0.9} transform="rotate(-18 0 36)" />}
            <Letter c={l.c} y={45} size={24} fill="#121637" f={f} />
          </G>
        ))}
      </G>
    );
  if (wall === 'fiesta')
    return (
      <G>
        <Path d={CURVE} fill="none" stroke="#d9dbe6" strokeWidth={1.5} />
        {discos.map((d, i) => (
          <G key={i} transform={d.t}>
            <Line x1={0} y1={0} x2={0} y2={d.drop} stroke="#d9dbe6" strokeWidth={1.5} />
            <G transform={`translate(0 ${d.drop + 22})`}>
              <Circle cx={0} cy={0} r={24} fill="#8e95a8" />
              {discoTiles()}
              <Circle cx={0} cy={0} r={24} fill="url(#gball)" />
              <Path d="M-8 -14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffffff" />
            </G>
          </G>
        ))}
        {letters.map((l) => (
          <G key={l.k} transform={l.t}>
            <Line x1={0} y1={0} x2={0} y2={10} stroke="#d9dbe6" strokeWidth={1} />
            <Letter c={l.c} y={50} size={44} fill="#e6b94a" stroke="#7a5a1a" f={f} />
          </G>
        ))}
      </G>
    );
  return (
    <G>
      <Path d={CURVE} fill="none" stroke="#2f5d45" strokeWidth={7} strokeLinecap="round" />
      <Path d={CURVE} fill="none" stroke="#4d7f5c" strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round" />
      {letters.map((l) => {
        const bg = TRAD[l.k % 3];
        return (
          <G key={l.k} transform={l.t}>
            <Path d="M-24 0 L24 0 L24 44 L0 58 L-24 44 Z" fill={bg} stroke="#5a1a1f" strokeOpacity={0.25} strokeWidth={1} />
            <Letter c={l.c} y={31} size={24} fill={bg === '#f3e6cf' ? '#a3202c' : '#fbf3e4'} f={f} />
            <Circle cx={-24} cy={0} r={4.5} fill="#a3202c" /><Circle cx={24} cy={0} r={4.5} fill="#a3202c" />
          </G>
        );
      })}
    </G>
  );
}

/** Teselas de la bola de discoteca (en la web es un <pattern> de 7 px). */
function discoTiles() {
  const out: ReactNode[] = [];
  for (let y = -24; y < 24; y += 7)
    for (let x = -24; x < 24; x += 7) {
      const cx = x + 3, cy = y + 3;
      if (cx * cx + cy * cy > 22 * 22) continue;
      out.push(<Rect key={`${x}${y}`} x={x} y={y} width={6} height={6} fill="#dfe3ec" />);
      out.push(<Rect key={`w${x}${y}`} x={x + 3} y={y} width={3} height={3} fill="#ffffff" />);
    }
  return out;
}

/* ---------- Escena completa ---------- */

const FLAMES = [
  { d: 'M-60 0 C-105 -25 -95 -80 -70 -135 C-62 -95 -40 -80 -38 -110 C-20 -60 -10 -25 -60 0 Z', g: 'fl1' },
  { d: 'M62 0 C105 -25 98 -85 76 -145 C66 -100 44 -88 40 -118 C22 -60 12 -25 62 0 Z', g: 'fl1' },
  { d: 'M0 0 C-70 -20 -60 -110 -10 -215 C-12 -150 30 -140 22 -180 C70 -100 65 -20 0 0 Z', g: 'fl1' },
  { d: 'M0 0 C-34 -12 -30 -60 -4 -120 C-2 -85 20 -80 16 -100 C38 -55 34 -12 0 0 Z', g: 'fl2' },
];

function shelfEnvelope(s: Sobre, i: number, bottom: number) {
  const { w, h } = envSize(s);
  const x = 180 + (i % 6) * 110 + (110 - w) / 2, y = bottom - h;
  const cx = x + w / 2, cy = y + h / 2;
  const k = w / 100;
  return (
    <G key={s.id} transform={`rotate(${TILTS[i % 6]} ${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      <Rect x={x + 1} y={y + 4} width={w - 2} height={h - 2} rx={3} fill="#000000" fillOpacity={0.22} />
      <G transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})`}>
        <EnvelopeG e={s} uid={`s${i}`} />
      </G>
    </G>
  );
}

/** La chimenea tal como la vio su dueña: pared, guirnalda, sus 12 sobres en la repisa y la cesta. */
export function PdfScene({ wall, sobres, lang, f, width }: { wall: Wall; sobres: Sobre[]; lang: Lang; f: PdfFonts; width: number }) {
  const shelf = sobres.slice(0, 12), basket = sobres.slice(12);
  const tag = basket.length === 1 ? tr(lang, 'cesta1') : tr(lang, 'cestaN', { n: basket.length });
  const tw = tag.length * 11; // ancho aproximado del texto de la etiqueta (Cormorant cursiva, 20)
  const b1 = basket[0] ? COLORS[basket[0].color]?.hex : null, b2 = basket[1] ? COLORS[basket[1].color]?.hex : null;
  return (
    <Svg width={width} height={(width * H) / W} viewBox={`0 0 ${W} ${H}`}>
      <Defs>
        <RadialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#FFAA50" stopOpacity={0.32} />
          <Stop offset="1" stopColor="#FF8C3C" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="glow2" cx="0.5" cy="0.9" r="0.5">
          <Stop offset="0" stopColor="#FF963C" stopOpacity={0.55} />
          <Stop offset="1" stopColor="#FF7828" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="fl1" cx="0.5" cy="0.9" r="0.8">
          <Stop offset="0" stopColor="#fff4b8" /><Stop offset="0.35" stopColor="#ffc247" /><Stop offset="0.75" stopColor="#ff7a1f" /><Stop offset="1" stopColor="#e2461a" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="fl2" cx="0.5" cy="0.9" r="0.8">
          <Stop offset="0" stopColor="#ffffff" /><Stop offset="0.5" stopColor="#fff1a8" /><Stop offset="1" stopColor="#ffc247" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="nebula" cx="0.8" cy="0.3" r="0.6">
          <Stop offset="0" stopColor="#7b4fd6" stopOpacity={0.45} />
          <Stop offset="1" stopColor="#7b4fd6" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="gball" cx="0.35" cy="0.3" r="0.8">
          <Stop offset="0" stopColor="#ffffff" stopOpacity={0.5} />
          <Stop offset="0.6" stopColor="#ffffff" stopOpacity={0} />
          <Stop offset="1" stopColor="#1f2b4d" stopOpacity={0.55} />
        </RadialGradient>
        {shelf.map((s, i) => satinDef(s, `s${i}`))}
      </Defs>
      <WallG wall={wall} />
      <Rect x={0} y={0} width={W} height={H} fill="#14080A" fillOpacity={0.16} />
      <Rect x={210} y={420} width={600} height={480} fill="url(#glow)" />
      <GarlandG wall={wall} lang={lang} f={f} />

      <Rect x={180} y={304} width={660} height={14} rx={2} fill="#000000" fillOpacity={0.25} />
      <Rect x={180} y={300} width={660} height={14} rx={2} fill="#6b4429" />
      {shelf.slice(0, 6).map((s, i) => shelfEnvelope(s, i, 300))}

      <Rect x={190} y={494} width={640} height={366} rx={4} fill="#e9dfcf" />
      <Rect x={190} y={852} width={640} height={8} fill="#d8cbb6" />
      <Rect x={226} y={530} width={568} height={330} rx={2} fill="#ddd0bb" />
      <Path d="M320 860 L320 790 A190 190 0 0 1 700 790 L700 860 Z" fill="#1d1013" />
      <Rect x={360} y={680} width={300} height={180} fill="url(#glow2)" />
      <G transform="translate(510 838)">
        {/* Los degradados radiales de react-pdf recortan las puntas: el fuego va en capas de color, de fuera adentro. */}
        {FLAMES.filter((fl) => fl.g === 'fl1').map((fl, i) => <Path key={`a${i}`} d={fl.d} fill="#ff7a1f" fillOpacity={0.9} />)}
        {FLAMES.filter((fl) => fl.g === 'fl1').map((fl, i) => <Path key={`b${i}`} d={fl.d} fill="#ffc247" transform="scale(0.72)" />)}
        {FLAMES.map((fl, i) => <Path key={`c${i}`} d={fl.d} fill="#fff1a8" transform="scale(0.42)" />)}
      </G>
      <Rect x={410} y={820} width={200} height={26} rx={13} fill="#5a3420" transform="rotate(-6 510 833)" />
      <Rect x={416} y={826} width={196} height={24} rx={12} fill="#6e4128" transform="rotate(7 514 838)" />

      <Rect x={140} y={478} width={740} height={24} rx={3} fill="#000000" fillOpacity={0.25} />
      <Rect x={140} y={470} width={740} height={24} rx={3} fill="#f3ebde" />
      <G transform="translate(140 380)">
        <Path d="M20 30 C13 24 15 14 20 4 C25 14 27 24 20 30 Z" fill="#ffc247" />
        <Rect x={13} y={32} width={14} height={52} rx={2} fill="#f6efe2" /><Rect x={8} y={82} width={24} height={8} rx={2} fill="#c9a46a" />
      </G>
      <G transform="translate(840 400)">
        <Path d="M20 26 C13 20 15 11 20 2 C25 11 27 20 20 26 Z" fill="#ffc247" />
        <Rect x={13} y={28} width={14} height={34} rx={2} fill="#f6efe2" /><Rect x={8} y={62} width={24} height={8} rx={2} fill="#c9a46a" />
      </G>
      {shelf.slice(6, 12).map((s, i) => shelfEnvelope(s, i + 6, 470))}

      {basket.length > 0 && (
        <G>
          <G transform="translate(870 760)">
            <Path d="M18 20 Q65 -18 112 20" fill="none" stroke="#a87a45" strokeWidth={5} />
            {b1 && <Rect x={30} y={8} width={34} height={24} rx={2} fill={b1} transform="rotate(-10 47 20)" />}
            {b2 && <Rect x={58} y={6} width={38} height={26} rx={2} fill={b2} transform="rotate(8 77 19)" />}
            <Path d="M8 30 L122 30 L108 98 L22 98 Z" fill="#b8874f" />
            <Path d="M14 46 L116 46 M17 62 L113 62 M20 78 L110 78" stroke="#8f6534" strokeWidth={3} />
          </G>
          <G transform="translate(1000 700) rotate(-4)">
            <Path d="M-62 -2 Q-68 20 -60 44" fill="none" stroke="#c9a24a" strokeWidth={1.5} />
            <Path d={`M${-tw - 30} -20 L0 -20 L0 14 L${-tw - 30} 14 L${-tw - 42} -3 Z`} fill="#f5ecdc" />
            <Circle cx={-tw - 31} cy={-3} r={2.5} fill="#c9a24a" />
            <Text x={-12} y={4} textAnchor="end" fill="#3a2a1c" style={{ fontFamily: f.serif, fontSize: 20, fontStyle: 'italic', fontWeight: 500 }}>{tag}</Text>
          </G>
        </G>
      )}
    </Svg>
  );
}
