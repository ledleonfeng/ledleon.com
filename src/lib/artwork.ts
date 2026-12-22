/**
 * Editorial artwork lookup.
 *
 * Page-level illustrations live in `public/art/<kind>/<id>.webp` (plus an
 * optional `-800.webp` sibling). Keeping them in a folder keyed by page id
 * means a page never has to declare an image in its frontmatter, translations
 * inherit it for free, and dropping a new file in is all it takes to light up
 * a page. When no file is present the helpers return `null` and the template
 * renders exactly as it did before — no broken frames, no placeholder boxes.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'art');

export type Art = { src: string; srcset?: string; width: number; height: number };

const exists = (kind: string, file: string) => fs.existsSync(path.join(ROOT, kind, file));

/** Resolve the illustration for `kind`/`id`, or null when none has been produced yet. */
export function art(kind: string, id: string, width = 1600, height = 800): Art | null {
  if (!exists(kind, `${id}.webp`)) return null;
  const base = `/art/${kind}/${id}`;
  return {
    src: `${base}.webp`,
    srcset: exists(kind, `${id}-800.webp`) ? `${base}-800.webp 800w, ${base}.webp ${width}w` : undefined,
    width,
    height,
  };
}
