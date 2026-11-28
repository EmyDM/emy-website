import BlockPhoto from "@/components/block-photo";
import PhotoBand from "@/components/photo-band";
import ResearchNav from "@/app/es/_components/research-nav";
import { spanishMetadata } from "@/app/es/metadata";
import Link from "@/components/site-link";
import { V2Header, V2Footer } from "../v2/chrome";
export const metadata = spanishMetadata(
  "/research",
  "Investigación de Svetlana Romanenko",
  "Marco de investigación de EMY sobre procedencia, identidad, evidencias y rendición de cuentas.",
);
export default function Research() {
  return (
    <>
      <V2Header />
      <main>
        <section className="v2-subhero v2-subhero-research photo-research-hero">
          <div className="wrap">
            <div className="eyebrow">{"01 / Investigación"}</div>
            <h1>{"Fundamentos de la confianza en los datos digitales"}</h1>
            <p className="lead">
              {
                "Una anotación digital por sí sola es insuficiente para acreditar que un hecho ocurrió o que fue lícito. En EMY estudiamos la procedencia de los datos, su vínculo con los objetos reales y la responsabilidad por los cambios en los registros."
              }
            </p>
          </div>
        </section>
        <PhotoBand
          src="/images/visual-butterfly.jpg"
          alt="Mariposa sobre flores amarillas"
          position="50% 30%"
        />
        <div className="wrap">
          <ResearchNav current="/es/research" />
        </div>
        <section className="section research-catalog">
          <div className="wrap">
            <div className="research-catalog-grid">
              <Link href="/es/research/publications">
                <span>{"01 / Publicaciones"}</span>
                <h2>{"Artículos"}</h2>
                <p>
                  {
                    "Ocho publicaciones académicas y profesionales de Svetlana Romanenko y sus coautores, con referencias y archivos PDF."
                  }
                </p>
                <strong>{"Consultar los artículos"}</strong>
              </Link>
              <Link href="/es/research/books">
                <span>{"02 / Libros"}</span>
                <h2>{"Capítulos de libros"}</h2>
                <p>
                  {
                    "Una contribución a una monografía colectiva, con los datos de la obra, la autora y las páginas correspondientes."
                  }
                </p>
                <strong>{"Leer el capítulo"}</strong>
              </Link>
              <Link href="/es/research/patents">
                <span>{"03 / Propiedad intelectual"}</span>
                <h2>{"Patentes"}</h2>
                <p>
                  {
                    "Información sobre patentes y obras protegidas por derechos de autor, con el tipo de registro y sus fuentes."
                  }
                </p>
                <strong>{"Consultar la información"}</strong>
              </Link>
            </div>
          </div>
        </section>{" "}
        <section className="section">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Preguntas de investigación"}</span>
              <h2>{"¿Qué debe permitir la verificación?"}</h2>
            </div>
            <div className="v2-research-grid">
              <article>
                <span>01</span>
                <h3>{"Identidad y objeto"}</h3>
                <p>
                  {
                    "¿Cómo mantener el vínculo entre un registro y un objeto, una persona, un documento o una obligación determinada al intercambiar datos entre sistemas?"
                  }
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>{"El evento y su fundamento"}</h3>
                <p>
                  {
                    "¿Cómo reconstruir quién actuó, cuándo, dónde, con qué fundamento y qué cambió?"
                  }
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>{"Procedencia y evidencias"}</h3>
                <p>
                  {
                    "¿Qué acredita el hecho original? ¿Cómo distinguimos la integridad del registro de la fiabilidad de su contenido?"
                  }
                </p>
              </article>
              <article>
                <span>04</span>
                <h3>{"Licitud e inteligencia artificial"}</h3>
                <p>
                  {
                    "¿Cómo hacer visibles la finalidad del uso de los datos, la autorización de acceso y la procedencia del contexto que sustenta el análisis o la inteligencia artificial?"
                  }
                </p>
              </article>
            </div>
            <BlockPhoto name="flowers" position="50% 64%" />
          </div>
        </section>
        <section className="section tint">
          <div className="wrap v2-research-model">
            <div>
              <div className="eyebrow">{"Modelo conceptual"}</div>
              <h2>{"Del mundo real a una decisión fundada"}</h2>
              <p>
                {
                  "EMY reúne un objeto real, su identidad, sus eventos y las evidencias en un historial verificable que sirve de base para el análisis y la toma de decisiones."
                }
              </p>
              <p>
                {
                  "La secuencia «mundo real → identidad → evento → evidencia → datos de confianza → IA → decisión y actuación» muestra cómo un hecho inicial llega a fundamentar una conclusión."
                }
              </p>
            </div>
            <ol>
              <li>{"Identificar el objeto y su identidad"}</li>
              <li>{"Registrar un evento significativo"}</li>
              <li>{"Vincular el evento con su fundamento y sus evidencias"}</li>
              <li>{"Rastrear el recorrido de los datos hasta la decisión"}</li>
            </ol>
            <BlockPhoto name="butterfly" position="50% 30%" />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Materiales del proyecto"}</span>
              <h2 id="emy-articles">{"Investigaciones sobre EMY"}</h2>
              <p>
                {
                  "Svetlana Romanenko examina dos preguntas relacionadas: cómo establecer la procedencia de un registro digital y cómo vincular un activo digital con un objeto real, un derecho y un historial de actuaciones."
                }
              </p>
            </div>
            <div className="v2-article-list">
              <Link href="/es/research/articles/architecture">
                <span>{"Artículo 01 · Svetlana Romanenko"}</span>
                <h3>
                  {
                    "EMY: una arquitectura de confianza para los datos de nueva generación"
                  }
                </h3>
                <p>
                  {
                    "Metadatos éticos, procedencia de los registros, rastros digitales y contexto de uso de los datos en empresas y administraciones públicas."
                  }
                </p>
                <strong>{"Leer el artículo"}</strong>
              </Link>
              <Link href="/es/research/articles/trusted-tokenization">
                <span>{"Artículo 02 · Svetlana Romanenko"}</span>
                <h3>{"EMY y la tokenización de confianza"}</h3>
                <p>
                  {
                    "La relación entre un activo digital, un objeto real, un participante, un fundamento jurídico y un historial de actuaciones."
                  }
                </p>
                <strong>{"Leer el artículo"}</strong>
              </Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap split">
            <div>
              <div className="eyebrow">{"Contexto jurídico"}</div>
              <h2>{"EMY y la legislación digital de Kazajistán"}</h2>
            </div>
            <div>
              <p className="lead">
                {
                  "Fuentes oficiales sobre el Código Digital, la inteligencia artificial, los datos personales y los derechos de autor, con explicaciones y vínculos con la investigación y el modelo de EMY."
                }
              </p>
              <Link className="btn ghost" href="/es/research/legislation">
                {"Explorar el contexto jurídico"}
              </Link>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap">
            <div className="v2-section-heading">
              <span className="eyebrow">{"Alcance de la verificación"}</span>
              <h2>{"Qué aporta un contexto verificable"}</h2>
              <p>
                {
                  "El modelo de investigación permite formular preguntas precisas sobre un registro. Las respuestas dependen de la calidad de las fuentes y del procedimiento de verificación."
                }
              </p>
            </div>
            <div className="v2-pilot-grid">
              <article>
                <span>{"Identificador"}</span>
                <h3>{"Vincula registros"}</h3>
                <p>
                  {
                    "El identificador persistente ayuda a reconstruir el historial del objeto. La veracidad de los datos de origen requiere su propia comprobación."
                  }
                </p>
              </article>
              <article>
                <span>{"Evidencias"}</span>
                <h3>{"Aportan contexto"}</h3>
                <p>
                  {
                    "Las fotografías, las coordenadas y los documentos resultan útiles cuando se conocen su procedencia, los procedimientos y las reglas de verificación."
                  }
                </p>
              </article>
              <article>
                <span>{"Análisis"}</span>
                <h3>{"Remite a los hechos"}</h3>
                <p>
                  {
                    "Una conclusión verificable conserva el vínculo con los registros de origen, sus versiones, los eventos y sus fundamentos."
                  }
                </p>
              </article>
            </div>
            <BlockPhoto name="moonlight" position="50% 25%" />
          </div>
        </section>
        <section className="v2-next">
          <div className="wrap">
            <div>
              <span className="eyebrow">{"Siguiente sección"}</span>
              <h2>{"Cómo se aplican estos principios al producto"}</h2>
            </div>
            <Link className="btn" href="/es/products">
              {"Conocer el producto"}
            </Link>
          </div>
        </section>
      </main>
      <V2Footer />
    </>
  );
}
