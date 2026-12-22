'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { isLang, t as tr, type Key, type Lang } from '@/lib/i18n';

const STORE = 'lang';
const listeners = new Set<() => void>();
function read(): Lang {
  try {
    const saved = localStorage.getItem(STORE);
    if (isLang(saved)) return saved;
  } catch {}
  return /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
}
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key, v?: Record<string, string | number>) => string };
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, read, () => 'es' as Lang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem(STORE, l);
    } catch {}
    listeners.forEach((fn) => fn());
  }, []);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k, v) => tr(lang, k, v) }), [lang, setLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error('useLang fuera de LangProvider');
  return c;
}

/** Selector ES · EN, discreto, en la esquina superior derecha. */
export function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label={t('idioma')}>
      {(['es', 'en'] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} lang={l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/** «La chimenea de <b>Patri</b>» o «<b>Patri</b>'s fireplace». */
export function Titulo({ name }: { name: string }) {
  const { lang } = useLang();
  return (
    <p className="stage-title">
      <span className="plaque">
        {lang === 'en' ? <><b>{name}</b>{tr('en', 'chimeneaDe')}</> : <>{tr('es', 'chimeneaDe')} <b>{name}</b></>}
      </span>
    </p>
  );
}
