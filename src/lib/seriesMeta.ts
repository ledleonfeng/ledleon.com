import { seriesSpec } from '../i18n/seriesSpecs';
import { lensSpec } from '../i18n/lensSpecs';
import type { Lang } from '../i18n/routes';

/**
 * The meta description of a series page used to end with a fixed sales line
 * ("Wattage, CCT and label to order — quote within one business day"), which read
 * as boilerplate and, on the lens series, named parts that series does not sell.
 *
 * The tail is now built from the figures of the series itself, which are already
 * localised. A figure the tagline already states is dropped, so the snippet never
 * says "0.36 W to 4 W" twice or repeats "rainproof" in two spellings.
 */
const CJK_LANGS = new Set<Lang>(['zh', 'zh-TW', 'ja']);

function numbersOf(s: string): string[] {
  return (s.match(/\d+(?:[.,]\d+)?/g) ?? []).filter((n) => n.length >= 2);
}

function wordsOf(s: string): string[] {
  return (s.toLowerCase().match(/[a-zà-ÿα-ωа-яא-ת]{5,}/g) ?? []);
}

/** Chinese and Japanese repeat a term verbatim, so a two-character overlap is enough. */
function cjkOverlap(value: string, said: string): boolean {
  const chars = value.replace(/[^\u3400-\u9fff\u3040-\u30ff]/g, '');
  for (let i = 0; i + 1 < chars.length; i += 1) {
    if (said.includes(chars.slice(i, i + 2))) return true;
  }
  return false;
}

export function seriesSpecSentence(
  lang: Lang,
  seriesId: string,
  specs: Record<string, string> | undefined,
  tagline: string,
): string {
  if (!specs) return '';
  const localize = (key: string, raw: string) =>
    seriesId === 'lenses-accessories' ? lensSpec(lang, key, raw) : seriesSpec(lang, seriesId, key, raw);
  const spoken = numbersOf(tagline);
  const said = wordsOf(tagline);

  const order = ['voltage', 'efficacy', 'beam', 'ip', 'power', 'cct'];
  const parts: string[] = [];
  let len = 0;
  for (const key of order) {
    const raw = specs[key];
    if (!raw) continue;
    const value = localize(key, raw);
    if (numbersOf(value).some((n) => spoken.includes(n))) continue;
    if (wordsOf(value).some((w) => said.includes(w))) continue;
    if (cjkOverlap(value, tagline)) continue;
    if (parts.length >= 2) break;
    if (parts.length && len + value.length > 64) break;
    parts.push(value);
    len += value.length + 2;
  }
  if (!parts.length) return '';
  const sep = lang === 'ar' ? '، ' : CJK_LANGS.has(lang) ? '，' : ', ';
  const full = CJK_LANGS.has(lang) ? '。' : '.';
  return parts.join(sep) + full;
}
