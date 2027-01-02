'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Footer } from '@/components/Footer';
import { Honeypot } from '@/components/Honeypot';
import { useLang } from '@/components/Lang';
import { MAX_NAME } from '@/lib/catalogo';
import type { Lang } from '@/lib/i18n';
import { HIZO, MAX_COMENTARIO, MOTIVOS, PASOS_DE, carasDe, type Cara, type Hizo, type Paso } from '@/lib/recorrido';

type Textos = {
  kicker: string; titulo: string; lead: string; hizoQ: string; hizo: Record<Hizo, string>;
  motivoQ: Record<Hizo, string>; motivo: Record<Hizo, Record<string, string>>;
  pasosQ: string; pasosLead: string; paso: Record<Paso, string>; cara: Record<Cara, string>;
  comentarioQ: string; comentarioPh: string; privado: string; politica: string; enviar: string; enviando: string;
  okTitulo: string; okLead: string; leer: string; inicio: string; limite: string;
};

const NO_ES = {
  apetecia: 'No me apetecía', quien: 'No sabía a quién enviarla', correo: 'No quería dar mi correo', tiempo: 'No tuve tiempo',
  entendi: 'No entendí qué era', tarde: 'Llegué tarde', otra: 'Otra cosa',
};
const NO_EN = {
  apetecia: "I didn't feel like it", quien: "I didn't know who to send it to", correo: "I didn't want to give my email", tiempo: "I didn't have time",
  entendi: "I didn't get what it was", tarde: 'I was too late', otra: 'Something else',
};

const TX: Record<Lang, Textos> = {
  es: {
    kicker: 'Un minuto · Anónimo',
    titulo: '¿Cómo fue tu chimenea?',
    lead: 'Cuéntaselo a Patricia Álvarez, que la ha hecho. Si no hiciste la tuya, tu respuesta le sirve igual.',
    hizoQ: '¿Hiciste tu chimenea?',
    hizo: {
      abri: 'Sí, y abrí mis sobres', sinabrir: 'Sí, pero aún no los he abierto', vacia: 'Sí, pero no me dejaron ninguno',
      empece: 'La empecé y no la terminé', no: 'No la hice',
    },
    motivoQ: { abri: '¿Qué sentiste al abrirlos?', sinabrir: '¿Qué ha pasado?', vacia: '¿Qué pasó?', empece: '¿Por qué no la terminaste?', no: '¿Por qué no?' },
    motivo: {
      abri: { ilusion: 'Ilusión', emocion: 'Emoción', risa: 'Risa', sorpresa: 'Sorpresa', mas: 'Me esperaba más' },
      sinabrir: { olvido: 'Se me olvidó', codigo: 'No encuentro mi código', correo: 'No vi el correo', pronto: 'Los abriré pronto', otra: 'Otra cosa' },
      vacia: { compartir: 'No llegué a compartirla', corte: 'Me dio corte pedirlo', nadie: 'La compartí y nadie dejó sobre', olvido: 'Se me olvidó', otra: 'Otra cosa' },
      empece: NO_ES, no: NO_ES,
    },
    pasosQ: 'El recorrido, paso a paso',
    pasosLead: '¿Qué te pareció cada pantalla? Sáltate las que no vieras.',
    paso: { portada: 'La portada', crear: 'Crear tu chimenea', compartir: 'Compartirla', sobre: 'Dejar un sobre', abrir: 'Abrir los sobres', pdf: 'El PDF de recuerdo' },
    cara: { bien: 'Me gustó', normal: 'Normal', lie: 'Me lié', deje: 'Aquí lo dejé' },
    comentarioQ: '¿Qué cambiarías?',
    comentarioPh: 'Lo que quieras, sin filtros…',
    privado: 'No guardamos tu correo ni a qué chimenea pertenece la respuesta.',
    politica: 'Política de privacidad',
    enviar: 'Enviar', enviando: 'Enviando…',
    okTitulo: '¡Gracias!',
    okLead: 'Patricia lo leerá con mucha ilusión.',
    leer: 'Leer mis deseos', inicio: 'Ir al inicio',
    limite: 'Ya han llegado varias respuestas desde esta conexión. Prueba mañana.',
  },
  en: {
    kicker: 'One minute · Anonymous',
    titulo: 'How was your fireplace?',
    lead: "Tell Patricia Álvarez, who made it. If you didn't make yours, your answer helps just as much.",
    hizoQ: 'Did you make your fireplace?',
    hizo: {
      abri: 'Yes, and I opened my envelopes', sinabrir: "Yes, but I haven't opened them yet", vacia: 'Yes, but nobody left me any',
      empece: "I started but didn't finish", no: "No, I didn't",
    },
    motivoQ: { abri: 'How did opening them feel?', sinabrir: 'What happened?', vacia: 'What happened?', empece: "Why didn't you finish it?", no: 'Why not?' },
    motivo: {
      abri: { ilusion: 'Joy', emocion: 'Moved', risa: 'Laughter', sorpresa: 'Surprise', mas: 'I expected more' },
      sinabrir: { olvido: 'I forgot', codigo: "I can't find my code", correo: "I didn't see the email", pronto: "I'll open them soon", otra: 'Something else' },
      vacia: { compartir: 'I never shared it', corte: 'I felt awkward asking', nadie: 'I shared it and nobody left one', olvido: 'I forgot', otra: 'Something else' },
      empece: NO_EN, no: NO_EN,
    },
    pasosQ: 'The journey, step by step',
    pasosLead: "What did you think of each screen? Skip any you didn't see.",
    paso: { portada: 'The home page', crear: 'Making your fireplace', compartir: 'Sharing it', sobre: 'Leaving an envelope', abrir: 'Opening the envelopes', pdf: 'The keepsake PDF' },
    cara: { bien: 'I liked it', normal: 'It was OK', lie: 'I got confused', deje: 'I stopped here' },
    comentarioQ: 'What would you change?',
    comentarioPh: 'Anything you like, no filter…',
    privado: "We don't store your email or which fireplace the answer belongs to.",
    politica: 'Privacy policy',
    enviar: 'Send', enviando: 'Sending…',
    okTitulo: 'Thank you!',
    okLead: 'Patricia will love reading it.',
    leer: 'Read my wishes', inicio: 'Go to the home page',
    limite: 'Several answers have already come from this connection. Try again tomorrow.',
  },
};

/** Encuesta del recorrido: una pregunta, las pantallas en orden y un comentario. */
export function Opina() {
  const { lang, t } = useLang();
  const tx = TX[lang];
  const [hizo, setHizo] = useState<Hizo | null>(null);
  const [motivo, setMotivo] = useState<string | null>(null);
  const [pasos, setPasos] = useState<Partial<Record<Paso, Cara>>>({});
  const [comentario, setComentario] = useState('');
  const [publicar, setPublicar] = useState(false);
  const [nombre, setNombre] = useState('');
  const [web, setWeb] = useState('');
  const [estado, setEstado] = useState<'' | 'enviando' | 'ok' | 'error' | 'limite'>('');
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);

  const elegirHizo = (h: Hizo) => {
    if (h === hizo) return;
    setHizo(h);
    setMotivo(null);
    setPasos({});
  };
  const marcar = (p: Paso, c: Cara) =>
    setPasos((x) => {
      const y = { ...x };
      if (y[p] === c) delete y[p];
      else y[p] = c;
      return y;
    });

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!hizo || estado === 'enviando') return;
    setEstado('enviando');
    const r = await fetch('/api/opina', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hizo, motivo, pasos, comentario, publicar, nombre, lang, web, t0: t0.current, ms: Date.now() - t0.current }),
    }).catch(() => null);
    setEstado(r?.ok ? 'ok' : r?.status === 429 ? 'limite' : 'error');
    if (r?.ok) window.scrollTo({ top: 0 });
  };

  if (estado === 'ok')
    return (
      <main className="center-card">
        <div className="card" role="status">
          <h1 className="h1" style={{ marginTop: 0 }}>{tx.okTitulo}</h1>
          <p className="lead">{tx.okLead}</p>
          <Link className="btn block" href={hizo === 'sinabrir' ? '/mi' : '/'} style={{ marginTop: 22 }}>{hizo === 'sinabrir' ? tx.leer : tx.inicio}</Link>
          <Footer />
        </div>
      </main>
    );

  return (
    <main className="center-card opina">
      <form className="card" onSubmit={enviar} noValidate>
        <Honeypot value={web} onChange={setWeb} />
        <div className="kicker">{tx.kicker}</div>
        <h1 className="h1">{tx.titulo}</h1>
        <p className="lead">{tx.lead}</p>

        <h2 className="label" id="op-hizo">{tx.hizoQ}</h2>
        <div className="opina-lista" role="group" aria-labelledby="op-hizo">
          {(Object.keys(HIZO) as Hizo[]).map((h) => (
            <button key={h} type="button" className="pill" aria-pressed={hizo === h} onClick={() => elegirHizo(h)}>{tx.hizo[h]}</button>
          ))}
        </div>

        {hizo && (
          <>
            <h2 className="label" id="op-motivo">{tx.motivoQ[hizo]}</h2>
            <div className="pills" role="group" aria-labelledby="op-motivo">
              {Object.keys(MOTIVOS[hizo]).map((m) => (
                <button key={m} type="button" className="pill" aria-pressed={motivo === m} onClick={() => setMotivo(motivo === m ? null : m)}>{tx.motivo[hizo][m]}</button>
              ))}
            </div>

            <h2 className="label">{tx.pasosQ}</h2>
            <p className="help">{tx.pasosLead}</p>
            <ol className="opina-pasos">
              {PASOS_DE[hizo].map((p, i) => (
                <li key={p}>
                  <Image src={`/opina/${p}-${lang}.webp`} alt="" width={104} height={150} unoptimized />
                  <div>
                    <h3 id={`op-${p}`}>{i + 1}. {tx.paso[p]}</h3>
                    <div className="pills" role="group" aria-labelledby={`op-${p}`}>
                      {carasDe(hizo).map((c) => (
                        <button key={c} type="button" className="pill" aria-pressed={pasos[p] === c} onClick={() => marcar(p, c)}>{tx.cara[c]}</button>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <label className="label" htmlFor="op-comentario">{tx.comentarioQ}</label>
            <textarea id="op-comentario" className="textarea" value={comentario} maxLength={MAX_COMENTARIO} placeholder={tx.comentarioPh} onChange={(e) => setComentario(e.target.value)} />
            {comentario.trim() && (
              <>
                <label className="opina-check">
                  <input type="checkbox" checked={publicar} onChange={(e) => setPublicar(e.target.checked)} />
                  <span>{t('opinionCheck')}</span>
                </label>
                {publicar && (
                  <>
                    <label className="label" htmlFor="op-nombre">{t('opinionNombre')}</label>
                    <input id="op-nombre" className="input" value={nombre} maxLength={MAX_NAME} autoComplete="given-name" onChange={(e) => setNombre(e.target.value)} />
                  </>
                )}
              </>
            )}

            {(estado === 'error' || estado === 'limite') && <p className="error" role="alert">{estado === 'limite' ? tx.limite : t('opinionErr')}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 24 }} disabled={estado === 'enviando'}>{estado === 'enviando' ? tx.enviando : tx.enviar}</button>
            <p className="help">{tx.privado} <Link href="/privacidad">{tx.politica}</Link></p>
          </>
        )}
        <Footer />
      </form>
    </main>
  );
}
