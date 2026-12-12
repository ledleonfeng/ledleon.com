import { LANGS, LANG_META, localizePath, hreflangOf, isIndexed, type Lang } from '../i18n/routes';

export const SITE = 'https://ledleon.com';

export type Alternate = { hreflang: string; href: string };

/**
 * Builds a complete hreflang cluster for a logical page.
 *
 * Only languages whose content is actually translated take part: a preview language
 * renders English fallback and is `noindex`, so pointing an alternate at it would tell
 * Google to index a duplicate. A preview page therefore gets an empty cluster and a
 * canonical aimed at the English original.
 */
export function buildAlternates(path: string, available: Lang[] = [...LANGS]): Alternate[] {
  const list: Alternate[] = available
    .filter(isIndexed)
    .map((lang) => ({
      hreflang: hreflangOf(lang),
      href: `${SITE}${localizePath(path, lang)}`,
    }));
  if (list.length === 0) return [];
  list.push({ hreflang: 'x-default', href: `${SITE}${localizePath(path, 'en')}` });
  return list;
}

export function canonical(path: string, lang: Lang): string {
  return `${SITE}${localizePath(path, lang)}`;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LEDLEON',
    alternateName: 'LED亮哥Leon',
    url: SITE,
    logo: `${SITE}/logo.svg`,
    description:
      'Manufacturer of injection LED modules, light box bars and LED strips for signage. Factory direct, global delivery.',
    slogan: 'Light of Trust Worldwide',
    founder: { '@type': 'Person', name: 'Leon Feng' },
    sameAs: [
      'https://www.linkedin.com/company/ledleon',
      'https://www.tiktok.com/@ledleon',
      'https://www.instagram.com/ledleon',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+1-206-226-9807',
        email: 'leon@ledleon.com',
        availableLanguage: LANGS.map((l) => LANG_META[l].english),
      },
    ],
  };
}

export function websiteSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LEDLEON',
    url: `${SITE}${localizePath('/', lang)}`,
    inLanguage: LANG_META[lang].hreflang,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE}${localizePath('/search/', lang)}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.url}`,
    })),
  };
}
