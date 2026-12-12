import { LANGS, type Lang } from './routes';

/**
 * Fills a per-language dictionary so every language resolves.
 *
 * The site is written as `{ en: {...}, de: {...} }` maps. Adding a language to the
 * registry without translating every dictionary would leave holes: `<h1>{undefined}</h1>`
 * or, worse, `Cannot read properties of undefined` during the build. This helper closes
 * the hole at the point where the dictionary is defined, so templates can keep using
 * plain `dict[lang]` and never guard.
 *
 * Cost is one shallow copy per dictionary at build time; nothing reaches the browser.
 */
export function cleanDict<T>(dict: Partial<Record<Lang, T>>): Record<Lang, T> {
  const out = {} as Record<Lang, T>;
  for (const lang of LANGS) out[lang] = (dict[lang] ?? dict.en) as T;
  return out;
}

/** Same, for `{ [code]: { [lang]: T } }` maps such as series tails or cert scopes. */
export function cleanDictMap<T>(dict: Record<string, Partial<Record<Lang, T>>>): Record<string, Record<Lang, T>> {
  const out: Record<string, Record<Lang, T>> = {};
  for (const key of Object.keys(dict)) out[key] = cleanDict(dict[key]);
  return out;
}

/** Same, for arrays of records such as the FAQ blocks on the calculator pages. */
export function cleanDictList<T extends Record<string, unknown>>(list: T[]): T[] {
  return list.map((item) => {
    const next: Record<string, unknown> = { ...item };
    for (const key of Object.keys(item)) {
      const value = (item as Record<string, unknown>)[key];
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        next[key] = cleanDict(value as Partial<Record<Lang, unknown>>);
      }
    }
    return next as T;
  });
}
