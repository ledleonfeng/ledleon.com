import type { Lang } from './routes';

/**
 * One place that knows which locale each site language is written in.
 *
 * The article template used to carry its own eight-entry table and fall back to en-GB
 * for everything else, so eighteen editions printed "11 Dec 2026" — English month,
 * English word order, on an Arabic or Thai page. Arabic keeps Latin digits on purpose
 * (the numerals on a quote are read by the same people who read the PDF), hence the
 * explicit -u-nu-latn extension.
 */
export const BCP47: Record<Lang, string> = {
  en: 'en-GB',
  zh: 'zh-CN',
  'zh-TW': 'zh-TW',
  ar: 'ar-EG-u-nu-latn',
  es: 'es-ES',
  ru: 'ru-RU',
  de: 'de-DE',
  fr: 'fr-FR',
  it: 'it-IT',
  ja: 'ja-JP',
  ko: 'ko-KR',
  pt: 'pt-BR',
  vi: 'vi-VN',
  id: 'id-ID',
  th: 'th-TH',
  tr: 'tr-TR',
  nl: 'nl-NL',
  pl: 'pl-PL',
  cs: 'cs-CZ',
  ro: 'ro-RO',
  he: 'he-IL',
  el: 'el-GR',
  ms: 'ms-MY',
  hi: 'hi-IN',
};

/** A date the way that language writes it: 11 Dec 2026 / 2026年12月11日 / 11 ธ.ค. 2026. */
export function shortDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(BCP47[lang] ?? 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}
