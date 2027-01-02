// Encuesta del recorrido (/opina): pantalla y servidor, contra la base local.
const { chromium } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, resetLimits } = L;
const ultima = () => sql(`select texto, coalesce(nombre,'∅'), publicar, lang from opiniones order by id desc limit 1`);
const cuantas = () => +sql('select count(*) from opiniones');
(async () => {
  resetLimits();
  const ok = { hizo: 'no', web: '', ms: 5000, lang: 'es' };
  // Servidor
  const n0 = cuantas();
  const mal = await Promise.all([{}, { hizo: 'x' }, { hizo: 'toString' }, { hizo: 'no', comentario: 'a'.repeat(281) }, { hizo: 'no', web: 'x' }, { hizo: 'no', ms: 500 }]
    .map((x) => api('/api/opina', x.hizo ? { ...ok, ...x } : { web: '', ms: 5000 })));
  rec('OP-1 rechaza lo inválido', mal.every((r) => r.s === 400) && cuantas() === n0, mal.map((r) => r.s).join(','));
  const nulo = await fetch(B + '/api/opina', { method: 'POST', body: 'null', headers: { 'x-forwarded-for': L.newIp() } });
  rec('OP-2 cuerpo vacío', nulo.status === 400, nulo.status);
  const max = await api('/api/opina', { ...ok, hizo: 'abri', motivo: 'mas', pasos: Object.fromEntries(['portada', 'crear', 'compartir', 'sobre', 'abrir', 'pdf'].map((p) => [p, 'normal'])), comentario: '🔥'.repeat(280) });
  rec('OP-3 la respuesta más larga cabe', max.s === 200, `${max.s}, ${sql('select char_length(texto) from opiniones order by id desc limit 1')} de 500`);
  await api('/api/opina', { ...ok, motivo: 'ilusion', pasos: { portada: 'deje', pdf: 'bien', crear: '<b>' }, publicar: true, nombre: 'Ana' });
  rec('OP-4 ignora opciones ajenas y no publica sin comentario', ultima() === '[Recorrido] No la hizo · Portada: lo dejé aquí|∅|f|es', ultima());
  rec('OP-5 evento anónimo aparte', +sql("select count(*) from eventos where tipo='opinion_ok' and dato='recorrido'") >= 2, 'opinion_ok:recorrido');
  const ip = L.newIp(); const s = [];
  for (let i = 0; i < 6; i++) s.push((await api('/api/opina', ok, ip)).s);
  rec('OP-6 máximo 5 al día por conexión', s.join() === '200,200,200,200,200,429', s.join());
  // Pantalla
  const br = await chromium.launch();
  const abre = async (lang) => {
    const c = await br.newContext({ viewport: { width: 390, height: 844 }, locale: lang === 'es' ? 'es-ES' : 'en-GB', extraHTTPHeaders: { 'x-forwarded-for': L.newIp() } });
    c.setDefaultTimeout(8000); const p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text()));
    await p.goto(B + '/opina'); await p.waitForTimeout(700); return p;
  };
  await Promise.all([(async () => {
    const p = await abre('es'); const b = (n) => p.getByRole('button', { name: n, exact: true });
    rec('OP-7 al entrar solo hay una pregunta', await b('Enviar').count() === 0 && await b('No la hice').count() === 1, 'sin botón Enviar');
    await b('No la hice').click(); await b('No quería dar mi correo').click();
    const pasosNo = await p.locator('.opina-pasos li').count();
    await b('Sí, y abrí mis sobres').click();
    const marcadas = await p.locator('.pill[aria-pressed=true]').count();
    rec('OP-8 cambiar de respuesta reinicia lo demás', pasosNo === 3 && marcadas === 1 && await p.locator('.opina-pasos li').count() === 6, `${pasosNo} pantallas → 6`);
    await b('Emoción').click();
    await p.locator('.opina-pasos li').nth(1).getByRole('button', { name: 'Me lié' }).click();
    await p.locator('.opina-pasos li').nth(5).getByRole('button', { name: 'Me gustó' }).click();
    for (const i of await p.locator('.opina-pasos img').all()) await i.scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    rec('OP-9 imágenes y sin desborde', await p.evaluate(() => [...document.images].every((i) => i.naturalWidth > 0) && document.documentElement.scrollWidth <= innerWidth), '6 capturas cargadas');
    await p.locator('#op-comentario').fill('Me emocioné con el de mi madre'); await p.locator('.opina-check input').check(); await p.locator('#op-nombre').fill('Lucía');
    await p.route('**/api/opina', (r) => r.fulfill({ status: 500, body: '{}' })); await b('Enviar').click(); await p.getByRole('alert').filter({ hasText: 'No se ha podido enviar' }).waitFor();
    await p.unroute('**/api/opina'); await p.waitForTimeout(2000); await b('Enviar').click(); await p.getByText('¡Gracias!').waitFor();
    rec('OP-10 envío completo tras un fallo', ultima() === '[Recorrido] Abrió sus sobres · emoción · Crear: me lié · PDF: bien — Me emocioné con el de mi madre|Lucía|t|es', ultima());
    const e = p.errs.filter((x) => !/500|_vercel/.test(x)); rec('OP-11 sin errores de consola', e.filter((x) => !/404/.test(x)).length === 0, e.join(' · ') || 'ninguno');
  })(), (async () => {
    const p = await abre('en');
    await p.getByRole('button', { name: "Yes, but I haven't opened them yet" }).click(); await p.getByRole('button', { name: "I can't find my code" }).click();
    await p.waitForTimeout(1500); await p.getByRole('button', { name: 'Send', exact: true }).click(); await p.getByText('Thank you!').waitFor();
    rec('OP-12 inglés, y lleva a leer los deseos', await p.getByRole('link', { name: 'Read my wishes' }).getAttribute('href') === '/mi', 'enlace a /mi');
  })()]);
  await br.close();
  const f = L.res.filter((x) => !x.ok).length; console.log(`${L.res.length - f}/${L.res.length}`); process.exit(f ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
