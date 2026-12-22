# Edge router for programmatic pages (Cloudflare Worker + R2)

This Worker is what lets `ledleon.com` stay one site while the page count grows past
what a static build can carry. It answers `/g/` (geo pages), `/sitemaps/` (sharded
sitemaps) and `/facts/` (machine-readable fact sheets) from an R2 bucket; every other
path is passed through to the Pages origin untouched.

The design note is `docs/R2_千万页架构方案_V1.md`. This file is the operator's short version.

## Bucket layout

```
meta/current.json                  # {"version":"v2026-12-22T09-00Z", ...}
meta/redirects.json                # {"/old/path/": "https://ledleon.com/new/path/"}
pages/<version>/g/us/california/los-angeles/sign-shops/index.html
pages/<version>/g/.../index.html.br
pages/<version>/g/.../index.html.gz
sitemaps/<version>/sitemap-00001.xml.gz
sitemaps/<version>/sitemap-index.xml
```

Objects are written once per version and never edited. Publishing is: upload the new
prefix, verify, rewrite `meta/current.json`. Rolling back is rewriting the same key with
the previous version. The Worker caches that pointer for 60 seconds.

## First deploy

```bash
cd infra/worker-router
npx wrangler r2 bucket create ledleon-pages
npx wrangler deploy
```

`wrangler.toml` carries the routes. They only take effect when the zone is on the same
Cloudflare account; until then use the `workers.dev` URL with `PREFIXES` set for testing.

## Staged rollout

`GEO_MODE = "off"` makes `/g/` answer 503 while everything else keeps working — use it
to ship the Worker before the first pages exist. Set it to `"on"` (or remove the var)
after the first publish lands.

## Publish

```bash
python tools/r2_export.py --lang en --shard 0/1 --out dist-r2
npx wrangler r2 object put ledleon-pages/meta/current.json --file=dist-r2/meta/current.json
```

`r2_export.py` writes the objects, the shard sitemaps and the manifest; uploading the
directory is a `rclone sync` or `wrangler r2 object put --recursive` away.

## What this Worker deliberately does not do

- It does not proxy `/api/*`: the RFQ function stays on Pages Functions, same origin,
  same path.
- It does not generate pages on request. On-demand generation is a later phase and is
  restricted to a whitelist of dimensions, so crawlers cannot mint URLs by guessing.
- It does not rewrite HTML. Anything that has to change in the markup changes in the
  generator and ships as a new version.
