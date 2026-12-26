const { chromium } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, crear, sobre, resetLimits } = L;
const fs = require('fs');
(async () => {
  resetLimits();
  const br = await chromium.launch();
  const ctx = await br.newContext({ locale: 'es-ES', timezoneId: 'Europe/Madrid', viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  // ---------- F01 ----------
  await p.goto(B + '/');
  await p.getByRole('button', { name: /Crear mi chimenea/i }).first().click().catch(async () => p.getByRole('link', { name: /Crear mi chimenea/i }).first().click());
  await p.waitForTimeout(500);
  const t1 = await p.locator('body').textContent();
  rec('F01-CA1', /Paso 1 de 2/.test(t1) && /Enciende tu chimenea/.test(t1) && await p.locator('#nombre').count() && await p.locator('#correo').count() && await p.locator('input[type=checkbox]').count(), t1.match(/Paso 1 de 2[^\n]*/)?.[0]);
  await p.locator('#nombre').fill('Marta');
  await p.waitForTimeout(200);
  const prev = await p.locator('body').textContent();
  const wallBtns = p.locator('[aria-labelledby="pared-label"] button');
  const bg0 = await p.evaluate(() => document.querySelector('.scene, .fireplace, [class*=wall]')?.outerHTML.slice(0, 300));
  await wallBtns.nth(1).click(); await p.waitForTimeout(300);
  const bg1 = await p.evaluate(() => document.querySelector('.scene, .fireplace, [class*=wall]')?.outerHTML.slice(0, 300));
  rec('F01-CA2', /La chimenea de Marta/.test(prev) && bg0 !== bg1, `título «La chimenea de Marta»: ${/La chimenea de Marta/.test(prev)}; la escena cambia al pulsar la 2.ª pared: ${bg0 !== bg1}`);
  await p.screenshot({ path: '/tmp/v/F01-paso1.png' });
  // CA5 (pantalla): correo inválido
  await p.locator('#correo').fill('no-es-correo');
  const before = sql('select count(*) from chimeneas');
  await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Encender mi chimenea/i }).click(); await p.waitForTimeout(600);
  const t5 = await p.locator('body').textContent();
  rec('F01-CA5', /Escribe tu nombre y un correo válido para seguir\./.test(t5) && sql('select count(*) from chimeneas') === before, 'mensaje visible y 0 chimeneas nuevas');
  const mail = `marta${Date.now()}@example.com`;
  await p.locator('#correo').fill(mail);
  await p.locator('input[type=checkbox]').check();
  await p.getByRole('button', { name: /Encender mi chimenea/i }).click();
  await p.getByText(/Paso 2 de 2/).waitFor({ timeout: 8000 }).catch(() => {});
  const t3 = await p.locator('body').textContent();
  const code = ((await p.locator('.code').first().textContent().catch(()=>''))||'').trim().match(/^[A-Z0-9]{4}-[A-Z0-9]{4}$/)?.[0];
  rec('F01-CA3', /Paso 2 de 2/.test(t3) && /Está encendida/.test(t3) && code && t3.includes(`Te hemos enviado el código a ${mail}`), `código ${code ? code.slice(0,2)+'**-****' : 'no visto'}; aviso de correo: ${t3.includes('Te hemos enviado el código a')}`);
  await p.screenshot({ path: '/tmp/v/F01-paso2.png' });
  const slug = sql(`select slug from chimeneas where email='${mail}'`);
  await p.goto(B + '/c/' + slug); await p.waitForTimeout(800);
  const t4a = await p.locator('body').textContent();
  await p.goto(B + '/mi'); await p.waitForTimeout(1500);
  const t4b = await p.locator('body').textContent();
  rec('F01-CA4', /Deja tu deseo a Marta/.test(t4a) && /Tu chimenea/.test(t4b) && !(await p.locator('#code').count()), `/c/${slug}: formulario de sobre; /mi entra sin código: ${!(await p.locator('#code').count())}`);
  // CA7 consentimiento
  const cons = sql(`select consent_version, length(consent_text) from suscriptores where email='${mail}'`);
  const c2 = await crear('Sin casilla');
  rec('F01-CA7', cons && sql(`select count(*) from suscriptores where email='${c2.email}'`) === '0', `con casilla: ${cons}; sin casilla: 0 filas`);
  // CA8 código no en claro
  const cols = sql(`select string_agg(column_name, ',') from information_schema.columns where table_name='chimeneas'`);
  const enClaro = code ? sql(`select count(*) from chimeneas where row_to_json(chimeneas)::text like '%${code}%'`) : '?';
  rec('F01-CA8', enClaro === '0' && sql(`select length(code_hash) from chimeneas where slug='${slug}'`) === '64', `columnas: ${cols}; filas con el código en claro: ${enClaro}`);
  // CA6
  const r6 = await api('/api/crear', { name: 'x'.repeat(31), email: 'largo@example.com', web: '', ms: 5000 });
  rec('F01-CA6', r6.s === 400 && sql(`select count(*) from chimeneas where email='largo@example.com'`) === '0', `HTTP ${r6.s} ${JSON.stringify(r6.j)}`);
  // CA9
  const a = await crear('Lucía'), b = await crear('Lucía');
  rec('F01-CA9', a.slug && b.slug && a.slug !== b.slug, `${a.slug} ≠ ${b.slug}`);
  // CA10: zona horaria donde ya es 1/1 -> simulamos con tz Pacific/Kiritimati? hoy 26/12: no es 1/1. Probamos la función de servidor
  { const f = async (tz) => (await fetch('http://localhost:3101/api/crear', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': L.newIp() }, body: JSON.stringify({ name: 'Fin', email: `fin${Date.now()}${tz.length}@example.com`, tz, web: '', ms: 5000 }) })).status;
  const m = await f('Europe/Madrid'), ny = await f('America/New_York');
  rec('F01-CA10', m === 410 && ny === 200, `reloj del servidor en 01/01/2027 00:30 UTC: Madrid (ya es 1/1) ${m}; Nueva York (aún 31/12) ${ny}`); }
  // CA11
  resetLimits();
  const ip = L.newIp(); let s11 = [];
  for (let i = 0; i < 11; i++) s11.push((await api('/api/crear', { name: 'Lim', email: `lim${i}x${Date.now()}@example.com`, web: '', ms: 5000 }, ip)).s);
  const em = `mismo${Date.now()}@example.com`; let s11b = [];
  for (let i = 0; i < 6; i++) s11b.push((await api('/api/crear', { name: 'Lim', email: em, web: '', ms: 5000 })).s);
  rec('F01-CA11', s11.slice(0,10).every(x=>x===200) && s11[10]===429 && s11b.slice(0,5).every(x=>x===200) && s11b[5]===429, `misma IP: ${s11.join(',')}; mismo correo: ${s11b.join(',')}`);
  // CA12
  const r12a = await api('/api/crear', { name: 'Robot', email: 'r1@example.com', web: 'http://spam', ms: 5000 });
  const r12b = await api('/api/crear', { name: 'Robot', email: 'r2@example.com', web: '', ms: 800 });
  const r12c = await api('/api/crear', { name: 'Reloj', email: 'r3@example.com', web: '', t0: Date.now() + 5*60000, ms: 30000 });
  rec('F01-CA12', r12a.s === 400 && r12b.s === 400 && r12c.s === 200, `campo trampa: ${r12a.s}; 0,8 s: ${r12b.s}; reloj +5 min y 30 s escribiendo: ${r12c.s}`);
  // CA14
  const evBefore = sql(`select count(*) from eventos where tipo='crear_ok' and dato='tras_sobre'`);
  await crear('Tras', undefined, { origen: 'tras_sobre' });
  rec('F01-CA14', +sql(`select count(*) from eventos where tipo='crear_ok' and dato='tras_sobre'`) === +evBefore + 1, 'evento crear_ok con dato tras_sobre +1');
  fs.writeFileSync('/tmp/v/g1-state.json', JSON.stringify({ slug, code, mail }));
  await br.close();
  fs.writeFileSync('/tmp/v/res-g1a.json', JSON.stringify(L.res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
