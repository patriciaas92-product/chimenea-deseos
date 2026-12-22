import 'server-only';
import { BRAND } from './catalogo';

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
  return res.ok;
}

function shell(inner: string) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#e9e4da;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e4da;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">
${inner}
<tr><td style="background:#16140f;padding:20px 32px;color:#cfc4b2;font-size:13px;line-height:1.6">
Hecho con cariño por <a href="${BRAND.instagramUrl}" style="color:#e4c77a;font-weight:bold;text-decoration:none">@${BRAND.instagram}</a>
</td></tr></table></td></tr></table></body></html>`;
}

export async function correoBienvenida(p: { to: string; name: string; code: string; link: string; mine: string }) {
  const name = esc(p.name), code = esc(p.code), link = esc(p.link), mine = esc(p.mine);
  const html = shell(`
<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24a">La chimenea de deseos · 2027</div>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:normal;font-size:30px;color:#f5ecdc">Hola, ${name}. Tu chimenea ya crepita.</h1>
<div style="margin-top:24px;padding:16px;border:1px solid #c9a24a;text-align:center">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8f8576">Tu código privado</div>
<div style="margin-top:4px;font-family:Georgia,serif;font-size:30px;letter-spacing:4px;color:#e4c77a">${code}</div>
</div>
<p style="text-align:center;margin:24px 0 0"><a href="${mine}" style="display:inline-block;padding:14px 28px;background:#c9a24a;color:#0f0e0c;font-weight:bold;text-decoration:none">Ver cómo va mi chimenea</a></p>
<p style="text-align:center;margin:12px 0 0;font-size:14px;color:#cfc4b2">Los sobres se abren el 1 de enero a las 00:00.</p>
</td></tr>
<tr><td style="background:#ffffff;padding:28px 32px;color:#3a342c;font-size:15px;line-height:1.6">
<div style="font-family:Georgia,serif;font-size:18px;color:#1d1a16">Cómo funciona</div>
<ol style="margin:10px 0 0;padding-left:20px">
<li>Comparte tu enlace: <a href="${link}" style="color:#8a6a1f">${link}</a></li>
<li>Tus amigos eligen su sobre y su lacre y te escriben su deseo.</li>
<li>Los sobres se quedan cerrados hasta el 1 de enero a las 00:00.</li>
<li>Para volver, usa el botón de arriba o entra con tu código.</li>
</ol>
<p style="margin:20px 0 0;font-size:13px;color:#7a7266">Guarda este correo. Tu código es privado: lo que compartes es el enlace, no el código.</p>
</td></tr>`);
  const text = `Hola, ${p.name}. Tu chimenea ya crepita.\n\nTu código privado: ${p.code}\nVer cómo va: ${p.mine}\nTu enlace para compartir: ${p.link}\n\nLos sobres se abren el 1 de enero a las 00:00.\n\nHecho por @${BRAND.instagram}`;
  return send(p.to, '🔥 Tu chimenea está encendida. Guarda tu código', html, text);
}

export async function correoRecuperar(p: { to: string; items: { name: string; code: string; link: string; mine: string }[] }) {
  const rows = p.items
    .map((it) => `<div style="margin-top:16px;padding:16px;border:1px solid #c9a24a">
<div style="font-family:Georgia,serif;font-size:18px;color:#f5ecdc">La chimenea de ${esc(it.name)}</div>
<div style="margin-top:6px;font-family:Georgia,serif;font-size:26px;letter-spacing:4px;color:#e4c77a">${esc(it.code)}</div>
<a href="${esc(it.mine)}" style="display:inline-block;margin-top:10px;color:#c9a24a">Entrar →</a></div>`)
    .join('');
  const html = shell(`<tr><td style="background:#0f0e0c;padding:32px;color:#efe6d6">
<h1 style="margin:0;font-family:Georgia,serif;font-weight:normal;font-size:28px;color:#f5ecdc">Aquí tienes tu código nuevo</h1>
<p style="color:#cfc4b2;font-size:15px">Por seguridad hemos creado un código nuevo; el anterior ya no sirve.</p>${rows}
<p style="margin-top:20px;font-size:13px;color:#8f8576">Si no lo has pedido tú, no pasa nada: entra con este código nuevo.</p></td></tr>`);
  const text = p.items.map((it) => `La chimenea de ${it.name}: ${it.code} · ${it.mine}`).join('\n');
  return send(p.to, 'Tu código de la chimenea de deseos', html, text);
}
