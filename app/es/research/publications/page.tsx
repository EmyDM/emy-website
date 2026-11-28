import { Fragment } from "react";
import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import ResearchNav from "@/app/es/_components/research-nav";
import { V2Header, V2Footer } from "../../v2/chrome";
import publications from "./data.json";
import digitalLaw from "./texts/derecho-digital.json";
import digitalFraud from "./texts/fraude-digital.json";
import digitalAssets from "./texts/activos-digitales.json";
import financialArchitecture from "./texts/arquitectura-financiera.json";
import greenFinance from "./texts/finanzas-verdes.json";
import digitalAccessibility from "./texts/accesibilidad-digital.json";
import GreenFinanceFigure from "./green-finance-figures";
import digitalRights from "./texts/derechos-digitales.json";
import EditionTable, { type EditionTableData } from "./edition-table";
import EmyEcosystemDiagram from "./emy-ecosystem-diagram";
import agriculture from "./texts/digitalizacion-agricola.json";
import EditionChart, { type EditionChartData } from "./edition-chart";

type Edition = {
  file: string;
  slug: string;
  author: string;
  section: string;
  context: string;
  affiliation?: string;
  authorProfile?: string;
  classification?: string;
  license?: string;
  keywords?: string[];
  sections: {
    title?: string;
    paragraphs: string[];
    figures?: { number: number; afterParagraph: number }[];
    visuals?: { afterParagraph: number; table?: number; chart?: number; diagram?: boolean }[];
  }[];
  tables?: EditionTableData[];
  charts?: EditionChartData[];
  references?: { label: string; urls: string[]; lang?: string }[];
};

const editions: Edition[] = [
  { slug: "activos-digitales", ...digitalAssets },
  { slug: "arquitectura-financiera", ...financialArchitecture },
  {
    slug: "derecho-digital",
    ...digitalLaw,
    sections: [{ paragraphs: digitalLaw.paragraphs }],
  },
  {
    slug: "fraude-digital",
    ...digitalFraud,
    sections: [{ paragraphs: digitalFraud.paragraphs }],
    references: digitalFraud.bibliography.map((label) => ({
      label,
      urls: [],
      lang: "ru",
    })),
  },
  { slug: "finanzas-verdes", ...greenFinance },
  { slug: "accesibilidad-digital", ...digitalAccessibility },
  { slug: "derechos-y-ecosistemas-digitales", ...digitalRights },
  { slug: "digitalizacion-agricola", ...agriculture },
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
                <p className="publication-authors">
                  {edition.author}
                  {edition.authorProfile && (
                    <>
                      {" · "}
                      <a href={edition.authorProfile} target="_blank" rel="noopener noreferrer">
                        ORCID de la edición original
                      </a>
                    </>
                  )}
                </p>
                {edition.affiliation && <p>{edition.affiliation}</p>}
                <p className="hint">{edition.context}</p>
                {edition.classification && <p>{edition.classification}</p>}
                {edition.license && (
                  <p className="hint">
                    Adaptación al español del artículo original. Licencia{" "}
                    <a href={edition.license}>Creative Commons Atribución 4.0</a>.
                  </p>
                )}
                {edition.sections.map((section) => (
                  <section key={section.title ?? edition.slug}>
                    {section.title && <h3>{section.title}</h3>}
                    {section.paragraphs.map((paragraph, index) => (
                      <Fragment key={paragraph}>
                        <p>{paragraph}</p>
                        {section.figures?.filter(({ afterParagraph }) =>
                          afterParagraph === index + 1
                        ).map(({ number }) => (
                          <GreenFinanceFigure key={number} number={number} />
                        ))}
                        {section.visuals?.filter(({ afterParagraph }) => afterParagraph === index + 1)
                          .map(({ table, chart, diagram }) => {
                            if (table !== undefined) {
                              const data = edition.tables?.[table];
                              return data && <EditionTable key={data.title} table={data} file={edition.file} />;
                            }
                            if (chart !== undefined) {
                              const data = edition.charts?.[chart];
                              return data && <EditionChart key={data.title} chart={data} file={edition.file} />;
                            }
                            return diagram ? <EmyEcosystemDiagram key="emy" /> : null;
                          })}
                      </Fragment>
                    ))}
                    {section.title === "Resumen" && edition.keywords && (
                      <p><strong>Palabras clave</strong>{": "}{edition.keywords.join(", ")}.</p>
                    )}
                  </section>
                ))}
                {edition.references?.length ? (
                  <>
                    <h3>Bibliografía</h3>
                    <ul className="publication-references">
                      {edition.references.map(({ label, urls, lang }) => (
                        <li key={label}>
                          <span lang={lang}>{label}</span>
                          {urls.map((url, index) => (
                            <span key={url}>
                              {" · "}
                              <a href={url} target="_blank" rel="noopener noreferrer">
                                {urls.length === 1 ? "Fuente" : "Fuente " + (index + 1)}
                              </a>
                            </span>
                          ))}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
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
