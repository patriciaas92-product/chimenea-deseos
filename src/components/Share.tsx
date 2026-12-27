'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from './Lang';
import { track } from '@/lib/track';

/** Iconos monolínea en dorado (heredan el color del texto si se pide). */
function Icon({ children, color = 'var(--gold)' }: { children: ReactNode; color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>
      {children}
    </svg>
  );
}
const I = {
  share: (c?: string) => <Icon color={c}><path d="M12 3v12" /><path d="M8 7l4-4 4 4" /><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" /></Icon>,
  wa: () => <Icon><path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.4-1.6-1-2-2l1-1-1-2L9 9.5z" /></Icon>,
  mail: () => <Icon><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 7 8.5-7" /></Icon>,
  ig: () => <Icon><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="var(--gold)" /></Icon>,
  dl: () => <Icon><path d="M12 4v11" /><path d="M7.5 10.5L12 15l4.5-4.5" /><path d="M5 19h14" /></Icon>,
  copy: () => <Icon><rect x="8" y="8" width="12" height="12" rx="1.5" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></Icon>,
};

async function toClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function Share({ link, slug }: { link: string; slug: string }) {
  const { lang, t } = useLang();
  const [copied, setCopied] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
  const [note, setNote] = useState('');
  const [native, setNative] = useState(false);
  useEffect(() => setNative(typeof navigator !== 'undefined' && 'share' in navigator), []);

  // Cada canal comparte el enlace con una marca (?d=…) para saber por dónde llegan las visitas.
  const L = (c: string) => `${link}?d=${c}`;
  const msg = t('shareMsg');
  const full = `${msg}\n${L('wa')}`;

  const copy = async (c = 'copia') => {
    const ok = await toClipboard(L(c));
    setCopied(ok);
    return ok;
  };

  const image = (kind: 'historia' | 'imagen') => fetch(`/c/${slug}/${kind}?lang=${lang}`).then((r) => r.blob());

  // La imagen de la historia se prepara al abrir la pantalla. En iPhone, el menú de compartir solo se abre
  // si se llama justo al pulsar; si antes hay que esperar a generar la imagen, Safari lo bloquea y acabábamos descargándola.
  const storyFile = useRef<Promise<File> | null>(null);
  const [storyReady, setStoryReady] = useState<File | null>(null);
  useEffect(() => {
    const p = image('historia').then((b) => new File([b], t('archivoHistoria'), { type: 'image/png' }));
    storyFile.current = p;
    p.then(setStoryReady).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lang]);

  const story = async () => {
    track('compartir', 'historia');
    const copied = copy('ig'); // se lanza dentro del mismo toque, sin esperar
    const file = storyReady;
    if (file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        setNote((await copied) ? t('notaHistoriaCopiado') : t('notaHistoria'));
        return;
      } catch (e) {
        if ((e as Error)?.name === 'AbortError') return; // la persona cerró el menú: no descargamos nada
      }
    }
    const f = file ?? (await storyFile.current) ?? null;
    if (!f) return;
    download(f, t('archivoHistoria'));
    setNote((await copied) ? t('notaDescargadaCopiado') : t('notaDescargada'));
  };

  const post = async () => {
    track('compartir', 'descargar');
    download(await image('imagen'), t('archivoPost'));
    setNote(t('notaPost'));
  };

  const nativeShare = async () => {
    track('compartir', 'nativo');
    try {
      await navigator.share({ title: t('shareTitle'), text: msg, url: L('nativo') });
    } catch {
      /* cancelado */
    }
  };

  const wa = `https://wa.me/?text=${encodeURIComponent(full)}`;
  const mail = `mailto:?subject=${encodeURIComponent(t('mailSubject'))}&body=${encodeURIComponent(t('mailBody', { msg, link: L('correo') }))}`;

  return (
    <div>
      <div className="copy-row">
        <span>{link.replace(/^https?:\/\//, '')}</span>
        <button type="button" onClick={() => { track('compartir', 'copiar_enlace'); copy(); }}>{copied ? t('copiado') : t('copiar')}</button>
      </div>
      <div className="share-list">
        {native && (
          <button type="button" className="btn block" onClick={nativeShare}>{I.share('var(--ink)')} {t('compartir')}</button>
        )}
        {!native && <a className="btn-ghost share-item" onClick={() => track('compartir', 'whatsapp')} href={wa} target="_blank" rel="noopener noreferrer">{I.wa()} {t('whatsapp')}</a>}
        <button type="button" className="btn-ghost share-item" onClick={story}>{I.ig()} {t('historia')}</button>
        <button type="button" className="btn-ghost share-item" onClick={post}>{I.dl()} {t('descargar')}</button>
      </div>
      {note && <p className="note" role="status">{note}</p>}

      {/* Mensaje listo para copiar y pegar: a la vista, porque es la forma más usada de compartir. */}
      <div style={{ marginTop: 18 }}>
        <span className="label">{t('mensajeCopiar')}</span>
        <div className="share-msg">
          {msg}
          <br />
          <span>{link}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
          <button type="button" className="btn-ghost small" onClick={async () => { track('compartir', 'mensaje'); setMsgCopied(await toClipboard(`${msg}\n${L('copia')}`)); }}>
            {I.copy()} {msgCopied ? t('mensajeCopiado') : t('copiarMensaje')}
          </button>
        </div>
      </div>

      <details className="share-more">
        <summary>{t('masOpciones')}</summary>
        <div className="share-list">
          {native && <a className="btn-ghost share-item" onClick={() => track('compartir', 'whatsapp')} href={wa} target="_blank" rel="noopener noreferrer">{I.wa()} {t('whatsapp')}</a>}
          <a className="btn-ghost share-item" onClick={() => track('compartir', 'correo')} href={mail}>{I.mail()} {t('correo')}</a>
        </div>
      </details>
    </div>
  );
}
