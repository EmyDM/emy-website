import { pageAlternates } from '@/lib/site-languages';
import type {Metadata} from 'next';
import Link from '@/components/site-link';
import {notFound} from 'next/navigation';
import {V2Header,V2Footer} from '../../../v2/chrome';
import articles from '../data.json';
import {legalSources,hubArticles,hubProfile} from '../../legislation/sources';
function linkedText(text:string){return text.split(/(https?:\/\/[^\s]+)/g).map((part,i)=>/^https?:\/\//.test(part)?<a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>:part);}

type ArticleKey=keyof typeof articles;
export function generateStaticParams(){return Object.keys(articles).map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const item=articles[slug as ArticleKey];return {title:item?item.title:'Статья',description:item?item.title+' — авторский материал Светланы Романенко об EMY.':undefined,alternates: pageAlternates('/research/articles/'+slug)};}

export default async function Article({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const item=articles[slug as ArticleKey];
  if(!item)notFound();
  return <><V2Header/><main><section className="article-hero"><div className="wrap article-wrap"><Link href="/research">← Все статьи</Link><div className="eyebrow">Статья / Исследования</div><h1>{item.title}</h1><p>Автор: {item.author}</p></div></section><article className="wrap article-body"><p className="article-note">EMY-ID — постоянный идентификатор объекта. EMY Code — метка времени и места события. В концепции «EMY-код» также используется как общее обозначение связующей цифровой идентификации.</p>{item.blocks.map((block,i)=>{
    if(block.type==='title')return null;
    if(block.type==='heading')return <h2 key={i}>{block.text}</h2>;
    if(block.type==='url')return <p key={i} className="article-url"><a href={block.text} target="_blank" rel="noopener noreferrer">{block.text}</a></p>;
    return <p key={i}>{linkedText(block.text)}</p>;
  })}<aside className="article-legal"><h2>Правовые источники и инструменты EMY</h2><p>Связанные нормы и исследовательские вопросы к модели EMY. Подробные пояснения и дата проверки — в <Link href="/research/legislation">разделе законодательства Казахстана</Link>.</p><ul>{legalSources.filter(s=>slug==='architecture'?s.id!=='copyright':['digital-code','digital-assets','ai','copyright'].includes(s.id)).map(s=><li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> — {s.norm} <Link href={'/research/legislation#'+s.id}>Связь с EMY</Link> · <Link href={s.toolUrl}>{s.tool}</Link></li>)}</ul><h3>Публикация в Astana Hub</h3><p><a href={hubArticles[slug as keyof typeof hubArticles]} target="_blank" rel="noopener noreferrer">Эта статья на платформе Astana Hub ↗</a> · <a href={hubProfile} target="_blank" rel="noopener noreferrer">Профиль компании EMY ↗</a></p></aside><div className="article-back"><Link className="btn ghost" href="/research">Все статьи</Link></div></article></main><V2Footer/></>;
}
