import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import ResearchNav from "@/app/es/_components/research-nav";
import { V2Header, V2Footer } from "../../v2/chrome";
import publications from "./data.json";
import digitalLaw from "./texts/derecho-digital.json";
import digitalFraud from "./texts/fraude-digital.json";

const editions = [
  { slug: "derecho-digital", ...digitalLaw, bibliography: [] },
  { slug: "fraude-digital", ...digitalFraud },
];
export const metadata = spanishMetadata(
  "/research/publications",
  "Artículos de Svetlana Romanenko",
  "Publicaciones académicas y profesionales de Svetlana Romanenko sobre derecho digital, activos, instrumentos financieros y tecnologías digitales, con los PDF originales íntegros.",
);
export default function Publications() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero">
          <div className="wrap">
            <div className="eyebrow">{"Investigación / Publicaciones"}</div>
            <h1>{"Artículos de Svetlana Romanenko"}</h1>
            <p className="lead">
              {
                "Derecho digital, activos e instrumentos financieros. Trabajos de la autora y sus coautores, con los textos íntegros y sus referencias bibliográficas."
              }
            </p>
            <BlockPhoto name="butterfly" position="50% 32%" />
          </div>
        </section>
        <div className="wrap">
          <ResearchNav current="/es/research/publications" />
        </div>
        <section className="section catalog-section">
          <div className="wrap">
            <div className="publication-list">
              {publications.map((p, i) => {
                const edition = editions.find((entry) => entry.file === p.file);
                return (
                  <article className="publication-card" key={p.file}>
                    <div className="publication-index">
                      {String(i + 1).padStart(2, "0")}
                      <span>
                        {p.year} · {p.language}
                      </span>
                    </div>
                    <div>
                      <h2>{p.title}</h2>
                      {p.originalTitle && (
                        <p className="publication-translation">
                          {p.originalTitle}
                        </p>
                      )}
                      <p className="publication-authors">{p.authors}</p>
                      <p>{p.publication}</p>
                      {p.doi && (
                        <p className="publication-doi">
                          DOI:{" "}
                          <a
                            href={"https://doi.org/" + p.doi}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {p.doi}
                          </a>
                        </p>
                      )}
                      {p.note && <p className="hint">{p.note}</p>}
                      <div className="publication-actions">
                        {edition && (
                          <Link href={"#" + edition.slug}>Leer en español</Link>
                        )}
                        <a
                          className="btn"
                          href={"/publications/" + p.file}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {"Leer el PDF original"}
                        </a>
                        <a href={"/publications/" + p.file} download>
                          {"Descargar PDF"}
                        </a>
                        <a
                          href={p.source}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {"Consultar la fuente de publicación"}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {editions.map((edition) => (
              <article
                key={edition.slug}
                id={edition.slug}
                className="prose article-body"
              >
                <span className="eyebrow">{edition.section}</span>
                <h2>
                  {
                    publications.find(
                      (publication) => publication.file === edition.file,
                    )?.title
                  }
                </h2>
                <p className="publication-authors">{edition.author}</p>
                <p className="hint">{edition.context}</p>
                {edition.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {edition.bibliography.length > 0 && (
                  <>
                    <h3>Bibliografía</h3>
                    {edition.bibliography.map((reference) => (
                      <p key={reference} lang="ru">
                        {reference}
                      </p>
                    ))}
                  </>
                )}
              </article>
            ))}
            <div className="catalog-related">
              <h2>{"Investigaciones sobre EMY"}</h2>
              <p>
                {
                  "El sitio reúne los artículos de la autora sobre la arquitectura de confianza y la tokenización de confianza."
                }
              </p>
              <Link href="/es/research#emy-articles">
                {"Leer los artículos del proyecto"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
