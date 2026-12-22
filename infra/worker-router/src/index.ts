/**
 * LEDLEON edge router for programmatic pages.
 *
 * Only three prefixes reach this Worker: `/g/` (geo pages), `/sitemaps/` (sharded
 * sitemaps) and `/facts/` (machine-readable fact sheets). Everything else stays on
 * Cloudflare Pages, so the core site keeps its existing build and cache behaviour.
 *
 * The bucket is versioned. `meta/current.json` names the version that is live; a
 * publish writes a new prefix and flips that one object, and a rollback flips it back.
 * Objects are never mutated in place.
 */

export interface Env {
  PAGES: R2Bucket;
  /** Pages origin, e.g. https://ledleon-site.pages.dev — used when R2 has no object. */
  ORIGIN: string;
  /** "off" makes /g/ answer 503 without touching R2, for a staged rollout. */
  GEO_MODE?: string;
  /** Comma separated path prefixes this worker is allowed to answer. */
  PREFIXES?: string;
}

type Pointer = {
  version: string;
  publishedAt?: string;
  pages?: number;
  sitemapShards?: number;
};

const DEFAULT_PREFIXES = ['/g/', '/sitemaps/', '/facts/'];
const POINTER_KEY = 'meta/current.json';
const REDIRECT_KEY = 'meta/redirects.json';
const POINTER_TTL_MS = 60_000;
const REDIRECT_TTL_MS = 300_000;

const HTML_CACHE = 'public, max-age=300, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800';
const XML_CACHE = 'public, max-age=3600';
const JSON_CACHE = 'public, max-age=3600';
const NOT_FOUND_CACHE = 'public, max-age=60';

let pointerCache: { value: Pointer; expires: number } | null = null;
let redirectCache: { value: Record<string, string>; expires: number } | null = null;

/** Collapse duplicate slashes, lowercase the path, keep the trailing slash. */
function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0];
  try {
    path = decodeURIComponent(path);
  } catch {
    /* A malformed escape is left as-is; R2 will simply miss and the origin 404s. */
  }
  path = path.toLowerCase().replace(/\/{2,}/g, '/');
  if (!path.startsWith('/')) path = '/' + path;
  if (!path.endsWith('/') && !/\.[a-z0-9]{1,5}$/i.test(path)) path += '/';
  return path;
}

function prefixes(env: Env): string[] {
  if (!env.PREFIXES) return DEFAULT_PREFIXES;
  return env.PREFIXES.split(',').map((p) => p.trim()).filter(Boolean);
}

async function currentPointer(env: Env): Promise<Pointer | null> {
  const now = Date.now();
  if (pointerCache && pointerCache.expires > now) return pointerCache.value;
  const object = await env.PAGES.get(POINTER_KEY);
  if (!object) return null;
  try {
    const value = (await object.json()) as Pointer;
    if (!value || typeof value.version !== 'string') return null;
    pointerCache = { value, expires: now + POINTER_TTL_MS };
    return value;
  } catch {
    return null;
  }
}

async function redirectMap(env: Env): Promise<Record<string, string>> {
  const now = Date.now();
  if (redirectCache && redirectCache.expires > now) return redirectCache.value;
  const object = await env.PAGES.get(REDIRECT_KEY);
  if (!object) return {};
  try {
    const value = (await object.json()) as Record<string, string>;
    redirectCache = { value, expires: now + REDIRECT_TTL_MS };
    return value;
  } catch {
    return {};
  }
}

/** Ask for the smallest stored variant the client can read. */
function pickEncoding(request: Request): { suffix: string; encoding: string | null } {
  const accept = request.headers.get('Accept-Encoding') || '';
  if (/\bbr\b/.test(accept)) return { suffix: '.br', encoding: 'br' };
  if (/\bgzip\b/.test(accept)) return { suffix: '.gz', encoding: 'gzip' };
  return { suffix: '', encoding: null };
}

function contentTypeFor(path: string): string {
  if (path.endsWith('.xml')) return 'application/xml; charset=utf-8';
  if (path.endsWith('.json')) return 'application/json; charset=utf-8';
  if (path.endsWith('.txt')) return 'text/plain; charset=utf-8';
  return 'text/html; charset=utf-8';
}

function baseHeaders(): Headers {
  const headers = new Headers({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  return headers;
}

async function serveFromR2(
  request: Request,
  env: Env,
  version: string,
  path: string,
  ctx: ExecutionContext,
): Promise<Response | null> {
  const isSitemap = path.startsWith('/sitemaps/');
  // Sitemap objects already carry their version in the path; page objects live under pages/.
  const key = isSitemap
    ? path.replace(/^\//, '')
    : `pages/${version}${path}${path.endsWith('/') ? 'index.html' : ''}`;

  const { suffix, encoding } = pickEncoding(request);

  let object = suffix ? await env.PAGES.get(key + suffix) : null;
  let usedEncoding = suffix ? encoding : null;
  if (!object) {
    object = await env.PAGES.get(key);
    usedEncoding = null;
  }
  if (!object) return null;

  const headers = baseHeaders();
  headers.set('Content-Type', contentTypeFor(path));
  headers.set('ETag', object.httpEtag);
  headers.set('Last-Modified', object.uploaded.toUTCString());
  if (usedEncoding) {
    headers.set('Content-Encoding', usedEncoding);
    headers.set('Vary', 'Accept-Encoding');
  }

  const cacheControl = isSitemap ? XML_CACHE : path.endsWith('.json') ? JSON_CACHE : HTML_CACHE;
  headers.set('Cache-Control', cacheControl);

  const robots = object.customMetadata?.robots;
  if (robots) headers.set('X-Robots-Tag', robots);
  const canonical = object.customMetadata?.canonical;
  if (canonical) headers.set('Link', `<${canonical}>; rel="canonical"`);

  const body = request.method === 'HEAD' ? null : object.body;
  const response = new Response(body, { status: 200, headers });

  // Cache key carries the version: a publish starts from an empty cold cache instead of
  // requiring a purge, and the previous version's entries age out on their own.
  if (request.method === 'GET') {
    const cache = caches.default;
    const cacheKey = new Request(`https://cache.ledleon.internal/${version}${path}`, { method: 'GET' });
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }
  return response;
}

function notFound(): Response {
  const headers = baseHeaders();
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', NOT_FOUND_CACHE);
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found — LEDLEON</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#071018;color:#e6eef7;font:16px/1.6 system-ui,sans-serif}a{color:#ffb703}</style></head><body><main><h1>Page not found</h1><p>This page has moved or was never published.</p><p><a href="/">LEDLEON home</a> · <a href="/products/">Products</a></p></main></body></html>`,
    { status: 404, headers },
  );
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const path = normalizePath(url.pathname);

    // Canonicalise before doing any work: one slash style, one case, one trailing slash.
    if (path !== url.pathname) {
      const target = new URL(url.toString());
      target.pathname = path;
      return Response.redirect(target.toString(), 301);
    }

    if (!prefixes(env).some((prefix) => path.startsWith(prefix))) {
      return fetch(new Request(new URL(path + url.search, env.ORIGIN), request));
    }

    if (path.startsWith('/g/') && env.GEO_MODE === 'off') {
      return new Response('Geo pages are not live yet.', {
        status: 503,
        headers: { 'Retry-After': '3600', 'Cache-Control': 'no-store' },
      });
    }

    const pointer = await currentPointer(env);
    if (!pointer) {
      // No pointer means no publish has completed. Fall back to the origin rather than
      // serving a half-written version.
      return fetch(new Request(new URL(path + url.search, env.ORIGIN), request));
    }

    // Edge cache first, keyed by version.
    if (request.method === 'GET') {
      const cache = caches.default;
      const cacheKey = new Request(`https://cache.ledleon.internal/${pointer.version}${path}`, { method: 'GET' });
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }

    const served = await serveFromR2(request, env, pointer.version, path, ctx);
    if (served) return served;

    const redirects = await redirectMap(env);
    const target = redirects[path] || redirects[path.replace(/\/$/, '')];
    if (target) return Response.redirect(new URL(target, url.origin).toString(), 301);

    // Last resort: the Pages origin, which owns the 404 page for the core site.
    const origin = await fetch(new Request(new URL(path + url.search, env.ORIGIN), request));
    if (origin.status !== 404) return origin;
    return notFound();
  },
};
