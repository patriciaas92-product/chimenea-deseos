import 'server-only';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { db } from './server';
import { miniSvg, svgDataUri } from './miniSvg';
import { BRAND, COLORS, WALLS, type Chimenea, type Wall } from './catalogo';
import { isLang, tituloChimenea, type Lang } from './i18n';

// Fuente incluida en el proyecto: así el nombre de la dueña no se envía a ningún servicio externo.
let serifFont: Promise<ArrayBuffer | null> | null = null;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function serif(_text: string) {
  serifFont ??= readFile(join(process.cwd(), 'assets/fonts/CormorantGaramond-MediumItalic.ttf'))
    .then((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer)
    .catch(() => null);
  return serifFont;
}

export async function getChimenea(slug: string): Promise<Chimenea | null> {
  if (!/^[a-z0-9-]{4,40}$/.test(slug)) return null;
  const { data } = await db().rpc('ver_chimenea', { p_slug: slug });
  return (data as Chimenea) || null;
}

const COPY = {
  es: { line: 'Déjame un deseo para 2027', opens: 'Se abre el 1 de enero', ogSub: 'Déjale un deseo en un sobre. Se abre el 1 de enero.', top: 'Feliz 2027', generic: 'La chimenea de deseos' },
  en: { line: 'Leave me a wish for 2027', opens: 'Opens on 1 January', ogSub: 'Leave a wish in an envelope. It opens on 1 January.', top: 'Happy 2027', generic: 'The wishing fireplace' },
};

/**
 * Imagen para compartir: 'og' (1200×630, vista previa de enlaces), 'story' (1080×1920)
 * o 'square' (1080×1080, para descargar). Las dos últimas llevan el enlace escrito.
 */
export async function card(ch: Chimenea | null, kind: 'og' | 'story' | 'square', opts: { lang?: Lang; link?: string } = {}) {
  const lang: Lang = opts.lang ?? (isLang(ch?.lang) ? ch.lang : 'es');
  const c = COPY[lang];
  const name = ch?.owner_name ?? '';
  const wall: Wall = ch && WALLS.some((w) => w.id === ch.wall) ? ch.wall : 'madera';
  const img = svgDataUri(miniSvg(wall, (ch?.sobres ?? []).map((s) => COLORS[s.color]?.hex ?? '#EFE4CF')));
  const title = name ? tituloChimenea(lang, name) : c.generic;
  const link = (opts.link ?? '').replace(/^https?:\/\//, '');
  const font = await serif(title + c.line + 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789áéíóúüñÁÉÍÓÚÜÑ .,:;@¿?¡!-·()\'’');
  const fonts = font ? [{ name: 'Cormorant', data: font, style: 'italic' as const, weight: 500 as const }] : [];
  const ff = font ? 'Cormorant' : 'serif';
  const bg = 'radial-gradient(ellipse at 50% 75%, #3a1d14 0%, #0f0e0c 72%)';
  const pill = (size: number) => link && (
    <div style={{ display: 'flex', padding: `${size * 0.6}px ${size * 1.2}px`, borderRadius: 80, background: '#f5ecdc', color: '#0f0e0c', fontSize: size, fontWeight: 600 }}>{link}</div>
  );
  const by = (size: number) => <div style={{ display: 'flex', fontSize: size, color: '#c9a24a' }}>by {BRAND.name}</div>;

  if (kind === 'story')
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: bg, color: '#f5ecdc', padding: 80 }}>
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 104, lineHeight: 1.05, textAlign: 'center', justifyContent: 'center' }}>{c.line}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} width={900} height={727} alt="" style={{ marginTop: 60, borderRadius: 8, border: '2px solid #c9a24a' }} />
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 64, lineHeight: 1.1, marginTop: 56, textAlign: 'center', color: '#e4c77a' }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 38, marginTop: 18, color: '#cfc4b2' }}>{c.opens}</div>
          <div style={{ display: 'flex', marginTop: 60 }}>{pill(link.length > 40 ? 28 : 32)}</div>
          <div style={{ display: 'flex', marginTop: 80 }}>{by(30)}</div>
        </div>
      ),
      { width: 1080, height: 1920, fonts },
    );

  if (kind === 'square')
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: bg, color: '#f5ecdc', padding: 56 }}>
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 72, lineHeight: 1.05, textAlign: 'center' }}>{c.line}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} width={700} height={565} alt="" style={{ marginTop: 34, borderRadius: 6, border: '2px solid #c9a24a' }} />
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 48, marginTop: 26, color: '#e4c77a' }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 24 }}>{pill(link.length > 40 ? 24 : 28)}</div>
          <div style={{ display: 'flex', marginTop: 30 }}>{by(24)}</div>
        </div>
      ),
      { width: 1080, height: 1080, fonts },
    );

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 56, background: bg, color: '#f5ecdc', padding: 56 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} width={560} height={452} alt="" style={{ borderRadius: 8, border: '2px solid #c9a24a' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: 480 }}>
          <div style={{ fontSize: 22, letterSpacing: 6, textTransform: 'uppercase', color: '#c9a24a' }}>{c.top}</div>
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 64, lineHeight: 1.1, marginTop: 14 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 28, marginTop: 20, color: '#cfc4b2' }}>{c.ogSub}</div>
          <div style={{ display: 'flex', marginTop: 34 }}>{by(22)}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
