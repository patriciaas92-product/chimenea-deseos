import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Déjame un deseo para 2027 · La chimenea de deseos',
  description: 'Elige un sobre, escribe tu deseo y déjalo en la repisa. Se abre el 1 de enero.',
};

export default function Layout({ children }: LayoutProps<'/c/[slug]'>) {
  return children;
}
