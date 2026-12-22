'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Scene } from '@/components/Scene';
import { Envelope } from '@/components/Envelope';
import { Footer } from '@/components/Footer';
import { COLORS, SEAL_COLORS, SIZES, SHAPES, FINISHES, SEALS, MAX_MSG, MAX_NAME, type Chimenea, type Sobre, type ColorId, type SealColorId } from '@/lib/catalogo';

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

  useEffect(() => {
    fetch(`/api/chimenea/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setCh)
      .catch(() => setMissing(true));
  }, [slug]);

  const set = <K extends keyof Look>(k: K, v: Look[K]) => setLook((l) => ({ ...l, [k]: v }));

  const send = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!ch) return;
    if (!from.trim() || !msg.trim()) {
      setError('Escribe tu nombre y tu deseo para dejar el sobre.');
      return;
    }
    setBusy(true);
    setError('');
    const res = await fetch('/api/sobre', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, from, msg, ...look }),
    }).catch(() => null);
    setBusy(false);
    if (!res || !res.ok) {
      const code = res ? (await res.json().catch(() => ({}))).error : '';
      setError(code === 'cerrada' ? 'Esta chimenea ya se ha abierto: ya no admite sobres.' : 'No hemos podido dejar tu sobre. Inténtalo de nuevo.');
      return;
    }
    const { id } = await res.json();
    setCh({ ...ch, sobres: [...ch.sobres, { id, from_name: from.trim(), ...look }] });
    setSent(id);
    setMsg('');
  };

  if (missing)
    return (
      <main className="center-card">
        <div className="card">
          <h1 className="h1">No encontramos esta chimenea</h1>
          <p className="lead">Revisa el enlace que te han enviado. O enciende la tuya.</p>
          <Link className="btn block" href="/" style={{ marginTop: 22 }}>Crear mi chimenea</Link>
        </div>
      </main>
    );

  const n = ch?.sobres.length ?? 0;
  return (
    <main className="layout">
      <div className="stage">
        {ch && <p className="stage-title">La chimenea de {ch.owner_name}</p>}
        {ch && <Scene wall={ch.wall} sobres={ch.sobres} landedId={sent} />}
      </div>
      <div className="panel">
        {!ch ? (
          <p className="lead">Encendiendo…</p>
        ) : ch.open ? (
          <div>
            <h1 className="h1">Esta chimenea ya se ha abierto</h1>
            <p className="lead">{ch.owner_name} ya está leyendo sus deseos. ¿Y si enciendes la tuya para el año que viene?</p>
            <Link className="btn block" href="/" style={{ marginTop: 22 }}>Crear mi chimenea</Link>
            <Footer />
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <div className="kicker">{n >= 12 ? `¡12 uvas! ${n} sobres en total` : `${n} de 12 uvas`}</div>
            <h1 className="h1">Deja tu deseo a {ch.owner_name}</h1>
            <p className="lead">Elige tu sobre. Se quedará cerrado en la repisa hasta el 1 de enero.</p>

            <div className="preview" aria-hidden="true"><Envelope e={look} scale={1.7} /></div>

            <Pills label="Tamaño" list={SIZES} value={look.size} onPick={(v) => set('size', v)} />
            <Pills label="Forma" list={SHAPES} value={look.shape} onPick={(v) => set('shape', v)} />
            <span className="label" id="color-l">Color</span>
            <div className="swatches" role="group" aria-labelledby="color-l">
              {(Object.keys(COLORS) as ColorId[]).map((k) => (
                <button key={k} type="button" className="swatch" style={{ background: COLORS[k].hex }} aria-pressed={look.color === k} aria-label={COLORS[k].label} title={COLORS[k].label} onClick={() => set('color', k)} />
              ))}
            </div>
            <Pills label="Acabado" list={FINISHES} value={look.finish} onPick={(v) => set('finish', v)} />
            <Pills label="Sello de lacre" list={SEALS} value={look.seal} onPick={(v) => set('seal', v)} />
            {look.seal !== 'ninguno' && (
              <div className="swatches" role="group" aria-label="Color del lacre">
                {(Object.keys(SEAL_COLORS) as SealColorId[]).map((k) => (
                  <button key={k} type="button" className="swatch" style={{ background: SEAL_COLORS[k].hex }} aria-pressed={look.seal_color === k} aria-label={SEAL_COLORS[k].label} title={SEAL_COLORS[k].label} onClick={() => set('seal_color', k)} />
                ))}
              </div>
            )}

            <label className="label" htmlFor="de">Tu nombre</label>
            <input id="de" className="input" value={from} maxLength={MAX_NAME} placeholder={`Cómo te conoce ${ch.owner_name}`} onChange={(e) => setFrom(e.target.value)} />

            <label className="label" htmlFor="deseo">Tu deseo para 2027</label>
            <textarea id="deseo" className="textarea" value={msg} maxLength={MAX_MSG} placeholder="Que este año…" onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} aria-describedby="deseo-n" />
            <div id="deseo-n" className={`counter ${msg.length > 450 ? 'near' : ''}`}>{msg.length}/{MAX_MSG}</div>

            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="btn block" style={{ marginTop: 20 }} disabled={busy}>{busy ? 'Dejando el sobre…' : 'Dejar mi sobre en la repisa'}</button>
            <p className="help">Solo {ch.owner_name} podrá leerlo, a partir del 1 de enero.</p>
            <Footer />
          </form>
        )}
      </div>

      {sent && (
        <div className="toast" role="status">
          <span>¡Tu sobre ya está en la repisa! ¿Quieres una chimenea para ti?</span>
          <Link href="/" style={{ fontWeight: 600, whiteSpace: 'nowrap', color: 'var(--gold-2)' }}>Crea la tuya</Link>
          <button type="button" aria-label="Cerrar" onClick={() => setSent(null)} style={{ background: 'none', border: 'none', color: 'var(--beige)', fontSize: 18, cursor: 'pointer' }}>×</button>
        </div>
      )}
    </main>
  );
}

function Pills<T extends string>({ label, list, value, onPick }: { label: string; list: readonly { id: T; label: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <>
      <span className="label">{label}</span>
      <div className="pills" role="group" aria-label={label}>
        {list.map((o) => (
          <button key={o.id} type="button" className="pill" aria-pressed={value === o.id} onClick={() => onPick(o.id)}>{o.label}</button>
        ))}
      </div>
    </>
  );
}
