import Link from '@/components/site-link';
import { notFound } from 'next/navigation';
import { V2Header, V2Footer } from '../../../v2/chrome';
import { spanishMetadata } from '../../../metadata';
import { legalSources, hubArticles, hubProfile } from '../../legislation/sources';
import articles from '../data.json';

type ArticleKey = keyof typeof articles;
type ArticleProps = { params: Promise<{ slug: string }> };

const descriptions: Record<ArticleKey, string> = {
  architecture: 'Svetlana Romanenko examina la procedencia de los datos, los metadatos éticos y el rastro digital verificable en la arquitectura de EMY.',
  'trusted-tokenization': 'Svetlana Romanenko analiza la tokenización de confianza y el vínculo entre un activo digital, su procedencia y su fundamento jurídico.',
};

function getArticle(slug: string) {
  if (!Object.hasOwn(articles, slug)) notFound();
  const key = slug as ArticleKey;
  return { key, article: articles[key] };
}

function linkedText(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    /^https?:\/\//.test(part)
      ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>
      : part
  );
}

export function generateStaticParams() {
  return Object.keys(articles).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps) {
  const { key, article } = getArticle((await params).slug);
  return spanishMetadata('/research/articles/' + key, article.title, descriptions[key]);
}

export default async function Article({ params }: ArticleProps) {
  const { key, article } = getArticle((await params).slug);
  const sources = legalSources.filter(source => key === 'architecture'
    ? source.id !== 'copyright'
    : ['digital-code', 'digital-assets', 'ai', 'copyright'].includes(source.id));

  return (
    <>
      <V2Header />
      <main>
        <section className="article-hero">
          <div className="wrap article-wrap">
            <Link href="/es/research">← Volver a investigación</Link>
            <div className="eyebrow">Artículo / Investigación</div>
            <h1>{article.title}</h1>
            <p>Autora: {article.author}</p>
          </div>
        </section>
        <article className="wrap article-body">
          <p className="article-note">
            En el modelo de producto, EMY-ID identifica el objeto de forma persistente y EMY Code
            da cuenta del momento y el lugar de un evento. En el artículo, «código EMY» se usa
            en sentido amplio para designar la identificación digital que vincula registros.
          </p>
          {article.blocks.slice(1).map((block, i) => {
            if (block.type === 'heading') return <h2 key={i}>{block.text}</h2>;
            return (
              <p key={i} className={block.type === 'url' ? 'article-url' : undefined}>
                {linkedText(block.text)}
              </p>
            );
          })}
          <aside className="article-legal">
            <h2>Fuentes jurídicas y herramientas de EMY</h2>
            <p>
              Estas normas guardan relación con las preguntas de investigación del modelo EMY.
              Las explicaciones y la fecha de revisión constan en la{' '}
              <Link href="/es/research/legislation">sección sobre legislación de Kazajistán</Link>.
            </p>
            <ul>
              {sources.map(source => (
                <li key={source.id}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>
                  {' — '}{source.norm}{' '}
                  <Link href={'/es/research/legislation#' + source.id}>Relación con EMY</Link>
                  {' · '}<Link href={source.toolUrl}>{source.tool}</Link>
                </li>
              ))}
            </ul>
            <h3>Publicación en Astana Hub</h3>
            <p>
              <a href={hubArticles[key]} target="_blank" rel="noopener noreferrer">
                Leer el artículo original en Astana Hub
              </a>
              {' · '}
              <a href={hubProfile} target="_blank" rel="noopener noreferrer">Perfil de EMY</a>
            </p>
          </aside>
          <div className="article-back">
            <Link className="btn ghost" href="/es/research">Consultar todas las investigaciones</Link>
          </div>
        </article>
      </main>
      <V2Footer />
    </>
  );
}
