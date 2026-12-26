'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/components/Lang';

// Se pide pulsar un botón (y no se cambia el código al abrir el enlace) para que
// los antivirus del correo que abren enlaces solos no gasten el enlace.
export function Recuperar() {
  const params = useSearchParams();
  const { t } = useLang();
  const [token, setToken] = useState('');
  const [state, setState] = useState<'listo' | 'creando' | 'hecho' | 'malo'>('listo');
  const [code, setCode] = useState('');

  // El enlace se lee una sola vez. Al quitarlo de la barra de direcciones, Next vuelve a avisar
  // con los parámetros ya vacíos: si se leyera otra vez, el enlace bueno parecería caducado.
  const leido = useRef(false);
  useEffect(() => {
    if (leido.current) return;
    leido.current = true;
    const tk = params.get('t') || '';
    setToken(tk);
    if (!tk) setState('malo');
    window.history.replaceState(null, '', '/mi/recuperar');
  }, [params]);

  const crear = async () => {
    setState('creando');
    const r = await fetch('/api/recuperar/confirmar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t: token }) }).catch(() => null);
    if (!r?.ok) return setState('malo');
    const d: { code: string } = await r.json();
    try {
      localStorage.setItem('chimenea-code', d.code);
    } catch {}
    setCode(d.code);
    setState('hecho');
  };

  return (
    <main className="center-card">
      <div className="card">
        <Link href="/" className="link-btn">{t('inicio')}</Link>
        <h1 className="h1" style={{ marginTop: 16 }}>{state === 'hecho' ? t('recListo') : t('recTitulo')}</h1>
        {state === 'malo' ? (
          <>
            <p className="lead">{t('recEnlaceMalo')}</p>
            <Link className="btn block" href="/mi" style={{ marginTop: 22 }}>{t('recPedirOtro')}</Link>
          </>
        ) : state === 'hecho' ? (
          <>
            <div className="code-card"><div className="code">{code}</div></div>
            <p className="help">{t('recGuarda')}</p>
            <Link className="btn block" href="/mi" style={{ marginTop: 22 }}>{t('verMia')}</Link>
          </>
        ) : (
          <>
            <p className="lead">{t('recLead')}</p>
            <button type="button" className="btn block" style={{ marginTop: 22 }} onClick={crear} disabled={state === 'creando'}>
              {state === 'creando' ? t('recCreando') : t('recBoton')}
            </button>
          </>
        )}
      </div>
    </main>
  );
}
