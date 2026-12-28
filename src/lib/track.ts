/** Analítica anónima desde el navegador: sin cookies ni identificadores. */

export const CANALES = ['wa', 'ig', 'correo', 'copia', 'nativo', 'li'] as const;

/** Canal por el que llegó esta visita (marca ?d= del enlace compartido), guardado solo durante la sesión. */
export function canal() {
  try {
    return sessionStorage.getItem('canal') || 'directo';
  } catch {
    return 'directo';
  }
}

export function guardarCanal() {
  try {
    const u = new URL(window.location.href);
    const d = u.searchParams.get('d');
    if (d === null) return;
    if ((CANALES as readonly string[]).includes(d)) sessionStorage.setItem('canal', d);
    u.searchParams.delete('d');
    window.history.replaceState(null, '', u.pathname + u.search + u.hash);
  } catch {}
}

export const dispositivo = () => {
  try {
    return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'movil' : 'ordenador';
  } catch {
    return undefined;
  }
};

export function track(tipo: string, dato?: string) {
  try {
    const lang = localStorage.getItem('lang') || undefined;
    const body = JSON.stringify({ tipo, dato, lang, canal: canal(), disp: dispositivo() });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/e', new Blob([body], { type: 'application/json' }));
    else fetch('/api/e', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true });
  } catch {}
}

/** Igual que track, pero solo una vez por navegador (para no contar recargas). */
export function trackOnce(key: string, tipo: string, dato?: string) {
  try {
    const k = `ev-${key}`;
    if (localStorage.getItem(k)) return;
    localStorage.setItem(k, '1');
  } catch {}
  track(tipo, dato);
}
