export const siteOrigin = 'https://emymeta.com';

export const languages = [
  { code: 'ru', label: 'RU', prefix: '', navigation: 'Язык' },
  { code: 'en', label: 'EN', prefix: '/en', navigation: 'Language' },
  { code: 'kk', label: 'KZ', prefix: '/kk', navigation: 'Тіл' },
  { code: 'es', label: 'ES', prefix: '/es', navigation: 'Idioma' },
] as const;

export function languagePath(pathname: string) {
  const language = languages.find(({ prefix }) =>
    prefix && (pathname === prefix || pathname.startsWith(prefix + '/'))
  ) ?? languages[0];
  return { language, path: pathname.slice(language.prefix.length).replace(/\/$/, '') };
}

export function localizedPath(prefix: string, path: string) {
  return prefix + path || '/';
}

export function languageAlternates(pathname: string) {
  const { path } = languagePath(pathname);
  return Object.fromEntries([
    ...languages.map(({ code, prefix }) => [code, siteOrigin + localizedPath(prefix, path)]),
    ['x-default', siteOrigin + localizedPath('', path)],
  ]);
}

export function pageAlternates(pathname: string) {
  return { canonical: siteOrigin + pathname, languages: languageAlternates(pathname) };
}
