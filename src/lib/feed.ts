import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LANGS, LANG_META, localizePath, type Lang } from '../i18n/routes';
import { at } from '../i18n/article';
import { SITE } from '../lib/seo';

/**
 * One RSS 2.0 feed per language, under /feed.xml and /{lang}/feed.xml.
 *
 * The note layer is the only part of the site with a publication date, so it is the only
 * part worth syndicating: a buyer who subscribes gets the standards questions, not every
 * model page edit. Titles and standfirsts come from the same articles.json the pages read,
 * so the feed can never drift from the site.
 */
const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** RSS wants RFC 822 dates; the content file stores plain YYYY-MM-DD. */
const rfc822 = (d: string) => new Date(`${d}T09:00:00Z`).toUTCString();

export async function buildFeed(lang: Lang): Promise<string> {
  const notes = (await getCollection('articles')).sort(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.data.order - b.data.order
  );
  const feedUrl = `${SITE}${localizePath('/feed.xml', lang)}`;
  const siteUrl = `${SITE}${localizePath('/', lang)}`;
  const channelTitle = `LEDLEON — ${at(lang, 'art.crumbs')}`;
  const channelDesc = at(lang, 'art.moreLead');

  const items = notes
    .map((n) => {
      const url = `${SITE}${localizePath(`/resources/${n.data.id}/`, lang)}`;
      const title = n.data.title[lang] ?? n.data.title.en;
      const desc = n.data.standfirst[lang] ?? n.data.standfirst.en;
      return `    <item>
      <title>${esc(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(n.data.date)}</pubDate>
      <description>${esc(desc)}</description>
    </item>`;
    })
    .join('\n');

  const newest = notes[0]?.data.date ?? '2026-12-01';
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(channelTitle)}</title>
    <link>${siteUrl}</link>
    <description>${esc(channelDesc)}</description>
    <language>${LANG_META[lang].hreflang}</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

export const LANGS_WITHOUT_EN = LANGS.filter((l) => l !== 'en');
