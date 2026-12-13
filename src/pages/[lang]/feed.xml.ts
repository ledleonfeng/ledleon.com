import type { APIRoute } from 'astro';
import { buildFeed, LANGS_WITHOUT_EN } from '../../lib/feed';
import type { Lang } from '../../i18n/routes';

export function getStaticPaths() {
  return LANGS_WITHOUT_EN.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) =>
  new Response(await buildFeed(params.lang as Lang), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
