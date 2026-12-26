'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Scene, WallSwatch } from '@/components/Scene';
import { Envelope } from '@/components/Envelope';
import { Share } from '@/components/Share';
import { Footer } from '@/components/Footer';
import { Titulo, useLang } from '@/components/Lang';
import { MAX_SOBRES, WALLS, type Chimenea, type Sobre, type Wall } from '@/lib/catalogo';
import type { Key } from '@/lib/i18n';
import { track, trackOnce } from '@/lib/track';
import { Opinion } from '@/components/Opinion';

const KEY = 'chimenea-code';

function useCountdown(target?: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target) return null;
  const ms = Math.max(0, new Date(target).getTime() - now);
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4), s = Math.floor((ms % 6e4) / 1e3);
  return { ms, text: d > 0 ? `${d} d ${h} h ${m} min` : `${h} h ${m} min ${s} s` };
}

export function Mine() {
  const params = useSearchParams();
  const [code, setCode] = useState('');
  const [ch, setCh] = useState<Chimenea | null>(null);
  const [state, setState] = useState<'cargando' | 'login' | 'lista'>('cargando');
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [resent, setResent] = useState(false);
  const [opened, setOpened] = useState<string[]>([]);
  const [reading, setReading] = useState<Sobre | null>(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const { lang, t } = useLang();

  const load = useCallback(async (c: string, silent = false, keep = false) => {
    const res = await fetch('/api/mi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: c }) }).catch(() => null);
    if (!res || !res.ok) {
      // Recarga de medianoche: si falla (límite, red), seguimos en la chimenea y se reintenta.
      if (keep) return;
      if (!silent) setError(res?.status === 429 ? 'limite' : 'codigo');
      setState('login');
      return;
    }
    const data: Chimenea = await res.json();
    try {
      localStorage.setItem(KEY, c);
      const o = JSON.parse(localStorage.getItem(`leidos-${data.slug}`) || '[]');
      if (Array.isArray(o)) setOpened(o);
    } catch {}
    setCh(data);
    trackOnce(`mi-${data.slug}-${data.open ? 'a' : 'c'}`, 'mi_entra', data.open ? 'abierta' : 'cerrada');
    setState('lista');
    setError('');
  }, []);

  useEffect(() => {
    // El enlace del correo lleva el código tras «#», que el navegador no envía al servidor (no queda en registros).
    // Botones de los correos: ?o=bienvenida|aviso, para saber si el correo hace volver (sin saber quién).
    const o = new URLSearchParams(window.location.search).get('o');
    if (o === 'bienvenida' || o === 'aviso' || o === 'recordatorio') {
      try {
        if (!sessionStorage.getItem(`o-${o}`)) {
          sessionStorage.setItem(`o-${o}`, '1');
          track('desde_correo', o);
        }
      } catch {}
      window.history.replaceState(null, '', '/mi' + window.location.hash);
    }
    const fromHash = new URLSearchParams(window.location.hash.slice(1)).get('c');
    const fromUrl = fromHash || params.get('c');
    const c = fromUrl || (typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : '') || '';
    // El código no se queda en la barra de direcciones ni en el historial.
    if (fromUrl) window.history.replaceState(null, '', '/mi');
    if (c) {
      setCode(c);
      load(c, !fromUrl);
    } else setState('login');
  }, [params, load]);

  const cd = useCountdown(ch?.unlock_at);
  // Al llegar las 00:00 con la página abierta, recarga para recibir los mensajes.
  // Como mucho cada 10 s: si el reloj del móvil va adelantado, no se agota el límite de intentos.
  const lastTry = useRef(0);
  useEffect(() => {
    if (!ch || ch.open || !cd || cd.ms > 0) return;
    if (Date.now() - lastTry.current < 10_000) return;
    lastTry.current = Date.now();
    load(code, true, true);
  }, [ch, cd, code, load]);

  const markRead = (s: Sobre) => {
    if (!ch) return;
    const next = opened.includes(s.id) ? opened : [...opened, s.id];
    setOpened(next);
    try {
      localStorage.setItem(`leidos-${ch.slug}`, JSON.stringify(next));
    } catch {}
    if (next.length >= ch.sobres.length && ch.sobres.length > 0) trackOnce(`todos-${ch.slug}`, 'leidos_todos');
  };

  const cambiarPared = async (w: Wall) => {
    if (!ch || w === ch.wall) return;
    const prev = ch.wall;
    setCh({ ...ch, wall: w });
    const r = await fetch('/api/pared', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, wall: w }) }).catch(() => null);
    if (!r?.ok) setCh((c) => (c ? { ...c, wall: prev } : c));
  };

  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfErr, setPdfErr] = useState(false);
  const descargarPdf = async () => {
    setPdfBusy(true);
    setPdfErr(false);
    try {
      const r = await fetch('/api/pdf', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, lang }) });
      if (!r.ok) throw new Error();
      const blob = await r.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = t('pdfArchivo');
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch {
      setPdfErr(true);
    } finally {
      setPdfBusy(false);
    }
  };

  const salir = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    window.history.replaceState(null, '', '/mi');
    setCh(null);
    setCode('');
    setError('');
    setState('login');
  };

  const pick = (s: Sobre) => {
    if (!ch?.open) return;
    markRead(s);
    setReading(s);
  };

  if (state === 'cargando') return <main className="center-card"><p className="lead">{t('buscando')}</p></main>;

  if (state === 'login' || !ch)
    return (
      <main className="center-card">
        <div className="card">
          <Link href="/" className="link-btn">{t('inicio')}</Link>
          <h1 className="h1" style={{ marginTop: 16 }}>{t('vuelve')}</h1>
          <form onSubmit={(e) => { e.preventDefault(); load(code.trim().toUpperCase()); }}>
            <label className="label" htmlFor="code">{t('tuCodigo')}</label>
            <input id="code" className="input" value={code} onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 9))} placeholder="ABCD-2345" autoComplete="off" style={{ font: '600 22px var(--display)', letterSpacing: '.12em', color: 'var(--gold-2)' }} />
            {error && <p className="error" role="alert">{error === 'limite' ? t('errLimite') : t('errCodigo')}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 22 }}>{t('entrar')}</button>
          </form>
          <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid rgba(201,162,74,0.25)' }}>
            <div style={{ fontSize: 15 }}>{t('perdido')}</div>
            <p className="help">{t('perdidoHelp')}</p>
            <form style={{ display: 'flex', gap: 10, marginTop: 6 }} onSubmit={async (e) => {
              e.preventDefault();
              const r = await fetch('/api/recuperar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, lang }) }).catch(() => null);
              if (r?.ok) setResent(true);
            }}>
              <input type="email" className="input" aria-label={t('tuCorreo')} placeholder={t('correoPh')} value={email} onChange={(e) => { setEmail(e.target.value); setResent(false); }} style={{ flex: 1, marginTop: 0 }} />
              <button type="submit" className="btn-ghost">{resent ? t('enviado') : t('enviar')}</button>
            </form>
            {resent && <p className="help" role="status">{t('enviadoHelp')}</p>}
          </div>
        </div>
      </main>
    );

  const shelf = ch.sobres.slice(0, 12), basket = ch.sobres.slice(12);
  const n = ch.sobres.length;
  const shelfDone = shelf.every((s) => opened.includes(s.id));
  const nextShelf = shelf.find((s) => !opened.includes(s.id));
  const nextBasket = basket.find((s) => !opened.includes(s.id));
  const link = `${window.location.origin}/c/${ch.slug}`;
  const readCount = ch.sobres.filter((s) => opened.includes(s.id)).length;

  const nextAfter = (s: Sobre | null) => {
    const order = [...shelf, ...(basketOpen || shelfDone ? basket : [])];
    return order.find((x) => !opened.includes(x.id) && x.id !== s?.id) || null;
  };

  return (
    <main className="layout">
      <div className="stage">
        <Titulo name={ch.owner_name} />
        <Scene
          wall={ch.wall}
          sobres={ch.sobres}
          opened={opened}
          waiting={ch.open}
          onPick={ch.open ? pick : undefined}
          onBasket={ch.open && basket.length ? () => { setBasketOpen(true); if (nextBasket) pick(nextBasket); } : undefined}
          basketGlow={ch.open && shelfDone && !!nextBasket}
        />
      </div>
      <div className="panel">
        {!ch.open ? (
          <div>
            <div className="kicker">{t('tuChimenea')}</div>
            <h1 className="h1">{n === 0 ? t('sinSobres') : n >= 12 ? t('uvasN', { n }) : t('nDe12', { n })}</h1>
            <div className="grapes" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} className={`grape ${i < n ? 'on' : ''}`} />)}</div>
            {n > 12 && <p className="help">{n >= MAX_SOBRES ? t('llenaMia') : t('enCesta')}</p>}
            <p className="lead" style={{ marginTop: 18 }}>{t('seAbrenEn')} <strong style={{ color: 'var(--gold-2)' }}>{cd?.text}</strong>{t('seAbrenCuando')}</p>
            <span className="label">{t('masSobres')}</span>
            <Share link={link} slug={ch.slug} />
            <span className="label" id="pared-mi" style={{ marginTop: 32 }}>{t('pared')}</span>
            <div className="walls" role="group" aria-labelledby="pared-mi">
              {WALLS.map((w) => (
                <button key={w.id} type="button" className="wall-btn" aria-pressed={ch.wall === w.id} onClick={() => cambiarPared(w.id)}>
                  <WallSwatch wall={w.id} /> {t(`wall_${w.id}` as Key)}
                </button>
              ))}
            </div>
            <div style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid var(--line)' }}><button type="button" className="link-btn" onClick={salir}>{t('salir')}</button></div>
            <Footer />
          </div>
        ) : (
          <div>
            <div className="kicker">{t('unoEnero')}</div>
            <h1 className="h1">{t('felizNombre', { name: ch.owner_name })}</h1>
            {n === 0 ? (
              <p className="lead">{t('repisaVacia')}</p>
            ) : (
              <>
                <p className="lead">{readCount === n ? t('todosLeidos') : t('leidosN', { r: readCount, n })}</p>
                <div className="grapes" aria-hidden="true">{shelf.map((s) => <span key={s.id} className={`grape ${opened.includes(s.id) ? 'on' : ''}`} />)}</div>
                {nextShelf && <button type="button" className="btn block" style={{ marginTop: 20 }} onClick={() => pick(nextShelf)}>{readCount === 0 ? t('empezar') : t('siguienteUva')}</button>}
                {!nextShelf && nextBasket && <button type="button" className="btn block" style={{ marginTop: 20 }} onClick={() => { setBasketOpen(true); pick(nextBasket); }}>{t('abrirCesta')}</button>}
                {readCount > 0 && (
                  <>
                    <span className="label">{t('deseosLeidos')}</span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0' }}>
                      {ch.sobres.filter((s) => opened.includes(s.id)).map((s) => (
                        <li key={s.id}><button type="button" className="link-btn" style={{ padding: '8px 0', textDecoration: 'none', color: 'var(--beige)' }} onClick={() => setReading(s)}>✉ {s.from_name}</button></li>
                      ))}
                    </ul>
                  </>
                )}
                {readCount === n ? (
                  <>
                    <button type="button" className="btn block" style={{ marginTop: 26 }} onClick={descargarPdf} disabled={pdfBusy}>{pdfBusy ? t('pdfCreando') : t('pdf')}</button>
                    <p className="help">{t('pdfNota')}</p>
                  </>
                ) : (
                  <div style={{ marginTop: 18 }}><button type="button" className="link-btn" onClick={descargarPdf} disabled={pdfBusy}>{pdfBusy ? t('pdfCreando') : t('pdfPeque')}</button></div>
                )}
                {pdfErr && <p className="error" role="alert">{t('pdfError')}</p>}
                {readCount > 0 && <Opinion nombre={ch.owner_name} />}
              </>
            )}
            <div style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid var(--line)' }}><button type="button" className="link-btn" onClick={salir}>{t('salir')}</button></div>
            <Footer />
          </div>
        )}
      </div>

      {reading && (
        <Letter
          s={reading}
          kicker={shelf.includes(reading) ? t('uvaNdeM', { i: shelf.indexOf(reading) + 1, n: shelf.length }) : t('cestaNdeM', { i: basket.indexOf(reading) + 1, n: basket.length })}
          next={nextAfter(reading)}
          nextLabel={(() => { const nx = nextAfter(reading); return nx && basket.includes(nx) ? t('sacarCesta') : t('sigUva'); })()}
          onNext={(s) => { setBasketOpen(true); markRead(s); setReading(s); }}
          onClose={() => setReading(null)}
        />
      )}
    </main>
  );
}

function Letter({ s, kicker, next, nextLabel, onNext, onClose }: { s: Sobre; kicker: string; next: Sobre | null; nextLabel: string; onNext: (s: Sobre) => void; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const len = s.msg?.length ?? 0;
  const { t } = useLang();
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="carta-t" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label={t('cerrar')} onClick={onClose} autoFocus>×</button>
        <div className="kicker">{kicker}</div>
        <h2 id="carta-t" style={{ margin: '8px 0 0', font: '500 28px var(--serif)', color: 'var(--cream)' }}>{t('deseoDe', { name: s.from_name ?? '' })}</h2>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}><Envelope e={s} open scale={0.9} /></div>
        <div className={`letter ${len > 380 ? 'xlong' : len > 150 ? 'long' : ''}`} key={s.id}>
          <p>{s.msg}</p>
          <div className="sign">— {s.from_name}</div>
        </div>
        {next && <button type="button" className="btn" style={{ marginTop: 22 }} onClick={() => onNext(next)}>{nextLabel}</button>}
      </div>
    </div>
  );
}
