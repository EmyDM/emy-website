import type { MetadataRoute } from 'next';
import articles from './research/articles/data.json';
import { languages, languageAlternates, localizedPath, siteOrigin } from '@/lib/site-languages';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '', '/about', '/author', '/contact', '/platform', '/products', '/privacy',
    '/solutions/industrial-assets', '/research', '/research/publications',
    '/research/books', '/research/patents', '/research/legislation',
    ...Object.keys(articles).map(slug => '/research/articles/' + slug),
  ];

  return languages.flatMap(({ prefix }) => paths.map(path => ({
    url: siteOrigin + localizedPath(prefix, path),
    alternates: { languages: languageAlternates(path) },
  })));
}
