import { Suspense } from 'react';
import { Baja } from './Baja';

export const metadata = { title: 'Darme de baja · La chimenea de deseos', robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<main className="center-card"><p className="lead">…</p></main>}>
      <Baja />
    </Suspense>
  );
}
