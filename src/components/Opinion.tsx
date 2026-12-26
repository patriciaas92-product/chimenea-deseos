'use client';
import { useEffect, useRef, useState } from 'react';
import { Honeypot } from '@/components/Honeypot';
import { useLang } from '@/components/Lang';

/** «¿Te ha gustado?»: opinión para Patricia, con casilla aparte para poder publicarla con nombre. */
export function Opinion({ nombre }: { nombre: string }) {
  const { lang, t } = useLang();
  const [texto, setTexto] = useState('');
  const [name, setName] = useState(nombre);
  const [publicar, setPublicar] = useState(false);
  const [web, setWeb] = useState('');
  const [estado, setEstado] = useState<'' | 'enviando' | 'ok' | 'error'>('');
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!texto.trim()) return;
    setEstado('enviando');
    const r = await fetch('/api/opinion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto, nombre: name, publicar, lang, web, t0: t0.current, ms: Date.now() - t0.current }),
    }).catch(() => null);
    setEstado(r?.ok ? 'ok' : 'error');
  };

  if (estado === 'ok') return <div className="opinion"><p className="lead" role="status" style={{ color: 'var(--beige)' }}>{t('opinionOk')}</p></div>;
  return (
    <form className="opinion" onSubmit={enviar} noValidate>
      <Honeypot value={web} onChange={setWeb} />
      <h2 className="opinion-h">{t('opinionTitulo')}</h2>
      <p className="help" style={{ marginTop: 4 }}>{t('opinionLead')}</p>
      <textarea className="textarea" value={texto} maxLength={500} placeholder={t('opinionPh')} onChange={(e) => setTexto(e.target.value.slice(0, 500))} aria-label={t('opinionTitulo')} />
      <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 14, fontSize: 14, lineHeight: 1.5, color: 'var(--muted)', cursor: 'pointer' }}>
        <input type="checkbox" checked={publicar} onChange={(e) => setPublicar(e.target.checked)} style={{ width: 18, height: 18, margin: '2px 0 0', accentColor: '#c9a24a', flex: 'none' }} />
        <span>{t('opinionCheck')}</span>
      </label>
      {publicar && (
        <>
          <label className="label" htmlFor="op-nombre">{t('opinionNombre')}</label>
          <input id="op-nombre" className="input" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} />
        </>
      )}
      {estado === 'error' && <p className="error" role="alert">{t('opinionErr')}</p>}
      <button type="submit" className="btn-ghost" style={{ marginTop: 18, width: '100%' }} disabled={estado === 'enviando' || !texto.trim()}>{t('opinionBtn')}</button>
    </form>
  );
}
