'use client';
import Link from 'next/link';
import { BRAND } from '@/lib/catalogo';
import { useLang } from './Lang';

export function Footer() {
  const { t } = useLang();
  return (
    <div className="footer">
      <span>
        {t('ideaDe')}{' '}
        <a href="/p?o=web" target="_blank" rel="noopener">{BRAND.name}</a>
      </span>
      <Link href="/preguntas">{t('faq')}</Link>
    </div>
  );
}
