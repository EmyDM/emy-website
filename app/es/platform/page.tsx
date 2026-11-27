import BlockPhoto from "@/components/block-photo";
import SourceDiagram from "@/app/es/_components/source-diagram";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import { Header, Footer } from "../chrome";
export const metadata = spanishMetadata(
  "/platform",
  "Plataforma",
  "Arquitectura de EMY: identificadores, eventos, procedencia de los datos e historial verificable.",
);
const layers = [
  [
    "Fuentes",
    "Los sistemas contables, la gestión documental electrónica y los sistemas de información industrial conservan sus funciones.",
  ],
  [
    "Identificación",
    "EMY-ID vincula el objeto con los registros de origen, que conservan sus propios identificadores.",
  ],
  [
    "Eventos",
    "El registro de cambios y actuaciones conserva el objeto, el momento, el participante y el fundamento.",
  ],
  [
    "Evidencias",
    "Los documentos, las fotografías, la ubicación y otros materiales permiten comprobar un evento concreto.",
  ],
  [
    "Historial",
    "Los vínculos y las versiones permiten reconstruir la secuencia desde el hecho original hasta el resultado.",
  ],
  [
    "Uso",
    "La elaboración de informes, la supervisión y las aplicaciones de IA reciben un contexto de procedencia conocida.",
  ],
];
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="wrap">
            <div className="eyebrow">{"Plataforma"}</div>
            <h1>{"De los registros aislados a un historial verificable"}</h1>
            <p className="lead">
              {
                "EMY añade a los sistemas existentes una capa de identificadores, eventos y vínculos. Con ella se puede determinar de dónde proceden los datos, qué ocurrió y en qué se fundamentó la actuación."
              }
            </p>
          </div>
        </section>
        <SourceDiagram />
        <section className="section">
          <div className="wrap">
            <div className="section-intro">
              <h2 id="data-history">{"Cómo se organiza el modelo"}</h2>
              <p>
                {
                  "Cada capa responde a una pregunta distinta. Para confirmar un evento hacen falta datos de origen fiables y reglas de verificación. El identificador por sí solo es insuficiente para acreditar la veracidad del registro."
                }
              </p>
            </div>
            <div className="grid-3">
              {layers.map(([a, b], i) => (
                <div className="card" key={a}>
                  <div className="number">
                    0{i + 1}
                    {" / CAPA"}
                  </div>
                  <h3>{a}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap split">
            <div>
              <div className="eyebrow">{"Alcance de los sistemas"}</div>
              <h2>{"Cada sistema contable conserva sus registros"}</h2>
              <p className="lead">
                {
                  "En el escenario de inventario, el sistema de la organización sigue siendo la fuente contable. EMY añade la captura de hechos, el registro de eventos, un identificador común y la comprobación de discrepancias."
                }
              </p>
            </div>
            <div className="detail">
              <span className="badge">{"Modelo de integración"}</span>
              <h3>{"Del sistema de origen a EMY y de vuelta"}</h3>
              <p>
                {
                  "El sistema contable aporta el objeto y la tarea. EMY registra los eventos y las evidencias. Una vez acordado, el resultado vuelve al sistema contable."
                }
              </p>
              <p className="hint">
                {
                  "Los formatos de intercambio y los permisos de escritura se definen en cada integración."
                }
              </p>
            </div>
            <BlockPhoto name="small-sculpture" position="50% 40%" />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <h2 id="identifiers">{"Tres identificadores, tres funciones"}</h2>
            <div className="grid-3">
              <div className="card">
                <h3>EMY-ID</h3>
                <p>
                  {
                    "Identificador persistente del objeto en el modelo EMY. Responde a la pregunta «¿De qué objeto se trata?»."
                  }
                </p>
              </div>
              <div className="card">
                <h3>EMY Code</h3>
                <p>
                  {
                    "Etiqueta de evento legible que recoge el contexto temporal y espacial. La clave técnica se conserva por separado."
                  }
                </p>
              </div>
              <div className="card">
                <h3>EventUUID</h3>
                <p>
                  {
                    "Clave técnica del evento. Permite transmitirlo de forma idempotente y evitar duplicados."
                  }
                </p>
              </div>
            </div>
            <p style={{ marginTop: 25 }}>
              {
                "Los identificadores de origen y los documentos mantienen el vínculo con sus registros originales. "
              }
              <Link href="/es/solutions/industrial-assets">
                {"Ver un ejemplo de activo →"}
              </Link>
            </p>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap">
            <h2>{"Los datos verificables en su contexto jurídico"}</h2>
            <p>
              {
                "Una comparación para la investigación con la legislación digital de Kazajistán, centrada en las fuentes, los fundamentos del tratamiento y los derechos de los participantes."
              }
            </p>
            <Link className="btn ghost" href="/es/research/legislation">
              {"Consultar la legislación y la investigación de EMY →"}
            </Link>
            <BlockPhoto name="fire" position="50% 45%" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
