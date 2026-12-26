import 'server-only';
import { BRAND } from './catalogo';
import { evento } from './server';

/** Enlace a la web de Patricia que pasa por /p para contar los clics (origen: correo). */
const portfolio = () => `${(process.env.SITE_URL || 'https://chimeneadedeseos.app').replace(/\/$/, '')}/p?o=correo`;
import type { Lang } from './i18n';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Envía con Resend si hay RESEND_API_KEY. Devuelve false si no se pudo enviar. */
async function send(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'La chimenea de deseos <onboarding@resend.dev>';
  if (!key) {
    console.warn('[email] RESEND_API_KEY no configurada: no se envía el correo');
    return false;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, html, text }),
  });
  if (!res.ok) console.error('[email] Resend respondió', res.status, await res.text().catch(() => ''));
  await evento(res.ok ? 'correo_ok' : 'correo_error');
  return res.ok;
}

const T = {
  es: {
    madeBy: 'Hecho con cariño por',
    kicker: 'La chimenea de deseos · 2027',
    hello: (n: string) => `Hola, ${n}. Tu chimenea ya crepita.`,
    imgAlt: 'Tu chimenea encendida',
    imgCap: 'Tu chimenea, con la pared que elegiste',
    code: 'Tu código privado',
    cta: 'Ver cómo va mi chimenea',
    opens: 'Los sobres se abren el 1 de enero a las 00:00. Después podrás descargarlos todos en un PDF para conservarlos.',
    how: 'Cómo funciona',
    steps: (link: string) => [
      `Comparte tu enlace: ${link}`,
      'Tus amigos eligen su sobre y su lacre y te escriben su deseo.',
      'Los sobres se quedan cerrados hasta el 1 de enero a las 00:00.',
      'Para volver, usa el botón de arriba o entra con tu código.',
    ],
    keep: 'Guarda este correo. Tu código es privado: lo que compartes es el enlace, no el código.',
    subject: '🔥 Tu chimenea está encendida. Guarda tu código',
    textCode: 'Tu código privado',
    textMine: 'Ver cómo va',
    textLink: 'Tu enlace para compartir',
    madeByText: 'Hecho por',
    fireplaceOf: (n: string) => `La chimenea de ${n}`,
    enter: 'Entrar →',
    newCode: '¿Has perdido tu código?',
    newCodeLead: 'Pulsa el botón para crear un código nuevo. El enlace solo sirve una vez y caduca en 30 minutos.',
    newCodeBtn: 'Crear un código nuevo',
    notYou: 'Si no lo has pedido tú, ignora este correo: tu código de siempre sigue funcionando.',
    recSubject: 'Crea un código nuevo para tu chimenea',
    unsubLead: 'Te apuntaste a los próximos proyectos de Patricia Álvarez. Si cambias de idea:',
    unsubLink: 'darme de baja',
    avisoSubject: 'Te avisaremos de la chimenea de 2028',
    avisoTitle: 'Apuntado. Te avisaremos.',
    avisoLead: 'Cuando la chimenea de 2028 esté lista, en diciembre, te escribiremos para que enciendas la tuya. De vez en cuando también te contaremos los próximos proyectos de Patricia Álvarez.',
    avisoUnsub: 'Si no te apuntaste tú o cambias de idea:',
    abiertaSubject: '🎆 Tus deseos de 2027 ya se pueden abrir',
    abiertaTitle: (n: string) => `Feliz 2027, ${n}.`,
    abiertaLead: (k: number) => `Tu chimenea se ha abierto y tienes <strong style="color:#e4c77a">${k} ${k === 1 ? 'sobre' : 'sobres'}</strong> esperándote.`,
    abiertaLeadText: (k: number) => `Tu chimenea se ha abierto y tienes ${k} ${k === 1 ? 'sobre' : 'sobres'} esperándote.`,
    abiertaBtn: 'Abrir mis sobres',
    abiertaTip: 'Ábrelos uno a uno, como las uvas. Puedes descargarlos todos en PDF hasta el 31 de enero, cuando se borran.',
    abiertaCode: '¿No tienes tu código a mano? Está en el correo de bienvenida, o puedes pedir uno nuevo desde la web.',
    recSubject2: '⏳ Quedan muy pocos días para abrir tu chimenea',
    recTitle2: (n: string) => `${n}, tu chimenea se abre el 1 de enero.`,
    recLead2: (k: number) => k === 0 ? 'Aún no tienes ningún sobre. Estás a tiempo: comparte tu enlace hoy y deja que tu gente te escriba antes de las campanadas.' : `Llevas <strong style="color:#e4c77a">${k} ${k === 1 ? 'sobre' : 'sobres'}</strong>. Quedan muy pocos días: vuelve a compartir tu enlace para que no se quede nadie sin escribirte.`,
    recLeadText2: (k: number) => k === 0 ? 'Aún no tienes ningún sobre. Estás a tiempo: comparte tu enlace hoy y deja que tu gente te escriba antes de las campanadas.' : `Llevas ${k} ${k === 1 ? 'sobre' : 'sobres'}. Quedan muy pocos días: vuelve a compartir tu enlace para que no se quede nadie sin escribirte.`,
    recBtn2: 'Compartir mi chimenea',
    recWa: 'Enviar por WhatsApp',
    recTuEnlace: 'Mensaje para copiar y pegar',
    recVer: 'Ver mi chimenea',
    recMsg: 'He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero:',
  },
  en: {
    madeBy: 'Made with love by',
    kicker: 'The wishing fireplace · 2027',
    hello: (n: string) => `Hi, ${n}. Your fireplace is crackling.`,
    imgAlt: 'Your fireplace, lit',
    imgCap: 'Your fireplace, with the wallpaper you chose',
    code: 'Your private code',
    cta: 'See how my fireplace is doing',
    opens: 'The envelopes open on 1 January at 00:00. Afterwards you can download them all as a PDF to keep.',
    how: 'How it works',
    steps: (link: string) => [
      `Share your link: ${link}`,
      'Your friends choose an envelope and a wax seal and write you a wish.',
      'The envelopes stay sealed until 1 January at 00:00.',
      'To come back, use the button above or enter your code.',
    ],
    keep: 'Keep this email. Your code is private: share the link, not the code.',
    subject: '🔥 Your fireplace is lit. Keep your code',
    textCode: 'Your private code',
    textMine: 'See how it is going',
    textLink: 'Your link to share',
    madeByText: 'Made by',
    fireplaceOf: (n: string) => `${n}'s fireplace`,
    enter: 'Enter →',
    newCode: 'Lost your code?',
    newCodeLead: 'Press the button to create a new code. The link works only once and expires in 30 minutes.',
    newCodeBtn: 'Create a new code',
    notYou: "If you didn't ask for this, ignore this email: your current code still works.",
    recSubject: 'Create a new code for your fireplace',
    unsubLead: 'You signed up for upcoming projects by Patricia Álvarez. If you change your mind:',
    unsubLink: 'unsubscribe',
    avisoSubject: "We'll let you know about the 2028 fireplace",
    avisoTitle: "You're on the list.",
    avisoLead: "When the 2028 fireplace is ready in December, we'll write so you can light yours. Now and then we'll also tell you about upcoming projects by Patricia Álvarez.",
    avisoUnsub: "If you didn't sign up or change your mind:",
    abiertaSubject: '🎆 Your 2027 wishes are ready to open',
    abiertaTitle: (n: string) => `Happy 2027, ${n}.`,
    abiertaLead: (k: number) => `Your fireplace has opened and <strong style="color:#e4c77a">${k} ${k === 1 ? 'envelope is' : 'envelopes are'}</strong> waiting for you.`,
    abiertaLeadText: (k: number) => `Your fireplace has opened and ${k} ${k === 1 ? 'envelope is' : 'envelopes are'} waiting for you.`,
    abiertaBtn: 'Open my envelopes',
    abiertaTip: 'Open them one by one, like the twelve grapes. You can download them all as a PDF until 31 January, when they are deleted.',
    abiertaCode: "Don't have your code to hand? It's in your welcome email, or you can ask for a new one on the website.",
    recSubject2: '⏳ Only a few days left until your fireplace opens',
    recTitle2: (n: string) => `${n}, your fireplace opens on 1 January.`,
    recLead2: (k: number) => k === 0 ? "You don't have any envelopes yet. There's still time: share your link today so your people can write to you before midnight." : `You have <strong style="color:#e4c77a">${k} ${k === 1 ? 'envelope' : 'envelopes'}</strong>. Only a few days left: share your link again so nobody misses the chance to write to you.`,
    recLeadText2: (k: number) => k === 0 ? "You don't have any envelopes yet. There's still time: share your link today so your people can write to you before midnight." : `You have ${k} ${k === 1 ? 'envelope' : 'envelopes'}. Only a few days left: share your link again so nobody misses the chance to write to you.`,
    recBtn2: 'Share my fireplace',
    recWa: 'Send on WhatsApp',
    recTuEnlace: 'Message to copy and paste',
    recVer: 'See my fireplace',
    recMsg: "I've lit my wishing fireplace 🔥 Will you leave me an envelope with your wish for 2027? It opens on 1 January:",
  },
} satisfies Record<Lang, unknown>;

function shell(lang: Lang, inner: string, extra = '') {
  return `<!doctype html><html lang="${lang}"><body style="margin:0;background:#e9e4da;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e4da;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">
${inner}
<tr><td style="background:#16140f;padding:20px 32px;color:#cfc4b2;font-size:13px;line-height:1.6">
${T[lang].madeBy} <a href="${portfolio()}" style="color:#e4c77a;font-weight:bold;text-decoration:none">${BRAND.name}</a>${extra}
</td></tr></table></td></tr></table></body></html>`;
}

export async function correoBienvenida(p: { to: string; lang: Lang; name: string; code: string; link: string; mine: string; image: string; unsub?: string }) {
  const L = T[p.lang];
  const code = esc(p.code), link = esc(p.link), mine = esc(p.mine), image = esc(p.image);
  const steps = L.steps(`<a href="${link}" style="color:#8a6a1f">${link}</a>`);
  const html = shell(p.lang, `
<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24a">${L.kicker}</div>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:normal;font-size:30px;color:#f5ecdc">${esc(L.hello(p.name))}</h1>
<a href="${mine}" style="display:block;margin-top:22px;border:1.5px solid #c9a24a"><img src="${image}" width="534" alt="${L.imgAlt}" style="display:block;width:100%;height:auto;border:0"></a>
<div style="margin-top:6px;text-align:center;font-size:12px;color:#a39887">${L.imgCap}</div>
<div style="margin-top:20px;padding:16px;border:1px solid #c9a24a;text-align:center">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8f8576">${L.code}</div>
<div style="margin-top:4px;font-family:Georgia,serif;font-size:30px;letter-spacing:4px;color:#e4c77a">${code}</div>
</div>
<p style="text-align:center;margin:24px 0 0"><a href="${mine}" style="display:inline-block;padding:14px 28px;background:#c9a24a;color:#0f0e0c;font-weight:bold;text-decoration:none">${L.cta}</a></p>
<p style="text-align:center;margin:12px 0 0;font-size:14px;color:#cfc4b2">${L.opens}</p>
</td></tr>
<tr><td style="background:#ffffff;padding:28px 32px;color:#3a342c;font-size:15px;line-height:1.6">
<div style="font-family:Georgia,serif;font-size:18px;color:#1d1a16">${L.how}</div>
<ol style="margin:10px 0 0;padding-left:20px">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>
<p style="margin:20px 0 0;font-size:13px;color:#7a7266">${L.keep}</p>
</td></tr>`, p.unsub ? `<br><span style="color:#8f8576">${L.unsubLead} <a href="${esc(p.unsub)}" style="color:#cfc4b2">${L.unsubLink}</a></span>` : '');
  const text = `${L.hello(p.name)}\n\n${L.textCode}: ${p.code}\n${L.textMine}: ${p.mine}\n${L.textLink}: ${p.link}\n\n${L.opens}\n\n${L.madeByText} ${BRAND.name} · ${portfolio()}${p.unsub ? `\n\n${L.unsubLead} ${p.unsub}` : ''}`;
  return send(p.to, L.subject, html, text);
}

export async function correoRecuperar(p: { to: string; lang: Lang; items: { name: string; link: string }[] }) {
  const L = T[p.lang];
  const rows = p.items
    .map((it) => `<div style="margin-top:16px;padding:16px;border:1px solid #c9a24a">
<div style="font-family:Georgia,serif;font-size:18px;color:#f5ecdc">${esc(L.fireplaceOf(it.name))}</div>
<a href="${esc(it.link)}" style="display:inline-block;margin-top:12px;padding:12px 22px;background:#c9a24a;color:#0f0e0c;font-weight:bold;text-decoration:none">${L.newCodeBtn}</a></div>`)
    .join('');
  const html = shell(p.lang, `<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<h1 style="margin:0;font-family:Georgia,serif;font-weight:normal;font-size:28px;color:#f5ecdc">${L.newCode}</h1>
<p style="color:#cfc4b2;font-size:15px">${L.newCodeLead}</p>${rows}
<p style="margin-top:20px;font-size:13px;color:#8f8576">${L.notYou}</p></td></tr>`);
  const text = `${L.newCodeLead}\n\n` + p.items.map((it) => `${L.fireplaceOf(it.name)}: ${it.link}`).join('\n') + `\n\n${L.notYou}`;
  return send(p.to, L.recSubject, html, text);
}

export async function correoAviso(p: { to: string; lang: Lang; unsub: string }) {
  const L = T[p.lang];
  const unsub = esc(p.unsub);
  const html = shell(p.lang, `<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24a">${L.kicker}</div>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:normal;font-size:28px;color:#f5ecdc">${L.avisoTitle}</h1>
<p style="color:#cfc4b2;font-size:15px;line-height:1.6">${L.avisoLead}</p></td></tr>`,
    `<br><span style="color:#8f8576">${L.avisoUnsub} <a href="${unsub}" style="color:#cfc4b2">${L.unsubLink}</a></span>`);
  const text = `${L.avisoTitle}\n\n${L.avisoLead}\n\n${L.madeByText} ${BRAND.name} · ${portfolio()}\n\n${L.avisoUnsub} ${p.unsub}`;
  return send(p.to, L.avisoSubject, html, text);
}

/** Aviso del 1 de enero, en una sola llamada por tanda (API batch de Resend, hasta 100 correos). */
export async function correosApertura(items: { to: string; lang: Lang; name: string; n: number }[], mine: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'La chimenea de deseos <onboarding@resend.dev>';
  if (!key || items.length === 0) return false;
  const emails = items.map((it) => {
    const L = T[it.lang];
    const html = shell(it.lang, `<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24a">${L.kicker}</div>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:normal;font-size:30px;color:#f5ecdc">${esc(L.abiertaTitle(it.name))}</h1>
<p style="color:#cfc4b2;font-size:16px;line-height:1.6">${L.abiertaLead(it.n)}</p>
<p style="text-align:center;margin:24px 0 0"><a href="${esc(mine)}" style="display:inline-block;padding:14px 28px;background:#c9a24a;color:#0f0e0c;font-weight:bold;text-decoration:none">${L.abiertaBtn}</a></p>
<p style="color:#cfc4b2;font-size:14px;line-height:1.6;margin-top:24px">${L.abiertaTip}</p>
<p style="color:#8f8576;font-size:13px;line-height:1.6">${L.abiertaCode}</p></td></tr>`);
    const text = `${L.abiertaTitle(it.name)}\n\n${L.abiertaLeadText(it.n)}\n\n${L.abiertaBtn}: ${mine}\n\n${L.abiertaTip}\n${L.abiertaCode}`;
    return { from, to: [it.to], subject: L.abiertaSubject, html, text };
  });
  const res = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(emails),
  });
  if (!res.ok) console.error('[email] Resend batch respondió', res.status, await res.text().catch(() => ''));
  for (let i = 0; i < items.length; i++) await evento(res.ok ? 'correo_ok' : 'correo_error', 'apertura');
  return res.ok;
}

/** Recordatorio del 30/12 a las dueñas, en una sola llamada por tanda (API batch de Resend). */
export async function correosRecordatorio(items: { to: string; lang: Lang; name: string; n: number; slug: string }[], base: string) {
  const mine = `${base}/mi?o=recordatorio`;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'La chimenea de deseos <onboarding@resend.dev>';
  if (!key || items.length === 0) return false;
  const emails = items.map((it) => {
    const L = T[it.lang];
    // El código no se puede incluir (solo se guarda su huella): el correo lleva lo necesario para compartir sin entrar.
    const link = `${base}/c/${it.slug}`;
    const wa = `https://wa.me/?text=${encodeURIComponent(`${L.recMsg}\n${link}?d=wa`)}`;
    const html = shell(it.lang, `<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24a">${L.kicker}</div>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:normal;font-size:28px;color:#f5ecdc">${esc(L.recTitle2(it.name))}</h1>
<p style="color:#cfc4b2;font-size:16px;line-height:1.6">${L.recLead2(it.n)}</p>
<div style="margin:24px 0 0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c9a24a">${L.recTuEnlace}</div>
<div style="margin-top:8px;padding:14px 16px;border:1px dashed #6b5a3a;color:#efe6d6;font-size:16px;line-height:1.5">${esc(L.recMsg)}<br><span style="color:#e4c77a;word-break:break-all">${esc(link)}</span></div>
<p style="text-align:center;margin:24px 0 0"><a href="${esc(wa)}" style="display:inline-block;padding:14px 28px;background:#c9a24a;color:#0f0e0c;font-weight:bold;text-decoration:none">${L.recWa}</a></p>
<p style="text-align:center;margin:16px 0 0"><a href="${esc(mine)}" style="color:#e4c77a;font-size:15px">${L.recVer}</a></p>
<p style="color:#8f8576;font-size:13px;line-height:1.6;margin-top:24px">${L.abiertaCode}</p></td></tr>`);
    const text = `${L.recTitle2(it.name)}\n\n${L.recLeadText2(it.n)}\n\n${L.recTuEnlace}:\n${L.recMsg}\n${link}\n\n${L.recWa}: ${wa}\n${L.recVer}: ${mine}\n\n${L.abiertaCode}`;
    return { from, to: [it.to], subject: L.recSubject2, html, text };
  });
  const res = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(emails),
  });
  if (!res.ok) console.error('[email] Resend batch (recordatorio) respondió', res.status, await res.text().catch(() => ''));
  for (let i = 0; i < items.length; i++) await evento(res.ok ? 'correo_ok' : 'correo_error', 'recordatorio');
  return res.ok;
}
