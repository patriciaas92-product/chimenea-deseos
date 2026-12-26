const { execFileSync } = require('child_process');
const B = 'http://localhost:3100';
const sql = (q) => execFileSync('psql', ['-h','/tmp/pg','-p','5433','-U','postgres','-At','-F','|','-c',q]).toString().trim();
let ipn = 1; const newIp = () => `10.0.${Math.floor(ipn/250)}.${(ipn++%250)+1}`;
async function api(path, body, ip = newIp(), method = 'POST') {
  const r = await fetch(B + path, { method, headers: { 'content-type': 'application/json', 'x-forwarded-for': ip }, body: body ? JSON.stringify(body) : undefined });
  let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch { j = t.slice(0, 200); }
  return { s: r.status, j };
}
const res = [];
function rec(id, ok, ev) { res.push({ id, ok: !!ok, ev: String(ev).slice(0, 300) }); console.log((ok ? 'PASA ' : 'FALLA') + ' ' + id + ' · ' + String(ev).slice(0, 200)); }
async function crear(name = 'Lucía', email, extra = {}) {
  email = email || `t${Date.now()}${Math.random().toString(36).slice(2,6)}@example.com`;
  const r = await api('/api/crear', { name, email, wall: 'madera', lang: 'es', tz: 'Europe/Madrid', web: '', t0: Date.now() - 5000, ms: 5000, ...extra });
  return { ...r.j, email, status: r.s };
}
const SOBRE = { size: 'grande', shape: 'rect', color: 'rosa', finish: 'liso', seal: 'corazon', seal_color: 'rojo', web: '', ms: 5000 };
async function sobre(slug, from = 'Ana', msg = 'Que 2027 te traiga luz ✨', extra = {}, ip) { return api('/api/sobre', { slug, from, msg, ...SOBRE, ...extra }, ip); }
const resetLimits = () => sql('delete from limites');
module.exports = { B, sql, api, newIp, rec, res, crear, sobre, SOBRE, resetLimits };
