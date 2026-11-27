'use client';

import Link from '@/components/site-link';

export default function SpanishError({ reset }: { reset: () => void }) {
  return (
    <main className="section">
      <div className="wrap">
        <h1>No se pudo cargar la página</h1>
        <p>Puede volver a intentarlo o regresar a la portada de EMY.</p>
        <div className="v2-actions">
          <button className="btn" type="button" onClick={reset}>Volver a intentar</button>
          <Link className="btn ghost" href="/es">Ir a la portada</Link>
        </div>
      </div>
    </main>
  );
}
