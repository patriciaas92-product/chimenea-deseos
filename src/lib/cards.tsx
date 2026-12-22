import 'server-only';
import { ImageResponse } from 'next/og';
import { db } from './server';
import { miniSvg, svgDataUri } from './miniSvg';
import { BRAND, COLORS, WALLS, type Chimenea, type Wall } from './catalogo';

async function serif(text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export async function getChimenea(slug: string): Promise<Chimenea | null> {
  if (!/^[a-z0-9-]{4,40}$/.test(slug)) return null;
  const { data } = await db().rpc('ver_chimenea', { p_slug: slug });
  return (data as Chimenea) || null;
}

/** Imagen para compartir: 'og' (1200×630, vista previa de enlaces) o 'story' (1080×1920). */
export async function card(ch: Chimenea | null, kind: 'og' | 'story') {
  const name = ch?.owner_name ?? '';
  const wall: Wall = ch && WALLS.some((w) => w.id === ch.wall) ? ch.wall : 'madera';
  const img = svgDataUri(miniSvg(wall, (ch?.sobres ?? []).map((s) => COLORS[s.color]?.hex ?? '#EFE4CF')));
  const title = name ? `La chimenea de ${name}` : 'La chimenea de deseos';
  const line = 'Déjame un deseo para 2027';
  const font = await serif(title + 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789áéíóúüñÁÉÍÓÚÜÑ .,:;@¿?¡!-·()\'');
  const fonts = font ? [{ name: 'Cormorant', data: font, style: 'italic' as const, weight: 500 as const }] : [];
  const ff = font ? 'Cormorant' : 'serif';
  const story = kind === 'story';
  const W = story ? 1080 : 1200, H = story ? 1920 : 630;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: story ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: story ? 60 : 56, background: 'radial-gradient(ellipse at 50% 75%, #3a1d14 0%, #0f0e0c 72%)', color: '#f5ecdc', padding: story ? 80 : 56 }}>
        {story && <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: 104, lineHeight: 1.05, textAlign: 'center', justifyContent: 'center' }}>{line}</div>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} width={story ? 900 : 560} height={story ? 727 : 452} alt="" style={{ borderRadius: 8, border: '2px solid #c9a24a' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: story ? 'center' : 'flex-start', maxWidth: story ? 920 : 480 }}>
          {!story && <div style={{ fontSize: 22, letterSpacing: 6, textTransform: 'uppercase', color: '#c9a24a' }}>Feliz 2027</div>}
          <div style={{ display: 'flex', fontFamily: ff, fontStyle: 'italic', fontSize: story ? 64 : 64, lineHeight: 1.1, marginTop: story ? 0 : 14, textAlign: story ? 'center' : 'left', color: story ? '#e4c77a' : '#f5ecdc' }}>{title}</div>
          <div style={{ display: 'flex', fontSize: story ? 38 : 28, marginTop: 20, color: '#cfc4b2' }}>{story ? 'Se abre el 1 de enero' : 'Déjale un deseo en un sobre. Se abre el 1 de enero.'}</div>
          {story && <div style={{ display: 'flex', marginTop: 70, padding: '22px 44px', borderRadius: 60, background: '#f5ecdc', color: '#0f0e0c', fontSize: 34 }}>Pega aquí tu enlace</div>}
          <div style={{ display: 'flex', marginTop: story ? 90 : 34, fontSize: story ? 30 : 22, color: '#c9a24a' }}>by @{BRAND.instagram}</div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts },
  );
}
