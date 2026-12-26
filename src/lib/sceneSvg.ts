import 'server-only';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as fontkit from 'fontkit';
import { COLORS, SEAL_COLORS, type Sobre, type Wall } from './catalogo';
import { GARLAND_CHARS, t as tr, type Lang } from './i18n';
import { envSize, sealPath, type EnvelopeLook } from '@/components/Envelope';

// La chimenea de la web en un único SVG (1020×860) para las imágenes de compartir (historia, cuadrada y vista previa).
// Copia components/Scene.tsx, Garland.tsx y Envelope.tsx: si cambian, cambiar también esto y src/lib/pdfScene.tsx.
// Las letras se convierten en trazos con las fuentes de assets/fonts, porque el SVG se dibuja sin fuentes.

const W = 1020, H = 860;
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];

type Font = { unitsPerEm: number; glyphForCodePoint(cp: number): { advanceWidth: number; path: { toSVG(): string } } };
const fonts: Record<string, Font | null> = {};
function font(file: string): Font | null {
  if (!(file in fonts)) {
    try {
      fonts[file] = fontkit.create(readFileSync(join(process.cwd(), 'assets/fonts', file))) as unknown as Font;
    } catch {
      fonts[file] = null;
    }
  }
  return fonts[file];
}

/** Texto como trazos. anchor: 'middle' o 'end' respecto a x. En attrs, {sw} es un grosor de trazo de 1 px. */
function textPath(text: string, file: string, size: number, x: number, y: number, anchor: 'middle' | 'end', attrs: string) {
  const f = font(file);
  if (!f) return '';
  const k = size / f.unitsPerEm;
  const glyphs = [...text].map((ch) => f.glyphForCodePoint(ch.codePointAt(0) ?? 32));
  const width = glyphs.reduce((a, g) => a + g.advanceWidth, 0) * k;
  let cx = anchor === 'middle' ? x - width / 2 : x - width;
  let out = '';
  for (const g of glyphs) {
    const d = g.path.toSVG();
    if (d) out += `<path d="${d}" transform="translate(${cx.toFixed(2)} ${y}) scale(${k.toFixed(5)} ${(-k).toFixed(5)})" ${attrs.replace('{sw}', (1 / k).toFixed(1))}/>`;
    cx += g.advanceWidth * k;
  }
  return out;
}
const DISPLAY = 'Fraunces-SemiBold.ttf', SANS = 'Inter-Bold.ttf', ITALIC = 'CormorantGaramond-MediumItalic.ttf';

/* ---------- Sobre ---------- */

function envelope(e: EnvelopeLook, uid: string) {
  const c = COLORS[e.color] ?? COLORS.crema, seal = SEAL_COLORS[e.seal_color] ?? SEAL_COLORS.rojo;
  const { vh } = envSize(e);
  const sq = e.shape === 'cuadrado';
  const dot = c.dark ? 'rgba(255,255,255,0.45)' : 'rgba(80,40,30,0.22)';
  return `<defs><pattern id="p${uid}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.5" fill="${dot}"/></pattern>
<linearGradient id="g${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0.2" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="${e.finish === 'satinado' ? 0.55 : 0}"/><stop offset="0.75" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect x="1" y="1" width="98" height="${vh - 2}" rx="3" fill="${c.hex}" stroke="rgba(0,0,0,0.25)"/>
${e.finish === 'estampado' ? `<rect x="1" y="1" width="98" height="${vh - 2}" rx="3" fill="url(#p${uid})"/>` : ''}
<path d="M1 ${vh - 1} L50 ${(vh * 0.5).toFixed(1)} L99 ${vh - 1}" fill="none" stroke="rgba(0,0,0,0.2)"/>
<path d="M1 1 L50 ${(vh * 0.56).toFixed(1)} L99 1 Z" fill="rgba(0,0,0,0.07)" stroke="rgba(0,0,0,0.25)"/>
${e.finish === 'satinado' ? `<rect x="1" y="1" width="98" height="${vh - 2}" rx="3" fill="url(#g${uid})"/>` : ''}
${e.seal !== 'ninguno' ? `<g transform="translate(50 ${(vh * 0.56).toFixed(1)}) scale(${sq ? 1.15 : 1})"><circle r="11" fill="${seal.hex}"/><circle r="8.5" fill="none" stroke="rgba(255,235,210,0.6)" stroke-width="1"/><path d="${sealPath(e.seal)}" fill="rgba(255,235,210,0.9)"/></g>` : ''}`;
}

function shelfEnvelope(s: Sobre, i: number, bottom: number) {
  const { w, h } = envSize(s);
  const x = 180 + (i % 6) * 110 + (110 - w) / 2, y = bottom - h;
  const cx = x + w / 2, cy = y + h / 2;
  return `<g transform="rotate(${TILTS[i % 6]} ${cx.toFixed(1)} ${cy.toFixed(1)})"><rect x="${x + 1}" y="${y + 4}" width="${w - 2}" height="${h - 2}" rx="3" fill="rgba(0,0,0,0.22)"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(w / 100).toFixed(3)})">${envelope(s, `s${i}`)}</g></g>`;
}

/* ---------- Pared ---------- */

const STARS = [[20, 30, 1.4], [80, 12, 0.9], [150, 44, 1.8], [200, 90, 1], [40, 120, 1.1], [110, 100, 0.8], [170, 160, 1.3], [64, 190, 1.7], [130, 206, 0.9]];
const PATTERNS: Record<Wall, string> = {
  madera: '<pattern id="pw" width="150" height="860" patternUnits="userSpaceOnUse"><rect width="150" height="860" fill="#7b5235"/><rect width="74" height="860" fill="#86603f"/><rect x="74" width="2" height="860" fill="#4e321f"/><rect x="148" width="2" height="860" fill="#4e321f"/><path d="M20 0 C26 200 14 400 22 860 M48 0 C44 260 54 480 46 860 M100 0 C106 220 96 460 104 860 M126 0 C122 300 130 500 124 860" fill="none" stroke="rgba(60,35,20,0.25)" stroke-width="1.5"/></pattern>',
  ladrillo: '<pattern id="pw" width="120" height="48" patternUnits="userSpaceOnUse"><rect width="120" height="48" fill="#cdb79c"/><rect x="2" y="2" width="116" height="20" rx="2" fill="#a5503a"/><rect x="-58" y="26" width="116" height="20" rx="2" fill="#994632"/><rect x="62" y="26" width="116" height="20" rx="2" fill="#ad5a41"/></pattern>',
  vichy: '<pattern id="pw" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fcebee"/><rect width="22" height="44" fill="rgba(232,138,160,0.42)"/><rect width="44" height="22" fill="rgba(232,138,160,0.42)"/></pattern>',
  rayas: '<pattern id="pw" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#9aa275"/><rect width="30" height="10" fill="#7f8a58"/></pattern>',
  universo: `<pattern id="pw" width="220" height="220" patternUnits="userSpaceOnUse"><rect width="220" height="220" fill="#121637"/>${STARS.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 2 ? '#fff6d8' : '#fff'}"/>`).join('')}</pattern><radialGradient id="neb" cx="0.8" cy="0.3" r="0.6"><stop offset="0" stop-color="#7b4fd6" stop-opacity="0.45"/><stop offset="1" stop-color="#7b4fd6" stop-opacity="0"/></radialGradient>`,
  fiesta: '<pattern id="pw" width="170" height="170" patternUnits="userSpaceOnUse"><rect width="170" height="170" fill="#1f2b4d"/><rect x="20" y="18" width="12" height="5" rx="1" fill="#f3c76b" transform="rotate(25 26 20)"/><rect x="110" y="30" width="12" height="5" rx="1" fill="#f08aa6" transform="rotate(-30 116 32)"/><circle cx="70" cy="60" r="4" fill="#5cc8b8"/><rect x="140" y="96" width="12" height="5" rx="1" fill="#5cc8b8" transform="rotate(60 146 98)"/><circle cx="30" cy="110" r="3.5" fill="#f3c76b"/><rect x="80" y="130" width="12" height="5" rx="1" fill="#f3e6cf" transform="rotate(-50 86 132)"/><path d="M130 150 q6 -10 12 0 t12 0" fill="none" stroke="#f08aa6" stroke-width="2.5" stroke-linecap="round"/></pattern>',
};

/* ---------- Guirnalda ---------- */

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

function garland(wall: Wall, lang: Lang) {
  const L = lettersFor(GARLAND_CHARS[lang]);
  const g = (t: string, body: string) => `<g transform="${t}">${body}</g>`;
  if (wall === 'ladrillo')
    return `<path d="${CURVE}" fill="none" stroke="#151515" stroke-width="3"/>` +
      mids.map((m) => g(m, '<line x1="0" y1="0" x2="0" y2="16" stroke="#151515" stroke-width="2"/><circle cx="0" cy="32" r="20" fill="rgba(255,190,90,0.28)"/><rect x="-5" y="14" width="10" height="8" fill="#3a3a3a"/><ellipse cx="0" cy="32" rx="8" ry="11" fill="#ffd27a" stroke="#c98a2b"/>')).join('') +
      L.map((l) => g(l.t, `<line x1="0" y1="0" x2="0" y2="12" stroke="#151515" stroke-width="1.5"/><rect x="-21" y="12" width="42" height="48" rx="3" fill="#1b1b1b" stroke="#777" stroke-width="1.5"/><circle cx="0" cy="18" r="2" fill="#777"/>${textPath(l.c, SANS, 26, 0, 50, 'middle', 'fill="#f2efe8"')}`)).join('');
  if (wall === 'vichy')
    return `<path d="${CURVE}" fill="none" stroke="#7A2638" stroke-width="2"/>` +
      mids.map((m) => g(m, '<path d="M0 14 C-9 7 -8 -1 -4 -1 C-2 -1 0 1 0 3 C0 1 2 -1 4 -1 C8 -1 9 7 0 14 Z" fill="#7A2638" transform="translate(0 6)"/>')).join('') +
      L.map((l) => {
        const bg = l.k % 2 ? '#7A2638' : '#ffffff', ink = l.k % 2 ? '#ffffff' : '#7A2638';
        return g(l.t, `<path d="M-25 0 L25 0 L25 40 Q12.5 54 0 40 Q-12.5 54 -25 40 Z" fill="${bg}" stroke="#7A2638" stroke-width="1.2"/><path d="M-21 4 L21 4 L21 37 Q10.5 49 0 37 Q-10.5 49 -21 37 Z" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="2 2" opacity="0.6"/>${textPath(l.c, ITALIC, 27, 0, 30, 'middle', `fill="${ink}"`)}`);
      }).join('');
  if (wall === 'rayas')
    return `<path d="${CURVE}" fill="none" stroke="#5c4a2e" stroke-width="2"/>` +
      leaves.map((l) => g(l.t, `<ellipse rx="12" ry="5" fill="${l.fill}" transform="${l.r}"/>`)).join('') +
      hollies.map((h) => g(h, `<path d="${HOLLY_LEAF}" fill="#2f5a2c" transform="rotate(-150) translate(0 -2)"/><path d="${HOLLY_LEAF}" fill="#3d6e36" transform="rotate(-30) translate(0 -2)"/><circle cx="-3" cy="6" r="4" fill="#b3202c"/><circle cx="4" cy="7" r="4" fill="#c8303a"/><circle cx="0.5" cy="1" r="4" fill="#a3202c"/><circle cx="-4" cy="4.5" r="1.1" fill="#fff" opacity="0.6"/><circle cx="3" cy="5.5" r="1.1" fill="#fff" opacity="0.6"/>`)).join('') +
      L.map((l) => g(l.t, `<line x1="0" y1="0" x2="0" y2="12" stroke="#5c4a2e" stroke-width="1.5"/><circle cx="0" cy="36" r="24" fill="#f1e2c4" stroke="#8a6a43" stroke-width="2"/><circle cx="0" cy="36" r="19" fill="none" stroke="#8a6a43" stroke-width="0.8" opacity="0.5"/>${textPath(l.c, DISPLAY, 24, 0, 45, 'middle', 'fill="#2f4a26"')}`)).join('');
  if (wall === 'universo')
    return `<path d="${CURVE}" fill="none" stroke="#cfd3ff" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round"/>` +
      mids.map((m) => g(m, '<path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#fff6d8" transform="translate(0 18)"/>')).join('') +
      L.map((l) => g(l.t, `<line x1="0" y1="0" x2="0" y2="12" stroke="#cfd3ff" stroke-width="1"/><circle cx="0" cy="36" r="23" fill="${PLANETS[l.k % 5]}"/>${l.k % 3 === 1 ? '<ellipse cx="0" cy="36" rx="34" ry="8" fill="none" stroke="#f6f1e7" stroke-width="2" opacity="0.9" transform="rotate(-18 0 36)"/>' : ''}${textPath(l.c, DISPLAY, 24, 0, 45, 'middle', 'fill="#121637"')}`)).join('');
  if (wall === 'fiesta')
    return `<defs><pattern id="gt" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#8e95a8"/><rect width="6" height="6" fill="#dfe3ec"/><rect x="3" width="3" height="3" fill="#fff"/></pattern><radialGradient id="gb" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.5"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1f2b4d" stop-opacity="0.55"/></radialGradient><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset="0.5" stop-color="#e6b94a"/><stop offset="1" stop-color="#a8761f"/></linearGradient></defs>` +
      `<path d="${CURVE}" fill="none" stroke="#d9dbe6" stroke-width="1.5"/>` +
      discos.map((d) => g(d.t, `<line x1="0" y1="0" x2="0" y2="${d.drop}" stroke="#d9dbe6" stroke-width="1.5"/><g transform="translate(0 ${d.drop + 22})"><circle r="24" fill="url(#gt)"/><circle r="24" fill="url(#gb)"/><path d="M-8 -14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#fff"/></g>`)).join('') +
      L.map((l) => g(l.t, `<line x1="0" y1="0" x2="0" y2="10" stroke="#d9dbe6" stroke-width="1"/>${textPath(l.c, DISPLAY, 44, 0, 50, 'middle', 'fill="#e6b94a" stroke="#7a5a1a" stroke-width="{sw}"')}`)).join('');
  return `<path d="${CURVE}" fill="none" stroke="#2f5d45" stroke-width="7" stroke-linecap="round"/><path d="${CURVE}" fill="none" stroke="#4d7f5c" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>` +
    L.map((l) => {
      const bg = TRAD[l.k % 3];
      return g(l.t, `<path d="M-24 0 L24 0 L24 44 L0 58 L-24 44 Z" fill="${bg}" stroke="rgba(90,26,31,0.25)"/>${textPath(l.c, DISPLAY, 24, 0, 31, 'middle', `fill="${bg === '#f3e6cf' ? '#a3202c' : '#fbf3e4'}"`)}<circle cx="-24" cy="0" r="4.5" fill="#a3202c"/><circle cx="24" cy="0" r="4.5" fill="#a3202c"/>`);
    }).join('');
}

/* ---------- Escena ---------- */

const FLAMES = [
  'M-60 0 C-105 -25 -95 -80 -70 -135 C-62 -95 -40 -80 -38 -110 C-20 -60 -10 -25 -60 0 Z',
  'M62 0 C105 -25 98 -85 76 -145 C66 -100 44 -88 40 -118 C22 -60 12 -25 62 0 Z',
  'M0 0 C-70 -20 -60 -110 -10 -215 C-12 -150 30 -140 22 -180 C70 -100 65 -20 0 0 Z',
];

/** SVG de la chimenea tal como la ve su dueña: pared, guirnalda, sus sobres en la repisa y la cesta. */
export function sceneSvg(wall: Wall, sobres: Sobre[], lang: Lang) {
  const shelf = sobres.slice(0, 12), basket = sobres.slice(12);
  let basketSvg = '';
  if (basket.length) {
    const tag = basket.length === 1 ? tr(lang, 'cesta1') : tr(lang, 'cestaN', { n: basket.length });
    const tw = tag.length * 10;
    const b1 = COLORS[basket[0].color]?.hex, b2 = basket[1] ? COLORS[basket[1].color]?.hex : null;
    basketSvg = `<g transform="translate(870 760)"><path d="M18 20 Q65 -18 112 20" fill="none" stroke="#a87a45" stroke-width="5"/>
${b1 ? `<rect x="30" y="8" width="34" height="24" rx="2" fill="${b1}" transform="rotate(-10 47 20)"/>` : ''}${b2 ? `<rect x="58" y="6" width="38" height="26" rx="2" fill="${b2}" transform="rotate(8 77 19)"/>` : ''}
<path d="M8 30 L122 30 L108 98 L22 98 Z" fill="#b8874f"/><path d="M14 46 L116 46 M17 62 L113 62 M20 78 L110 78" stroke="#8f6534" stroke-width="3"/></g>
<g transform="translate(1000 700) rotate(-4)"><path d="M-62 -2 Q-68 20 -60 44" fill="none" stroke="#c9a24a" stroke-width="1.5"/>
<path d="M${-tw - 30} -20 L0 -20 L0 14 L${-tw - 30} 14 L${-tw - 42} -3 Z" fill="#f5ecdc"/><circle cx="${-tw - 31}" cy="-3" r="2.5" fill="#c9a24a"/>${textPath(tag, ITALIC, 20, -12, 4, 'end', 'fill="#3a2a1c"')}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${PATTERNS[wall]}
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="rgb(255,170,80)" stop-opacity="0.32"/><stop offset="1" stop-color="rgb(255,140,60)" stop-opacity="0"/></radialGradient>
<radialGradient id="glow2" cx="0.5" cy="0.9" r="0.5"><stop offset="0" stop-color="rgb(255,150,60)" stop-opacity="0.55"/><stop offset="1" stop-color="rgb(255,120,40)" stop-opacity="0"/></radialGradient>
<radialGradient id="fl1" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stop-color="#fff4b8"/><stop offset="0.35" stop-color="#ffc247"/><stop offset="0.75" stop-color="#ff7a1f"/><stop offset="1" stop-color="#e2461a" stop-opacity="0"/></radialGradient>
<radialGradient id="fl2" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#fff1a8"/><stop offset="1" stop-color="#ffc247" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#pw)"/>${wall === 'universo' ? `<rect width="${W}" height="${H}" fill="url(#neb)"/>` : ''}
<rect width="${W}" height="${H}" fill="rgba(20,8,10,0.16)"/><rect x="210" y="420" width="600" height="480" fill="url(#glow)"/>
${garland(wall, lang)}
<rect x="180" y="304" width="660" height="14" rx="2" fill="rgba(0,0,0,0.25)"/><rect x="180" y="300" width="660" height="14" rx="2" fill="#6b4429"/>
${shelf.slice(0, 6).map((s, i) => shelfEnvelope(s, i, 300)).join('')}
<rect x="190" y="494" width="640" height="366" rx="4" fill="#e9dfcf"/><rect x="190" y="852" width="640" height="8" fill="#d8cbb6"/>
<rect x="226" y="530" width="568" height="330" rx="2" fill="#ddd0bb"/><path d="M320 860 L320 790 A190 190 0 0 1 700 790 L700 860 Z" fill="#1d1013"/>
<rect x="360" y="680" width="300" height="180" fill="url(#glow2)"/>
<g transform="translate(510 838)">${FLAMES.map((d) => `<path d="${d}" fill="url(#fl1)"/>`).join('')}<path d="M0 0 C-34 -12 -30 -60 -4 -120 C-2 -85 20 -80 16 -100 C38 -55 34 -12 0 0 Z" fill="url(#fl2)"/></g>
<rect x="410" y="820" width="200" height="26" rx="13" fill="#5a3420" transform="rotate(-6 510 833)"/><rect x="416" y="826" width="196" height="24" rx="12" fill="#6e4128" transform="rotate(7 514 838)"/>
<rect x="140" y="478" width="740" height="24" rx="3" fill="rgba(0,0,0,0.25)"/><rect x="140" y="470" width="740" height="24" rx="3" fill="#f3ebde"/>
<g transform="translate(140 380)"><path d="M20 30 C13 24 15 14 20 4 C25 14 27 24 20 30 Z" fill="#ffc247"/><rect x="13" y="32" width="14" height="52" rx="2" fill="#f6efe2"/><rect x="8" y="82" width="24" height="8" rx="2" fill="#c9a46a"/></g>
<g transform="translate(840 400)"><path d="M20 26 C13 20 15 11 20 2 C25 11 27 20 20 26 Z" fill="#ffc247"/><rect x="13" y="28" width="14" height="34" rx="2" fill="#f6efe2"/><rect x="8" y="62" width="24" height="8" rx="2" fill="#c9a46a"/></g>
${shelf.slice(6, 12).map((s, i) => shelfEnvelope(s, i + 6, 470)).join('')}
${basketSvg}</svg>`;
}
