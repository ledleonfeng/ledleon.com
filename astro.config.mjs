// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ledleon.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ar', 'es', 'ru', 'de', 'fr', 'ja', 'ko'],
    routing: { prefixDefaultLocale: false },
  },
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/search/'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          zh: 'zh-Hans',
          ar: 'ar',
          es: 'es',
          ru: 'ru',
          de: 'de',
          fr: 'fr',
          ja: 'ja',
          ko: 'ko',
        },
      },
    }),
  ],
  /* The design system is one shared sheet of about 30 kB and the same on all 747 pages.
     Inlining it made the first byte of HTML heavy and re-sent it on every page a reader
     opened; as a hashed, immutable file it is fetched once and reused for the whole visit
     and for returning visitors. Small component sheets still inline automatically. */
  build: { inlineStylesheets: 'auto' },
});
