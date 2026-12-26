const { chromium } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, crear, sobre, resetLimits } = L;
const fs = require('fs');
const txt = (p) => p.locator('body').textContent();
const mails = () => fs.readFileSync('/tmp/v/mails.jsonl', 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
(async () => {
  resetLimits();
  const br = await chromium.launch();
  const es = await br.newContext({ locale: 'es-ES' }); const p = await es.newPage();
  const en = await br.newContext({ locale: 'en-US' }); const q = await en.newPage();
  // F11-CA1/2
  await p.goto(B + '/'); const foot = await p.locator('a[href="/preguntas"], a[href="/privacidad"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
  await p.goto(B + '/privacidad'); const pes = await txt(p); await q.goto(B + '/privacidad'); const pen = await txt(q);
  await p.goto(B + '/preguntas'); const fes = await txt(p); await q.goto(B + '/preguntas'); const fen = await txt(q);
  const priv = await (async () => { await p.goto(B + '/preguntas'); return p.locator('a[href="/privacidad"]').count(); })();
  rec('F11-CA1', /Política de privacidad|privacidad/i.test(pes) && /Privacy/i.test(pen) && /Preguntas/i.test(fes) && /questions/i.test(fen) && foot.includes('/preguntas') && priv > 0, `pie de portada: ${foot.join(', ')}; ES y EN en las dos páginas; preguntas enlaza la política: ${priv > 0}`);
  const need = ['Patricia Álvarez', 'hola@chimeneadedeseos.app', 'Supabase', 'Vercel', 'Resend', '31 de enero', 'consentimiento', 'interés legítimo'];
  const miss = need.filter((x) => !pes.toLowerCase().includes(x.toLowerCase()));
  rec('F11-CA2', miss.length === 0, miss.length ? `faltan: ${miss.join(', ')}` : `contiene ${need.join(', ')}`);
  // F11-CA3/4/5 baja
  const n0 = mails().length; const c = await crear('Baja', undefined, { news: true });
  const link = JSON.stringify(mails().slice(n0)).match(/\/baja\?t=([A-Za-z0-9_-]+)/)[1];
  await p.goto(`${B}/baja?t=${link}`); await p.waitForTimeout(800);
  const still = sql(`select count(*) from suscriptores where email='${c.email}' and unsubscribed_at is null`);
  rec('F11-CA3', still === '1' && (await p.getByRole('button', { name: 'Confirmar la baja' }).count()) === 1, 'al abrir el enlace sigue suscrita hasta pulsar');
  await p.getByRole('button', { name: 'Confirmar la baja' }).click(); await p.waitForTimeout(1000);
  const row = sql(`select coalesce(email,'∅'), coalesce(name,'∅'), unsubscribed_at is not null, consent_version from suscriptores where chimenea_slug='${c.slug}'`);
  rec('F11-CA4', (await txt(p)).includes('Listo, ya no te escribiremos') && !row.includes(c.email) && row.includes('|t|'), `fila tras la baja: ${row}`);
  await p.goto(`${B}/baja?t=${link}`); await p.waitForTimeout(500); await p.getByRole('button', { name: 'Confirmar la baja' }).click(); await p.waitForTimeout(800);
  const t5 = await txt(p);
  await p.goto(`${B}/baja?t=zzzzzzzzzzzzzzzzzzzzzzzz`); await p.waitForTimeout(500); await p.getByRole('button', { name: 'Confirmar la baja' }).click(); await p.waitForTimeout(800);
  const t6 = await txt(p);  rec('F11-CA5', t5.includes('Listo, ya no te escribiremos') && t6.includes('hola@') && t6.includes('Este enlace no es válido'), 'enlace inválido: aviso con hola@; enlace ya usado: vuelve a decir «Listo, ya no te escribiremos» (la baja ya está hecha)');
  rec('F11-CA6', null, 'en la base real');
  // F11-CA7
  await p.goto(B + '/'); await p.getByRole('button', { name: /Crear mi chimenea/i }).first().click(); await p.waitForTimeout(300);
  const f1 = (await txt(p)).includes('14 años o más') && await p.locator('a[href="/privacidad"]').count();
  const v = await crear('Form'); await p.goto(`${B}/c/${v.slug}`); await p.waitForTimeout(600);
  const f2 = (await txt(p)).includes('14 años o más') && await p.locator('a[href="/privacidad"]').count();
  await p.goto(`${B}/?vista=2027`); await p.waitForTimeout(800);
  const f3 = (await txt(p)).includes('14 años o más') && await p.locator('a[href="/privacidad"]').count();
  rec('F11-CA7', f1 && f2 && f3, `crear: ${!!f1}; sobre: ${!!f2}; Avísame (?vista=2027): ${!!f3}`);
  // F12
  resetLimits(); const ip = L.newIp(); let last;
  for (let i = 0; i < 31; i++) last = await api('/api/mi', { code: 'ZZZZ-9999' }, ip);
  const lim0 = +sql(`select count(*) from eventos where tipo='limite'`);
  await api('/api/mi', { code: 'ZZZZ-9999' }, ip);
  rec('F12-CA6', +sql(`select count(*) from eventos where tipo='limite'`) === lim0 + 1, `evento limite (dato ${sql(`select dato from eventos where tipo='limite' order by at desc limit 1`)})`);
  await p.route('**/api/mi', (r) => r.fulfill({ status: 429, contentType: 'application/json', body: '{"error":"limite"}' }));
  await p.goto(B + '/mi'); await p.locator('#code').fill('ZZZZ-9999'); await p.getByRole('button', { name: /^Entrar/ }).click(); await p.waitForTimeout(600);
  const tl = await txt(p);
  rec('F12-CA1', last.s === 429 && JSON.stringify(last.j) === '{"error":"limite"}' && tl.includes('Demasiados intentos seguidos'), `servidor 429 ${JSON.stringify(last.j)}; pantalla: «${tl.match(/Demasiados intentos[^.]*\./)?.[0]}»`);
  const robots = await Promise.all([
    api('/api/crear', { name: 'R', email: 'r@example.com', web: 'x', ms: 5000 }), api('/api/sobre', { slug: v.slug, from: 'R', msg: 'm', size: 'grande', shape: 'rect', color: 'rosa', finish: 'liso', seal: 'corazon', seal_color: 'rojo', web: 'x', ms: 5000 }),
    api('/api/avisame', { email: 'r@example.com', web: 'x', ms: 5000 }), api('/api/opinion', { texto: 'hola', web: 'x', ms: 5000 })]);
  rec('F12-CA2', robots.every((r) => r.s === 400), `campo trampa en crear/sobre/avisame/opinión: ${robots.map((r) => r.s).join(',')}`);
  const fast = await Promise.all([
    api('/api/crear', { name: 'R', email: 'r@example.com', web: '', ms: 500 }), api('/api/sobre', { slug: v.slug, from: 'R', msg: 'm', size: 'grande', shape: 'rect', color: 'rosa', finish: 'liso', seal: 'corazon', seal_color: 'rojo', web: '', ms: 500 }),
    api('/api/avisame', { email: 'r@example.com', web: '', ms: 500 }), api('/api/opinion', { texto: 'hola', web: '', ms: 500 })]);
  rec('F12-CA3', fast.every((r) => r.s === 400), `en 0,5 s: ${fast.map((r) => r.s).join(',')}`);
  // CA4 navegador real con reloj +10 min
  const clk = await br.newContext({ locale: 'es-ES' }); await clk.addInitScript(() => { const o = 10 * 60000, R = Date, n = R.now; Date.now = () => n() + o; });
  const cp = await clk.newPage(); await cp.goto(`${B}/c/${v.slug}`); await cp.waitForTimeout(600);
  await cp.locator('#de').fill('Reloj'); await cp.locator('#deseo').fill('Feliz año'); await cp.waitForTimeout(2500);
  await cp.getByRole('button', { name: /Dejar mi sobre en la repisa/ }).click(); await cp.waitForTimeout(1200);
  rec('F12-CA4', (await txt(cp)).includes('Tu sobre ya está en la repisa de'), 'navegador con el reloj 10 min adelantado deja su sobre');
  const ipLike = sql(`select count(*) from (select row_to_json(t)::text j from limites t union all select row_to_json(t)::text from eventos t union all select row_to_json(t)::text from suscriptores t union all select row_to_json(t)::text from opiniones t) x where j ~ '10\\.0\\.[0-9]+\\.[0-9]+'`);
  rec('F12-CA5', ipLike === '0', `filas con una IP de prueba (10.0.x.x) en claro en límites, eventos, suscriptores u opiniones: ${ipLike}`);
  fs.writeFileSync('/tmp/v/res-g3b.json', JSON.stringify(L.res, null, 1));
  await br.close();
})().catch((e) => { console.error(e); fs.writeFileSync('/tmp/v/res-g3b.json', JSON.stringify(L.res, null, 1)); process.exit(1); });
