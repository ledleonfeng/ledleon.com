/**
 * Bridges the application tags used on product records ("channel-letters",
 * "light-boxes", …) to the four application pages ("signage", "light-box", …).
 *
 * A tag with no matching page stays a plain label rather than linking to a
 * page that does not exist.
 */
export const sceneOfTag: Record<string, string> = {
  'light-boxes': 'light-box',
  'channel-letters': 'signage',
  signage: 'signage',
  'pylon-signs': 'signage',
  'transit-signage': 'signage',
  'retail-signage': 'retail',
  'facade-lighting': 'architecture',
};

export function sceneIdForTag(tag: string): string | null {
  return sceneOfTag[tag] ?? null;
}
