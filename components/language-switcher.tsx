'use client';

import { usePathname } from 'next/navigation';
import { languages, languagePath, localizedPath } from '@/lib/site-languages';

export default function LanguageSwitcher() {
  const { language, path } = languagePath(usePathname() || '/');
  const canonicalPath = path === '/v2' ? '' : path.replace(/^\/v2(?=\/)/, '');
  return (
    <nav className="language-switcher" aria-label={language.navigation}>
      {languages.map(({ code, label, prefix }) => (
        <a key={code} href={localizedPath(prefix, canonicalPath)} hrefLang={code} lang={code}
          aria-current={language.code === code ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
