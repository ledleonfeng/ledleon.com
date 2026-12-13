/**
 * Language registry.
 *
 * Order follows the 2026-12-12 24-language plan: English base, then the markets we sell
 * into most, then the long tail. Codes are URL segments; `hreflang` is the BCP-47 value
 * Google wants in <link rel="alternate">.
 *
 * Two tiers:
 *   LANGS          every language the site can render (24)
 *   INDEXED_LANGS  languages whose content is translated, so pages may be indexed,
 *                  listed in the sitemap and clustered with hreflang
 * A language in LANGS but not in INDEXED_LANGS renders with English fallback for the
 * parts not translated yet, carries `noindex,follow` and a canonical pointing at the
 * English page. That keeps 24 working routes without pushing duplicate English pages
 * into the index. Flipping a language into INDEXED_LANGS is the last step of its wave.
 */
export const LANGS = [
  'en',
  'es',
  'pt',
  'fr',
  'de',
  'ru',
  'ar',
  'it',
  'ja',
  'ko',
  'vi',
  'th',
  'pl',
  'nl',
  'tr',
  'cs',
  'id',
  'hi',
  'ms',
  'ro',
  'he',
  'el',
  'zh',
  'zh-TW',
] as const;
export type Lang = (typeof LANGS)[number];

/** Languages written right-to-left. Everything else is LTR. */
export const RTL_LANGS: readonly Lang[] = ['ar', 'he'];

/**
 * Page families that are translated as a block.
 *
 * `site` is everything a buyer can act on: home, product hub, series, model pages,
 * applications, markets, glossary, how-to-buy, certifications, tools, search.
 * `notes` is the long-form layer: the technical notes under /resources/.
 * They ship separately because a note is 1,000+ words and a model page is 300.
 */
export type PageKind = 'home' | 'products' | 'site' | 'notes';

/**
 * Which languages are fully translated per page family. Each family ships on its own,
 * because the dictionaries behind them are separate: the homepage is 56 strings, the
 * product family is 120 (series chrome + model datasheet labels), the remaining pages
 * are about 200, and a technical note is 1,000+ words of prose.
 *
 * A language missing from a family renders that family with English fallback, `noindex`
 * and a canonical aimed at the English page — see BaseLayout, which derives all three
 * from whether the page's `langs` list contains the page language. Every addition here
 * must be mirrored in the READY table in astro.config.mjs so the sitemap agrees.
 */
export const READY: Record<PageKind, Lang[]> = {
  home: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  products: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  site: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  notes: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'it', 'pt', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
};

export function readyLangs(kind: PageKind): Lang[] {
  return READY[kind];
}

export function isReady(kind: PageKind, lang: Lang): boolean {
  return READY[kind].includes(lang);
}

/** Languages with the product family translated — the set the product sitemap uses. */
export const INDEXED_LANGS: Lang[] = READY.products;

export function isIndexed(lang: Lang): boolean {
  return INDEXED_LANGS.includes(lang);
}

/** Subset of a language list that search engines may see. */
export function indexedOnly(list: readonly Lang[]): Lang[] {
  return list.filter(isIndexed);
}

export type LangMeta = {
  /** Short code shown in the switcher. */
  code: string;
  /** Name in that language. */
  native: string;
  /** Name in English, for tooltips and the schema. */
  english: string;
  /** BCP-47 value for hreflang and for the <html lang> attribute. */
  hreflang: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Script family, used to pick a font stack. */
  script?: 'latin' | 'cyrillic' | 'arabic' | 'hebrew' | 'devanagari' | 'thai' | 'greek' | 'cjk';
};

export const LANG_META: Record<Lang, LangMeta> = {
  en: { code: 'EN', native: 'English', english: 'English', hreflang: 'en', ogLocale: 'en_US', script: 'latin' },
  es: { code: 'ES', native: 'Español', english: 'Spanish', hreflang: 'es', ogLocale: 'es_ES', script: 'latin' },
  pt: { code: 'PT', native: 'Português', english: 'Portuguese', hreflang: 'pt', ogLocale: 'pt_BR', script: 'latin' },
  fr: { code: 'FR', native: 'Français', english: 'French', hreflang: 'fr', ogLocale: 'fr_FR', script: 'latin' },
  de: { code: 'DE', native: 'Deutsch', english: 'German', hreflang: 'de', ogLocale: 'de_DE', script: 'latin' },
  ru: { code: 'RU', native: 'Русский', english: 'Russian', hreflang: 'ru', ogLocale: 'ru_RU', script: 'cyrillic' },
  ar: { code: 'AR', native: 'العربية', english: 'Arabic', hreflang: 'ar', ogLocale: 'ar_AR', script: 'arabic' },
  it: { code: 'IT', native: 'Italiano', english: 'Italian', hreflang: 'it', ogLocale: 'it_IT', script: 'latin' },
  ja: { code: 'JA', native: '日本語', english: 'Japanese', hreflang: 'ja', ogLocale: 'ja_JP', script: 'cjk' },
  ko: { code: 'KO', native: '한국어', english: 'Korean', hreflang: 'ko', ogLocale: 'ko_KR', script: 'cjk' },
  vi: { code: 'VI', native: 'Tiếng Việt', english: 'Vietnamese', hreflang: 'vi', ogLocale: 'vi_VN', script: 'latin' },
  th: { code: 'TH', native: 'ไทย', english: 'Thai', hreflang: 'th', ogLocale: 'th_TH', script: 'thai' },
  pl: { code: 'PL', native: 'Polski', english: 'Polish', hreflang: 'pl', ogLocale: 'pl_PL', script: 'latin' },
  nl: { code: 'NL', native: 'Nederlands', english: 'Dutch', hreflang: 'nl', ogLocale: 'nl_NL', script: 'latin' },
  tr: { code: 'TR', native: 'Türkçe', english: 'Turkish', hreflang: 'tr', ogLocale: 'tr_TR', script: 'latin' },
  cs: { code: 'CS', native: 'Čeština', english: 'Czech', hreflang: 'cs', ogLocale: 'cs_CZ', script: 'latin' },
  id: { code: 'ID', native: 'Bahasa Indonesia', english: 'Indonesian', hreflang: 'id', ogLocale: 'id_ID', script: 'latin' },
  hi: { code: 'HI', native: 'हिन्दी', english: 'Hindi', hreflang: 'hi', ogLocale: 'hi_IN', script: 'devanagari' },
  ms: { code: 'MS', native: 'Bahasa Melayu', english: 'Malay', hreflang: 'ms', ogLocale: 'ms_MY', script: 'latin' },
  ro: { code: 'RO', native: 'Română', english: 'Romanian', hreflang: 'ro', ogLocale: 'ro_RO', script: 'latin' },
  he: { code: 'HE', native: 'עברית', english: 'Hebrew', hreflang: 'he', ogLocale: 'he_IL', script: 'hebrew' },
  el: { code: 'EL', native: 'Ελληνικά', english: 'Greek', hreflang: 'el', ogLocale: 'el_GR', script: 'greek' },
  zh: { code: 'ZH', native: '简体中文', english: 'Chinese (Simplified)', hreflang: 'zh-Hans', ogLocale: 'zh_CN', script: 'cjk' },
  'zh-TW': { code: 'ZHT', native: '繁體中文', english: 'Chinese (Traditional)', hreflang: 'zh-Hant', ogLocale: 'zh_TW', script: 'cjk' },
};

/**
 * Fallback reader for the per-language dictionaries.
 *
 * Every dictionary on the site is a `{ en: ..., [lang]: ... }` map. During a translation
 * wave a language can be missing a key; reading through `pick` shows the English string
 * instead of an empty node, and no template has to repeat `?? .en`.
 */
export function pick<T>(map: Partial<Record<Lang, T>>, lang: Lang): T {
  return (map[lang] ?? map.en) as T;
}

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
  br: 'pt',
  mx: 'es',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  tr: 'tr',
  vn: 'vi',
  th: 'th',
  id: 'id',
  my: 'ms',
  ro: 'ro',
  il: 'he',
  gr: 'el',
  cz: 'cs',
  in: 'hi',
  kr: 'ko',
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

/** Named entry point: "this link must resolve in the reader's language". */
export function innerPath(path: string, lang: Lang): string {
  return localizePath(path, lang);
}

/** hreflang value used in <link rel="alternate">. */
export function hreflangOf(lang: Lang): string {
  return LANG_META[lang].hreflang;
}

/** Switcher grouping, purely informational. */
export const LANG_GROUPS: { id: string; langs: Lang[] }[] = [
  { id: 'europe', langs: ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'pl', 'cs', 'ro', 'el', 'tr', 'ru'] },
  { id: 'mea', langs: ['ar', 'he'] },
  { id: 'apac', langs: ['zh', 'zh-TW', 'ja', 'ko', 'vi', 'th', 'id', 'ms', 'hi'] },
];

