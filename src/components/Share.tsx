'use client';
import { useEffect, useState } from 'react';

const MSG = '¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero 🔥';

export function Share({ link, slug }: { link: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState('');
  const [native, setNative] = useState(false);
  useEffect(() => setNative(typeof navigator !== 'undefined' && 'share' in navigator), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      return true;
    } catch {
      return false;
    }
  };

  const story = async () => {
    const ok = await copy();
    const res = await fetch(`/c/${slug}/historia`);
    const blob = await res.blob();
    const file = new File([blob], 'mi-chimenea-2027.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        setNote(ok ? 'Tu enlace ya está copiado: en Instagram, añade el sticker «Enlace» y pégalo.' : 'En Instagram, añade el sticker «Enlace» y pega tu enlace.');
        return;
      } catch {
        /* cancelado: seguimos con la descarga */
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mi-chimenea-2027.png';
    a.click();
    URL.revokeObjectURL(a.href);
    setNote('Imagen descargada. Súbela a tu historia y añade el sticker «Enlace» con tu enlace' + (ok ? ', que ya está copiado.' : '.'));
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: 'Mi chimenea de deseos', text: MSG, url: link });
    } catch {
      /* cancelado */
    }
  };

  const wa = `https://wa.me/?text=${encodeURIComponent(`He encendido mi chimenea de deseos. ${MSG}\n${link}`)}`;
  const mail = `mailto:?subject=${encodeURIComponent('¿Me dejas un deseo para 2027?')}&body=${encodeURIComponent(`¡Hola!\n\nHe encendido mi chimenea de deseos. ${MSG}\n\n${link}\n\n¡Gracias!`)}`;

  return (
    <div>
      <div className="copy-row">
        <span>{link.replace(/^https?:\/\//, '')}</span>
        <button type="button" onClick={copy}>{copied ? 'Copiado ✓' : 'Copiar'}</button>
      </div>
      <div className="share-list">
        {native && (
          <button type="button" className="btn block" onClick={nativeShare}>Compartir</button>
        )}
        <a className="btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">💬</span> WhatsApp</a>
        <a className="btn-ghost" href={mail}><span aria-hidden="true">✉️</span> Correo</a>
        <button type="button" className="btn-ghost" onClick={story}><span aria-hidden="true">📸</span> Historia de Instagram o estado</button>
      </div>
      {note && <p className="note" role="status">{note}</p>}
    </div>
  );
}
