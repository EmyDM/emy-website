import type { Metadata } from 'next';
import { pageAlternates } from '@/lib/site-languages';

export function spanishMetadata(path: string, title: string, description: string): Metadata {
  const pathname = '/es' + path;
  return {
    title,
    description,
    alternates: pageAlternates(pathname),
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: 'EMY',
      type: 'website',
      locale: 'es_ES',
      alternateLocale: ['ru_RU', 'en_GB', 'kk_KZ'],
    },
  };
}
