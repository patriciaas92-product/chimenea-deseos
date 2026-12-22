'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Scene, WallSwatch } from '@/components/Scene';
import { Share } from '@/components/Share';
import { Footer } from '@/components/Footer';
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

export function Home() {
  const [step, setStep] = useState<'portada' | 'crear' | 'listo'>('portada');
  const [name, setName] = useState('');
  const [wall, setWall] = useState<Wall>('madera');
  const [email, setEmail] = useState('');
  const [news, setNews] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<Created | null>(null);

  const crear = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError('Escribe tu nombre y un correo válido para seguir.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const res = await fetch('/api/crear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, wall, email, news, tz }),
      });
      if (!res.ok) throw new Error();
      const data: Created = await res.json();
      try {
        localStorage.setItem('chimenea-code', data.code);
      } catch {}
      setCreated(data);
      setStep('listo');
      window.scrollTo({ top: 0 });
    } catch {
      setError('No hemos podido encender tu chimenea. Inténtalo de nuevo en un momento.');
    } finally {
      setBusy(false);
    }
  };

  if (step === 'portada')
    return (
      <main className="hero">
        <div className="hero-scene"><Scene wall="madera" sobres={DEMO} /></div>
        <div className="hero-text">
          <div className="kicker">Nochevieja 2026</div>
          <h1>Tu chimenea<br />de deseos</h1>
          <p className="lead">Enciéndela, compártela y deja que tus amigos te dejen sus deseos en sobres. Se abren el 1 de enero, uno por cada uva.</p>
          <div className="hero-ctas">
            <button type="button" className="btn" onClick={() => setStep('crear')}>Crear mi chimenea</button>
            <Link className="btn-ghost" href="/mi">Ya tengo una</Link>
          </div>
          <p className="help">Gratis y sin registrarte. Solo te pedimos un correo para guardarte el código.</p>
          <Footer />
        </div>
      </main>
    );

  const displayName = name.trim() || 'tu nombre';
  return (
    <main className="layout">
      <div className="stage">
        <p className="stage-title">La chimenea de {displayName}</p>
        <Scene wall={wall} sobres={[]} />
      </div>
      <div className="panel">
        {step === 'crear' && (
          <form onSubmit={crear} noValidate>
            <button type="button" className="link-btn" onClick={() => setStep('portada')}>← Volver</button>
            <div className="kicker" style={{ marginTop: 18 }}>Paso 1 de 2</div>
            <h1 className="h1">Enciende tu chimenea</h1>

            <label className="label" htmlFor="nombre">Tu nombre</label>
            <input id="nombre" className="input" value={name} maxLength={MAX_NAME} autoComplete="given-name" placeholder="Como te conocen tus amigos" onChange={(e) => setName(e.target.value)} />

            <span className="label" id="pared-label">Papel de pared</span>
            <div className="walls" role="group" aria-labelledby="pared-label">
              {WALLS.map((w) => (
                <button key={w.id} type="button" className="wall-btn" aria-pressed={wall === w.id} onClick={() => setWall(w.id)}>
                  <WallSwatch wall={w.id} /> {w.label}
                </button>
              ))}
            </div>
            <p className="help">La guirnalda cambia con la pared.</p>

            <label className="label" htmlFor="correo">Tu correo</label>
            <input id="correo" className="input" type="email" value={email} autoComplete="email" placeholder="tu@correo.com" onChange={(e) => setEmail(e.target.value)} />
            <p className="help">Te enviamos tu código privado y un enlace para volver a tu chimenea cuando quieras. Solo lo usamos para eso.</p>

            <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 20, fontSize: 14, lineHeight: 1.5, color: 'var(--muted)', cursor: 'pointer' }}>
              <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} style={{ width: 18, height: 18, margin: '2px 0 0', accentColor: '#c9a24a', flex: 'none' }} />
              <span>Quiero enterarme de las próximas creaciones de <strong style={{ color: 'var(--beige)' }}>@patriandart</strong>. Es opcional.</span>
            </label>

            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 26 }} disabled={busy}>{busy ? 'Encendiendo…' : 'Encender mi chimenea'}</button>
            <p className="help" style={{ marginTop: 12 }}>
              Al crearla aceptas la <Link href="/privacidad">política de privacidad</Link>.
            </p>
            <Footer />
          </form>
        )}

        {step === 'listo' && created && (
          <div>
            <div className="kicker">Paso 2 de 2</div>
            <h1 className="h1">¡Está encendida!</h1>
            <p className="lead">
              {created.emailSent ? <>Te hemos enviado el código a <strong style={{ color: 'var(--beige)' }}>{email}</strong>. </> : null}
              Guárdalo también aquí por si acaso.
            </p>
            <div className="code-card">
              <div>
                <div className="help" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '.1em', fontSize: 11 }}>Tu código privado</div>
                <div className="code">{created.code}</div>
              </div>
            </div>
            <p className="help">Con este código ves tus sobres y los abres el 1 de enero. No lo compartas: lo que compartes es el enlace.</p>

            <span className="label">Comparte tu chimenea</span>
            <Share link={created.link} slug={created.slug} />

            <Link className="btn-ghost" href="/mi" style={{ marginTop: 24, width: '100%' }}>Ver mi chimenea</Link>
            <Footer />
          </div>
        )}
      </div>
    </main>
  );
}
