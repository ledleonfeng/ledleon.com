/**
 * SERP-length helpers.
 *
 * Titles and descriptions are written per page and per language, so they run long
 * whenever the copy is specific. Google renders roughly 60 characters of a title and
 * 155–160 of a description; anything past that is cut mid-word inside the result.
 * These helpers cut at a sensible boundary first (a separator, a sentence end, a
 * comma) and only fall back to a word cut, so the visible part still reads like a
 * sentence rather than a broken string.
 *
 * Long copy stays intact on the page itself — only the <title> and meta description
 * are shortened, and never below a length that keeps the keyword phrase whole.
 */

/* Scripts written without spaces between words. Thai is in here for the same reason as the
   Han/Kana/Hangul ranges: a space-based word cut finds no space and returns the string
   unchanged, so the title ran one character past its budget. */
const CJK = /[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/;
const SEPARATORS = [' — ', ' – ', ' | ', ': ', ' · ', ' — ', '، '];

/* A search result is a pixel box, not a character count. A Han, Kana or Hangul glyph and a
   full em dash occupy twice the width of a Latin letter, so a 60-character Japanese title
   is really a 120-character Latin one and Google cut it in half. Every budget in this file
   is measured in width units, where those wide glyphs count two. */
const WIDE =
  /[\u1100-\u115f\u2e80-\u303e\u3041-\u33ff\u3400-\u4dbf\u4e00-\u9fff\ua000-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6\u2014\u2013]/;

export function widthUnits(s: string): number {
  let n = 0;
  for (const ch of s) n += WIDE.test(ch) ? 2 : 1;
  return n;
}

/** The character index at which the width budget runs out, so the boundary logic below can
 *  keep slicing on string indices while the budget stays in pixels. */
function charBudget(s: string, maxUnits: number): number {
  let units = 0;
  let i = 0;
  for (const ch of s) {
    const w = WIDE.test(ch) ? 2 : 1;
    if (units + w > maxUnits) break;
    units += w;
    i += ch.length;
  }
  return Math.max(i, 20);
}

function tidy(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

/** Title for <title> and og:title: at most `max` width units, cut on a boundary. */
export function metaTitle(input: string, max = 60): string {
  const s = tidy(input);
  if (widthUnits(s) <= max) return s;
  max = charBudget(s, max);

  // 1. A natural prefix that ends inside the budget: keep the longest one, so a
  //    keyword phrase with its qualifier survives and only the brand suffix goes.
  const cuts: number[] = [];
  for (const sep of SEPARATORS) {
    const i = s.lastIndexOf(sep, max);
    if (i >= 25) cuts.push(i);
  }
  // A clause boundary reads better than a word cut when no dash or colon fits:
  // "…: primero la geometría" instead of "…, cotización". It is also the better cut
  // when the dash version would throw away the qualifier that still fits in budget.
  for (const sep of [', ', '، ']) {
    const i = s.lastIndexOf(sep, max);
    if (i >= 35) cuts.push(i);
  }
  if (cuts.length) return s.slice(0, Math.max(...cuts)).trim();

  // 2. A complete first sentence.
  const head = s.slice(0, max + 1);
  const sentence = head.match(/^(.{20,}?[.!?。！？])(\s|$)/);
  if (sentence) return sentence[1].trim();

  // 3. Word cut that still fills most of the box: Korean and Vietnamese are spaced even
  //    though their glyphs are wide, so a character cut would break a word there.
  const space = s.slice(0, max + 1).lastIndexOf(' ');
  if (CJK.test(s) && space >= max * 0.6) return s.slice(0, space).trim();

  // 4. Character cut for scripts without spaces.
  if (CJK.test(s)) return s.slice(0, max - 1).trim() + '…';

  // 5. Word cut, then drop trailing fragments that read as cut-off ("from a 6 cm",
  //    "with", "and") so the visible part ends on a whole word.
  let cut = s.slice(0, max + 1);
  const wordAt = cut.lastIndexOf(' ');
  if (wordAt > 24) cut = cut.slice(0, wordAt);
  return dropDangling(cut);
}

const DANGLING = new RegExp(
  '^(?:' +
    [
      // articles, prepositions, conjunctions across the shipped languages
      'a|an|the|and|or|of|to|from|in|on|for|with|at|by|as|per|into|over|under|than',
      'before|after|when|while|until|against|between|through|during|without|within|about|via|if|because|but|nor|yet|so',
      'der|die|das|den|dem|des|und|oder|von|zu|zum|zur|mit|für|im|am|auf|bei|aus|bis|nach|über|vor|um|ohne|gegen|beim',
      'le|la|les|des|du|de|et|ou|pour|avec|sur|dans|au|aux|en|par|sans|vers',
      'el|los|las|y|o|para|con|sin|por|del|al|una|un|en',
      'il|lo|gli|e|o|per|con|senza|sul|sulla|nel|della|dei|delle|ad|da',
      'de|het|een|en|of|voor|met|op|van|bij|tot|uit',
      'и|или|для|с|со|по|на|в|во|из|до|от|при|без',
      // units and numbers left hanging after a cut
      'cm|mm|m|km|W|kW|V|A|mA|Ah|Hz|h|lx|lm|K|°|°C|%|IP\\d+|DC\\d*V?|AC\\d*V?',
      '\\d+(?:[.,]\\d+)?',
      // a participle or adjective left hanging ("…and recessed")
      '[a-z]{4,}(?:ed|ing)',
    ].join('|') +
    ')$',
  'i',
);

function dropDangling(s: string): string {
  let out = s.trim();
  for (let i = 0; i < 4; i += 1) {
    const m = out.match(/\s(\S+)$/);
    if (!m || !DANGLING.test(m[1])) break;
    out = out.slice(0, out.length - m[0].length).trim();
  }
  return out.replace(/[\s,;:.·—–\-]+$/, '');
}

/** Description for the meta tag: at most `max` width units, ending in a full clause. */
export function metaDescription(input: string, max = 158): string {
  const s = tidy(input);
  if (widthUnits(s) <= max) return s;
  max = charBudget(s, max);

  const head = s.slice(0, max + 1);

  // 1. A sentence that ends inside the budget.
  let best = -1;
  for (const end of ['. ', '! ', '? ', '。', '！', '？', '। ']) {
    const i = head.lastIndexOf(end);
    if (i >= 70) best = Math.max(best, i + end.length);
  }
  if (best > 0) return s.slice(0, best).trim();

  // 2. A clause that ends inside the budget.
  for (const end of [', ', '; ', ' — ', ' – ', '، ']) {
    const i = head.lastIndexOf(end);
    if (i >= 90) return s.slice(0, i).trim() + '…';
  }

  // 3. A word that ends inside the budget. Korean and Vietnamese are written with spaces
  //    even though Hangul is as wide as Han, so cutting by character there breaks a word
  //    ("있습…" instead of "있습니다…"). Only taken when the space is late enough that the
  //    result still fills the snippet.
  const space = head.lastIndexOf(' ');
  if (space >= max * 0.6) return s.slice(0, space).trim().replace(/[\s,;:.·—–-]+$/, '') + '…';

  // 4. Character cut for scripts without spaces.
  if (CJK.test(s)) return s.slice(0, max - 1).trim() + '…';

  // 5. Last resort: cut at whatever space is left, then drop a trailing fragment.
  let cut = s.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > 60) cut = cut.slice(0, lastSpace);
  return cut.replace(/[\s,;:.şŞ]+$/, '') + '…';
}
