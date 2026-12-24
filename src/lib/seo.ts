import { LANGS, LANG_META, localizePath, hreflangOf, type Lang } from '../i18n/routes';
import { SOCIAL_URLS } from '../i18n/social';

export const SITE = 'https://ledleon.com';

export type Alternate = { hreflang: string; href: string };

/**
 * Builds an hreflang cluster for a logical page.
 *
 * `available` is the list of languages the caller knows the page is translated into —
 * each page family passes its own list (see READY in routes.ts). No filtering happens
 * here: pointing an alternate at an untranslated page would ask Google to index a
 * duplicate of the English one.
 */
export function buildAlternates(path: string, available: Lang[] = [...LANGS]): Alternate[] {
  if (available.length === 0) return [];
  const list: Alternate[] = available.map((lang) => ({
    hreflang: hreflangOf(lang),
    href: `${SITE}${localizePath(path, lang)}`,
  }));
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
    /* The markets the site actually publishes notes for. Stating them here lets an
       answer engine connect "do they ship to Chile" to a page instead of inferring it
       from a shipping table. Country names are the English canonical form; the
       localized pages carry their own translations. */
    areaServed: [
      'United States', 'United Kingdom', 'Canada', 'Australia', 'United Arab Emirates',
      'Germany', 'Saudi Arabia', 'Mexico', 'India', 'Brazil', 'Vietnam', 'Indonesia',
      'Thailand', 'South Africa', 'Chile', 'Colombia',
    ].map((name) => ({ '@type': 'Country', name })),
    knowsLanguage: LANGS.map((l) => LANG_META[l].hreflang),
    /* Same handle everywhere — `ledleon_com` — so a crawler that meets the footer row and
       a crawler that reads this block agree on one identity. The footer imports the same
       list, which is why the profiles live in `i18n/social.ts` rather than here. */
    sameAs: SOCIAL_URLS,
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
