import { Suspense } from 'react';
import { Recuperar } from './Recuperar';

export const metadata = { title: 'Código nuevo · La chimenea de deseos', robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<main className="center-card"><p className="lead">…</p></main>}>
      <Recuperar />
    </Suspense>
  );
}
