import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import ResearchNav from "@/app/es/_components/research-nav";
import { V2Header, V2Footer } from "../../v2/chrome";
const profile =
  "https://iph.kz/ru/about/ofis-po-kommertsializatsii-nauchnykh-proektov/romanenko-svetlana-vladimirovna/";
export const metadata = spanishMetadata(
  "/research/patents",
  "Patentes y derechos de autor de EMY",
  "Información sobre una patente, una solicitud de patente y obras protegidas por derechos de autor vinculadas a EMY, con las fuentes y modalidades de registro.",
);
export default function Patents() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero">
          <div className="wrap">
            <div className="eyebrow">
              {"Investigación / Propiedad intelectual"}
            </div>
            <h1>{"Patentes"}</h1>
            <p className="lead">
              {
                "Desarrollos patentarios y obras registradas en relación con la propuesta de EMY."
              }
            </p>
            <BlockPhoto name="flowers" position="50% 65%" />
          </div>
        </section>
        <div className="wrap">
          <ResearchNav current="/es/research/patents" />
        </div>
        <section className="section catalog-section">
          <div className="wrap">
            <div className="ip-grid">
              <article className="ip-card">
                <span className="badge">
                  {"Patente · información del perfil de la autora"}
                </span>
                <h2>
                  {
                    "Procedimiento para gestionar derechos de propiedad sobre datos y activos y sistema para llevarlo a la práctica"
                  }
                </h2>
                <dl>
                  <dt>{"Jurisdicción"}</dt>
                  <dd>{"Hong Kong, China"}</dd>
                  <dt>{"Número indicado en el perfil de la autora"}</dt>
                  <dd>N0000614292</dd>
                  <dt>{"Fecha indicada en el perfil de la autora"}</dt>
                  <dd>{"29 de mayo de 2024"}</dd>
                </dl>
                <p>
                  {
                    "El perfil institucional de Svetlana Romanenko informa de la inscripción en el registro de patentes del Departamento de Propiedad Intelectual de Hong Kong."
                  }
                </p>
                <a href={profile} target="_blank" rel="noopener noreferrer">
                  {"Consultar la fuente"}
                </a>
              </article>
              <article className="ip-card">
                <span className="badge">{"Solicitud de patente"}</span>
                <h2>
                  {
                    "Procedimiento para gestionar derechos de propiedad sobre datos y activos y sistema para llevarlo a la práctica"
                  }
                </h2>
                <dl>
                  <dt>{"Oficina de presentación"}</dt>
                  <dd>
                    {
                      "Pendiente de comprobar en la documentación de la solicitud"
                    }
                  </dd>
                  <dt>{"Fecha de presentación indicada en el perfil"}</dt>
                  <dd>{"12 de mayo de 2024"}</dd>
                </dl>
                <p>
                  {
                    "En el perfil figura una solicitud bajo la denominación «ЕАС». El número, la oficina de presentación y el estado actual requieren cotejo con los documentos originales."
                  }
                </p>
                <a href={profile} target="_blank" rel="noopener noreferrer">
                  {"Consultar la fuente"}
                </a>
              </article>
            </div>
            <p className="ip-source-note">
              {
                "Los datos proceden del perfil oficial de la autora en el Instituto. El estado actual en los registros de patentes queda pendiente de verificación independiente."
              }
            </p>
            <div className="catalog-related">
              <span className="eyebrow">{"Otra modalidad de registro"}</span>
              <h2>{"Obras protegidas por derechos de autor"}</h2>
              <div className="copyright-list">
                <article>
                  <span>{"Certificado n.º 43998 · 27 de marzo de 2024"}</span>
                  <h3>
                    {
                      "Sistema de gestión de procesos socioeconómicos, incluidos los derechos patrimoniales y no patrimoniales"
                    }
                  </h3>
                  <p>
                    {"Fecha de creación de la obra: 1 de septiembre de 2022."}
                  </p>
                </article>
                <article>
                  <span>{"Certificado n.º 62818 · 9 de octubre de 2025"}</span>
                  <h3>
                    {
                      "Configuración de 1C «Sistema de identificación integral de activos y consolidación idempotente de eventos (EMY)»"
                    }
                  </h3>
                  <p>
                    {
                      "La obra se creó el 30 de abril de 2025. El título corresponde a la obra registrada. La arquitectura de EMY admite distintos sistemas de información y contabilidad."
                    }
                  </p>
                </article>
                <article>
                  <span>{"Certificado n.º 56528 · 8 de abril de 2025"}</span>
                  <h3>
                    {
                      "Capítulo sobre la interacción del Estado y la sociedad civil en el espacio digital"
                    }
                  </h3>
                  <p>
                    {
                      "Capítulo 2 de Sociedad digital y derecho. Según el perfil de la autora, la obra se creó el 1 de diciembre de 2024."
                    }
                  </p>
                </article>
              </div>
              <a href={profile} target="_blank" rel="noopener noreferrer">
                {"Datos de registro en el perfil de la autora"}
              </a>
            </div>
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
