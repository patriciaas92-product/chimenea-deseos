// PDF de recuerdo con las 6 paredes y todas las combinaciones de sobre (F08-CA14, D29). Genera los PDF en /tmp/pdf-paredes/ para revisarlos a ojo.
// Uso: mkdir -p /tmp/pdf-paredes y npx tsx con un tsconfig que mapee "server-only" a un módulo vacío (ver README).
import { writeFileSync } from 'fs';
import { deseosPdf } from '../../src/lib/pdf';
import type { Chimenea } from '../../src/lib/catalogo';
import type { Lang } from '../../src/lib/i18n';
const walls = ['madera','ladrillo','vichy','rayas','universo','fiesta'] as const;
const colors = ['crema','rosa','terracota','burdeos','mostaza','salvia','noche','lavanda'];
const seals = ['corazon','estrella','flor','ninguno'];
const sc = ['rojo','dorado','verde'];
(async () => {
  for (const [wi, wall] of walls.entries()) {
    const n = wi === 0 ? 14 : 12;
    const sobres = Array.from({ length: n }, (_, i) => ({
      id: `s${i}`, from_name: `Amiga ${i + 1}`, msg: i === 2 ? 'Que este año te traiga calma, viajes y muchas risas 🎉✨ '.repeat(5).slice(0, 300) : `Deseo número ${i + 1} para ti 🍇`,
      size: i % 3 === 0 ? 'pequeno' : 'grande', shape: i % 2 ? 'cuadrado' : 'rect', color: colors[(i + wi) % 8],
      finish: ['liso', 'estampado', 'satinado'][i % 3], seal: seals[i % 4], seal_color: sc[i % 3], created_at: '2026-12-26',
    }));
    const ch = { slug: 'x', owner_name: 'Lucía', wall, sobres, tz: 'Europe/Madrid' } as unknown as Chimenea;
    const langs: Lang[] = wi === 0 ? ['es', 'en'] : ['es'];
    for (const lang of langs) {
      const buf = await deseosPdf(ch, lang, 'https://chimeneadedeseos.app');
      writeFileSync(`/tmp/pdf-paredes/${wall}-${lang}.pdf`, buf);
      console.log(wall, lang, buf.length);
    }
  }
})().catch((e) => { console.error(e); process.exit(1); });
