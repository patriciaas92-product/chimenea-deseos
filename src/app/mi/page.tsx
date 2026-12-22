import { Suspense } from 'react';
import { Mine } from './Mine';

export const metadata = { title: 'Mi chimenea · La chimenea de deseos', robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<main className="center-card"><p className="lead">Buscando tu chimenea…</p></main>}>
      <Mine />
    </Suspense>
  );
}
