'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Scene, WallSwatch } from '@/components/Scene';
import { Share } from '@/components/Share';
import { Footer } from '@/components/Footer';
import { Honeypot } from '@/components/Honeypot';
import { Aviso, useTemporadaCerrada } from '@/components/Aviso';
import { trackOnce, canal, guardarCanal } from '@/lib/track';
import { Titulo, useLang } from '@/components/Lang';
import type { Key } from '@/lib/i18n';
import { WALLS, MAX_NAME, type Sobre, type Wall } from '@/lib/catalogo';

const DEMO: Sobre[] = [
  { id: 'd1', from_name: 'Lucía', size: 'grande', shape: 'rect', color: 'crema', finish: 'satinado', seal: 'estrella', seal_color: 'dorado' },
  { id: 'd2', from_name: 'Marta', size: 'pequeno', shape: 'cuadrado', color: 'terracota', finish: 'liso', seal: 'flor', seal_color: 'rojo' },
  { id: 'd3', from_name: 'Javi', size: 'grande', shape: 'rect', color: 'noche', finish: 'estampado', seal: 'ninguno', seal_color: 'dorado' },
  { id: 'd4', from_name: 'Ana', size: 'grande', shape: 'cuadrado', color: 'lavanda', finish: 'satinado', seal: 'corazon', seal_color: 'rojo' },
  { id: 'd5', from_name: 'Carmen', size: 'pequeno', shape: 'rect', color: 'mostaza', finish: 'estampado', seal: 'estrella', seal_color: 'verde' },
  { id: 'd6', from_name: 'Sergio', size: 'grande', shape: 'rect', color: 'salvia', finish: 'liso', seal: 'flor', seal_color: 'dorado' },
  { id: 'd7', from_name: 'Nuria', size: 'pequeno', shape: 'cuadrado', color: 'burdeos', finish: 'satinado', seal: 'corazon', seal_color: 'dorado' },
];

type Created = { slug: string; code: string; link: string; emailSent: boolean };

/** Si este navegador dejó antes un sobre: para medir el bucle viral (visitante que crea la suya). */
const dejoSobre = () => {
  try {
    return localStorage.getItem('sobre-dejado') === '1';
  } catch {
    return false;
  }
};

export function Home() {
  const [step, setStep] = useState<'portada' | 'crear' | 'listo'>('portada');
  const [name, setName] = useState('');
  const [wall, setWall] = useState<Wall>('madera');
  const [email, setEmail] = useState('');
  const [news, setNews] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<Created | null>(null);
  const { lang, t } = useLang();
  const apagada = useTemporadaCerrada();
  const [web, setWeb] = useState('');
  const t0 = useRef(0);
  const toquesPared = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);
  // «Crea la tuya» (tras dejar un sobre) entra directo al formulario con /?crear=1: sin pasar por la portada
  // ni contar como visita a ella, para que «portada → crear» mida solo a quien llega de fuera.
  const directo = useRef(false);
  useEffect(() => {
    guardarCanal(); // ?d=… también en la portada (p. ej. ?d=li en el post de LinkedIn), antes de contar la visita
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.get('crear') !== '1') return;
      directo.current = true;
      u.searchParams.delete('crear');
      window.history.replaceState(null, '', u.pathname + u.search + u.hash);
      trackOnce('crear-inicio', 'crear_inicio');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStep('crear');
    } catch {}
  }, []);
  useEffect(() => {
    if (apagada === null) return;
    if (apagada) trackOnce('apagada', 'apagada');
    else if (!directo.current) trackOnce('portada', 'portada');
  }, [apagada]);

  const crear = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError(t('errCrearDatos'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const res = await fetch('/api/crear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, wall, email, news, tz, lang, web, t0: t0.current, ms: Date.now() - t0.current, origen: dejoSobre() ? 'tras_sobre' : 'directo', canal: canal(), toques: toquesPared.current }),
      });
      if (res.status === 410) {
        window.location.reload(); // la temporada acaba de terminar: se enseña la portada de «hasta diciembre»
        return;
      }
      if (!res.ok) throw new Error();
      const data: Created = await res.json();
      try {
        localStorage.setItem('chimenea-code', data.code);
      } catch {}
      setCreated(data);
      setStep('listo');
      window.scrollTo({ top: 0 });
    } catch {
      setError(t('errCrear'));
    } finally {
      setBusy(false);
    }
  };

  if (apagada === true && step !== 'listo')
    return (
      <main className="hero">
        <div className="hero-scene"><Scene wall="madera" sobres={DEMO} /></div>
        <div className="hero-text">
          <div className="kicker">{t('apagadaKicker')}</div>
          <h1>{t('apagadaTitulo')}</h1>
          <p className="lead">{t('apagadaLead')}</p>
          <Aviso />
          <Link className="btn-ghost" href="/mi" style={{ marginTop: 22, width: '100%' }}>{t('apagadaYaTengo')}</Link>
          <Footer />
        </div>
      </main>
    );

  if (step === 'portada')
    return (
      <main className="hero">
        <div className="hero-scene"><Scene wall="madera" sobres={DEMO} /></div>
        <div className="hero-text">
          <div className="kicker">{t('heroKicker')}</div>
          <h1>{t('heroTitle1')}<br />{t('heroTitle2')}</h1>
          <p className="lead">{t('heroLead')}</p>
          <div className="hero-ctas">
            <button type="button" className="btn" onClick={() => { trackOnce('crear-inicio', 'crear_inicio'); setStep('crear'); }}>{t('crearMia')}</button>
            <Link className="btn-ghost" href="/mi">{t('yaTengo')}</Link>
          </div>
          <p className="help">{t('heroHelp')}</p>
          <Footer />
        </div>
      </main>
    );

  const displayName = name.trim() || t('tuNombreDefault');
  return (
    <main className="layout">
      <div className="stage">
        <Titulo name={displayName} />
        <Scene wall={wall} sobres={[]} />
      </div>
      <div className="panel">
        {step === 'crear' && (
          <form onSubmit={crear} noValidate>
            <Honeypot value={web} onChange={setWeb} />
            <button type="button" className="link-btn" onClick={() => setStep('portada')}>{t('volver')}</button>
            <div className="kicker" style={{ marginTop: 18 }}>{t('paso1')}</div>
            <h1 className="h1">{t('enciende')}</h1>
            <p className="lead">{t('enciendeLead')}</p>

            <label className="label" htmlFor="nombre">{t('tuNombre')}</label>
            <input id="nombre" className="input" value={name} maxLength={MAX_NAME} autoComplete="given-name" placeholder={t('nombrePh')} onChange={(e) => setName(e.target.value)} />

            <span className="label" id="pared-label">{t('pared')}</span>
            <div className="walls" role="group" aria-labelledby="pared-label">
              {WALLS.map((w) => (
                <button key={w.id} type="button" className="wall-btn" aria-pressed={wall === w.id} onClick={() => { toquesPared.current += 1; setWall(w.id); }}>
                  <WallSwatch wall={w.id} /> {t(`wall_${w.id}` as Key)}
                </button>
              ))}
            </div>
            <p className="help">{t('paredHelp')}</p>

            <label className="label" htmlFor="correo">{t('tuCorreo')}</label>
            <input id="correo" className="input" type="email" value={email} autoComplete="email" placeholder={t('correoPh')} onChange={(e) => setEmail(e.target.value)} />
            <p className="help">{t('correoHelp')} {t('correoIdioma')}</p>

            <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 20, fontSize: 14, lineHeight: 1.5, color: 'var(--muted)', cursor: 'pointer' }}>
              <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} style={{ width: 18, height: 18, margin: '2px 0 0', accentColor: '#c9a24a', flex: 'none' }} />
              <span>{t('news1')} <strong style={{ color: 'var(--beige)' }}>Patricia Álvarez</strong>. {t('news2')}</span>
            </label>

            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 26 }} disabled={busy}>{busy ? t('encendiendo') : t('encender')}</button>
            <p className="help" style={{ marginTop: 12 }}>
              {t('aceptas1')} <Link href="/privacidad">{t('aceptas2')}</Link> {t('aceptas3')}.
            </p>
            <Footer />
          </form>
        )}

        {step === 'listo' && created && (
          <div>
            <div className="kicker">{t('paso2')}</div>
            <h1 className="h1">{t('encendida')}</h1>
            <p className="lead">
              {created.emailSent ? <>{t('codigoEnviado')} <strong style={{ color: 'var(--beige)' }}>{email}</strong>. </> : null}
              {t('guardaloAqui')}
            </p>
            <div className="code-card">
              <div>
                <div className="help" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '.1em', fontSize: 11 }}>{t('tuCodigo')}</div>
                <div className="code">{created.code}</div>
              </div>
            </div>
            <p className="help">{t('codigoHelp')}</p>

            <span className="label">{t('comparteTu')}</span>
            <Share link={created.link} slug={created.slug} />

            <Link className="btn-ghost" href="/mi" style={{ marginTop: 24, width: '100%' }}>{t('verMia')}</Link>
            <Footer />
          </div>
        )}
      </div>
    </main>
  );
}
