const { chromium, devices } = require('playwright');
const L = require('./lib'); const { B, sql, api, rec, crear, sobre, resetLimits } = L;
const fs = require('fs');
const txt = (p) => p.locator('body').textContent();
const mails = () => fs.readFileSync('/tmp/v/mails.jsonl', 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
(async () => {
  resetLimits();
  const br = await chromium.launch();
  let ctx = await br.newContext({ locale: 'es-ES', timezoneId: 'Europe/Madrid', viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'], acceptDownloads: true });
  let p = await ctx.newPage();
  // Crear por la pantalla para ver el panel de compartir
  await p.goto(B + '/'); await p.getByRole('button', { name: /Crear mi chimenea/i }).first().click();
  await p.locator('#nombre').fill('Lucía'); const mail = `lu${Date.now()}@example.com`; await p.locator('#correo').fill(mail); await p.waitForTimeout(2100);
  await p.getByRole('button', { name: /Encender mi chimenea/i }).click(); await p.getByText('Paso 2 de 2').waitFor();
  const code = (await p.locator('.code').first().textContent()).trim();
  const slug = sql(`select slug from chimeneas where email='${mail}'`);
  await p.getByRole('button', { name: 'Copiar', exact: true }).click(); await p.waitForTimeout(300);
  const clip1 = await p.evaluate(() => navigator.clipboard.readText());
  rec('F02-CA1', clip1.includes('/c/' + slug) && (await txt(p)).includes('Copiado ✓'), `portapapeles: ${clip1}`);
  const wa = await p.locator('a[href^="https://wa.me"]').first().getAttribute('href');
  const waTxt = decodeURIComponent(wa.split('text=')[1]);
  rec('F02-CA3', waTxt.startsWith('He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero:') && waTxt.includes(`/c/${slug}?d=wa`), `texto: ${waTxt}`);
  const mt = await p.locator('a[href^="mailto:"]').first().getAttribute('href');
  const mtd = decodeURIComponent(mt);
  rec('F02-CA6', mtd.includes('subject=¿Me dejas un deseo para 2027?') && mtd.includes(`/c/${slug}?d=correo`), mtd.slice(0, 200));
  await p.locator('details summary').first().click(); await p.waitForTimeout(200);
  await p.getByRole('button', { name: 'Copiar mensaje' }).click(); await p.waitForTimeout(300);
  const clip2 = await p.evaluate(() => navigator.clipboard.readText());
  rec('F02-CA7', clip2.includes('He encendido mi chimenea') && clip2.includes('/c/' + slug) && (await txt(p)).includes('Mensaje copiado ✓'), `portapapeles: ${clip2.slice(0, 140)}`);
  let [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Descargar imagen con mi enlace' }).click()]);
  await dl.saveAs('/tmp/v/post.png'); await p.waitForTimeout(300);
  rec('F02-CA5', dl.suggestedFilename() === 'mi-chimenea-2027.png' && (await txt(p)).includes('Imagen descargada, con tu enlace escrito. Compártela donde quieras.'), `archivo ${dl.suggestedFilename()}`);
  [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Historia de Instagram o estado' }).click()]);
  await dl.saveAs('/tmp/v/historia.png'); await p.waitForTimeout(300);
  const dim = require('child_process').execSync('python3 -c "import struct;d=open(\'/tmp/v/historia.png\',\'rb\').read(24);print(*struct.unpack(\'>II\',d[16:24]))"').toString().trim();
  const [w, h] = dim.split(' ').map(Number);
  rec('F02-CA4', h > w && /sticker «Enlace»/.test(await txt(p)), `imagen ${w}×${h} (${dl.suggestedFilename()}); nota: ${(await txt(p)).match(/Imagen descargada[^.]*\./)?.[0]}`);
  // CA9: el código no aparece en mensajes ni en las direcciones de las imágenes
  const html = await p.content();
  const shareBits = [clip1, clip2, waTxt, mtd, html.match(/\/c\/[a-z0-9-]+\/(imagen|historia)[^"']*/g)?.join(' ') || ''].join(' ');
  rec('F02-CA9', !shareBits.includes(code), `el código no está en enlace, mensajes ni rutas de imagen (${(html.match(/\/c\/[a-z0-9-]+\/(imagen|historia)[^"']*/g) || []).slice(0,2).join(', ')}); las imágenes solo reciben el enlace público`);
  // CA10 vista previa
  const page = await (await fetch(`${B}/c/${slug}`)).text();
  const og = page.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  const ogr = og ? await fetch(og.replace(/^https?:\/\/[^/]+/, B)) : null;
  rec('F02-CA10', og && og.includes(`/c/${slug}/`) && ogr?.status === 200 && ogr.headers.get('content-type').includes('image'), `og:image ${og?.replace(/^https?:\/\/[^/]+/, '')} → ${ogr?.status} ${ogr?.headers.get('content-type')}`);
  // CA8 canal
  const e0 = +sql(`select count(*) from eventos where canal='wa'`);
  const p2 = await ctx.newPage(); await p2.goto(`${B}/c/${slug}?d=wa`); await p2.waitForTimeout(2500);
  const e1 = +sql(`select count(*) from eventos where canal='wa'`);
  rec('F02-CA8', e1 > e0, `eventos con canal wa: ${e0} → ${e1} (${sql(`select tipo from eventos where canal='wa' order by at desc limit 1`)})`);
  await p2.close();
  // CA2: móvil con menú del sistema
  const mctx = await br.newContext({ ...devices['iPhone 13'], locale: 'es-ES' });
  await mctx.addInitScript(() => { navigator.share = async (d) => { window.__shared = d; }; navigator.canShare = () => true; });
  const mp = await mctx.newPage(); await mp.goto(`${B}/mi#c=${code}`); await mp.waitForTimeout(2000);
  await mp.getByRole('button', { name: /Compartir/ }).first().click(); await mp.waitForTimeout(400);
  const sh = await mp.evaluate(() => window.__shared);
  rec('F02-CA2', sh && sh.text?.includes('He encendido') && sh.url?.includes(`/c/${slug}?d=nativo`), JSON.stringify(sh));
  // ---------- F04 ----------
  const walls = ['madera', 'ladrillo', 'vichy', 'rayas', 'universo', 'fiesta'];
  const v = await crear('Lucía');
  await p.goto(`${B}/c/${v.slug}`); await p.waitForTimeout(800);
  let t = await txt(p);
  const basket0 = await p.locator('.basket').getAttribute('aria-label');
  rec('F04-CA2', (await p.locator('.scene .env-btn').count()) === 0 && basket0 === 'La cesta · desde el sobre 13', `sobres en la escena: ${await p.locator('.scene .env-btn').count()}; cesta: «${basket0}»`);
  rec('F04-CA7', (await p.locator('.scene').textContent()).includes('La chimenea de Lucía') || t.includes('La chimenea de Lucía'), 'placa');
  const looks = ['rosa', 'verde', 'azul', 'dorado', 'blanco'];
  const COLORS = Object.keys(JSON.parse(require('child_process').execSync(`cd /home/user/chimenea-deseos && node -e "const s=require('fs').readFileSync('src/lib/catalogo.ts','utf8');const m=s.match(/export const COLORS[^=]*=\\s*({[\\s\\S]*?^});/m);console.log(JSON.stringify(Object.fromEntries([...m[1].matchAll(/^\\s*(\\w+):/gm)].map(x=>[x[1],1]))))"`).toString()));
  for (let i = 0; i < 5; i++) await sobre(v.slug, 'A' + i, 'd', { color: COLORS[i % COLORS.length] });
  await p.reload(); await p.waitForTimeout(800);
  const fills = await p.locator('.scene .env-btn svg rect:first-of-type').evaluateAll((els) => els.map((e) => e.getAttribute('fill')));
  rec('F04-CA3', fills.length === 5 && new Set(fills).size === 5, `5 sobres con colores ${COLORS.slice(0,5).join(',')} → rellenos ${fills.join(',')}`);
  const lbl = await p.locator('.scene .env-btn').first().getAttribute('aria-label');
  for (let i = 0; i < 8; i++) await sobre(v.slug, 'B' + i, 'd');
  await p.reload(); await p.waitForTimeout(800);
  const b13 = await p.locator('.basket').getAttribute('aria-label'); const t13 = await p.locator('.basket-tag, .basket').allTextContents();
  resetLimits(); for (let i = 0; i < 2; i++) await sobre(v.slug, 'C' + i, 'd');
  await p.reload(); await p.waitForTimeout(800);
  const b15 = await p.locator('.basket').getAttribute('aria-label'); const t15 = await p.locator('.basket-tag, .basket').allTextContents();
  rec('F04-CA4', t13.join(' ').includes('+1 sobre') && t15.join(' ').includes('+3 sobres'), `13: «${t13.join(' ').trim()}»; 15: «${t15.join(' ').trim()}»`);
  rec('F04-CA6', lbl === 'Sobre cerrado' && b15 === 'Cesta con 3 sobres más', `sobre: «${lbl}»; cesta: «${b15}»`);
  // CA1 paredes: hoja de contacto
  for (const w of walls) { sql(`update chimeneas set wall='${w}' where slug='${v.slug}'`); await p.reload(); await p.waitForTimeout(700); await p.locator('.scene-box').first().screenshot({ path: `/tmp/v/pared-${w}.png` }); }
  rec('F04-CA1', walls.every((w) => fs.statSync(`/tmp/v/pared-${w}.png`).size > 20000), 'capturas de las 6 paredes generadas; revisión visual en paredes.png (fondo y guirnalda propios, letras legibles)');
  // CA5 móvil
  const mp2 = await mctx.newPage(); await mp2.goto(`${B}/c/${v.slug}`); await mp2.waitForTimeout(1200);
  const box = await mp2.locator('.scene').boundingBox(); const vw = mp2.viewportSize().width;
  const rows = await mp2.locator('.scene .row').count();
  await mp2.screenshot({ path: '/tmp/v/F04-movil.png' });
  rec('F04-CA5', box && box.x >= -1 && box.x + box.width <= vw + 1 && rows === 2, `ancho ${vw}px; escena de ${Math.round(box.x)} a ${Math.round(box.x + box.width)}px; filas de repisa: ${rows}`);
  // ---------- F10 ----------
  const en = await br.newContext({ locale: 'en-US' }); const ep = await en.newPage(); await ep.goto(B + '/'); await ep.waitForTimeout(800);
  const es = await br.newContext({ locale: 'es-ES' }); const sp = await es.newPage(); await sp.goto(B + '/'); await sp.waitForTimeout(800);
  const enT = await txt(ep), esT = await txt(sp);
  rec('F10-CA1', /Create my fireplace/i.test(enT) && /Crear mi chimenea/.test(esT), `en-US: ${/Create my fireplace/i.test(enT)}; es-ES: ${/Crear mi chimenea/.test(esT)}`);
  const lang0 = await sp.locator('html').getAttribute('lang');
  await sp.getByRole('button', { name: 'EN', exact: true }).click(); await sp.waitForTimeout(400);
  const after = await txt(sp); const lang1 = await sp.locator('html').getAttribute('lang');
  await sp.goto(B + '/mi'); await sp.waitForTimeout(800); const after2 = await txt(sp);
  rec('F10-CA2', /Create my fireplace/i.test(after) && !/Crear mi chimenea/.test(after) && /code/i.test(after2) && !/Tu código/.test(after2), 'cambia sin recargar y sigue en EN en /mi');
  rec('F10-CA6', lang0 === 'es' && lang1 === 'en', `lang: ${lang0} → ${lang1}`);
  await sp.goto(B + '/'); await sp.getByRole('button', { name: /Create my fireplace/i }).first().click(); await sp.waitForTimeout(400);
  const enForm = await txt(sp); await p.goto(B + '/'); await p.getByRole('button', { name: /Crear mi chimenea/i }).first().click(); await p.waitForTimeout(400); const esForm = await txt(p);
  rec('F10-CA5', /Los correos te llegarán en español/.test(esForm) && /Your emails will arrive in English/.test(enForm), `ES: «${esForm.match(/[^.]*(idioma|español)[^.]*\./i)?.[0]?.trim()}» · EN: «${enForm.match(/[^.]*(English|language)[^.]*\./i)?.[0]?.trim()}»`);
  // CA4 correos en inglés (bienvenida aquí; recordatorio y aviso con F09/F18)
  const n0 = mails().length; const ce = await crear('Emma', undefined, { lang: 'en' });
  const wm = mails().slice(n0).find((m) => JSON.stringify(m.body).includes(ce.email));
  rec('F10-CA4', wm && /fireplace/i.test(wm.body.subject) && !/chimenea/i.test(wm.body.text.replace(/chimeneadedeseos|\/c\/|localhost[^\s]*/g, '')), `bienvenida: «${wm?.body.subject}»`);
  fs.writeFileSync('/tmp/v/res-g2.json', JSON.stringify(L.res, null, 1));
  await br.close();
})().catch((e) => { console.error(e); fs.writeFileSync('/tmp/v/res-g2.json', JSON.stringify(L.res, null, 1)); process.exit(1); });
