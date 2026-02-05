import { translations, type Locale } from './translations';

type Translations = (typeof translations)[Locale];

export function useTranslations(locale: Locale): Translations {
  return translations[locale];
}

export function getLocaleFromUrl(url: globalThis.URL): Locale {
  const [, lang] = url.pathname.split('/');
  if (lang === 'es') return 'es';
  return 'en';
}

export function getLocalizedPath(path: string, locale: Locale): string {
  if (locale === 'en') {
    return path;
  }
  return `/${locale}${path}`;
}
