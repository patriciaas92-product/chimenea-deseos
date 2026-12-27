'use client';
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Scene } from '@/components/Scene';
import { Envelope } from '@/components/Envelope';
import { Footer } from '@/components/Footer';
import { Aviso, useTemporadaCerrada } from '@/components/Aviso';
import { trackOnce, guardarCanal, canal } from '@/lib/track';
import { Honeypot } from '@/components/Honeypot';
import { Titulo, useLang } from '@/components/Lang';
import type { Key } from '@/lib/i18n';
import { COLORS, SEAL_COLORS, SIZES, SHAPES, FINISHES, SEALS, MAX_MSG, MAX_NAME, MAX_SOBRES, type Chimenea, type Sobre, type ColorId, type SealColorId } from '@/lib/catalogo';

type Look = Pick<Sobre, 'size' | 'shape' | 'color' | 'finish' | 'seal' | 'seal_color'>;

export function Visit() {
  const { slug } = useParams<{ slug: string }>();
  const [ch, setCh] = useState<Chimenea | null>(null);
  const [missing, setMissing] = useState(false);
  const [look, setLook] = useState<Look>({ size: 'grande', shape: 'rect', color: 'rosa', finish: 'liso', seal: 'corazon', seal_color: 'rojo' });
  const [from, setFrom] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const { t } = useLang();
  const apagada = useTemporadaCerrada();
  const [web, setWeb] = useState('');
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);

  useEffect(() => {
    guardarCanal();
    fetch(`/api/chimenea/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((c: Chimenea) => {
        setCh(c);
        trackOnce(`visita-${slug}`, 'visita', c.open ? 'abierta' : c.sobres.length >= MAX_SOBRES ? 'llena' : 'cerrada');
      })
      .catch(() => setMissing(true));
  }, [slug]);

  const toques = useRef(0);
  const set = <K extends keyof Look>(k: K, v: Look[K]) => {
    toques.current += 1;
    setLook((l) => ({ ...l, [k]: v }));
  };

  const send = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!ch) return;
    if (!from.trim() || !msg.trim()) {
      setError(t('errSobreDatos'));
      return;
    }
    setBusy(true);
    setError('');
    const res = await fetch('/api/sobre', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, from, msg, ...look, web, t0: t0.current, ms: Date.now() - t0.current, canal: canal(), toques: toques.current }),
    }).catch(() => null);
    setBusy(false);
    if (!res || !res.ok) {
      const code = res ? (await res.json().catch(() => ({}))).error : '';
      setError(code === 'cerrada' ? t('errCerrada') : code === 'llena' ? t('errLlena') : res?.status === 429 ? t('errLimite') : t('errSobre'));
      return;
    }
    const { id } = await res.json();
    setCh({ ...ch, sobres: [...ch.sobres, { id, from_name: from.trim(), ...look }] });
    setSent(id);
    try {
      localStorage.setItem('sobre-dejado', '1');
    } catch {}
    setMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (missing)
    return (
      <main className="center-card">
        <div className="card">
          <h1 className="h1">{t('noEncontrada')}</h1>
          <p className="lead">{t('noEncontradaLead')}</p>
          <Link className="btn block" href="/" style={{ marginTop: 22 }}>{t('crearMia')}</Link>
        </div>
      </main>
    );

  const n = ch?.sobres.length ?? 0;
  return (
    <main className="layout">
      <div className="stage">
        {ch && <Titulo name={ch.owner_name} />}
        {ch && <Scene wall={ch.wall} sobres={ch.sobres} landedId={sent} />}
      </div>
      <div className="panel">
        {!ch ? (
          <p className="lead">{t('encendiendo')}</p>
        ) : !ch.open && n >= MAX_SOBRES && !sent ? (
          <div>
            <h1 className="h1">{t('llenaTitulo')}</h1>
            <p className="lead">{t('llenaLead', { name: ch.owner_name })}</p>
            <Link className="btn block" href="/" style={{ marginTop: 22 }}>{t('crearMia')}</Link>
            <Footer />
          </div>
        ) : ch.open ? (
          <div>
            <h1 className="h1">{t('yaAbiertaTitulo')}</h1>
            {apagada ? (
              <>
                <p className="lead">{t('yaAbiertaLead2', { name: ch.owner_name })}</p>
                <Aviso slug={ch.slug} />
              </>
            ) : (
              <>
                <p className="lead">{t('yaAbiertaLead', { name: ch.owner_name })}</p>
                <Link className="btn block" href="/" style={{ marginTop: 22 }}>{t('crearMia')}</Link>
              </>
            )}
            <Footer />
          </div>
        ) : sent ? (
          <div role="status">
            <div className="kicker">{t('graciasKicker')}</div>
            <h1 className="h1">{t('graciasTitulo', { name: from.trim() })}</h1>
            <p className="lead">{t('graciasLead', { name: ch.owner_name })}</p>
            <div className="preview" aria-hidden="true"><Envelope e={look} scale={1.4} /></div>
            <p className="lead" style={{ marginTop: 18 }}>{t('graciasTuya')}</p>
            <Link className="btn block" href="/?crear=1" style={{ marginTop: 14 }}>{t('creaLaTuya')}</Link>
            <button type="button" className="btn-ghost" style={{ width: '100%', marginTop: 10 }} onClick={() => setSent(null)}>{t('otroSobre')}</button>
            <Footer />
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <Honeypot value={web} onChange={setWeb} />
            <div className="kicker">{n >= 12 ? t('uvasCompletas', { n }) : t('nDe12', { n })}</div>
            <h1 className="h1">{t('dejaTuDeseo', { name: ch.owner_name })}</h1>
            <p className="lead">{t('eligeSobre', { name: ch.owner_name })}</p>

            <div className="preview" aria-hidden="true"><Envelope e={look} scale={1.7} /></div>

            <Pills label={t('tamano')} group="size" list={SIZES} value={look.size} onPick={(v) => set('size', v)} />
            <Pills label={t('forma')} group="shape" list={SHAPES} value={look.shape} onPick={(v) => set('shape', v)} />
            <span className="label" id="color-l">{t('color')}</span>
            <div className="swatches" role="group" aria-labelledby="color-l">
              {(Object.keys(COLORS) as ColorId[]).map((k) => (
                <button key={k} type="button" className="swatch" style={{ background: COLORS[k].hex }} aria-pressed={look.color === k} aria-label={t(`color_${k}` as Key)} title={t(`color_${k}` as Key)} onClick={() => set('color', k)} />
              ))}
            </div>
            <Pills label={t('acabado')} group="finish" list={FINISHES} value={look.finish} onPick={(v) => set('finish', v)} />
            <Pills label={t('lacre')} group="seal" list={SEALS} value={look.seal} onPick={(v) => set('seal', v)} />
            {look.seal !== 'ninguno' && (
              <div className="swatches" role="group" aria-label={t('colorLacre')}>
                {(Object.keys(SEAL_COLORS) as SealColorId[]).map((k) => (
                  <button key={k} type="button" className="swatch" style={{ background: SEAL_COLORS[k].hex }} aria-pressed={look.seal_color === k} aria-label={t(`seal_color_${k}` as Key)} title={t(`seal_color_${k}` as Key)} onClick={() => set('seal_color', k)} />
                ))}
              </div>
            )}

            <label className="label" htmlFor="de">{t('tuNombre')}</label>
            <input id="de" className="input" value={from} maxLength={MAX_NAME} placeholder={t('comoTeConoce', { name: ch.owner_name })} onChange={(e) => setFrom(e.target.value)} />

            <label className="label" htmlFor="deseo">{t('tuDeseo')}</label>
            <textarea id="deseo" className="textarea" value={msg} maxLength={MAX_MSG} placeholder={t('deseoPh')} onChange={(e) => { if (!msg) trackOnce(`sobre-inicio-${slug}`, 'sobre_inicio'); setMsg(e.target.value.slice(0, MAX_MSG)); }} aria-describedby="deseo-n" />
            <div id="deseo-n" className={`counter ${msg.length > 450 ? 'near' : ''}`}>{msg.length}/{MAX_MSG}</div>

            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 20 }} disabled={busy}>{busy ? t('dejando') : t('dejar')}</button>
            <p className="help" style={{ marginTop: 12 }}>
              {t('aceptasSobre1')} <Link href="/privacidad">{t('aceptas2')}</Link> {t('aceptas3')}.
            </p>
            <p className="help">{t('soloLeera', { name: ch.owner_name })}</p>
            <Footer />
          </form>
        )}
      </div>

    </main>
  );
}

function Pills<T extends string>({ label, group, list, value, onPick }: { label: string; group: string; list: readonly { id: T; label: string }[]; value: T; onPick: (v: T) => void }) {
  const { t } = useLang();
  return (
    <>
      <span className="label">{label}</span>
      <div className="pills" role="group" aria-label={label}>
        {list.map((o) => (
          <button key={o.id} type="button" className="pill" aria-pressed={value === o.id} onClick={() => onPick(o.id)}>{t(`${group}_${o.id}` as Key)}</button>
        ))}
      </div>
    </>
  );
}
