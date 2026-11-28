import ChapterEdition from "./chapter-edition";
import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import ResearchNav from "@/app/es/_components/research-nav";
import { V2Header, V2Footer } from "../../v2/chrome";
export const metadata = spanishMetadata(
  "/research/books",
  "Capítulos de libros | Svetlana Romanenko",
  "Capítulo de Svetlana Romanenko en la monografía colectiva Sociedad digital y derecho (2024). Edición íntegra en español, anexos y PDF original.",
);
export default function Books() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero">
          <div className="wrap">
            <div className="eyebrow">{"Investigación / Libros"}</div>
            <h1>{"Capítulos de libros"}</h1>
            <p className="lead">
              {
                "Contribuciones de la autora y datos de las obras en las que se publicaron."
              }
            </p>
            <BlockPhoto name="fruit" position="50% 45%" />
          </div>
        </section>
        <div className="wrap">
          <ResearchNav current="/es/research/books" />
        </div>
        <section className="section catalog-section">
          <div className="wrap">
            <article className="book-feature">
              <div className="book-parent">
                <span className="eyebrow">{"Monografía colectiva · 2024"}</span>
                <h2>{"Sociedad digital y derecho"}</h2>
                <p>
                  {"Edición a cargo de S. T. Seidumanov y D. L. Baideldinov."}
                </p>
                <p>
                  {
                    "Almaty: Instituto de Filosofía, Ciencia Política y Estudios Religiosos, Comité de Ciencia del Ministerio de Ciencia y Educación Superior de Kazajistán, 2024. 520 páginas."
                  }
                </p>
                <p>ISBN 978-601-304-148-3</p>
              </div>
              <div>
                <span className="eyebrow">{"Capítulo 2 · pp. 70–192"}</span>
                <h2>
                  {
                    "Regulación jurídica de la interacción entre el aparato estatal y la sociedad civil en el espacio digital"
                  }
                </h2>
                <p className="publication-authors">
                  {"Autora del capítulo: Svetlana Vladimirovna Romanenko."}
                </p>
                <p>
                  {
                    "El capítulo analiza las tecnologías digitales en la administración pública, la interacción del Estado con la sociedad civil y la prestación de servicios públicos digitales."
                  }
                </p>
                <ol className="chapter-contents">
                  <li>
                    {
                      "2.1. Aspectos jurídicos de las tecnologías digitales en la administración pública (p. 70)."
                    }
                  </li>
                  <li>
                    {
                      "2.2. Regulación actual de la interacción entre el Estado y la sociedad civil en el entorno digital (p. 118)."
                    }
                  </li>
                  <li>
                    {
                      "2.3. Regulación jurídica de los servicios públicos digitales (p. 151)."
                    }
                  </li>
                </ol>
                <div className="publication-actions">
                  <a href="#capitulo-en-espanol">Leer el capítulo en español</a>
                  <a
                    className="btn"
                    href="/publications/Digital_society_and_law_chapter_2.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Leer el capítulo original"}
                  </a>
                  <a
                    href="/publications/Digital_society_and_law_chapter_2.pdf"
                    download
                  >
                    {"Descargar el capítulo en PDF"}
                  </a>
                </div>
                <p className="hint">
                  {
                    "El PDF reproduce en el idioma original las páginas iniciales del libro y el capítulo 2, con la paginación de la edición."
                  }
                </p>
                <a
                  href="https://iph.kz/upload/iblock/7dd/qdnj1c3rztrq0ggmn2ahaju28qyb762e.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"Monografía completa en el sitio del Instituto"}
                </a>
              </div>
            </article>
            <ChapterEdition />
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
