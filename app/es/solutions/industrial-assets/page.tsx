import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import { Header, Footer } from "../../chrome";
import Demo from "./demo";
export const metadata = spanishMetadata(
  "/solutions/industrial-assets",
  "Activos industriales",
  "Escenario EMY: ficha del activo, historial de eventos, evidencias y comprobación de discrepancias.",
);
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="wrap">
            <div className="eyebrow">{"Escenario / Activos industriales"}</div>
            <h1>{"¿Qué le ocurrió al objeto y cómo puede comprobarse?"}</h1>
            <p className="lead">
              {
                "El modelo vincula la ficha del activo, los eventos de su ciclo de vida y los registros de los sistemas existentes. La demostración utiliza datos ficticios."
              }
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap split">
            <div>
              <span className="badge">{"Gestión de activos"}</span>
              <h2>{"Ficha digital del activo"}</h2>
              <p className="lead">
                {
                  "Un objeto de nivel superior puede contener subactivos, componentes y segmentos. Cada evento se vincula al nivel que le corresponde y mantiene su conexión con el registro contable."
                }
              </p>
              <p>
                {
                  "La ficha vincula datos técnicos y financieros, unidades responsables, ubicaciones, documentos y eventos. Los datos disponibles dependen de las fuentes y los permisos de los participantes."
                }
              </p>
            </div>
            <div className="detail">
              <div className="eyebrow">{"Ejemplo ficticio"}</div>
              <h3>{"Estación de bombeo n.º 01"}</h3>
              <dl>
                <dt>EMY-ID</dt>
                <dd>DEMO-ASSET-001</dd>
                <dt>{"Tipo"}</dt>
                <dd>{"Instalación industrial"}</dd>
                <dt>{"Composición"}</dt>
                <dd>{"Bomba → motor → componentes"}</dd>
                <dt>{"Fuente"}</dt>
                <dd>{"Registro del sistema contable"}</dd>
                <dt>{"Historial"}</dt>
                <dd>{"4 eventos vinculados"}</dd>
              </dl>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap">
            <div className="section-intro">
              <div className="eyebrow">{"Ejemplo interactivo"}</div>
              <h2>{"Siga la secuencia de eventos"}</h2>
              <p>
                {
                  "Seleccione un evento para ver su fuente, su fundamento y su resultado. Los datos sirven únicamente para explicar la arquitectura."
                }
              </p>
            </div>
            <Demo />
          </div>
        </section>
        <section className="section">
          <div className="wrap split">
            <div>
              <h2>{"Inventario en campo"}</h2>
              <p className="lead">
                {
                  "El inventario comienza con una tarea del sistema contable existente. Un empleado escanea el código de barras vigente y registra el estado real del activo."
                }
              </p>
            </div>
            <div className="steps">
              <div className="step">
                <strong>{"Tarea"}</strong>
                <p>
                  {
                    "Lista de objetos, identificadores y ubicaciones registradas."
                  }
                </p>
              </div>
              <div className="step">
                <strong>{"Trabajo con o sin conexión"}</strong>
                <p>
                  {
                    "Escaneo, fotografía, comentario y selección de la ubicación real."
                  }
                </p>
              </div>
              <div className="step">
                <strong>{"Sincronización"}</strong>
                <p>
                  {
                    "El servidor registra el evento, asigna el EMY Code y evita que se generen duplicados."
                  }
                </p>
              </div>
              <div className="step">
                <strong>{"Comprobación del resultado"}</strong>
                <p>
                  {
                    "El registro y el mapa muestran los objetos confirmados y las discrepancias. El resultado se prepara para su envío al sistema contable."
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section dark">
          <div className="wrap split">
            <div>
              <h2>{"Examine cómo se aplicaría el modelo a su proceso"}</h2>
            </div>
            <div>
              <p className="lead" style={{ color: "white" }}>
                {
                  "Para analizar su caso, indique el tipo de objeto, los sistemas de origen y en qué puntos reconstruye hoy el historial manualmente."
                }
              </p>
              <Link
                className="btn"
                style={{ background: "#a6d6aa", color: "#006342" }}
                href="/es/contact"
              >
                {"Consultar un proyecto piloto"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
