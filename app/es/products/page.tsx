import BlockPhoto from "@/components/block-photo";
import PhotoBand from "@/components/photo-band";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import { V2Header, V2Footer } from "../v2/chrome";
export const metadata = spanishMetadata(
  "/products",
  "Producto | Historial de activos y eventos",
  "EMY integra fichas digitales de activos, eventos e inventario móvil con distintos sistemas de información y contabilidad.",
);
export default function Products() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero v2-subhero-product photo-product-hero">
          <div className="wrap">
            <div className="eyebrow">{"02 / Producto"}</div>
            <h1>{"Del registro contable al evento verificable"}</h1>
            <p className="lead">
              {
                "El modelo de producto de EMY vincula un activo registrado con las evidencias recogidas en el lugar de la inspección. Permite saber quién lo verificó, cuándo, dónde y con qué fundamento. El modelo gira en torno a los eventos y a sus vínculos con los objetos, las fuentes y los resultados."
              }
            </p>
          </div>
        </section>
        <PhotoBand
          src="/images/visual-moonlight.jpg"
          alt="Luz sobre las palmeras"
          position="50% 25%"
        />
        <section className="section">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Escenario de inventario"}</span>
              <h2>{"De la tarea de inventario al historial verificable"}</h2>
            </div>
            <div className="v2-product-flow">
              <article>
                <span>01</span>
                <h3>{"Tarea"}</h3>
                <p>
                  {
                    "El sistema contable existente proporciona las tareas y las fichas de activos, que conservan el vínculo con el UID del objeto y con el documento que las fundamenta."
                  }
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>{"Comprobación en campo"}</h3>
                <p>
                  {
                    "La persona encargada escanea el código de barras existente, registra la ubicación y añade una foto y un comentario, incluso sin conexión."
                  }
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>{"Sincronización"}</h3>
                <p>
                  {
                    "El servidor comprueba la clave técnica del evento, conserva el vínculo con el activo y asigna el EMY Code definitivo."
                  }
                </p>
              </article>
              <article>
                <span>04</span>
                <h3>{"Supervisión"}</h3>
                <p>
                  {
                    "El registro, el mapa y el informe muestran las confirmaciones, las discrepancias y los objetos que requieren atención. El resultado queda preparado para su envío al sistema contable."
                  }
                </p>
              </article>
            </div>
            <BlockPhoto name="fire" position="50% 50%" />
          </div>
        </section>
        <section className="section v2-pilot">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Activos industriales"}</span>
              <h2>{"El objeto, la fuente y el historial de cambios"}</h2>
              <p>
                {
                  "El escenario de producto abarca un registro de activos industriales, su jerarquía, la procedencia documentada de sus atributos y los eventos. El sistema de información o de contabilidad de la organización mantiene su función. EMY vincula esos registros con los hechos y las evidencias. Los formatos de integración dependen de cada sistema."
                }
              </p>
            </div>
            <div className="v2-pilot-grid">
              <article>
                <span>{"Sistema contable"}</span>
                <h3>{"El sistema existente en la organización"}</h3>
                <p>
                  {
                    "Los números de inventario, las fichas de activos, las tareas y los documentos justificativos permanecen en el sistema contable. EMY los vincula con EMY-ID y con el historial de eventos."
                  }
                </p>
              </article>
              <article>
                <span>{"Modelo de objetos"}</span>
                <h3>{"El activo y su composición"}</h3>
                <p>
                  {
                    "El modelo representa los objetos industriales como activos de nivel superior, subactivos, componentes y segmentos. Cada atributo se vincula con su fuente y su estado de verificación."
                  }
                </p>
              </article>
              <article>
                <span>{"Capa de eventos"}</span>
                <h3>{"Ciclo de vida"}</h3>
                <p>
                  {
                    "La recepción, el traslado, la reparación, la modernización, el inventario y la baja componen el historial del activo. Cada evento queda vinculado a un participante, un momento, un fundamento y un resultado."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap v2-research-model">
            <div>
              <span className="eyebrow">{"Modelo del ámbito industrial"}</span>
              <h2>{"De la instalación al componente"}</h2>
              <p>
                {
                  "Los activos industriales se organizan conforme a su estructura física: objetos de nivel superior, subactivos, componentes y segmentos de activos lineales. La ficha relaciona la composición, los datos técnicos, la ubicación, las responsabilidades, los documentos y los eventos."
                }
              </p>
              <p>
                {
                  "El registro conserva la fuente de los atributos relevantes y su estado de verificación. Los valores ausentes o pendientes de comprobación siguen pendientes de confirmación por parte del cliente."
                }
              </p>
            </div>
            <div
              className="v2-example-tree"
              aria-label="Diagrama simplificado de la composición de un activo"
            >
              <span>{"Ejemplo de composición de un activo"}</span>
              <strong>{"Instalación industrial"}</strong>
              <div>
                {"↳ Estación de bombeo "}
                <small>{"subactivo"}</small>
              </div>
              <div>
                {"　↳ Bomba principal "}
                <small>{"subactivo"}</small>
              </div>
              <div>
                {"　　↳ Conjunto de rodamientos "}
                <small>{"componente"}</small>
              </div>
              <div>
                {"↳ Tubería "}
                <small>{"activo lineal"}</small>
              </div>
              <div>
                {"　↳ Tramo de la conducción "}
                <small>{"segmento"}</small>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Procedencia de los atributos"}</span>
              <h2 id="provenance">
                {"¿De dónde procede este dato de la ficha?"}
              </h2>
              <p>
                {
                  "Una matriz de fuentes permite responder. Las especificaciones técnicas pueden remitir a un documento del proyecto y a una página concreta. El costo y los números de inventario remiten a los registros contables. Los valores sin comprobar quedan marcados como pendientes de confirmación."
                }
              </p>
            </div>
            <div className="v2-provenance">
              <div>
                <span>{"Atributo"}</span>
                <strong>{"Ubicación del activo"}</strong>
                <small>{"Ejemplo ilustrativo"}</small>
              </div>
              <div>
                <span>{"Fuente contable"}</span>
                <strong>{"Registro y tarea"}</strong>
                <small>{"UID y versión del registro"}</small>
              </div>
              <div>
                <span>{"Evento en campo"}</span>
                <strong>{"Inventario"}</strong>
                <small>{"Hora, usuario, foto y ubicación"}</small>
              </div>
              <div>
                <span>{"Resultado"}</span>
                <strong>{"Confirmación o discrepancia"}</strong>
                <small>{"Para revisión por la persona responsable"}</small>
              </div>
            </div>
            <p className="v2-source-note">
              {
                "El modelo vincula cada atributo con su fuente, sus evidencias y su estado de verificación. "
              }
              <Link href="/es/research/legislation#ai">
                {"Procedencia de los datos en la legislación sobre IA →"}
              </Link>
            </p>
            <BlockPhoto name="fruit" position="50% 50%" />
          </div>
        </section>
        <section className="section tint">
          <div className="wrap v2-identity">
            <div>
              <div className="eyebrow">{"Identificadores diferenciados"}</div>
              <h2>{"Tres identificadores, tres funciones"}</h2>
              <p>
                {
                  "EMY-ID identifica el objeto. EventUUID distingue cada evento. EMY Code registra cuándo y dónde ocurrió. El registro del evento conserva la relación entre los tres."
                }
              </p>
            </div>
            <div className="v2-identity-list">
              <div>
                <strong>EMY-ID</strong>
                <span>{"¿De qué activo se trata?"}</span>
              </div>
              <div>
                <strong>EventUUID</strong>
                <span>
                  {
                    "¿Qué evento se transmitió y cómo se reconoce si está duplicado?"
                  }
                </span>
              </div>
              <div>
                <strong>EMY Code</strong>
                <span>{"¿Cuándo y dónde ocurrió el evento?"}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap v2-product-boundary">
            <div>
              <span className="eyebrow">{"Hechos en campo"}</span>
              <h2>{"De la observación al evento"}</h2>
              <p>
                {
                  "Al escanear una etiqueta, el modelo EMY vincula el objeto físico con su ficha digital. Las fotos, la ubicación, la hora y los comentarios aportan el contexto para la verificación. Los eventos capturados sin conexión se guardan en el dispositivo y se envían al sincronizar."
                }
              </p>
            </div>
            <div>
              <span className="eyebrow">
                {"Historial de eventos vinculados"}
              </span>
              <h2>{"Del evento a la decisión"}</h2>
              <p>
                {
                  "El registro de eventos y el mapa permiten comparar el estado real con el registro contable. Las confirmaciones y discrepancias quedan vinculadas al objeto y a la persona responsable. Una vez acordado, el resultado vuelve al sistema contable."
                }
              </p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Aplicación del modelo"}</span>
              <h2>{"Qué permite la capa de eventos"}</h2>
              <p>
                {
                  "El enfoque basado en eventos articula los datos de compras, contabilidad y producción en torno a un objeto común. Así se puede seguir el proceso desde la necesidad y el fundamento de cada acción hasta su resultado."
                }
              </p>
            </div>
            <div className="v2-pilot-grid">
              <article>
                <span>{"Compras"}</span>
                <h3>{"El recorrido de una solicitud"}</h3>
                <p>
                  {
                    "Vincular la necesidad, el presupuesto, la compra, el movimiento de almacén y el objeto, conservando el fundamento de cada paso y la identificación de su responsable."
                  }
                </p>
              </article>
              <article>
                <span>{"Activos fijos"}</span>
                <h3>{"Estructura física y contabilidad"}</h3>
                <p>
                  {
                    "Comparar la composición física de un objeto industrial con sus registros contables y determinar en qué puntos se requiere un análisis por componentes."
                  }
                </p>
              </article>
              <article>
                <span>{"Producción"}</span>
                <h3>{"Eventos y telemetría"}</h3>
                <p>
                  {
                    "Estudiar cómo se incorporan las reparaciones y observaciones al historial del activo, previa comprobación de las fuentes, el acceso y la calidad de los datos."
                  }
                </p>
              </article>
            </div>
            <BlockPhoto name="small-sculpture" position="50% 38%" />
          </div>
        </section>
        <section className="v2-next">
          <div className="wrap">
            <div>
              <span className="eyebrow">{"Escenario en detalle"}</span>
              <h2>{"Recorra los eventos de un activo en la demostración"}</h2>
            </div>
            <Link className="btn" href="/es/solutions/industrial-assets">
              {"Ver el escenario"}
            </Link>
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
