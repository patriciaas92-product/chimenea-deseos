import 'server-only';
import { Document, Font, Link, Page, Text, View, renderToBuffer, StyleSheet } from '@react-pdf/renderer';
import { BRAND, WALLS, type Chimenea, type Sobre, type Wall } from './catalogo';
import { PdfEnvelope, PdfScene, type PdfFonts } from './pdfScene';
import type { Lang } from './i18n';

// PDF de recuerdo con todos los deseos, para descargar a partir del 1 de enero.

// Emojis como imágenes (Twemoji, versión fija). Si una no carga, ese emoji se omite y el PDF sale igual.
Font.registerEmojiSource({ format: 'png', url: 'https://raw.githubusercontent.com/jdecked/twemoji/v15.1.0/assets/72x72/' });

let fontsReady: Promise<{ cormorant: boolean; fraunces: boolean; inter: boolean }> | null = null;
async function googleFont(family: string, query: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${query}`)).text();
    const urls = [...css.matchAll(/font-style: (\w+);\s*font-weight: (\d+);[\s\S]*?src: url\((.+?)\) format\('truetype'\)/g)];
    if (!urls.length) return false;
    Font.register({ family, fonts: urls.map(([, style, weight, src]) => ({ src, fontStyle: style as 'normal' | 'italic', fontWeight: Number(weight) })) });
    return true;
  } catch {
    return false;
  }
}
function fonts() {
  fontsReady ??= (async () => {
    Font.registerHyphenationCallback((w) => [w]);
    // Cormorant para los textos; Fraunces e Inter son las letras de la guirnalda en la web.
    const [cormorant, fraunces, inter] = await Promise.all([
      googleFont('Cormorant', 'Cormorant+Garamond:ital,wght@0,500;0,600;1,500'),
      googleFont('Fraunces', 'Fraunces:wght@600'),
      googleFont('Inter', 'Inter:wght@700'),
    ]);
    return { cormorant, fraunces, inter };
  })();
  return fontsReady;
}

const C = { ink: '#0f0e0c', gold: '#c9a24a', gold2: '#e4c77a', cream: '#f5ecdc', paper: '#f6efe3', text: '#2b2119', brown: '#8a6a43', label: '#a07c3a' };

const T = {
  es: {
    date: '1 DE ENERO DE 2027',
    title: (n: string) => `Los deseos de ${n}`,
    para: 'para 2027',
    count: (w: number, p: number) => (w === 1 ? '1 deseo de alguien que te quiere' : (p === 1 ? `${w} deseos de 1 persona que te quiere` : `${w} deseos de ${p} personas que te quieren`)),
    grapes: 'Las 12 uvas',
    basket: 'De la cesta',
    grape: 'UVA',
    fromBasket: 'CESTA ·',
    happy: '¡Feliz 2027!',
    again: 'Enciende otra chimenea el año que viene en',
    empty: 'Este año la repisa se quedó vacía. El año que viene, más.',
  },
  en: {
    date: '1 JANUARY 2027',
    title: (n: string) => `${n}'s wishes`,
    para: 'for 2027',
    count: (w: number, p: number) => (w === 1 ? '1 wish from someone who loves you' : (p === 1 ? `${w} wishes from 1 person who loves you` : `${w} wishes from ${p} people who love you`)),
    grapes: 'The 12 grapes',
    basket: 'From the basket',
    grape: 'GRAPE',
    fromBasket: 'BASKET ·',
    happy: 'Happy 2027!',
    again: 'Light another fireplace next year at',
    empty: 'The mantel stayed empty this year. More next year.',
  },
};

function Wish({ s, label, serif, uid }: { s: Sobre; label: string; serif: string; uid: string }) {
  return (
    <View wrap={false} style={{ flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 0.7, borderBottomColor: '#e2d6c3' }}>
      <View style={{ width: 46, alignItems: 'center', paddingTop: 2 }}>
        <PdfEnvelope e={s} uid={uid} width={44} />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 7, letterSpacing: 1.6, color: C.label }}>{label}</Text>
        <Text style={{ fontFamily: serif, fontSize: 12.5, lineHeight: 1.45, color: C.text, marginTop: 4 }}>{s.msg}</Text>
        <Text style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 12.5, color: C.brown, textAlign: 'right', marginTop: 4 }}>— {s.from_name ?? ''}</Text>
      </View>
    </View>
  );
}

export async function deseosPdf(ch: Chimenea, lang: Lang, site: string) {
  const L = T[lang];
  const ok = await fonts();
  const serif = ok.cormorant ? 'Cormorant' : 'Times-Roman';
  const f: PdfFonts = { serif, display: ok.fraunces ? 'Fraunces' : serif, displayWeight: ok.fraunces ? 600 : 500, sans: ok.inter ? 'Inter' : 'Helvetica-Bold' };
  const wall: Wall = WALLS.some((w) => w.id === ch.wall) ? ch.wall : 'madera';
  const sobres = ch.sobres.filter((s) => s.msg);
  const shelf = sobres.slice(0, 12), basket = sobres.slice(12);
  const people = new Set(sobres.map((s) => (s.from_name ?? '').trim().toLowerCase())).size;
  const st = StyleSheet.create({
    page: { backgroundColor: C.paper, paddingTop: 44, paddingBottom: 54, paddingHorizontal: 50 },
    head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', borderBottomWidth: 1.2, borderBottomColor: C.gold, paddingBottom: 8, marginBottom: 4 },
    foot: { position: 'absolute', bottom: 26, left: 0, right: 0, textAlign: 'center', fontFamily: 'Helvetica', fontSize: 7.5, color: C.label },
  });
  const header = (title: string) => (
    <View style={st.head} fixed>
      <Text style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 18, color: C.text }}>{title}</Text>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 8, color: C.label }}>{L.title(ch.owner_name)} · 2027</Text>
    </View>
  );
  const footer = <Text style={st.foot} fixed render={({ pageNumber }) => `by ${BRAND.name} · ${pageNumber}`} />;
  const host = site.replace(/^https?:\/\//, '');

  const doc = (
    <Document title={L.title(ch.owner_name)} author={BRAND.name} language={lang}>
      <Page size="A4" style={{ backgroundColor: '#140d0b', padding: 0 }}>
        <View style={{ position: 'absolute', top: 18, left: 18, right: 18, bottom: 18, borderWidth: 0.8, borderColor: C.gold }} />
        <View style={{ position: 'absolute', top: 22, left: 22, right: 22, bottom: 22, borderWidth: 0.5, borderColor: '#5a4a2a' }} />
        <View style={{ alignItems: 'center', paddingTop: 70 }}>
          <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 8, letterSpacing: 2.6, color: C.gold }}>{L.date}</Text>
          <Text style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 38, color: C.cream, marginTop: 14, textAlign: 'center', paddingHorizontal: 40 }}>{L.title(ch.owner_name)}</Text>
          <Text style={{ fontFamily: serif, fontSize: 16, color: C.gold2, marginTop: 4 }}>{L.para}</Text>
          <View style={{ marginTop: 34, borderWidth: 1.2, borderColor: C.gold }}>
            <PdfScene wall={wall} sobres={sobres} lang={lang} f={f} width={400} />
          </View>
          <Text style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 17, color: '#efe6d6', marginTop: 26 }}>{sobres.length ? L.count(sobres.length, people) : L.empty}</Text>
        </View>
        <Text style={{ position: 'absolute', bottom: 44, left: 0, right: 0, textAlign: 'center', fontFamily: 'Helvetica', fontSize: 8.5, color: C.gold }}>by <Link src={`${site}/p?o=pdf`} style={{ color: C.gold, textDecoration: 'none' }}>{BRAND.name}</Link></Text>
      </Page>

      {shelf.length > 0 && (
        <Page size="A4" style={st.page}>
          {header(L.grapes)}
          {shelf.map((s, i) => <Wish key={s.id} s={s} uid={`g${i}`} serif={serif} label={`${L.grape} ${i + 1}`} />)}
          {!basket.length && <Closing />}
          {footer}
        </Page>
      )}
      {basket.length > 0 && (
        <Page size="A4" style={st.page}>
          {header(L.basket)}
          {basket.map((s, i) => <Wish key={s.id} s={s} uid={`b${i}`} serif={serif} label={`${L.fromBasket} ${i + 1}`} />)}
          <Closing />
          {footer}
        </Page>
      )}
    </Document>
  );

  function Closing() {
    return (
      <View wrap={false} style={{ alignItems: 'center', marginTop: 46 }}>
        <Text style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 30, color: C.text }}>{L.happy}</Text>
        <View style={{ width: 100, height: 0.8, backgroundColor: C.gold, marginTop: 10 }} />
        <Text style={{ fontFamily: serif, fontSize: 12.5, color: '#6a5643', marginTop: 12, textAlign: 'center' }}>{L.again} {host}</Text>
      </View>
    );
  }

  return renderToBuffer(doc);
}
