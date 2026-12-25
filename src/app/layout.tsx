import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Fraunces, Inter } from 'next/font/google';
import { SceneDefs } from '@/components/Scene';
import { LangProvider, LangSwitch } from '@/components/Lang';
import { Analitica } from '@/components/Analitica';
import './globals.css';

const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'] });
const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'] });
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

const site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: 'La chimenea de deseos · 2027 · Wishing fireplace',
  description: 'Enciende tu chimenea y deja que tus amigos te dejen sus deseos en sobres. Se abren el 1 de enero, uno por cada uva.',
  openGraph: { title: 'La chimenea de deseos · 2027', description: 'Tus amigos te dejan sus deseos en sobres. Se abren el 1 de enero.', locale: 'es_ES', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#0f0e0c' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${fraunces.variable} ${inter.variable}`}>
      <body>
        <SceneDefs />
        <LangProvider>
          <LangSwitch />
          {children}
        </LangProvider>
        <Analitica />
      </body>
    </html>
  );
}
