import type { Lang } from './routes';

/* Arabic and Hebrew read right to left, so a glyph that points "back" in a left-to-right label
   points "forward" once the line is mirrored. Almost every label that carries an arrow is a
   back link — "← All product series", "← All applications" — so the arrow is swapped at the point
   the string is looked up rather than hand-corrected in 24 string tables, which is where it would
   drift the next time a language is edited.

   Both directions are swapped in one pass: doing it as two chained replacements would turn every
   arrow into the same glyph and lose the distinction between back and forward links. */
export const RTL_LANGS: Lang[] = ['ar', 'he'];

export const flipArrows = (value: string, lang: Lang): string =>
  RTL_LANGS.includes(lang)
    ? value.replace(/[\u2190\u2192]/g, (arrow) => (arrow === '\u2190' ? '\u2192' : '\u2190'))
    : value;
