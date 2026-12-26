'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Honeypot } from '@/components/Honeypot';
import { useLang } from '@/components/Lang';
import { temporadaCerrada } from '@/lib/catalogo';

/** Para ver la pantalla de después del 1 de enero antes de tiempo: ?vista=2027. Solo cambia lo que se ve. */
export function useTemporadaCerrada() {
  // null mientras no se sabe (primer render, antes de mirar la hora del navegador).
  const [cerrada, setCerrada] = useState<boolean | null>(null);
  useEffect(() => {
    const vista = new URLSearchParams(window.location.search).get('vista') === '2027';
    setCerrada(vista || temporadaCerrada());
  }, []);
  return cerrada;
}

/** Formulario «Avísame» para la chimenea del año que viene. */
export function Aviso({ slug }: { slug?: string }) {
  const { lang, t } = useLang();
  const [email, setEmail] = useState('');
  const [web, setWeb] = useState('');
  const [estado, setEstado] = useState<'' | 'enviando' | 'ok' | 'error'>('');
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setEstado('error');
    setEstado('enviando');
    try {
      const res = await fetch('/api/avisame', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang, slug, web, t0: t0.current, ms: Date.now() - t0.current }),
      });
      setEstado(res.ok ? 'ok' : 'error');
    } catch {
      setEstado('error');
    }
  };

  if (estado === 'ok') return <p className="lead aviso-ok" role="status">{t('avisoOk')}</p>;
  return (
    <form className="aviso" onSubmit={enviar} noValidate>
      <Honeypot value={web} onChange={setWeb} />
      <label className="label" htmlFor="aviso-correo">{t('tuCorreo')}</label>
      <div className="aviso-row">
        <input id="aviso-correo" className="input" type="email" value={email} autoComplete="email" placeholder={t('correoPh')} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" className="btn" disabled={estado === 'enviando'}>{estado === 'enviando' ? t('avisoEnviando') : t('avisoBtn')}</button>
      </div>
      {estado === 'error' && <p className="error" role="alert">{t('avisoErr')}</p>}
      <p className="help">
        {t('avisoNota1')} <Link href="/privacidad">{t('aceptas2')}</Link> {t('avisoNota2')}
      </p>
    </form>
  );
}
