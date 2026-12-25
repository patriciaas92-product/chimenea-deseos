'use client';
import { Analytics } from '@vercel/analytics/next';

/**
 * Vercel Web Analytics (sin cookies). Antes de enviar cada visita se quita todo lo que podría
 * identificar a alguien: la parte de después de «?» o «#» (códigos, enlaces de baja) y el nombre
 * de cada chimenea en la ruta.
 */
export function Analitica() {
  return (
    <Analytics
      beforeSend={(e) => {
        const u = new URL(e.url);
        u.search = '';
        u.hash = '';
        u.pathname = u.pathname.replace(/^\/c\/[^/]+/, '/c/[chimenea]');
        return { ...e, url: u.toString() };
      }}
    />
  );
}
