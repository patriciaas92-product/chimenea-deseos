const { chromium } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, crear, sobre, resetLimits, SOBRE } = L;
const fs = require('fs');
const txt = (p) => p.locator('body').textContent();
const mails = () => fs.existsSync('/tmp/v/mails.jsonl') ? fs.readFileSync('/tmp/v/mails.jsonl', 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : [];
(async () => {
  resetLimits();
  const br = await chromium.launch();
  const newCtx = () => br.newContext({ locale: 'es-ES', timezoneId: 'Europe/Madrid', viewport: { width: 1280, height: 900 } });
  let ctx = await newCtx(); let p = await ctx.newPage();
  // ---------- F01-CA13 ----------
  await p.route('**/api/crear', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"servidor"}' }));
  await p.goto(B + '/'); await p.getByRole('button', { name: /Crear mi chimenea/i }).first().click();
  await p.locator('#nombre').fill('Pepa'); await p.locator('#correo').fill('pepa@example.com'); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Encender mi chimenea/i }).click(); await p.waitForTimeout(600);
  rec('F01-CA13', (await txt(p)).includes('No hemos podido encender tu chimenea. Inténtalo de nuevo en un momento.'), 'servidor simulado con error 500');
  await ctx.close(); ctx = await newCtx(); p = await ctx.newPage();
  // ---------- F03 ----------
  const c = await crear('Lucía');
  await p.goto(B + '/c/' + c.slug); await p.waitForTimeout(1000);
  let t = await txt(p);
  const sel = async (g) => (await p.locator(`[role=group] [aria-pressed=true]`).allTextContents()).join('|');
  rec('F03-CA1', t.includes('Deja tu deseo a Lucía') && t.includes('0 de 12 uvas'), `pressed por defecto: ${await sel()}; aria del color: ${await p.locator('.swatch[aria-pressed=true]').first().getAttribute('aria-label')}`);
  await p.screenshot({ path: '/tmp/v/F03-form.png' });
  const prev0 = await p.locator('.preview').innerHTML();
  await p.getByRole('button', { name: 'Sin lacre' }).click(); await p.waitForTimeout(200);
  const lacreColors = await p.locator(`[aria-label="${'Color del lacre'}"]`).count();
  const prev1 = await p.locator('.preview').innerHTML();
  rec('F03-CA2', prev0 !== prev1 && lacreColors === 0, `la vista previa cambia: ${prev0 !== prev1}; grupo de color de lacre visible tras «Sin lacre»: ${lacreColors}`);
  await p.getByRole('button', { name: 'Corazón' }).click();
  await p.locator('#deseo').fill('a'.repeat(520)); await p.waitForTimeout(200);
  t = await txt(p); const val = await p.locator('#deseo').inputValue();
  rec('F03-CA3', val.length === 500 && t.includes('500/500'), `largo aceptado ${val.length}; contador «500/500»: ${t.includes('500/500')}`);
  await p.locator('#deseo').fill('');
  await p.getByRole('button', { name: /Dejar mi sobre en la repisa/ }).click(); await p.waitForTimeout(500);
  rec('F03-CA5', (await txt(p)).includes('Escribe tu nombre y tu deseo para dejar el sobre.'), 'sin nombre ni deseo');
  await p.locator('#de').fill('Ana'); await p.locator('#deseo').fill('Que 2027 te traiga luz ✨'); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Dejar mi sobre en la repisa/ }).click(); await p.waitForTimeout(1500);
  t = await txt(p);
  const enRepisa = await p.locator('.stage svg g, .stage [data-sobre]').count();
  await p.screenshot({ path: '/tmp/v/F03-enviado.png' });
  const gracias = t.includes('¡Gracias, Ana!') && t.includes('Tu sobre ya está en la repisa de') && t.includes('Crea la tuya') && t.includes('Dejar otro sobre') && !(await p.locator('#deseo').count());
  await p.getByRole('button', { name: 'Dejar otro sobre' }).click(); await p.waitForTimeout(300);
  const otra = (await txt(p)).includes('1 de 12 uvas') && (await p.locator('#deseo').count()) === 1;
  rec('F03-CA4', gracias && otra && enRepisa > 0 && sql(`select count(*) from sobres s join chimeneas c on c.id=s.chimenea_id where c.slug='${c.slug}'`) === '1', `panel de gracias con «Crea la tuya» y «Dejar otro sobre» (sin formulario): ${gracias}; al pulsar «Dejar otro sobre» vuelve el formulario con 1 de 12 uvas: ${otra}; 1 sobre en la base`);
  const r6 = await sobre(c.slug, 'Ana', 'x'.repeat(501));
  rec('F03-CA6', r6.s === 400, `501 caracteres: HTTP ${r6.s}`);
  const r7 = await sobre(c.slug, 'Ana', 'hola', { color: 'fucsia' });
  rec('F03-CA7', r7.s === 400, `color «fucsia»: HTTP ${r7.s}`);
  // CA13 otra persona ve el sobre sin nombre
  const v = await api('/api/chimenea/' + c.slug, null, undefined, 'GET');
  const vs = JSON.stringify(v.j);
  rec('F03-CA13', v.s === 200 && !vs.includes('Ana') && !vs.includes('luz') && /rosa|color/.test(vs), `respuesta pública: ${vs.slice(0, 160)}`);
  // CA8 llena + concurrencia
  const full = await crear('Rosa');
  for (let i = 0; i < 29; i++) { if (i % 14 === 13) resetLimits(); await sobre(full.slug, 'P' + i, 'deseo ' + i); }
  resetLimits();
  const [x1, x2] = await Promise.all([sobre(full.slug, 'A', 'último A'), sobre(full.slug, 'B', 'último B')]);
  const n = sql(`select count(*) from sobres s join chimeneas c on c.id=s.chimenea_id where c.slug='${full.slug}'`);
  await p.goto(B + '/c/' + full.slug); await p.waitForTimeout(800); t = await txt(p);
  rec('F03-CA8', n === '30' && [x1.s, x2.s].sort().join() === '200,409' && t.includes('Esta chimenea ya está llena') && t.includes('Rosa ya tiene sus 30 sobres esperando al 1 de enero. ¿Y si enciendes la tuya?'), `2 envíos simultáneos al 30.º: ${x1.s}/${x2.s} (${JSON.stringify([x1.j, x2.j])}); total ${n}`);
  // texto del 25.º perdedor en pantalla: mock de respuesta llena
  await p.goto(B + '/c/' + c.slug); await p.waitForTimeout(600);
  await p.route('**/api/sobre', (r) => r.fulfill({ status: 409, contentType: 'application/json', body: '{"error":"llena"}' }));
  await p.locator('#de').fill('B'); await p.locator('#deseo').fill('hola'); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Dejar mi sobre en la repisa/ }).click(); await p.waitForTimeout(600);
  rec('F03-CA8b', (await txt(p)).includes('Esta chimenea ya está llena: tiene sus 30 sobres.'), 'mensaje para quien pierde la carrera del 30.º');
  await p.unroute('**/api/sobre');
  // CA9
  await p.goto(B + '/c/no-existe-zzzz'); await p.waitForTimeout(600); t = await txt(p);
  rec('F03-CA9', t.includes('No encontramos esta chimenea') && t.includes('Revisa el enlace que te han enviado. O enciende la tuya.'), '/c/no-existe-zzzz');
  // CA10 abierta
  const op = await crear('Abierta');
  sql(`update chimeneas set unlock_override = now() - interval '1 hour' where slug='${op.slug}'`);
  await p.goto(B + '/c/' + op.slug); await p.waitForTimeout(800); t = await txt(p);
  const r10 = await sobre(op.slug);
  rec('F03-CA10', t.includes('Esta chimenea ya se ha abierto') && !(await p.locator('#deseo').count()) && r10.j?.error === 'cerrada', `pantalla sin formulario; servidor ${r10.s} ${JSON.stringify(r10.j)}`);
  // CA11 límites
  resetLimits(); const lim = await crear('Limite'); const ip = L.newIp(); const s = [];
  for (let i = 0; i < 16; i++) s.push((await sobre(lim.slug, 'X', 'd' + i, {}, ip)).s);
  resetLimits(); const ip2 = L.newIp(); const s2 = [];
  for (let i = 0; i < 31; i++) { const ch = i % 2 ? full.slug : (await crear('H' + i)).slug; s2.push((await sobre(ch, 'X', 'd', {}, ip2)).s); }
  rec('F03-CA11', s.slice(0, 15).every((x) => x === 200) && s[15] === 429 && s2[30] === 429 && !s2.slice(0, 30).includes(429), `misma chimenea y conexión: ${s.join(',')}; 31 a varias desde una conexión, el 31.º: ${s2[30]}`);
  resetLimits();
  const a = await sobre(c.slug, 'R', 'r', { web: 'x' }), b = await sobre(c.slug, 'R', 'r', { ms: 900 }), cc = await sobre(c.slug, 'R', 'reloj', { t0: Date.now() + 300000, ms: 25000 });
  rec('F03-CA12', a.s === 400 && b.s === 400 && cc.s === 200, `trampa ${a.s}; 0,9 s ${b.s}; reloj +5 min ${cc.s}`);
  // CA14 tras_sobre: el aviso «Crea la tuya» lleva el origen
  await p.goto(B + '/c/' + c.slug); await p.waitForTimeout(600);
  await p.locator('#de').fill('Kike'); await p.locator('#deseo').fill('Salud'); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Dejar mi sobre en la repisa/ }).click(); await p.waitForTimeout(1200);
  await p.getByRole('link', { name: 'Crea la tuya' }).first().click().catch(() => p.getByRole('button', { name: 'Crea la tuya' }).first().click());
  const port0 = +sql(`select count(*) from eventos where tipo='portada'`), ini0 = +sql(`select count(*) from eventos where tipo='crear_inicio'`);
  await p.waitForTimeout(1500);
  const directoForm = (await p.locator('#nombre').count()) === 1 && !p.url().includes('crear=1');
  const port1 = +sql(`select count(*) from eventos where tipo='portada'`), ini1 = +sql(`select count(*) from eventos where tipo='crear_inicio'`);
  const ev0 = +sql(`select count(*) from eventos where tipo='crear_ok' and dato='tras_sobre'`);
  await p.locator('#nombre').fill('Kike'); await p.locator('#correo').fill(`kike${Date.now()}@example.com`); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Encender mi chimenea/i }).click(); await p.waitForTimeout(1500);
  rec('F03-CA14', directoForm && port1 === port0 && ini1 <= ini0 + 1 && +sql(`select count(*) from eventos where tipo='crear_ok' and dato='tras_sobre'`) === ev0 + 1, `«Crea la tuya» abre directo el formulario (sin pasar por la portada): ${directoForm}; visitas a portada +${port1 - port0}; crear_inicio +${ini1 - ini0} (una vez por sesión); crear_ok tras_sobre +1`);
  await ctx.close();
  // ---------- F05 ----------
  resetLimits(); ctx = await newCtx(); p = await ctx.newPage();
  const m = await crear('Lucía');
  for (let i = 0; i < 3; i++) await sobre(m.slug, 'Amigo' + i, 'Deseo secreto ' + i);
  await p.goto(B + '/mi'); await p.locator('#code').fill(m.code); await p.getByRole('button', { name: /^Entrar/ }).click(); await p.waitForTimeout(1500);
  t = await txt(p);
  rec('F05-CA1', t.includes('Tu chimenea') && t.includes('3 de 12 uvas'), 'entra con el código y ve «3 de 12 uvas»');
  rec('F05-CA4', !t.includes('Amigo0') && !t.includes('Deseo secreto'), `sin nombres ni textos en pantalla; uvas encendidas: ${await p.locator('[class*=uva][class*=on], .grape.on, [data-on=true]').count()}`);
  await p.screenshot({ path: '/tmp/v/F05-3sobres.png' });
  const mi = await api('/api/mi', { code: m.code });
  rec('F05-CA6', mi.s === 200 && !JSON.stringify(mi.j).includes('Amigo') && !JSON.stringify(mi.j).includes('Deseo secreto'), `respuesta: ${JSON.stringify(mi.j).slice(0, 200)}`);
  await p.reload(); await p.waitForTimeout(1500);
  rec('F05-CA3', (await txt(p)).includes('Tu chimenea') && !(await p.locator('#code').count()), 'al recargar entra sola');
  { const mm = (await txt(p)).match(/Se abren en\s*(\d+) d (\d+) h (\d+) min/); const left = Date.parse('2027-01-01T00:00:00+01:00') - Date.now();
    const exp = [Math.floor(left/864e5), Math.floor(left%864e5/36e5), Math.floor(left%36e5/6e4)];
    rec('F05-CA11', mm && +mm[1] === exp[0] && +mm[2] === exp[1] && Math.abs(+mm[3] - exp[2]) <= 1, `pantalla «${mm?.[0]}»; esperado ${exp[0]} d ${exp[1]} h ${exp[2]} min hasta 1/1 00:00 Madrid`); }
  // CA7 pared
  const wb = p.locator('[aria-labelledby="pared-mi"] button'); await wb.nth(3).click(); await p.waitForTimeout(800);
  const w1 = sql(`select wall from chimeneas where slug='${m.slug}'`);
  await p.reload(); await p.waitForTimeout(1500);
  const pressed = await p.locator('[aria-labelledby="pared-mi"] [aria-pressed=true]').textContent().catch(() => '?');
  await p.route('**/api/pared', (r) => r.fulfill({ status: 500, body: '{}' }));
  await wb.nth(0).click(); await p.waitForTimeout(800);
  const after = await p.locator('[aria-labelledby="pared-mi"] [aria-pressed=true]').textContent().catch(() => '?');
  rec('F05-CA7', w1 === 'rayas' && pressed.includes('Rayas') && after.includes('Rayas'), `guardada «${w1}»; tras recargar «${pressed.trim()}»; si falla el guardado queda «${after.trim()}»`);
  await p.unroute('**/api/pared');
  await p.getByRole('button', { name: 'Salir de esta chimenea' }).click(); await p.waitForTimeout(600);
  const out1 = await p.locator('#code').count(); await p.reload(); await p.waitForTimeout(1200);
  rec('F05-CA8', out1 && await p.locator('#code').count(), 'vuelve a la pantalla del código y al recargar sigue fuera');
  await p.locator('#code').fill('ZZZZ-9999'); await p.getByRole('button', { name: /^Entrar/ }).click(); await p.waitForTimeout(800);
  rec('F05-CA9', (await txt(p)).includes('Ese código no corresponde a ninguna chimenea. Revísalo o pide uno nuevo abajo.'), 'código ZZZZ-9999');
  // CA2 enlace del correo con #c=
  await ctx.close(); ctx = await newCtx(); p = await ctx.newPage();
  await p.goto(`${B}/mi?o=bienvenida#c=${encodeURIComponent(m.code)}`); await p.waitForTimeout(1500);
  rec('F05-CA2', (await txt(p)).includes('Tu chimenea') && !p.url().includes(m.code), `URL tras entrar: ${p.url().replace(B, '')}`);
  // CA5
  const f15 = await crear('Quince'); resetLimits();
  for (let i = 0; i < 15; i++) { if (i === 14) resetLimits(); await sobre(f15.slug, 'A' + i, 'd'); }
  await p.evaluate((c) => localStorage.setItem('chimenea-code', c), f15.code); await p.goto(B + '/mi'); await p.waitForTimeout(1500); t = await txt(p);
  const ok15 = t.includes('¡12 uvas! 15 sobres') && t.includes('Los que no caben en la repisa esperan en la cesta.');
  await p.screenshot({ path: '/tmp/v/F05-15sobres.png' });
  await p.evaluate((c) => localStorage.setItem('chimenea-code', c), full.code); await p.goto(B + '/mi'); await p.waitForTimeout(1500); t = await txt(p);
  rec('F05-CA5', ok15 && t.includes('Tu chimenea está llena: 30 sobres. ¡Enhorabuena!'), `15 sobres: ${ok15}; 30: ${t.includes('Tu chimenea está llena: 30 sobres')}`);
  // CA10
  resetLimits(); const ipc = L.newIp(); const sc = [];
  for (let i = 0; i < 31; i++) sc.push((await api('/api/mi', { code: 'ZZZZ-9999' }, ipc)).s);
  rec('F05-CA10', sc[29] === 404 && sc[30] === 429, `intento 30: ${sc[29]}; intento 31: ${sc[30]}`);
  // ---------- F06 ----------
  resetLimits(); await ctx.close(); ctx = await newCtx(); p = await ctx.newPage();
  const own = await crear('Olga'); const nm0 = mails().length;
  await p.goto(B + '/mi'); await p.locator('input[type=email]').fill(own.email); await p.getByRole('button', { name: /^Enviar/ }).click(); await p.waitForTimeout(2000);
  t = await txt(p); const M1 = mails().slice(nm0); const rm = M1.find((x) => JSON.stringify(x.body).includes(own.email));
  rec('F06-CA1', t.includes('Enviado ✓') && t.includes('Si ese correo tiene alguna chimenea, te llegará un enlace') && rm, `correo capturado: asunto «${rm?.body?.subject}»`);
  const nm1 = mails().length;
  const ghost = await api('/api/recuperar', { email: 'nadie@example.com', lang: 'es' }); await new Promise((r) => setTimeout(r, 1500));
  rec('F06-CA2', ghost.s === 200 && JSON.stringify(ghost.j) === '{"ok":true}' && mails().length === nm1, `respuesta idéntica ${JSON.stringify(ghost.j)}; correos nuevos: ${mails().length - nm1}`);
  const link = (JSON.stringify(rm?.body).match(/\/mi\/recuperar\?t=([A-Za-z0-9_-]+)/) || [])[1];
  const h0 = sql(`select code_hash from chimeneas where slug='${own.slug}'`);
  await p.goto(`${B}/mi/recuperar?t=${link}`); await p.waitForTimeout(1000); t = await txt(p);
  rec('F06-CA3', t.includes('Crea un código nuevo') && t.includes('Al pulsar el botón, tu código anterior dejará de funcionar') && sql(`select code_hash from chimeneas where slug='${own.slug}'`) === h0, 'pantalla y código sin cambiar');
  await p.getByRole('button', { name: /Crear mi código nuevo/ }).click(); await p.waitForTimeout(1500); t = await txt(p);
  const old = await api('/api/mi', { code: own.code });
  rec('F06-CA4', t.includes('Este es tu código nuevo') && t.includes('Guárdalo bien. Ya está guardado también en este navegador.') && old.s === 404, `código anterior: HTTP ${old.s}`);
  await p.goto(`${B}/mi/recuperar?t=${link}`); await p.waitForTimeout(800); 
  const btn = p.getByRole('button', { name: /Crear mi código nuevo/ }); if (await btn.count()) { await btn.click(); await p.waitForTimeout(1000); }
  t = await txt(p);
  rec('F06-CA5', t.includes('Este enlace ya se ha usado o ha caducado') && /Pedir otro enlace/.test(t), 'segundo uso del mismo enlace');
  // CA6 caducado
  resetLimits(); const nm2 = mails().length; await api('/api/recuperar', { email: own.email }); await new Promise((r) => setTimeout(r, 1500));
  const l6 = (JSON.stringify(mails().slice(nm2)).match(/recuperar\?t=([A-Za-z0-9_-]+)/) || [])[1];
  sql(`update recuperaciones set expires_at = now() - interval '1 minute' where chimenea_id=(select id from chimeneas where slug='${own.slug}')`);
  const r6x = await api('/api/recuperar/confirmar', { t: l6 });
  rec('F06-CA6', r6x.s === 410, `enlace con más de 30 min: HTTP ${r6x.s}`);
  // CA7 dos enlaces
  resetLimits(); const nm3 = mails().length; await api('/api/recuperar', { email: own.email }); await new Promise((r) => setTimeout(r, 1200)); await api('/api/recuperar', { email: own.email }); await new Promise((r) => setTimeout(r, 1500));
  const ls = [...new Set([...JSON.stringify(mails().slice(nm3)).matchAll(/recuperar\?t=([A-Za-z0-9_-]+)/g)].map((x) => x[1]))];
  const u1 = await api('/api/recuperar/confirmar', { t: ls[0] }), u2 = await api('/api/recuperar/confirmar', { t: ls[1] });
  rec('F06-CA7', ls.length === 2 && u1.s === 200 && u2.s === 410, `${ls.length} enlaces; uso del 1.º ${u1.s}; luego el 2.º ${u2.s}`);
  // CA8
  resetLimits(); const ip8 = L.newIp(); const s8 = [];
  for (let i = 0; i < 6; i++) s8.push((await api('/api/recuperar', { email: `x${i}@example.com` }, ip8)).s);
  resetLimits(); const nm4 = mails().length;
  for (let i = 0; i < 4; i++) { await api('/api/recuperar', { email: own.email }); await new Promise((r) => setTimeout(r, 700)); }
  await new Promise((r) => setTimeout(r, 1500));
  const sent = mails().slice(nm4).filter((x) => JSON.stringify(x.body).includes(own.email)).length;
  rec('F06-CA8', s8[4] === 200 && s8[5] === 429 && sent === 3, `misma conexión: ${s8.join(',')}; 4 peticiones al mismo correo → ${sent} correos`);
  fs.writeFileSync('/tmp/v/res-g1b.json', JSON.stringify(L.res, null, 1));
  await br.close();
})().catch((e) => { console.error(e); fs.writeFileSync('/tmp/v/res-g1b.json', JSON.stringify(L.res, null, 1)); process.exit(1); });
