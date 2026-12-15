// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';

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
/* Which languages are fully translated, per page family. Mirrors READY in
   src/i18n/routes.ts — the two must be edited together, and `tools/audit-build.py`
   fails the build if a page shows up in the sitemap for a language that is not in
   the matching list here.

   The families ship on separate waves because their dictionaries are separate: the
   homepage is 56 strings, the product family (hub, series, 20 model pages) is 120,
   the remaining pages about 200, and a technical note is 1,000+ words of prose.
   Holding every page back until the slowest one is finished would keep working
   product pages out of the index for weeks. */
const READY = {
  home: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  products: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  site: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'pt', 'it', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
  notes: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko', 'it', 'pt', 'vi', 'id', 'th', 'zh-TW', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el'],
};

/** @param {string} page absolute URL of a built page */
const keep = (page) => {
  const path = new URL(page).pathname;
  if (path.includes('/search/')) return false;
  const parts = path.split('/').filter(Boolean);
  const first = parts[0] || '';
  const lang = LOCALES.includes(first) ? first : 'en';
  const rest = LOCALES.includes(first) ? parts.slice(1) : parts;
  const kind =
    rest.length === 0 ? 'home' : rest[0] === 'products' ? 'products' : rest[0] === 'resources' ? 'notes' : 'site';
  return READY[kind].includes(lang);
};

/* The sitemap had no <lastmod> at all, which leaves the whole 1,176-URL set to be
   re-crawled on the search engine's own schedule. The honest value is the commit date:
   it changes when the copy changes and stays still when a deploy only rebuilds. */
let LASTMOD = new Date().toISOString();
try {
  const iso = execFileSync('git', ['log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim();
  if (iso) LASTMOD = iso;
} catch {
  /* No git in the build image: a build-time stamp is still better than nothing. */
}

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
  /* The bundled no-op service keeps imported images as static local assets. The two
     hero images are already small JPEGs; avoiding a build-time Sharp transform also keeps
     the prerender bundle from depending on an optional native image module. */
  image: { service: { entrypoint: 'astro/assets/services/noop' } },
  integrations: [
    mdx(),
    sitemap({
      filter: keep,
      i18n: { defaultLocale: 'en', locales: HREFLANG },
      serialize: (item) => ({ ...item, lastmod: LASTMOD }),
    }),
  ],
  /* The design system is one shared sheet of about 30 kB and the same on every page.
     Inlining it made the first byte of HTML heavy and re-sent it on every page a reader
     opened; as a hashed, immutable file it is fetched once and reused for the whole visit
     and for returning visitors. Small component sheets still inline automatically. */
  build: { inlineStylesheets: 'auto' },
});

