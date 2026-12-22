import { Suspense } from 'react';
import { Visit } from './Visit';

export default function Page() {
  return (
    <Suspense fallback={<main className="center-card"><p className="lead">Encendiendo…</p></main>}>
      <Visit />
    </Suspense>
  );
}
