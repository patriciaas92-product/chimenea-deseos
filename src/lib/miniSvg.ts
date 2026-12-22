import type { Wall } from './catalogo';

// Versión ligera de la chimenea en un único SVG (para imágenes generadas: vista previa y historia).
const PAT: Record<Wall, string> = {
  madera: '<pattern id="p" width="80" height="420" patternUnits="userSpaceOnUse"><rect width="80" height="420" fill="#7b5235"/><rect width="39" height="420" fill="#86603f"/><rect x="39" width="1.5" height="420" fill="#4e321f"/><rect x="78.5" width="1.5" height="420" fill="#4e321f"/></pattern>',
  ladrillo: '<pattern id="p" width="60" height="24" patternUnits="userSpaceOnUse"><rect width="60" height="24" fill="#cdb79c"/><rect x="1" y="1" width="58" height="10" rx="1" fill="#a5503a"/><rect x="-29" y="13" width="58" height="10" rx="1" fill="#994632"/><rect x="31" y="13" width="58" height="10" rx="1" fill="#ad5a41"/></pattern>',
  vichy: '<pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#fcebee"/><rect width="12" height="24" fill="#f1bccb"/><rect width="24" height="12" fill="#f1bccb"/><rect width="12" height="12" fill="#e89ab0"/></pattern>',
  rayas: '<pattern id="p" width="32" height="10" patternUnits="userSpaceOnUse"><rect width="32" height="10" fill="#9aa275"/><rect width="16" height="10" fill="#7f8a58"/></pattern>',
  universo: '<pattern id="p" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#121637"/><circle cx="12" cy="18" r="1" fill="#fff"/><circle cx="70" cy="40" r="1.3" fill="#fff6d8"/><circle cx="100" cy="90" r="0.8" fill="#fff"/><circle cx="30" cy="80" r="1.1" fill="#dcd6ff"/></pattern>',
  fiesta: '<pattern id="p" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#1f2b4d"/><rect x="10" y="10" width="8" height="3" fill="#f3c76b" transform="rotate(25 14 11)"/><circle cx="50" cy="40" r="2.5" fill="#5cc8b8"/><rect x="64" y="66" width="8" height="3" fill="#f08aa6" transform="rotate(-30 68 67)"/><circle cx="22" cy="70" r="2" fill="#f3e6cf"/></pattern>',
};

const FLAG_COLORS = ['#a3202c', '#f3e6cf', '#c9a24a'];

export function miniSvg(wall: Wall, envColors: string[] = []) {
  const chars = ['F', 'E', 'L', 'I', 'Z', '', '2', '0', '2', '7'];
  let flags = '', k = 0;
  chars.forEach((c, i) => {
    if (!c) return;
    const t = 0.14 + i * 0.08, x = 10 + 500 * t, y = 18 + 2 * t * (1 - t) * 92;
    const ang = (Math.atan((184 * (1 - 2 * t)) / 500) * 180) / Math.PI, bg = FLAG_COLORS[k++ % 3];
    flags += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M-14 0 L14 0 L0 30 Z" fill="${bg}"/></g>`;
  });
  const envs = envColors.slice(0, 6).map((c, i) => {
    const x = 132 + i * 44;
    return `<rect x="${x}" y="124" width="36" height="25" rx="2" fill="${c}" stroke="rgba(0,0,0,0.25)" transform="rotate(${[-3, 2, -1, 3, -2, 1][i]} ${x + 18} 136)"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="420" viewBox="0 0 520 420"><defs>${PAT[wall]}
<radialGradient id="g" cx="0.5" cy="0.85" r="0.55"><stop offset="0" stop-color="#ffaa50" stop-opacity="0.4"/><stop offset="1" stop-color="#ffaa50" stop-opacity="0"/></radialGradient>
<radialGradient id="f" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stop-color="#fff4b8"/><stop offset="0.35" stop-color="#ffc247"/><stop offset="0.75" stop-color="#ff7a1f"/><stop offset="1" stop-color="#e2461a" stop-opacity="0"/></radialGradient></defs>
<rect width="520" height="420" fill="url(#p)"/><rect width="520" height="420" fill="rgba(20,8,10,0.14)"/>
<rect x="40" y="180" width="440" height="240" fill="url(#g)"/>
<path d="M10 18 Q260 110 510 18" fill="none" stroke="#c9a46a" stroke-width="2"/>${flags}
<rect x="120" y="150" width="280" height="7" rx="1" fill="#6b4429"/>${envs}
<rect x="80" y="242" width="360" height="13" rx="2" fill="#f3ebde"/>
<rect x="88" y="214" width="8" height="28" fill="#f6efe2"/><path d="M92 213 C88 209 89 204 92 199 C95 204 96 209 92 213 Z" fill="#ffc247"/>
<rect x="424" y="222" width="8" height="20" fill="#f6efe2"/><path d="M428 221 C424 217 425 212 428 207 C431 212 432 217 428 221 Z" fill="#ffc247"/>
<rect x="100" y="255" width="320" height="165" fill="#e9dfcf"/><rect x="118" y="272" width="284" height="148" fill="#ddd0bb"/>
<path d="M172 420 L172 362 A88 88 0 0 1 348 362 L348 420 Z" fill="#1d1013"/>
<g transform="translate(260 410) scale(0.48)">
<path d="M-60 0 C-105 -25 -95 -80 -70 -135 C-62 -95 -40 -80 -38 -110 C-20 -60 -10 -25 -60 0 Z" fill="url(#f)"/>
<path d="M62 0 C105 -25 98 -85 76 -145 C66 -100 44 -88 40 -118 C22 -60 12 -25 62 0 Z" fill="url(#f)"/>
<path d="M0 0 C-70 -20 -60 -110 -10 -215 C-12 -150 30 -140 22 -180 C70 -100 65 -20 0 0 Z" fill="url(#f)"/></g>
<rect x="212" y="404" width="96" height="12" rx="6" fill="#5a3420" transform="rotate(-5 260 410)"/></svg>`;
}

export const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
