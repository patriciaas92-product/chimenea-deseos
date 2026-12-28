'use client';
import { useEffect, useState } from 'react';

type K = {
  eventos: Record<string, number>;
  por_dia: { dia: string; chimeneas: number; sobres: number; portada: number }[];
  chimeneas: number; chimeneas_con_sobre: number; chimeneas_12: number; sobres: number; novedades: number;
  idiomas: Record<string, number>;
  por_canal?: Record<string, number>;
  por_disp?: Record<string, number>;
  por_hora?: { hora: number; chimeneas: number; sobres: number }[];
  hoy?: { correos: number; correo_error: number; limites: number };
  config?: { sobres: number; sobres_personalizados: number; toques_medios: number | null; largo_medio: number | null; chimeneas_pared_cambiada: number; chimeneas: number };
  config_top?: Record<string, number>;
  opiniones?: { at: string; texto: string; nombre: string | null; publicar: boolean; lang: string }[];
};

const STORE = 'panel-key';
const n = (x: number) => x.toLocaleString('es-ES');
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

function Fila({ label, v, base, top, nota }: { label: string; v: number; base?: number; top: number; nota?: string }) {
  return (
    <div className="pf">
      <div className="pr">{label}<em>{n(v)}{base !== undefined ? ` · ${pct(v, base)}%` : ''}</em></div>
      <div className="pbar"><i style={{ width: `${Math.min(100, pct(v, top))}%` }} /></div>
      {nota && <div className="pdrop">{nota}</div>}
    </div>
  );
}

export function Panel() {
  const [key, setKey] = useState('');
  const [k, setK] = useState<K | null>(null);
  const [err, setErr] = useState('');
  const [at, setAt] = useState<Date | null>(null);

  const cargar = async (clave: string) => {
    setErr('');
    const r = await fetch('/api/panel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: clave }) }).catch(() => null);
    if (!r || !r.ok) {
      setErr(r?.status === 401 ? 'Clave incorrecta.' : r?.status === 429 ? 'Demasiados intentos. Espera unos minutos.' : 'No se han podido cargar los datos.');
      setK(null);
      return;
    }
    try { sessionStorage.setItem(STORE, clave); } catch {}
    setK(await r.json());
    setAt(new Date());
  };

  useEffect(() => {
    const s = sessionStorage.getItem(STORE);
    if (s) cargar(s); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  if (!k)
    return (
      <main className="center-card">
        <form className="card" onSubmit={(e) => { e.preventDefault(); cargar(key); }}>
          <h1 className="h1">Panel</h1>
          <label className="label" htmlFor="clave">Clave</label>
          <input id="clave" className="input" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="current-password" />
          {err && <p className="error" role="alert">{err}</p>}
          <button type="submit" className="btn block" style={{ marginTop: 22 }}>Entrar</button>
        </form>
      </main>
    );

  const e = (x: string) => k.eventos[x] || 0;
  const sum = (pre: string) => Object.entries(k.eventos).filter(([x]) => x === pre || x.startsWith(pre + ':')).reduce((a, [, v]) => a + v, 0);
  const creadas = sum('crear_ok'), trasSobre = e('crear_ok:tras_sobre');
  const portada = e('portada'), inicio = e('crear_inicio'), compartir = sum('compartir');
  const visitas = sum('visita'), sInicio = e('sobre_inicio'), sobresOk = e('sobre_ok');
  const canales = Object.entries(k.eventos).filter(([x]) => x.startsWith('compartir:')).map(([x, v]) => [x.slice(10), v] as const).sort((a, b) => b[1] - a[1]);
  const nombreCanal: Record<string, string> = { nativo: 'Compartir del móvil', historia: 'Historia de Instagram', whatsapp: 'WhatsApp', descargar: 'Descargar imagen', correo: 'Correo', copiar_enlace: 'Copiar enlace', mensaje: 'Copiar mensaje' };
  const pc = k.por_canal || {}, pd = k.por_disp || {};
  const canalesLlegada = Object.entries(pc).filter(([x]) => x.startsWith('visita:')).map(([x, v]) => [x.slice(7), v] as const).sort((a, b) => b[1] - a[1]);
  const nombreLlegada: Record<string, string> = { wa: 'WhatsApp', ig: 'Historia de Instagram', correo: 'Correo', copia: 'Enlace copiado', nativo: 'Compartir del móvil (app sin identificar)', li: 'LinkedIn', directo: 'Directo o sin marca' };
  const hoy = k.hoy || { correos: 0, correo_error: 0, limites: 0 };
  const horas = Array.from({ length: 24 }, (_, h) => (k.por_hora || []).find((x) => x.hora === h) || { hora: h, chimeneas: 0, sobres: 0 });
  const maxHora = Math.max(1, ...horas.map((h) => h.chimeneas + h.sobres));
  const cfg = k.config || { sobres: 0, sobres_personalizados: 0, toques_medios: 0, largo_medio: 0, chimeneas_pared_cambiada: 0, chimeneas: 0 };
  const CAMPOS = [['wall', 'Pared'], ['color', 'Color del sobre'], ['seal', 'Lacre'], ['seal_color', 'Color del lacre'], ['finish', 'Acabado'], ['size', 'Tamaño'], ['shape', 'Forma']] as const;
  const maxSobres = Math.max(1, ...k.por_dia.map((d) => d.sobres));
  const maxDia = Math.max(1, ...k.por_dia.map((d) => d.chimeneas));
  const es = k.idiomas.es || 0, en = k.idiomas.en || 0;
  const peor = [[pct(inicio, portada), 'pulsar «Crear»'], [pct(creadas, inicio), 'terminar de crear'], [pct(sobresOk, visitas), 'dejar un sobre al visitar']] as const;
  const minimo = peor.filter(([p]) => p > 0).sort((a, b) => a[0] - b[0])[0];

  return (
    <main className="panel-kpi">
      <div className="kicker">Panel</div>
      <h1>La chimenea de deseos</h1>
      <div className="psub">Actualizado {at?.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })} · <button type="button" className="link-btn" onClick={() => cargar(sessionStorage.getItem(STORE) || key)}>actualizar</button></div>
      <div className="ptiles">
        <div className="pt"><b>{n(creadas)}</b><span>chimeneas creadas</span></div>
        <div className="pt"><b>{n(sobresOk)}</b><span>sobres recibidos · métrica norte</span></div>
        <div className="pt"><b>{k.chimeneas ? (k.sobres / k.chimeneas).toFixed(1).replace('.', ',') : '0'}</b><span>sobres por chimenea</span></div>
        <div className="pt"><b>{pct(k.chimeneas_12, k.chimeneas)}%</b><span>llegan a 12 uvas</span></div>
        <div className="pt pstar"><b>{creadas ? (trasSobre / creadas).toFixed(2).replace('.', ',') : '0'}</b><span>factor K: chimeneas nuevas que genera cada chimenea ({pct(trasSobre, sobresOk)}% de quienes dejan un sobre crean la suya)</span></div>
      </div>

      <h2>Salud de hoy</h2>
      <div className="ptiles">
        <div className={`pt ${hoy.correos >= 80 ? 'palerta' : ''}`}><b>{hoy.correos}/100</b><span>correos enviados hoy (límite gratis de Resend)</span></div>
        <div className={`pt ${hoy.correo_error > 0 ? 'palerta' : ''}`}><b>{hoy.correo_error}</b><span>correos que Resend no aceptó hoy</span></div>
        <div className={`pt ${hoy.limites >= 20 ? 'palerta' : ''}`}><b>{hoy.limites}</b><span>veces que saltó el límite antiabuso hoy</span></div>
        <div className="pt"><b>{n(sum('portfolio'))}</b><span>clics a tu web ({e('portfolio:web')} web · {e('portfolio:correo')} correo · {e('portfolio:pdf')} PDF)</span></div>
      </div>

      <h2>Embudo de quien crea</h2>
      <Fila label="Ven la portada" v={portada} top={portada} />
      <Fila label="Empiezan a crear" v={inicio} base={portada} top={portada} />
      <Fila label="Crean su chimenea" v={creadas} base={inicio} top={portada} />
      <Fila label="Pulsan compartir" v={Math.min(compartir, creadas)} base={creadas} top={portada} />
      <Fila label="Vuelven desde el correo de bienvenida" v={e('desde_correo:bienvenida')} base={creadas} top={portada} />
      <Fila label="Reciben su primer sobre" v={k.chimeneas_con_sobre} base={k.chimeneas} top={portada} />
      {minimo && <p className="pdrop">El mayor abandono ahora: {minimo[1]} ({minimo[0]}% lo hace).</p>}

      <h2>Embudo de quien visita</h2>
      <Fila label="Abren una chimenea" v={visitas} top={visitas} />
      <Fila label="Empiezan un sobre" v={sInicio} base={visitas} top={visitas} />
      <Fila label="Lo dejan" v={sobresOk} base={sInicio} top={visitas} />
      <Fila label="Crean después la suya" v={trasSobre} base={sobresOk} top={visitas} />

      <h2>Por dónde comparten</h2>
      {canales.length === 0 ? <p className="psub">Aún no hay datos.</p> : canales.map(([c, v]) => <Fila key={c} label={nombreCanal[c] || c} v={v} base={compartir} top={compartir} />)}

      <h2>Por dónde llegan las visitas</h2>
      {Object.keys(pc).length === 0 ? <p className="psub">Aún no hay datos.</p> : (
        <table className="ptable">
          <thead><tr><th>Canal</th><th>Visitas</th><th>Dejan sobre</th></tr></thead>
          <tbody>{canalesLlegada.map(([c, v]) => <tr key={c}><td>{nombreLlegada[c] || c}</td><td>{n(v)}</td><td>{pct(pc[`sobre_ok:${c}`] || 0, v)}%</td></tr>)}</tbody>
        </table>
      )}

      <h2>Móvil u ordenador</h2>
      {Object.keys(pd).length === 0 ? <p className="psub">Aún no hay datos.</p> : (
        <table className="ptable">
          <thead><tr><th></th><th>Móvil</th><th>Ordenador</th></tr></thead>
          <tbody>
            <tr><td>Portada</td><td>{n(pd['portada:movil'] || 0)}</td><td>{n(pd['portada:ordenador'] || 0)}</td></tr>
            <tr><td>Crean (de portada)</td><td>{pct(pd['crear_ok:movil'] || 0, pd['portada:movil'] || 0)}%</td><td>{pct(pd['crear_ok:ordenador'] || 0, pd['portada:ordenador'] || 0)}%</td></tr>
            <tr><td>Visitas a chimeneas</td><td>{n(pd['visita:movil'] || 0)}</td><td>{n(pd['visita:ordenador'] || 0)}</td></tr>
            <tr><td>Dejan sobre (de visitas)</td><td>{pct(pd['sobre_ok:movil'] || 0, pd['visita:movil'] || 0)}%</td><td>{pct(pd['sobre_ok:ordenador'] || 0, pd['visita:ordenador'] || 0)}%</td></tr>
          </tbody>
        </table>
      )}

      <h2>Chimeneas por día</h2>
      <div className="pdays">{k.por_dia.map((d) => <div key={d.dia} title={`${d.chimeneas} chimeneas · ${d.sobres} sobres`} style={{ height: `${Math.max(3, pct(d.chimeneas, maxDia))}%` }} />)}</div>
      <div className="pdl">{k.por_dia.map((d) => <span key={d.dia}>{d.dia.slice(8, 10)}</span>)}</div>

      <h2>Sobres por día</h2>
      <div className="pdays">{k.por_dia.map((d) => <div key={d.dia} title={`${d.sobres} sobres`} style={{ height: `${Math.max(3, pct(d.sobres, maxSobres))}%` }} />)}</div>
      <div className="pdl">{k.por_dia.map((d) => <span key={d.dia}>{d.dia.slice(8, 10)}</span>)}</div>

      <h2>Personalización</h2>
      <div className="ptiles">
        <div className="pt"><b>{pct(cfg.sobres_personalizados, cfg.sobres)}%</b><span>de los sobres cambian algo de serie</span></div>
        <div className="pt"><b>{cfg.toques_medios ?? 0}</b><span>opciones tocadas de media por sobre</span></div>
        <div className="pt"><b>{cfg.largo_medio ?? 0}</b><span>caracteres de media por deseo (de 500)</span></div>
        <div className="pt"><b>{pct(cfg.chimeneas_pared_cambiada, cfg.chimeneas)}%</b><span>de chimeneas eligen una pared distinta de madera</span></div>
      </div>
      {CAMPOS.map(([campo, titulo]) => {
        const top = Object.entries(k.config_top || {}).filter(([x]) => x.startsWith(campo + ':')).map(([x, v]) => [x.slice(campo.length + 1), v] as const).sort((a, b) => b[1] - a[1]);
        const tot = top.reduce((a, [, v]) => a + v, 0);
        if (!tot) return null;
        return <div key={campo}><span className="label">{titulo}</span>{top.map(([v, c]) => <Fila key={v} label={v} v={c} base={tot} top={tot} />)}</div>;
      })}

      <h2>A qué hora</h2>
      <div className="pdays">{horas.map((h) => <div key={h.hora} title={`${h.hora}:00 · ${h.chimeneas} chimeneas · ${h.sobres} sobres`} style={{ height: `${Math.max(2, pct(h.chimeneas + h.sobres, maxHora))}%` }} />)}</div>
      <div className="pdl"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>23 h</span></div>
      <p className="psub">Chimeneas y sobres por hora del día (hora de Madrid).</p>

      <h2>El 1 de enero</h2>
      <Fila label="Vuelven a abrir su chimenea" v={e('mi_entra:abierta')} base={k.chimeneas} top={k.chimeneas} />
      <Fila label="Llegan desde el aviso del 1 de enero" v={e('desde_correo:aviso')} base={e('correo_ok:apertura')} top={k.chimeneas} />
      <Fila label="Leen todos los deseos" v={e('leidos_todos')} base={e('mi_entra:abierta')} top={k.chimeneas} />
      <Fila label="Descargan el PDF" v={e('pdf')} base={e('mi_entra:abierta')} top={k.chimeneas} />
      <p className="psub">¿Valoran el PDF? De quien lee todos los deseos, el {pct(e('pdf'), e('leidos_todos'))}% lo descarga.</p>
      <Fila label="Se apuntan a «Avísame»" v={sum('aviso_ok')} top={Math.max(1, e('apagada'))} />

      <h2>Opiniones ({(k.opiniones || []).length})</h2>
      {(k.opiniones || []).length === 0 ? <p className="psub">Aún no hay opiniones. Salen a partir del 1 de enero.</p> : (k.opiniones || []).map((o, i) => (
        <div key={i} className="pop">
          <p>«{o.texto}»</p>
          <div className="psub">{o.publicar ? `✓ Se puede publicar · ${o.nombre || 'sin nombre'}` : 'Privada: no publicar'} · {new Date(o.at).toLocaleDateString('es-ES')}</div>
        </div>
      ))}

      <div className="ptiles">
        <div className="pt"><b>{pct(es, es + en)}%</b><span>en español · {pct(en, es + en)}% en inglés</span></div>
        <div className="pt"><b>{n(k.novedades)}</b><span>apuntados a novedades</span></div>
      </div>
      <p className="psub" style={{ marginTop: 24 }}>Las visitas, países y dispositivos están además en Vercel → Analytics. Las chimeneas, sobres e idiomas son los que hay ahora en la base (se borran el 31/01); los demás datos vienen de los eventos anónimos.</p>
    </main>
  );
}
