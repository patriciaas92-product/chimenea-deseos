'use client';
import { BRAND } from '@/lib/catalogo';
import { useLang } from './Lang';

export function Footer() {
  const { t } = useLang();
  return (
    <div className="footer">
      <span>
        {t('ideaDe')}{' '}
        <a href={BRAND.url} target="_blank" rel="noopener">{BRAND.name}</a>
      </span>
      {BRAND.coffeeUrl && (
        <a href={BRAND.coffeeUrl} target="_blank" rel="noopener noreferrer">{t('invitaUva')}</a>
      )}
    </div>
  );
}
