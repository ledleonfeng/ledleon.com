import raw from '../content/data/glossary.json';
import { LANGS, type Lang } from '../i18n/routes';

export interface GlossaryTerm {
  id: string;
  order: number;
  group: 1 | 2 | 3 | 4;
  href: string;
  term: Record<Lang, string>;
  def: Record<Lang, string>;
}

export const TERMS = (raw as GlossaryTerm[]).slice().sort((a, b) => a.order - b.order);

export const GROUPS = [1, 2, 3, 4] as const;

export function termsOf(group: number): GlossaryTerm[] {
  return TERMS.filter((t) => t.group === group);
}

/** Guards the build: every term must carry all nine languages. */
export function missingLangs(t: GlossaryTerm): Lang[] {
  return LANGS.filter((l) => !t.term[l] || !t.def[l]);
}
