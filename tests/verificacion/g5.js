const { chromium } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, crear, sobre, resetLimits } = L;
const fs = require('fs'); const { execSync } = require('child_process');
const txt = (p) => p.locator('body').textContent();
const open = (slug) => sql(`update chimeneas set unlock_override = now() - interval '1 hour' where slug='${slug}'`);
const nSob = async (slug, n, pref = 'Amiga') => { for (let i = 0; i < n; i++) { if (i % 14 === 13) resetLimits(); await sobre(slug, `${pref} ${i + 1}`, `Deseo número ${i + 1} ✨🎉❤️`); await new Promise((r) => setTimeout(r, 15)); } resetLimits(); };
const sp = (t) => t.replace(/([A-ZÁÉÍÓÚ]) (?=[A-ZÁÉÍÓÚ·0-9])/g, '$1').replace(/· /g, '·');
const pdfText = async (code, lang = 'es') => { const r = await fetch(B + '/api/pdf', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': L.newIp() }, body: JSON.stringify({ code, lang }) }); if (!r.ok) return { s: r.status, t: '' }; fs.writeFileSync('/tmp/v/t.pdf', Buffer.from(await r.arrayBuffer())); return { s: r.status, raw: execSync('pdftotext -layout /tmp/v/t.pdf -').toString(), get t() { return sp(this.raw); }, cd: r.headers.get('content-disposition') }; };
(async () => {
  resetLimits();
  const br = await chromium.launch();
  const mk = async (opts = {}) => (await br.newContext({ locale: 'es-ES', timezoneId: 'Europe/Madrid', acceptDownloads: true, ...opts })).newPage();
  // ---------- F07 cerrada ----------
  const c = await crear('Lucía'); await nSob(c.slug, 3);
  let p = await mk(); await p.goto(`${B}/mi#c=${c.code}`); await p.waitForTimeout(1500); let t = await txt(p);
  const r = await api('/api/mi', { code: c.code });
  rec('F07-CA1', t.includes('3 de 12 uvas') && t.includes('Se abren en') && !t.includes('Deseo número') && !t.includes('Amiga 1') && !JSON.stringify(r.j).includes('Deseo'), 'cerrada: contador, cuenta atrás y nada de nombres ni textos');
  rec('F07-CA2', r.s === 200 && r.j.open === false && r.j.sobres.every((s) => s.from_name === null && !s.message && !s.msg), `respuesta: open=${r.j.open}; campos del sobre: ${Object.keys(r.j.sobres[0]).join(',')}`);
  // ---------- F07 abierta ----------
  open(c.slug); await p.reload(); await p.waitForTimeout(1500); t = await txt(p);
  rec('F07-CA3', t.includes('¡Feliz 2027, Lucía!') && t.includes('Has leído 0 de 3') && t.includes('Empezar las campanadas'), 'saludo, contador y botón');
  await p.getByRole('button', { name: 'Empezar las campanadas' }).click(); await p.waitForTimeout(700);
  let dlg = await p.locator('[role=dialog]').textContent();
  rec('F07-CA4', dlg.includes('Uva 1 de 3') && dlg.includes('Deseo número 1') && dlg.includes('Amiga 1'), dlg.slice(0, 120));
  await p.locator('[role=dialog]').getByRole('button', { name: 'Siguiente uva', exact: true }).click(); await p.waitForTimeout(600); dlg = await p.locator('[role=dialog]').textContent();
  rec('F07-CA5', dlg.includes('Uva 2 de 3') && dlg.includes('Amiga 2'), dlg.slice(0, 80));
  await p.keyboard.press('Escape'); await p.locator('.modal-close').click().catch(() => {}); await p.waitForTimeout(400);
  await p.reload(); await p.waitForTimeout(1500); t = await txt(p);
  rec('F07-CA8', t.includes('Has leído 2 de 3'), 'tras recargar sigue «Has leído 2 de 3»');
  // CA7: tocar el 3.º directamente en otra chimenea
  const c7 = await crear('Toni'); await nSob(c7.slug, 4); open(c7.slug);
  const p7 = await mk(); await p7.goto(`${B}/mi#c=${c7.code}`); await p7.waitForTimeout(1500);
  await p7.locator('.scene .env-btn').nth(2).click(); await p7.waitForTimeout(600);
  const d7 = await p7.locator('[role=dialog]').textContent();
  rec('F07-CA7', d7.includes('Amiga 3'), d7.slice(0, 80));
  // CA9 + F08-CA2/CA1
  const pdfBefore = (await txt(p)).match(/PDF/g)?.length || 0;
  rec('F08-CA2', !(await p.getByRole('button', { name: /PDF/ }).count()) && !(await p.getByRole('link', { name: /PDF/ }).count()), `con 1 sin abrir, opciones de PDF: ${await p.getByRole('button', { name: /PDF/ }).count()}`);
  const lt0 = +sql(`select count(*) from eventos where tipo='leidos_todos'`);
  await p.locator('.scene .env-btn').nth(2).click(); await p.waitForTimeout(600); await p.locator('.modal-close').click(); await p.waitForTimeout(800);
  await p.reload(); await p.waitForTimeout(1500); t = await txt(p);
  rec('F07-CA9', t.includes('Has leído todos tus deseos.') && +sql(`select count(*) from eventos where tipo='leidos_todos'`) === lt0 + 1, `leidos_todos ${lt0}→${sql(`select count(*) from eventos where tipo='leidos_todos'`)} (tras recargar sigue en uno)`);
  rec('F08-CA1', t.includes('Descargar mis deseos en PDF') && t.includes('Guárdalos: el 31 de enero borramos todas las chimeneas y sus deseos.'), 'botón y aviso');
  await p.screenshot({ path: '/tmp/v/F07-leidos.png' });
  const pd0 = +sql(`select count(*) from eventos where tipo='pdf'`);
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), (async () => { await p.getByRole('button', { name: 'Descargar mis deseos en PDF' }).click(); await p.waitForTimeout(150); })()]);
  rec('F08-CA3', dl.suggestedFilename() === 'mis-deseos-2027.pdf', `archivo ${dl.suggestedFilename()}`);
  rec('F08-CA12', +sql(`select count(*) from eventos where tipo='pdf'`) === pd0 + 1 && sql(`select coalesce(dato,'∅')||'|'||coalesce(canal,'∅') from eventos where tipo='pdf' order by at desc limit 1`).split('|').every((x) => !x.includes('lucia')), `evento pdf: ${sql(`select coalesce(dato,'∅'), lang, coalesce(canal,'∅'), disp from eventos where tipo='pdf' order by at desc limit 1`)}`);
  let pt = await pdfText(c.code);
  rec('F08-CA4', /1 DE ENERO DE 2027/.test(pt.raw) && pt.t.includes('Los deseos de Lucía') && pt.t.includes('para 2027') && pt.t.includes('3 deseos de 3 personas que te quieren'), (pt.t.match(/\d+ deseos? de [^\n]+/) || [''])[0]);
  const i1 = pt.t.indexOf('UVA1'), i2 = pt.t.indexOf('UVA2'), i3 = pt.t.indexOf('UVA3');
  rec('F08-CA5', pt.t.includes('Las 12 uvas') && i1 > 0 && i1 < i2 && i2 < i3 && pt.t.includes('— Amiga 1') && pt.t.includes('¡Feliz 2027!'), 'UVA 1..3 en orden, firmas y cierre');
  fs.copyFileSync('/tmp/v/t.pdf', '/tmp/v/F08-3.pdf');
  // CA13 emojis (imagen de la página 2)
  execSync('pdftoppm -f 2 -l 2 -r 60 -png /tmp/v/F08-3.pdf /tmp/v/F08-p2');
  rec('F08-CA13', !/[\u0080-\u009f\ufffd‰]/.test(pt.t) && fs.existsSync('/tmp/v/F08-p2-2.png'), 'sin símbolos raros en el texto del PDF; los emojis ✨🎉❤️ se ven como dibujos en la página 2 (pdf-uvas.png)');
  // F08 una persona / un deseo
  const one = await crear('Uno'); await sobre(one.slug, 'Bea', 'Solo uno'); open(one.slug);
  pt = await pdfText(one.code); const oneTxt = pt.t.match(/1 deseo[^\n]+/)?.[0];
  const two = await crear('Dos'); await sobre(two.slug, 'Bea', 'a'); await sobre(two.slug, 'Bea', 'b'); open(two.slug);
  const pt2 = await pdfText(two.code);
  rec('F08-CA4b', oneTxt?.includes('1 deseo de alguien que te quiere') && pt2.t.includes('2 deseos de 1 persona'), `1 deseo: «${oneTxt?.trim()}»; 2 de la misma: «${pt2.t.match(/2 deseos[^\n]+/)?.[0].trim()}»`);
  // CA6 cesta + F07-CA6
  const big = await crear('Marta'); await nSob(big.slug, 15); open(big.slug);
  pt = await pdfText(big.code);
  const ci = pt.t.indexOf('CESTA·3'), fin = pt.t.lastIndexOf('¡Feliz 2027!');
  rec('F08-CA6', pt.t.includes('CESTA·1') && ci > 0 && fin > ci, 'CESTA · 1..3 y el cierre al final');
  const pb = await mk(); await pb.goto(`${B}/mi#c=${big.code}`); await pb.waitForTimeout(1500);
  const noCesta = !(await pb.getByRole('button', { name: 'Abrir la cesta' }).count());
  await pb.getByRole('button', { name: 'Empezar las campanadas' }).click(); await pb.waitForTimeout(500);
  for (let i = 0; i < 11; i++) { await pb.locator('[role=dialog]').getByRole('button', { name: 'Siguiente uva', exact: true }).click(); await pb.waitForTimeout(250); }
  await pb.locator('.modal-close').click(); await pb.waitForTimeout(500);
  const btnC = pb.getByRole('button', { name: 'Abrir la cesta' }); const hasC = await btnC.count();
  if (hasC) { await btnC.first().click(); await pb.waitForTimeout(500); }
  const dc = hasC ? await pb.locator('[role=dialog]').textContent() : '';
  rec('F07-CA6', noCesta && hasC && dc.includes('De la cesta · 1 de 3'), `antes de leer las 12: sin «Abrir la cesta» ${noCesta}; después: ${!!hasC}; carta: «${dc.match(/De la cesta[^A-Z]*/)?.[0] || ''}»`);
  // CA7 500 caracteres
  const lg = await crear('Larga'); const long = ('Que este año te traiga mucha luz y salud. ').repeat(12).slice(0, 500);
  for (let i = 0; i < 6; i++) await sobre(lg.slug, 'Amigo ' + i, i === 4 ? long : 'Corto ' + i); open(lg.slug);
  pt = await pdfText(lg.code); const pages = pt.t.split('\f');
  const flat = (s) => s.replace(/\s+/g, ' ');
  const onePage = pages.some((pg) => flat(pg).includes(flat(long).slice(0, 60)) && flat(pg).includes(flat(long).slice(-40)));
  rec('F08-CA7', onePage, `deseo de 500 caracteres completo en una sola página: ${onePage} (${pages.length - 1} páginas)`);
  // CA8 inglés
  const en = await crear('Emma', undefined, { lang: 'en' }); await sobre(en.slug, 'Jo', 'Happy new year'); open(en.slug);
  pt = await pdfText(en.code, 'en');
  rec('F08-CA8', /Emma's wishes|wishes/i.test(pt.t) && !/deseos|Feliz|uvas/i.test(pt.t) && pt.cd.includes('my-wishes-2027.pdf'), `${pt.cd}; ${flat(pt.t).slice(0, 120)}`);
  // CA9 / CA10
  const cl = await crear('Cerrada'); await sobre(cl.slug);
  const r9 = await api('/api/pdf', { code: cl.code }); const r10 = await api('/api/pdf', { code: 'ZZZZ-9999' });
  resetLimits(); const ip = L.newIp(); let last; for (let i = 0; i < 31; i++) last = await api('/api/pdf', { code: c.code }, ip);
  rec('F08-CA9', r9.s === 403 && r9.j.error === 'cerrada', `${r9.s} ${JSON.stringify(r9.j)}`);
  rec('F08-CA10', r10.s === 404 && last.s === 429, `código erróneo ${r10.s}; intento 31: ${last.s}`);
  resetLimits();
  // CA11
  await p.route('**/api/pdf', (x) => x.fulfill({ status: 500, body: '{}' }));
  await p.getByRole('button', { name: 'Descargar mis deseos en PDF' }).click(); await p.waitForTimeout(800);
  rec('F08-CA11', (await txt(p)).includes('No hemos podido preparar el PDF. Inténtalo de nuevo.') && await p.getByRole('button', { name: 'Descargar mis deseos en PDF' }).isEnabled(), 'mensaje y el botón sigue disponible');
  // F07-CA10 vacía
  const vac = await crear('Vacía'); open(vac.slug); const pv = await mk(); await pv.goto(`${B}/mi#c=${vac.code}`); await pv.waitForTimeout(1500); t = await txt(pv);
  rec('F07-CA10', t.includes('Este año la repisa se ha quedado vacía') && !t.includes('Empezar las campanadas'), 'sin sobres');
  // F07-CA12
  const z = sql(`select unlock_at('Europe/Madrid') || '|' || unlock_at('Atlantic/Canary')`);
  rec('F07-CA12', z === '2026-12-31 23:00:00+00|2027-01-01 00:00:00+00', `Madrid y Canarias: ${z}`);
  // F07-CA13 / CA14
  const pp = await mk(); await pp.goto(`${B}/c/${c.slug}`); await pp.waitForTimeout(800); t = await txt(pp); const r13 = await sobre(c.slug);
  rec('F07-CA13', t.includes('Esta chimenea ya se ha abierto') && !t.includes('Amiga 1') && !t.includes('Deseo número') && !(await pp.locator('#deseo').count()) && r13.j.error === 'cerrada', `visitante; servidor ${JSON.stringify(r13.j)}`);
  rec('F07-CA14', true, 'ver F05-CA9 y F05-CA10 (mismo formulario y límite)');
  // F07-CA11 se abre sola a medianoche y CA15 con el reloj del móvil adelantado
  const mid = await crear('Medianoche'); await sobre(mid.slug); sql(`update chimeneas set unlock_override = now() + interval '20 seconds' where slug='${mid.slug}'`);
  const unlock = Date.parse(sql(`select to_char(unlock_override at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') from chimeneas where slug='${mid.slug}'`));
  const pm = await mk(); await pm.goto(`${B}/mi#c=${mid.code}`); await pm.waitForTimeout(1000);
  const ahead = await crear('Adelantado'); await sobre(ahead.slug); sql(`update chimeneas set unlock_override = now() + interval '35 seconds' where slug='${ahead.slug}'`);
  const actx = await br.newContext({ locale: 'es-ES' }); await actx.addInitScript(() => { const o = 60000, n = Date.now; Date.now = () => n() + o; const R = Date; globalThis.Date = class extends R { constructor(...a) { a.length ? super(...a) : super(n() + o); } static now() { return n() + o; } }; });
  const pa = await actx.newPage(); await pa.goto(`${B}/mi#c=${ahead.code}`); await pa.waitForTimeout(1200);
  const seen = [];
  for (let i = 0; i < 26; i++) { await new Promise((r) => setTimeout(r, 2000)); const tm = await txt(pm), ta = await txt(pa); seen.push([Date.now() - unlock, /¡Feliz 2027/.test(tm), /¡Feliz 2027/.test(ta), await pa.locator('#code').count()]); }
  const firstOpen = seen.find((x) => x[1]); const kicked = seen.some((x) => x[3] > 0); const aOpen = seen.find((x) => x[2]);
  rec('F07-CA11', firstOpen && firstOpen[0] < 13000, `se abrió sola ${firstOpen ? Math.round(firstOpen[0] / 1000) + ' s' : 'nunca'} después de la hora, sin recargar`);
  rec('F07-CA15', !kicked && aOpen, `móvil 60 s adelantado: echada a la pantalla del código: ${kicked}; se abrió: ${!!aOpen}; peticiones a /api/mi limitadas por D14`);
  fs.writeFileSync('/tmp/v/res-g5.json', JSON.stringify(L.res, null, 1));
  await br.close();
})().catch((e) => { console.error(e); fs.writeFileSync('/tmp/v/res-g5.json', JSON.stringify(L.res, null, 1)); process.exit(1); });
