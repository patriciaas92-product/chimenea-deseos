import type { Metadata } from 'next';
import { getChimenea } from '@/lib/cards';

// La vista previa del enlace (WhatsApp, etc.) sale en el idioma de quien creó la chimenea.
export async function generateMetadata({ params }: LayoutProps<'/c/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const ch = await getChimenea(slug);
  const en = ch?.lang === 'en';
  const name = ch?.owner_name;
  return en
    ? {
        title: name ? `Leave ${name} a wish for 2027` : 'Leave me a wish for 2027',
        description: 'Choose an envelope, write your wish and leave it on the mantel. It opens on 1 January.',
        openGraph: { locale: 'en_GB' },
      }
    : {
        title: name ? `Déjale un deseo a ${name} para 2027` : 'Déjame un deseo para 2027',
        description: 'Elige un sobre, escribe tu deseo y déjalo en la repisa. Se abre el 1 de enero.',
        openGraph: { locale: 'es_ES' },
      };
}

export default function Layout({ children }: LayoutProps<'/c/[slug]'>) {
  return children;
}
