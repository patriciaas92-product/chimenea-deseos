'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { WALLS, type Sobre, type Wall } from '@/lib/catalogo';
import { Envelope } from './Envelope';
import { Garland } from './Garland';
import { useLang } from './Lang';

const W = 1020, H = 860;
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];

type Props = {
  wall: Wall;
  sobres: Sobre[];
  /** ids de sobres ya leídos (se dibujan abiertos) */
  opened?: string[];
  /** sobres que brillan esperando a abrirse */
  waiting?: boolean;
  onPick?: (s: Sobre) => void;
  onBasket?: () => void;
  basketGlow?: boolean;
  landedId?: string | null;
  children?: ReactNode;
};

/** Escena de la chimenea, dibujada a 1020×860 y escalada al ancho disponible. */
export function Scene({ wall, sobres, opened = [], waiting, onPick, onBasket, basketGlow, landedId, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const r = entry.contentRect;
      setScale(Math.min(r.width / W, r.height / H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { t } = useLang();
  const light = WALLS.find((w) => w.id === wall)?.light;
  const shelf = sobres.slice(0, 12);
  const basket = sobres.slice(12);
  const slot = (i: number) => {
    const s = shelf[i];
    if (!s)
      return (
        <div key={i} className="slot">
          <div className={`slot-empty ${light ? 'on-light' : ''}`} aria-hidden="true">{i + 1}</div>
        </div>
      );
    const isOpen = opened.includes(s.id);
    const label = s.from_name ? t(isOpen ? 'sobreAbierto' : onPick ? 'abrirSobreDe' : 'sobreDe', { name: s.from_name }) : t('sobreSorpresa');
    const env = <Envelope e={s} open={isOpen} />;
    return (
      <div key={s.id} className="slot">
        {onPick ? (
          <button type="button" className={`env-btn ${waiting && !isOpen ? 'waiting' : ''} ${landedId === s.id ? 'landed' : ''}`} style={{ transform: `rotate(${TILTS[i % 6]}deg)` }} aria-label={label} title={label} onClick={() => onPick(s)}>
            {env}
          </button>
        ) : (
          <div className={`env-btn ${landedId === s.id ? 'landed' : ''}`} style={{ transform: `rotate(${TILTS[i % 6]}deg)` }} role="img" aria-label={label} title={label}>
            {env}
          </div>
        )}
      </div>
    );
  };

  return (
    <div ref={box} className="scene-box">
      <div className="scene" style={{ width: W, height: H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="abs">
          <use href={`#w-${wall}`} />
          {wall === 'universo' && <rect width={W} height={H} fill="url(#w-nebula)" />}
          <rect width={W} height={H} fill="rgba(20,8,10,0.16)" />
        </svg>
        <div className="fireglow abs" aria-hidden="true" style={{ left: 210, top: 420, width: 600, height: 480, background: 'radial-gradient(closest-side,rgba(255,170,80,0.32),rgba(255,140,60,0))' }} />
        <div className="abs" style={{ left: 0, top: 0, width: W, height: 230 }}><Garland wall={wall} /></div>

        <div className="abs shelf-board" style={{ left: 180, top: 300, width: 660, height: 14 }} />
        <div className="abs row" style={{ left: 180, top: 170 }}>{[0, 1, 2, 3, 4, 5].map(slot)}</div>

        <div className="abs" style={{ left: 190, top: 494, width: 640, height: 366, background: '#e9dfcf', borderRadius: '4px 4px 0 0', boxShadow: 'inset 0 -8px 0 #d8cbb6' }} />
        <div className="abs" style={{ left: 226, top: 530, width: 568, height: 330, background: '#ddd0bb', borderRadius: 2 }} />
        <div className="abs" style={{ left: 320, top: 600, width: 380, height: 260, background: '#1d1013', borderRadius: '190px 190px 0 0', overflow: 'hidden' }}>
          <div className="fireglow abs" style={{ left: 40, bottom: 0, width: 300, height: 180, background: 'radial-gradient(closest-side at 50% 90%,rgba(255,150,60,0.55),rgba(255,120,40,0))' }} />
          <svg width="380" height="230" viewBox="-190 -230 380 230" aria-hidden="true" className="abs" style={{ left: 0, bottom: 22 }}>
            <path className="fl" style={{ animationDuration: '1.1s' }} d="M-60 0 C-105 -25 -95 -80 -70 -135 C-62 -95 -40 -80 -38 -110 C-20 -60 -10 -25 -60 0 Z" fill="url(#fl1)" />
            <path className="fl" style={{ animationDuration: '.8s' }} d="M62 0 C105 -25 98 -85 76 -145 C66 -100 44 -88 40 -118 C22 -60 12 -25 62 0 Z" fill="url(#fl1)" />
            <path className="fl" d="M0 0 C-70 -20 -60 -110 -10 -215 C-12 -150 30 -140 22 -180 C70 -100 65 -20 0 0 Z" fill="url(#fl1)" />
            <path className="fl" style={{ animationDuration: '.6s' }} d="M0 0 C-34 -12 -30 -60 -4 -120 C-2 -85 20 -80 16 -100 C38 -55 34 -12 0 0 Z" fill="url(#fl2)" />
          </svg>
          <div className="abs" style={{ left: 90, bottom: 14, width: 200, height: 26, background: '#5a3420', borderRadius: 13, transform: 'rotate(-6deg)' }} />
          <div className="abs" style={{ left: 96, bottom: 10, width: 196, height: 24, background: '#6e4128', borderRadius: 12, transform: 'rotate(7deg)' }} />
        </div>

        <div className="abs mantel" style={{ left: 140, top: 470, width: 740, height: 24 }} />
        <svg width="40" height="90" viewBox="0 0 40 90" aria-hidden="true" className="abs" style={{ left: 140, top: 380 }}>
          <path className="fl" style={{ animationDuration: '.7s' }} d="M20 30 C13 24 15 14 20 4 C25 14 27 24 20 30 Z" fill="#ffc247" />
          <rect x="13" y="32" width="14" height="52" rx="2" fill="#f6efe2" /><rect x="8" y="82" width="24" height="8" rx="2" fill="#c9a46a" />
        </svg>
        <svg width="40" height="70" viewBox="0 0 40 70" aria-hidden="true" className="abs" style={{ left: 840, top: 400 }}>
          <path className="fl" style={{ animationDuration: '.9s' }} d="M20 26 C13 20 15 11 20 2 C25 11 27 20 20 26 Z" fill="#ffc247" />
          <rect x="13" y="28" width="14" height="34" rx="2" fill="#f6efe2" /><rect x="8" y="62" width="24" height="8" rx="2" fill="#c9a46a" />
        </svg>
        <div className="abs row" style={{ left: 180, top: 340 }}>{[6, 7, 8, 9, 10, 11].map(slot)}</div>

        <div className="abs" style={{ left: 0, top: 860, width: W, height: 40, background: '#2a1712' }} />

        <div className="abs" style={{ left: 870, top: 740, width: 130, height: 120 }}>
          {onBasket && basket.length ? (
            <button type="button" className={`basket ${basketGlow ? 'waiting' : ''}`} onClick={onBasket} aria-label={t('cestaAria', { n: basket.length })}>
              <BasketSvg n={basket.length} />
            </button>
          ) : (
            <div className="basket" role="img" aria-label={basket.length ? t('cestaAria', { n: basket.length }) : `${t('cestaVacia')} · ${t('cestaVacia2')}`}><BasketSvg n={basket.length} /></div>
          )}
          <div className="basket-tag" aria-hidden="true">
            <svg width="20" height="44" viewBox="0 0 20 44" className="basket-string"><path d="M8 0 Q2 22 10 44" fill="none" stroke="#c9a24a" strokeWidth="1.5" /></svg>
            <span className="basket-paper">
              {basket.length ? (basket.length === 1 ? t('cesta1') : t('cestaN', { n: basket.length })) : <>{t('cestaVacia')}<small>{t('cestaVacia2')}</small></>}
            </span>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

function BasketSvg({ n }: { n: number }) {
  return (
    <svg width="130" height="100" viewBox="0 0 130 100" aria-hidden="true" style={{ display: 'block', opacity: n ? 1 : 0.72 }}>
      <path d="M18 20 Q65 -18 112 20" fill="none" stroke="#a87a45" strokeWidth="5" />
      {n > 0 && <rect x="30" y="8" width="34" height="24" rx="2" fill="#E7B7B0" transform="rotate(-10 47 20)" />}
      {n > 1 && <rect x="58" y="6" width="38" height="26" rx="2" fill="#2D3E63" transform="rotate(8 77 19)" />}
      <path d="M8 30 L122 30 L108 98 L22 98 Z" fill="#b8874f" />
      <path d="M14 46 L116 46 M17 62 L113 62 M20 78 L110 78" stroke="#8f6534" strokeWidth="3" />
    </svg>
  );
}

/** Patrones de pared y degradados del fuego. Se monta una vez por página. */
export function SceneDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <pattern id="pt-madera" width="150" height="860" patternUnits="userSpaceOnUse">
          <rect width="150" height="860" fill="#7b5235" /><rect width="74" height="860" fill="#86603f" />
          <rect x="74" width="2" height="860" fill="#4e321f" /><rect x="148" width="2" height="860" fill="#4e321f" />
          <path d="M20 0 C26 200 14 400 22 860 M48 0 C44 260 54 480 46 860 M100 0 C106 220 96 460 104 860 M126 0 C122 300 130 500 124 860" fill="none" stroke="rgba(60,35,20,0.25)" strokeWidth="1.5" />
        </pattern>
        <pattern id="pt-ladrillo" width="120" height="48" patternUnits="userSpaceOnUse">
          <rect width="120" height="48" fill="#cdb79c" /><rect x="2" y="2" width="116" height="20" rx="2" fill="#a5503a" />
          <rect x="-58" y="26" width="116" height="20" rx="2" fill="#994632" /><rect x="62" y="26" width="116" height="20" rx="2" fill="#ad5a41" />
        </pattern>
        <pattern id="pt-vichy" width="44" height="44" patternUnits="userSpaceOnUse">
          <rect width="44" height="44" fill="#fcebee" /><rect width="22" height="44" fill="rgba(232,138,160,0.42)" /><rect width="44" height="22" fill="rgba(232,138,160,0.42)" />
        </pattern>
        <pattern id="pt-rayas" width="60" height="10" patternUnits="userSpaceOnUse">
          <rect width="60" height="10" fill="#9aa275" /><rect width="30" height="10" fill="#7f8a58" />
        </pattern>
        <pattern id="pt-universo" width="220" height="220" patternUnits="userSpaceOnUse">
          <rect width="220" height="220" fill="#121637" />
          {[[20, 30, 1.4], [80, 12, 0.9], [150, 44, 1.8], [200, 90, 1], [40, 120, 1.1], [110, 100, 0.8], [170, 160, 1.3], [64, 190, 1.7], [130, 206, 0.9]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 2 ? '#fff6d8' : '#fff'} />
          ))}
        </pattern>
        <radialGradient id="w-nebula" cx="0.8" cy="0.3" r="0.6"><stop offset="0" stopColor="#7b4fd6" stopOpacity="0.45" /><stop offset="1" stopColor="#7b4fd6" stopOpacity="0" /></radialGradient>
        <pattern id="pt-fiesta" width="170" height="170" patternUnits="userSpaceOnUse">
          <rect width="170" height="170" fill="#1f2b4d" />
          <rect x="20" y="18" width="12" height="5" rx="1" fill="#f3c76b" transform="rotate(25 26 20)" />
          <rect x="110" y="30" width="12" height="5" rx="1" fill="#f08aa6" transform="rotate(-30 116 32)" />
          <circle cx="70" cy="60" r="4" fill="#5cc8b8" />
          <rect x="140" y="96" width="12" height="5" rx="1" fill="#5cc8b8" transform="rotate(60 146 98)" />
          <circle cx="30" cy="110" r="3.5" fill="#f3c76b" />
          <rect x="80" y="130" width="12" height="5" rx="1" fill="#f3e6cf" transform="rotate(-50 86 132)" />
          <path d="M130 150 q6 -10 12 0 t12 0" fill="none" stroke="#f08aa6" strokeWidth="2.5" strokeLinecap="round" />
        </pattern>
        {WALLS.map((w) => (
          <rect key={w.id} id={`w-${w.id}`} width={W} height={H} fill={`url(#pt-${w.id})`} />
        ))}
        <radialGradient id="fl1" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stopColor="#fff4b8" /><stop offset="0.35" stopColor="#ffc247" /><stop offset="0.75" stopColor="#ff7a1f" /><stop offset="1" stopColor="#e2461a" stopOpacity="0" /></radialGradient>
        <radialGradient id="fl2" cx="0.5" cy="0.9" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#fff1a8" /><stop offset="1" stopColor="#ffc247" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}

/** Muestra redonda de la pared para los selectores: el dibujo, reducido para que se vea entero. */
const SWATCH_SCALE: Record<Wall, number> = { madera: 0.22, ladrillo: 0.3, vichy: 0.26, rayas: 0.18, universo: 0.35, fiesta: 0.3 };
export function WallSwatch({ wall, size = 24 }: { wall: Wall; size?: number }) {
  const k = SWATCH_SCALE[wall], r = size / 2 - 1, id = `sw-${wall}-${size}`;
  return (
    <svg width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <defs><clipPath id={id}><circle cx={size / 2} cy={size / 2} r={r} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width={size / k} height={size / k} transform={`scale(${k})`} fill={`url(#pt-${wall})`} />
        {wall === 'universo' && <rect width={size} height={size} fill="url(#w-nebula)" />}
      </g>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(239,230,214,0.3)" />
    </svg>
  );
}
