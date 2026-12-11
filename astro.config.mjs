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
  build: { inlineStylesheets: 'always' },
});
