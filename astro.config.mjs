// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/* The language registry lives in src/i18n/routes.ts. It is duplicated here because the
   config is plain .mjs and the sitemap integration needs a literal locale map. Keep the
   two lists in the same order; `tools/audit-build.py` fails the build if a page shows up
   in the sitemap for a language that is still a preview. */
const LOCALES = [
  'en', 'es', 'pt', 'fr', 'de', 'ru', 'ar', 'it', 'ja', 'ko',
  'vi', 'th', 'pl', 'nl', 'tr', 'cs', 'id', 'hi', 'ms', 'ro',
  'he', 'el', 'zh', 'zh-TW',
];
const HREFLANG = {
  en: 'en', es: 'es', pt: 'pt', fr: 'fr', de: 'de', ru: 'ru', ar: 'ar', it: 'it',
  ja: 'ja', ko: 'ko', vi: 'vi', th: 'th', pl: 'pl', nl: 'nl', tr: 'tr', cs: 'cs',
  id: 'id', hi: 'hi', ms: 'ms', ro: 'ro', he: 'he', el: 'el',
  zh: 'zh-Hans', 'zh-TW': 'zh-Hant',
};
/* Languages with real translated content. The other eleven are routing-complete
   previews: reachable, switchable, but noindex and out of the sitemap until their
   translation wave lands. Never list a preview language here. */
const INDEXED = ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko'];

/** @param {string} page absolute URL of a built page */
const keep = (page) => {
  const path = new URL(page).pathname;
  if (path.includes('/search/')) return false;
  const first = path.split('/').filter(Boolean)[0] || '';
  if (LOCALES.includes(first) && !INDEXED.includes(first)) return false;
  return true;
};

// https://astro.build/config
export default defineConfig({
  site: 'https://ledleon.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: LOCALES,
    routing: { prefixDefaultLocale: false },
  },
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
  integrations: [
    mdx(),
    sitemap({
      filter: keep,
      i18n: { defaultLocale: 'en', locales: HREFLANG },
    }),
  ],
  /* The design system is one shared sheet of about 30 kB and the same on every page.
     Inlining it made the first byte of HTML heavy and re-sent it on every page a reader
     opened; as a hashed, immutable file it is fetched once and reused for the whole visit
     and for returning visitors. Small component sheets still inline automatically. */
  build: { inlineStylesheets: 'auto' },
});
