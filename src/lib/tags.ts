/**
 * Note tags are editorial (`install`, `quality`, `logistics`, `commerce`…) while the site
 * only publishes six product families. Anything that needs a product link — the related
 * block on a note, the topic index under /resources/questions/ — folds the editorial tag
 * onto the family whose parts the note actually argues about.
 *
 * Keep this the single source of truth: two copies would drift and one page would start
 * linking to a family that no longer exists.
 */
export const TAG_ALIAS: Record<string, string[]> = {
  install: ['led-modules'],
  installation: ['led-modules'],
  engineering: ['led-modules'],
  field: ['led-modules'],
  service: ['led-modules'],
  quality: ['led-modules'],
  qc: ['led-modules'],
  commerce: ['custom-oem'],
  logistics: ['custom-oem'],
  oem: ['custom-oem'],
};

/**
 * Product families a note belongs to: real ids pass through, editorial tags are folded,
 * and the first family in the list is the one the note leads with.
 */
export function resolveFamilies(tags: string[], productIds: Set<string>): string[] {
  return [...new Set(tags.flatMap((tag) => (productIds.has(tag) ? [tag] : (TAG_ALIAS[tag] ?? []))))];
}
