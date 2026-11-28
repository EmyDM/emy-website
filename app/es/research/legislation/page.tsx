import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import ResearchNav from "@/app/es/_components/research-nav";
import { V2Header, V2Footer } from "../../v2/chrome";
import { legalSources, hubProfile, hubArticles } from "./sources";
export const metadata = spanishMetadata(
  "/research/legislation",
  "EMY y la legislación digital de Kazajistán",
  "Fuentes oficiales del Código Digital de Kazajistán y de las leyes sobre IA, datos personales, activos digitales y derechos de autor, con el contexto de la investigación de EMY.",
);
export default function Page() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero">
          <div className="wrap">
            <div className="eyebrow">{"Investigación / Contexto jurídico"}</div>
            <h1>{"EMY y la legislación digital de Kazajistán"}</h1>
            <p className="lead">
              {
                "¿Qué relación existe entre los objetos digitales, la procedencia de los datos, los derechos de las personas y un historial de eventos verificable? Consulte las fuentes oficiales y las preguntas que estudia EMY."
              }
            </p>
            <p className="legal-date">
              {"Publicado el "}
              <time dateTime="2026-10-21">{"21 de octubre de 2026"}</time>
              {" · Fuentes e información comprobadas el "}
              <time dateTime="2026-10-21">{"21 de octubre de 2026"}</time>
            </p>
          </div>
        </section>
        <div className="wrap">
          <ResearchNav current="/es/research/legislation" />
        </div>
        <section className="section">
          <div className="wrap">
            <div className="section-intro">
              <h2>{"De la norma jurídica a una pregunta sobre los datos"}</h2>
              <p>
                {
                  "Cada ficha separa la fuente oficial de la interpretación de EMY para fines de investigación. La comparación no implica reconocimiento jurídico ni respaldo gubernamental al proyecto. Las páginas de plataforma y producto explican qué funciones contempla el modelo."
                }
              </p>
            </div>
            <nav className="legal-topics" aria-label="Fuentes jurídicas">
              {legalSources.map((s) => (
                <a key={s.id} href={"#" + s.id}>
                  {s.title}
                </a>
              ))}
            </nav>
            <div className="legal-list">
              {legalSources.map((s) => (
                <article className="legal-card" id={s.id} key={s.id}>
                  <div>
                    <span className="eyebrow">{"Fuente jurídica"}</span>
                    <h2>{s.title}</h2>
                    <p className="hint">{s.details}</p>
                    <p>{s.norm}</p>
                    <a
                      className="btn ghost"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {"Abrir en Adilet ↗"}
                    </a>
                  </div>
                  <div>
                    <h3>{s.question}</h3>
                    <p>{s.explanation}</p>
                    <div className="legal-related">
                      <Link href={"/es/research/articles/" + s.article}>
                        {"Investigación de EMY →"}
                      </Link>
                      <Link href={s.toolUrl}>{s.tool} →</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="article-note">
              {
                "Los enlaces remiten a las fichas oficiales de las normas, que incluyen el texto, el historial de modificaciones y las disposiciones sobre la entrada en vigor. La aplicación de cada norma depende de la versión pertinente y de las disposiciones transitorias. Estas notas tienen fines de investigación y carecen del alcance de un dictamen de conformidad del producto."
              }
            </p>
            <div className="legal-card" id="historical-sources">
              <div>
                <span className="eyebrow">
                  {"Fuentes citadas en los artículos"}
                </span>
                <h2>{"Ley de Informatización"}</h2>
                <p>{"24 de noviembre de 2015 · n.º 418-V"}</p>
                <a
                  href="https://adilet.zan.kz/rus/docs/Z1500000418"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"Ficha oficial e historial de modificaciones ↗"}
                </a>
              </div>
              <div>
                <p>
                  {
                    "El artículo sobre arquitectura cita esta ley. La vigencia y aplicación de sus disposiciones deben determinarse a la luz del Código Digital y las reglas transitorias."
                  }
                </p>
                <Link href="/es/research/articles/architecture">
                  {"Leer el artículo sobre arquitectura →"}
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap split">
            <div>
              <div className="eyebrow">{"Sitio oficial"}</div>
              <h2>
                {
                  "Ministerio de Inteligencia Artificial y Desarrollo Digital de Kazajistán"
                }
              </h2>
            </div>
            <div>
              <p className="lead">
                {
                  "Documentos oficiales, noticias y políticas públicas de desarrollo digital."
                }
              </p>
              <a
                className="btn ghost"
                href="https://www.gov.kz/org/maidd?lang=ru"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Visitar gov.kz ↗"}
              </a>
            </div>
            <BlockPhoto name="sculpture" position="50% 35%" />
          </div>
        </section>
        <section className="section">
          <div className="wrap split">
            <div>
              <div className="eyebrow">{"EMY en la comunidad tecnológica"}</div>
              <h2>{"Perfil y publicaciones en Astana Hub"}</h2>
              <p>
                {
                  "EMY (Ethical Metadata Yield) LLP figura en el perfil público de Astana Hub con el nombre EMY Ethical Meta Yield y la condición de participante."
                }
              </p>
              <a
                className="btn"
                href={hubProfile}
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Perfil de la empresa ↗"}
              </a>
            </div>
            <div className="legal-related">
              <a
                href={hubArticles.architecture}
                target="_blank"
                rel="noopener noreferrer"
              >
                {
                  "EMY: una arquitectura de confianza para los datos de nueva generación ↗"
                }
              </a>
              <a
                href={hubArticles["trusted-tokenization"]}
                target="_blank"
                rel="noopener noreferrer"
              >
                {"EMY y la tokenización de confianza ↗"}
              </a>
              <Link href="/es/about">
                {"Acerca de la empresa y el proyecto →"}
              </Link>
            </div>
            <BlockPhoto name="sunset" position="50% 24%" />
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
