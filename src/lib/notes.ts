/** Which technical notes a page links into.
 *
 *  Until now the flow was one-way: every note links to the product pages, and nothing on the
 *  product or market pages links back. That leaves 45 notes reachable only from /resources/,
 *  which is the weakest possible position for the pages that carry the buying intent.
 *
 *  Both lists are written out rather than derived, because "newest three" is not the same as
 *  "the three a buyer should read next": on /products/led-modules/ the useful next reads are
 *  sealing, colour and depth — not the two notes about site surveys and spare parts that
 *  happen to have been published last. SeriesPage still falls back to the tag-derived list if
 *  a family is ever added without an entry here.
 */

export const SERIES_NOTES: Record<string, string[]> = {
  'led-modules': ['ip65-vs-ip67', 'colour-consistency', 'depth-sets-pitch'],
  'light-box-bars': ['face-brightness', 'module-vs-bar', 'acrylic-grade'],
  'led-strips': ['rgb-wiring', 'colour-consistency', 'power-supply-matching'],
  'power-supplies': ['power-supply-matching', 'cable-gauge', 'driver-derating'],
  'lenses-accessories': ['lens-choice', 'depth-sets-pitch', 'ip68-conditions'],
  'custom-oem': ['moulded-vs-potted', 'oem-packaging', 'moq-first-order'],
};

export const MARKET_NOTES: Record<string, string[]> = {
  usa: ['ce-vs-ul', 'customs-docs', 'sea-packing'],
  uk: ['ce-vs-ul', 'customs-docs', 'sea-packing'],
  canada: ['ce-vs-ul', 'customs-docs', 'sea-packing'],
  australia: ['customs-docs', 'sea-packing', 'ip68-conditions'],
  uae: ['customs-docs', 'sea-packing', 'lead-time-planning'],
  germany: ['ce-vs-ul', 'customs-docs', 'sea-packing'],
  'saudi-arabia': ['customs-docs', 'sea-packing', 'lead-time-planning'],
  mexico: ['customs-docs', 'sea-packing', 'moq-first-order'],
  india: ['customs-docs', 'moq-first-order', 'lead-time-planning'],
  brazil: ['customs-docs', 'sea-packing', 'moq-first-order'],
};

export const DEFAULT_MARKET_NOTES = ['customs-docs', 'sea-packing', 'lead-time-planning'];
