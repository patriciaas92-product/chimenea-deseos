/** Analítica anónima desde el navegador: sin cookies ni identificadores. */
export function track(tipo: string, dato?: string) {
  try {
    const lang = localStorage.getItem('lang') || undefined;
    const body = JSON.stringify({ tipo, dato, lang });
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
