'use client';
import type { Wall } from '@/lib/catalogo';
import { GARLAND_CHARS, type Lang } from '@/lib/i18n';
import { useLang } from './Lang';

const STEP = 0.0844, T0 = 0.12;

function at(t: number) {
  const x = 10 + 1000 * t, y = 24 + 2 * t * (1 - t) * 146;
  const ang = (Math.atan((292 * (1 - 2 * t)) / 1000) * 180) / Math.PI;
  return `translate(${x.toFixed(1)} ${(y - 1).toFixed(1)}) rotate(${ang.toFixed(1)})`;
}

const lettersFor = (chars: string[]) => chars.flatMap((c, i) => (c ? [{ c, t: at(T0 + i * STEP) }] : [])).map((l, k) => ({ ...l, k }));
const LETTERS: Record<Lang, ReturnType<typeof lettersFor>> = { es: lettersFor(GARLAND_CHARS.es), en: lettersFor(GARLAND_CHARS.en) };
const mids: string[] = [];
for (let i = -1; i < 10; i++) {
  if (i === 4 || i === 5) continue;
  const t = T0 + (i + 0.5) * STEP;
  if (t > 0.03 && t < 0.97) mids.push(at(t));
}
const leaves: { t: string; r: string; fill: string }[] = [];
const hollies: string[] = [];
for (let t = 0.02, k = 0; t < 0.985; t += 0.016, k++) {
  if (k % 7 === 3) {
    const x = 10 + 1000 * t, y = 24 + 2 * t * (1 - t) * 146;
    const ang = (Math.atan((292 * (1 - 2 * t)) / 1000) * 180) / Math.PI;
    hollies.push(`translate(${x.toFixed(1)} ${(y + 2).toFixed(1)}) rotate(${ang.toFixed(1)})`);
  } else leaves.push({ t: at(t), r: `rotate(${k % 2 ? 35 : -35}) translate(${k % 2 ? 6 : -6} ${k % 2 ? 4 : -2})`, fill: k % 3 ? '#3f6b3a' : '#5b8a4c' });
}
const HOLLY_LEAF = 'M0 0 C4 -3 6 -2 9 -5 C9 -2 12 -1 15 -3 C14 0 16 2 18 2 C15 3 14 6 15 8 C12 6 9 7 9 10 C6 7 4 8 0 0 Z';
const discos = ([[0.05, 60], [T0 + 5 * STEP, 70], [0.95, 56]] as const).map(([t, drop]) => ({ t: at(t), drop }));

const CURVE = 'M10 24 Q510 170 1010 24';
const TRAD = ['#a3202c', '#f3e6cf', '#2f5d45'];
const PLANETS = ['#f3c76b', '#e8907a', '#8fd3fe', '#c3a6ff', '#f6f1e7'];

export function Garland({ wall }: { wall: Wall }) {
  const { lang, t } = useLang();
  const label = t('guirnalda');
  const letters = LETTERS[lang];
  if (wall === 'ladrillo')
    return (
      <svg className="garland" width="1020" height="200" viewBox="0 0 1020 200" role="img" aria-label={label}>
        <path d={CURVE} fill="none" stroke="#151515" strokeWidth="3" />
        {mids.map((t, i) => (
          <g key={i} transform={t}>
            <line x1="0" y1="0" x2="0" y2="16" stroke="#151515" strokeWidth="2" />
            <circle className="tw" cx="0" cy="32" r="20" fill="rgba(255,190,90,0.28)" />
            <rect x="-5" y="14" width="10" height="8" fill="#3a3a3a" />
            <ellipse cx="0" cy="32" rx="8" ry="11" fill="#ffd27a" stroke="#c98a2b" />
          </g>
        ))}
        {letters.map((l) => (
          <g key={l.k} transform={l.t}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#151515" strokeWidth="1.5" />
            <rect x="-21" y="12" width="42" height="48" rx="3" fill="#1b1b1b" stroke="#777" strokeWidth="1.5" />
            <circle cx="0" cy="18" r="2" fill="#777" />
            <text x="0" y="50" textAnchor="middle" className="g-grotesk" fontSize="26" fontWeight="700" fill="#f2efe8">{l.c}</text>
          </g>
        ))}
      </svg>
    );
  if (wall === 'vichy')
    return (
      <svg className="garland" width="1020" height="200" viewBox="0 0 1020 200" role="img" aria-label={label}>
        <path d={CURVE} fill="none" stroke="#7A2638" strokeWidth="2" />
        {mids.map((t, i) => (
          <g key={i} transform={t}>
            <path d="M0 14 C-9 7 -8 -1 -4 -1 C-2 -1 0 1 0 3 C0 1 2 -1 4 -1 C8 -1 9 7 0 14 Z" fill="#7A2638" transform="translate(0 6)" />
          </g>
        ))}
        {letters.map((l) => {
          const bg = l.k % 2 ? '#7A2638' : '#ffffff', ink = l.k % 2 ? '#ffffff' : '#7A2638';
          return (
            <g key={l.k} transform={l.t}>
              <path d="M-25 0 L25 0 L25 40 Q12.5 54 0 40 Q-12.5 54 -25 40 Z" fill={bg} stroke="#7A2638" strokeWidth="1.2" />
              <path d="M-21 4 L21 4 L21 37 Q10.5 49 0 37 Q-10.5 49 -21 37 Z" fill="none" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />
              <text x="0" y="30" textAnchor="middle" className="g-serif" fontStyle="italic" fontSize="25" fontWeight="500" fill={ink}>{l.c}</text>
            </g>
          );
        })}
      </svg>
    );
  if (wall === 'rayas')
    return (
      <svg className="garland" width="1020" height="200" viewBox="0 0 1020 200" role="img" aria-label={label}>
        <path d={CURVE} fill="none" stroke="#5c4a2e" strokeWidth="2" />
        {leaves.map((l, i) => (
          <g key={i} transform={l.t}><ellipse rx="12" ry="5" fill={l.fill} transform={l.r} /></g>
        ))}
        {hollies.map((t, i) => (
          <g key={`h${i}`} transform={t}>
            <path d={HOLLY_LEAF} fill="#2f5a2c" transform="rotate(-150) translate(0 -2)" />
            <path d={HOLLY_LEAF} fill="#3d6e36" transform="rotate(-30) translate(0 -2)" />
            <circle cx="-3" cy="6" r="4" fill="#b3202c" /><circle cx="4" cy="7" r="4" fill="#c8303a" /><circle cx="0.5" cy="1" r="4" fill="#a3202c" />
            <circle cx="-4" cy="4.5" r="1.1" fill="#fff" opacity="0.6" /><circle cx="3" cy="5.5" r="1.1" fill="#fff" opacity="0.6" />
          </g>
        ))}
        {letters.map((l) => (
          <g key={l.k} transform={l.t}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#5c4a2e" strokeWidth="1.5" />
            <circle cx="0" cy="36" r="24" fill="#f1e2c4" stroke="#8a6a43" strokeWidth="2" />
            <circle cx="0" cy="36" r="19" fill="none" stroke="#8a6a43" strokeWidth="0.8" opacity="0.5" />
            <text x="0" y="45" textAnchor="middle" className="g-serif" fontSize="24" fontWeight="600" fill="#2f4a26">{l.c}</text>
          </g>
        ))}
      </svg>
    );
  if (wall === 'universo')
    return (
      <svg className="garland" width="1020" height="200" viewBox="0 0 1020 200" role="img" aria-label={label}>
        <path d={CURVE} fill="none" stroke="#cfd3ff" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
        {mids.map((t, i) => (
          <g key={i} transform={t}><path className="tw" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#fff6d8" transform="translate(0 18)" /></g>
        ))}
        {letters.map((l) => (
          <g key={l.k} transform={l.t}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#cfd3ff" strokeWidth="1" />
            <circle cx="0" cy="36" r="23" fill={PLANETS[l.k % 5]} />
            {l.k % 3 === 1 && <ellipse cx="0" cy="36" rx="34" ry="8" fill="none" stroke="#f6f1e7" strokeWidth="2" opacity="0.9" transform="rotate(-18 0 36)" />}
            <text x="0" y="45" textAnchor="middle" className="g-serif" fontSize="24" fontWeight="600" fill="#121637">{l.c}</text>
          </g>
        ))}
      </svg>
    );
  if (wall === 'fiesta')
    return (
      <svg className="garland" width="1020" height="230" viewBox="0 0 1020 230" role="img" aria-label={label}>
        <defs>
          <pattern id="g-tiles" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#8e95a8" /><rect width="6" height="6" fill="#dfe3ec" /><rect x="3" width="3" height="3" fill="#fff" /></pattern>
          <radialGradient id="g-ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1f2b4d" stopOpacity="0.55" /></radialGradient>
          <linearGradient id="g-foil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1b0" /><stop offset="0.5" stopColor="#e6b94a" /><stop offset="1" stopColor="#a8761f" /></linearGradient>
        </defs>
        <path d={CURVE} fill="none" stroke="#d9dbe6" strokeWidth="1.5" />
        {discos.map((d, i) => (
          <g key={i} transform={d.t}>
            <line x1="0" y1="0" x2="0" y2={d.drop} stroke="#d9dbe6" strokeWidth="1.5" />
            <g transform={`translate(0 ${d.drop + 22})`}>
              <circle r="24" fill="url(#g-tiles)" /><circle r="24" fill="url(#g-ball)" />
              <path className="tw" d="M-8 -14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#fff" />
            </g>
          </g>
        ))}
        {letters.map((l) => (
          <g key={l.k} transform={l.t}>
            <line x1="0" y1="0" x2="0" y2="10" stroke="#d9dbe6" strokeWidth="1" />
            <text x="0" y="50" textAnchor="middle" className="g-serif" fontSize="44" fontWeight="600" fill="url(#g-foil)" stroke="#7a5a1a" strokeWidth="1">{l.c}</text>
          </g>
        ))}
      </svg>
    );
  // madera (tradicional)
  return (
    <svg className="garland" width="1020" height="200" viewBox="0 0 1020 200" role="img" aria-label={label}>
      <path d={CURVE} fill="none" stroke="#2f5d45" strokeWidth="7" strokeLinecap="round" />
      <path d={CURVE} fill="none" stroke="#4d7f5c" strokeWidth="3" strokeDasharray="2 5" strokeLinecap="round" />
      {letters.map((l) => {
        const bg = TRAD[l.k % 3];
        return (
          <g key={l.k} transform={l.t}>
            <path d="M-24 0 L24 0 L24 44 L0 58 L-24 44 Z" fill={bg} stroke="#5a1a1f" strokeOpacity="0.25" />
            <text x="0" y="31" textAnchor="middle" className="g-serif" fontSize="24" fontWeight="600" fill={bg === '#f3e6cf' ? '#a3202c' : '#fbf3e4'}>{l.c}</text>
            <circle cx="-24" cy="0" r="4.5" fill="#a3202c" /><circle cx="24" cy="0" r="4.5" fill="#a3202c" />
          </g>
        );
      })}
    </svg>
  );
}
