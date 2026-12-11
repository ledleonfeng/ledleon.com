/**
 * Language registry.
 *
 * Order is the switch order used in the language menu and in hreflang output:
 * English → Chinese → Arabic → Spanish → Russian → German → French → Japanese → Korean.
 */
export const LANGS = ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko'] as const;
export type Lang = (typeof LANGS)[number];

/** Languages written right-to-left. Everything else is LTR. */
export const RTL_LANGS: readonly Lang[] = ['ar'];

/**
 * Languages whose full page set is translated. Everything outside this list currently
 * only ships the home page; inner pages fall back to English there, so their hreflang
 * cluster must not advertise the extra locales.
 */
export const CORE_LANGS: Lang[] = ['en', 'de', 'es'];

export type LangMeta = {
  /** Short code shown in the switcher. */
  code: string;
  /** Name in that language. */
  native: string;
  /** Name in English, for tooltips and the schema. */
  english: string;
  /** BCP-47 value for hreflang. */
  hreflang: string;
  /** Open Graph locale. */
  ogLocale: string;
};

export const LANG_META: Record<Lang, LangMeta> = {
  en: { code: 'EN', native: 'English', english: 'English', hreflang: 'en', ogLocale: 'en_US' },
  zh: { code: '中文', native: '简体中文', english: 'Chinese', hreflang: 'zh-Hans', ogLocale: 'zh_CN' },
  ar: { code: 'AR', native: 'العربية', english: 'Arabic', hreflang: 'ar', ogLocale: 'ar_AR' },
  es: { code: 'ES', native: 'Español', english: 'Spanish', hreflang: 'es', ogLocale: 'es_ES' },
  ru: { code: 'RU', native: 'Русский', english: 'Russian', hreflang: 'ru', ogLocale: 'ru_RU' },
  de: { code: 'DE', native: 'Deutsch', english: 'German', hreflang: 'de', ogLocale: 'de_DE' },
  fr: { code: 'FR', native: 'Français', english: 'French', hreflang: 'fr', ogLocale: 'fr_FR' },
  ja: { code: 'JP', native: '日本語', english: 'Japanese', hreflang: 'ja', ogLocale: 'ja_JP' },
  ko: { code: 'KR', native: '한국어', english: 'Korean', hreflang: 'ko', ogLocale: 'ko_KR' },
};

export function dirOf(lang: Lang): 'ltr' | 'rtl' {
  return RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
}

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

/**
 * Path that is guaranteed to exist for a language.
 * Inner pages (products / applications / search) still ship in CORE_LANGS only, so a
 * link from a /zh/ or /ar/ home page must fall back to the English page instead of 404.
 */
export function innerPath(path: string, lang: Lang): string {
  return localizePath(path, CORE_LANGS.includes(lang) ? lang : 'en');
}

/** hreflang value used in <link rel="alternate">. */
export function hreflangOf(lang: Lang): string {
  return LANG_META[lang].hreflang;
}
