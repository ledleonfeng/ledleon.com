export const LANGS = ['en', 'de', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** Country prefixes that are NOT also language prefixes. */
export const COUNTRIES = ['us', 'uk', 'ca', 'au', 'ae'] as const;
export type CountryCode = (typeof COUNTRIES)[number];

/** Which language a country page renders in by default. */
export const COUNTRY_LANG: Record<string, Lang> = {
  us: 'en',
  uk: 'en',
  ca: 'en',
  au: 'en',
  ae: 'en',
  de: 'de',
};

/**
 * Single source of truth for the first URL segment.
 * Rule: language wins. `/de/` is the German site (which is also the Germany market site).
 * This prevents the classic `/de/de/` duplication and cannibalisation.
 */
export function resolveSegment(seg: string): { type: 'lang' | 'country'; value: string } | null {
  if ((LANGS as readonly string[]).includes(seg)) return { type: 'lang', value: seg };
  if ((COUNTRIES as readonly string[]).includes(seg)) return { type: 'country', value: seg };
  return null;
}

export function isLang(v: string): v is Lang {
  return (LANGS as readonly string[]).includes(v);
}

/** Prefix a path for a language. English has no prefix. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return `/${lang}${clean}`;
}

/** hreflang value used in <link rel="alternate">. */
export function hreflangOf(lang: Lang): string {
  return { en: 'en', de: 'de', es: 'es' }[lang];
}
