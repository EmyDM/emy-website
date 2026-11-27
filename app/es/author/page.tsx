import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import { V2Header, V2Footer } from "../v2/chrome";
const authorMetadata = spanishMetadata(
  "/author",
  "Svetlana Romanenko | Autora de EMY",
  "Formación, trayectoria profesional e investigación de Svetlana Romanenko en derecho digital y transferencia de resultados científicos.",
);
export const metadata = {
  ...authorMetadata,
  openGraph: {
    ...authorMetadata.openGraph,
    images: [
      {
        url: "/images/svetlana-romanenko-portrait.jpg",
        width: 1536,
        height: 2048,
        alt: "Svetlana Romanenko",
      },
    ],
  },
};
export default function AuthorPage() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero photo-author-hero">
          <div className="wrap author-profile">
            <div className="author-intro">
              <div className="eyebrow">{"Autora de EMY"}</div>
              <h1>{"Svetlana Vladimirovna Romanenko"}</h1>
              <p className="lead">
                {
                  "Autora de EMY e investigadora especializada en finanzas, auditoría, gestión de riesgos y derecho digital."
                }
              </p>
              <p className="author-credentials">
                {"Magíster en Derecho · Economista contable"}
              </p>
              <div className="author-actions">
                <Link className="btn" href="/es/research/publications">
                  {"Publicaciones científicas"}
                </Link>
                <a
                  className="btn ghost"
                  href="https://orcid.org/0009-0003-4585-2653"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ORCID ↗
                </a>
              </div>
            </div>
            <figure className="author-portrait">
              <img
                src="/images/svetlana-romanenko-portrait.jpg"
                width="1536"
                height="1536"
                alt="Svetlana Vladimirovna Romanenko, autora de EMY"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>
        <div className="wrap article-body author-body">
          <p>
            {
              "Svetlana Romanenko combina la experiencia en gestión financiera y auditoría con la investigación sobre tecnologías digitales y derechos sobre activos. Su labor abarca el análisis financiero, la elaboración de presupuestos, el control de costos y riesgos y la comercialización de resultados de investigación."
            }
          </p>
          <p>
            {
              "Compagina el asesoramiento financiero en seguros, petróleo y gas con la dirección de la Oficina de Comercialización de Proyectos Científicos del Instituto de Filosofía, Ciencia Política y Estudios Religiosos y con la investigación académica. Su formación en economía y derecho guía su enfoque sobre los activos digitales y la gestión de datos."
            }
          </p>
          <section aria-labelledby="author-experience">
            <h2 id="author-experience">
              {"La trayectoria profesional detrás de la investigación"}
            </h2>
            <p>
              {
                "Su carrera comenzó en 2002 y abarca la contabilidad, la auditoría independiente, la gestión financiera y la aplicación de desarrollos científicos."
              }
            </p>
            <div className="author-experience-list">
              <div>
                <h3>{"Contabilidad y auditoría independiente"}</h3>
                <p>
                  {
                    "Elaboración de informes financieros y tributarios, definición de políticas contables, automatización de la contabilidad, participación en proyectos de auditoría y análisis de datos de las organizaciones."
                  }
                </p>
              </div>
              <div>
                <h3>{"Gestión financiera"}</h3>
                <p>
                  {
                    "Como directora financiera de un grupo industrial, se ocupó de los presupuestos, la supervisión de costos y equipos financieros, la evaluación de riesgos comerciales y la obtención de financiación."
                  }
                </p>
              </div>
              <div>
                <h3>{"Comercialización de resultados científicos"}</h3>
                <p>
                  {
                    "Entre 2021 y 2022 fue subdirectora de Economía y Finanzas y subdirectora del Centro de Comercialización de Resultados de Investigación de la Universidad Nacional Kazaja Al-Farabi. Desde enero de 2024 dirige la Oficina de Comercialización de Proyectos Científicos y es investigadora en el Instituto de Filosofía, Ciencia Política y Estudios Religiosos."
                  }
                </p>
              </div>
              <div>
                <h3>Consultoría desde 2004</h3>
                <p className="author-consulting-quote">
                  En más de veinte años de consultoría he acompañado proyectos
                  en la industria manufacturera, la construcción y las finanzas.
                  He trabajado en distintas actividades empresariales con
                  compañías de Kazajistán y he participado en proyectos y foros
                  internacionales con socios de Singapur, Hong Kong, China y
                  Rusia. También asesoro proyectos de tecnología y
                  transformación digital.
                </p>
                <p>
                  {
                    "Modelización financiera de proyectos, análisis de flujos de caja, asesoramiento empresarial y evaluación de riesgos. Desde octubre de 2024 presta asesoramiento financiero y de auditoría en seguros, petróleo y gas."
                  }
                </p>
              </div>
            </div>
          </section>
          <section aria-labelledby="author-education">
            <h2 id="author-education">{"Formación y acreditaciones"}</h2>
            <dl className="author-education">
              <div>
                <dt>{"Desde 2024 · Estudios de doctorado"}</dt>
                <dd>
                  {
                    "Facultad de Derecho de la Universidad Ikh Zasag Chinggis Khaan, Mongolia. Estudios iniciados en 2024. Información académica actualizada a octubre de 2025."
                  }
                </dd>
              </div>
              <div>
                <dt>{"2024 · Magíster en Derecho"}</dt>
                <dd>
                  {
                    "Universidad D. A. Kunaev. Programa de perfil académico y docente. Graduada con honores."
                  }
                </dd>
              </div>
              <div>
                <dt>{"2002 · Economista contable"}</dt>
                <dd>
                  {
                    "Universidad de Economía de Almaty, Facultad de Contabilidad y Auditoría. Graduada con honores."
                  }
                </dd>
              </div>
            </dl>
            <p>
              {
                "Acreditaciones profesionales: CAP (2002), CIPA (2003) y Contadora Profesional de la República de Kazajistán (2021)."
              }
            </p>
          </section>
          <section aria-labelledby="author-origin">
            <h2 id="author-origin">{"El origen de EMY"}</h2>
            <p>
              {
                "EMY surgió del interés práctico y científico de la autora por la gestión de activos y de los derechos asociados en el entorno digital. Su núcleo es la identificación integral de los activos y el registro coherente de los eventos que los afectan."
              }
            </p>
            <p>
              {
                "La propuesta combina la gestión y las finanzas, el análisis jurídico de los derechos sobre activos y las herramientas digitales. Abarca desde el equipamiento y los bienes hasta los datos, la propiedad intelectual y las participaciones en empresas y proyectos."
              }
            </p>
            <BlockPhoto name="sunset" position="50% 24%" />
          </section>
          <section aria-labelledby="author-interests">
            <h2 id="author-interests">
              {"Ámbitos de trabajo e investigación"}
            </h2>
            <p>
              {
                "Svetlana investiga el derecho digital, la regulación de activos digitales y datos, la transformación digital y la comercialización de resultados científicos. Ha publicado sobre activos digitales y prevención del fraude, derechos y ecosistemas digitales, finanzas verdes, accesibilidad digital y digitalización de empresas agrícolas."
              }
            </p>
            <p>
              <Link href="/es/research/publications">
                {"Artículos e investigación →"}
              </Link>{" "}
              ·{" "}
              <Link href="/es/research/books">
                {"Capítulo de una monografía colectiva →"}
              </Link>{" "}
              ·{" "}
              <Link href="/es/research/legislation">
                {"Legislación digital de Kazajistán →"}
              </Link>
            </p>
            <BlockPhoto name="cat" position="50% 30%" />
          </section>
          <section aria-labelledby="author-ip">
            <h2 id="author-ip">{"Propiedad intelectual"}</h2>
            <p>
              {
                "Entre las obras con derechos de autor registrados vinculadas a EMY se encuentran un sistema de gestión de procesos socioeconómicos y la configuración de 1C «Sistema de identificación integral de activos y consolidación idempotente de eventos (EMY)». Los desarrollos patentarios se refieren a los derechos de propiedad sobre datos y activos."
              }
            </p>
            <p>
              <Link href="/es/research/patents">
                {"Patentes y derechos de autor del proyecto"}
              </Link>
            </p>
          </section>
          <figure className="author-photo-break">
            <img
              src="/images/visual-butterfly.jpg"
              width="1152"
              height="1536"
              loading="lazy"
              alt="Mariposa sobre flores amarillas"
            />
          </figure>
          <section
            className="author-reflection"
            aria-labelledby="human-reference"
          >
            <div className="eyebrow">{"En palabras de la autora"}</div>
            <h2 id="human-reference">{"La persona como punto de partida"}</h2>
            <div className="author-voice">
              <p>
                {
                  "Para mí, comprender una historia empieza por la persona. Su nombre, fecha, lugar y hora de nacimiento son puntos de referencia para acercarse a ella, a su trayectoria y a su lugar en el mundo."
                }
              </p>
              <p>
                {
                  "Cada persona forma parte de un entorno. Para conocerlo mejor, conviene relacionar información sobre su familia y sus seres queridos: nombres, fechas y lugares de nacimiento, vínculos de parentesco e historias compartidas. Poco a poco se perfila una red de relaciones humanas."
                }
              </p>
              <p>
                {
                  "Distintos sistemas revelan aspectos distintos de esa historia. Cada uno deja ver sus propios vínculos y patrones. Al reunirlos, podemos comprender mejor a la persona y su entorno."
                }
              </p>
              <p>
                {
                  "Para mí, los números también permiten reconocer relaciones, secuencias y estructuras. En EMY quiero explorar cómo se relacionan esos datos y cómo pueden ayudar a preservar con cuidado la integridad de la historia de una persona."
                }
              </p>
            </div>
            <p className="author-signature">{"Svetlana Romanenko"}</p>
          </section>
          <p className="article-note author-source">
            {
              "Biografía profesional e información académica actualizadas a octubre de 2025."
            }
          </p>
          <div className="article-back">
            <Link className="btn" href="/es/research">
              {"Investigación de Svetlana Romanenko"}
            </Link>
          </div>
        </div>
      </main>
      <V2Footer />
    </>
  );
}
