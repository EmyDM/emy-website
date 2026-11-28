import Link from '@/components/site-link';
import { Header, Footer } from './chrome';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="wrap">
          <h1>Página no encontrada</h1>
          <p>Compruebe la dirección o regrese a la portada de EMY.</p>
          <Link className="btn" href="/es">Volver al inicio</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
