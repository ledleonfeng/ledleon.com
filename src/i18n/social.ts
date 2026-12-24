import type { Lang } from './routes';

/**
 * Social profiles and the label that introduces them in the footer.
 *
 * One handle across every network — `ledleon_com` — because the personal brand is
 * "LEDLEON, Leon" and a second handle would split the audience. The platform names are
 * trademarks and stay untranslated; only the "Follow" heading is localised, so a reader
 * of any of the 24 languages sees the same six icons under a word they understand.
 */

export interface SocialProfile {
  /** Matches the icon `id` in Footer.astro (`fsoc-<id>`). */
  id: 'facebook' | 'x' | 'tiktok' | 'linkedin' | 'instagram' | 'telegram';
  /** Trademark — never translated. */
  name: string;
  href: string;
}

const HANDLE = 'ledleon_com';

export const SOCIAL: SocialProfile[] = [
  { id: 'facebook', name: 'Facebook', href: `https://www.facebook.com/${HANDLE}` },
  { id: 'x', name: 'X', href: `https://x.com/${HANDLE}` },
  { id: 'tiktok', name: 'TikTok', href: `https://www.tiktok.com/@${HANDLE}` },
  { id: 'linkedin', name: 'LinkedIn', href: `https://www.linkedin.com/company/${HANDLE.replace('_', '-')}` },
  { id: 'instagram', name: 'Instagram', href: `https://www.instagram.com/${HANDLE}/` },
  { id: 'telegram', name: 'Telegram', href: `https://t.me/${HANDLE}` },
];

/** Realms where the handle lives, for `sameAs` in the Organization schema. */
export const SOCIAL_URLS = SOCIAL.map((s) => s.href);

export const FOLLOW_LABEL: Record<Lang, string> = {
  en: 'Follow',
  es: 'Síguenos',
  pt: 'Siga-nos',
  fr: 'Suivez-nous',
  de: 'Folgen Sie uns',
  ru: 'Мы в соцсетях',
  ar: 'تابعنا',
  it: 'Seguici',
  ja: 'フォローする',
  ko: '팔로우',
  vi: 'Theo dõi',
  th: 'ติดตามเรา',
  pl: 'Obserwuj nas',
  nl: 'Volg ons',
  tr: 'Bizi takip edin',
  cs: 'Sledujte nás',
  id: 'Ikuti kami',
  hi: 'हमें फ़ॉलो करें',
  ms: 'Ikuti kami',
  ro: 'Urmărește-ne',
  he: 'עקבו אחרינו',
  el: 'Ακολουθήστε μας',
  zh: '关注我们',
  'zh-TW': '追蹤我們',
};
