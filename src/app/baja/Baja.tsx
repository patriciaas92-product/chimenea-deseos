'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLang } from '@/components/Lang';
import { BRAND } from '@/lib/catalogo';

const TXT = {
  es: {
    title: 'Darme de baja',
    lead: 'Dejarás de recibir noticias de los próximos proyectos de Patricia Álvarez. Tu chimenea no cambia.',
    btn: 'Confirmar la baja',
    ok: 'Listo, ya no te escribiremos. Hemos borrado tu correo de la lista.',
    bad: 'Este enlace no es válido o ya se usó. Si sigues recibiendo correos, escribe a',
    err: 'Algo ha fallado. Prueba otra vez en un momento.',
    home: '← Inicio',
  },
  en: {
    title: 'Unsubscribe',
    lead: "You'll stop hearing about upcoming projects by Patricia Álvarez. Your fireplace stays the same.",
    btn: 'Confirm',
    ok: "Done, we won't write to you again. Your email has been removed from the list.",
    bad: 'This link is not valid or was already used. If you still get emails, write to',
    err: 'Something went wrong. Please try again in a moment.',
    home: '← Home',
  },
};

export function Baja() {
  const { lang } = useLang();
  const L = TXT[lang];
  const t = useSearchParams().get('t') || '';
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'bad' | 'err'>('idle');

  async function confirmar() {
    setState('busy');
    try {
      const r = await fetch('/api/baja', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t }) });
      const j = await r.json().catch(() => ({}));
      setState(r.ok ? (j.ok ? 'ok' : 'bad') : r.status === 400 ? 'bad' : 'err');
    } catch {
      setState('err');
    }
  }

  return (
    <main className="center-card">
      <div className="card" style={{ width: 'min(520px, 100%)' }}>
        <Link href="/" className="link-btn">{L.home}</Link>
        <h1 className="h1" style={{ marginTop: 16 }}>{L.title}</h1>
        {state === 'ok' ? <p className="lead">{L.ok}</p>
          : state === 'bad' ? <p className="lead">{L.bad} <a href={`mailto:${BRAND.contact}`}>{BRAND.contact}</a>.</p>
          : <>
              <p className="lead">{L.lead}</p>
              {state === 'err' && <p className="error" role="alert">{L.err}</p>}
              <button className="btn" onClick={confirmar} disabled={!t || state === 'busy'}>{L.btn}</button>
            </>}
      </div>
    </main>
  );
}
