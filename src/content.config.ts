import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const loc = z.record(z.string());

const series = defineCollection({
  loader: file('./src/content/data/series.json'),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    name: loc,
    tagline: loc,
    /** Meta description for the series landing page. Longer than the tagline so the SERP snippet carries specs. */
    desc: loc.optional(),
    featured: z.string().optional(),
    applications: z.array(z.string()).default([]),
    /** Long-form copy for the series landing page. Optional so a new series can ship before copy is written. */
    intro: loc.optional(),
    overview: loc.optional(),
    highlights: z
      .array(z.object({ title: loc, text: loc }))
      .default([]),
    /** Only fill fields with a documented source. Leave undefined rather than estimate. */
    specs: z
      .object({
        power: z.string().optional(),
        voltage: z.string().optional(),
        efficacy: z.string().optional(),
        beam: z.string().optional(),
        ip: z.string().optional(),
        cct: z.string().optional(),
      })
      .optional(),
    faq: z.array(z.object({ q: loc, a: loc })).default([]),
    seo: z
      .object({
        title: loc.optional(),
        description: loc.optional(),
      })
      .optional(),
    /** The family's lead photograph, used once — as the hero backdrop (see HeroPlate), which is
        why the same file is never printed again as a band. `pos` / `posSm` override the crop on
        wide and narrow viewports when the default centre crop lands on the wrong end of the
        picture. Two widths keep the plate cheap on phones. */
    band: z
      .object({
        src: z.string(),
        small: z.string().optional(),
        w: z.number(),
        h: z.number(),
        pos: z.string().optional(),
        posSm: z.string().optional(),
      })
      .optional(),
  }),
});

const countries = defineCollection({
  loader: file('./src/content/data/countries.json'),
  schema: z.object({
    id: z.string(),
    order: z.number().default(99),
    lang: z.string(),
    name: loc,
    currency: z.string(),
    voltage: z.string(),
    certs: z.array(z.string()).default([]),
    transit: z.string(),
    duty: z.string().optional(),
    trustedClients: z.number().default(0),
    featured: z.boolean().default(true),
  }),
});

const certifications = defineCollection({
  loader: file('./src/content/data/certifications.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    standard: z.string().optional(),
    scope: z.string().optional(),
    issuer: z.string().optional(),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/products' }),
  schema: z.object({
    model: z.string(),
    /** URL segment, lowercase, no slashes: th-a4514 */
    slug: z.string(),
    series: z.string(),
    /**
     * Every number below is copied from that model's datasheet PDF.
     * null means "not stated on the datasheet" — never estimate, never round.
     */
    specs: z.object({
      voltage: z.array(z.string()).default([]),
      current: z.string().nullable().optional(),
      powerW: z.number().nullable(),
      lumensLow: z.number().nullable().optional(),
      lumensHigh: z.number().nullable().optional(),
      efficacyLmW: z.number().nullable().optional(),
      cri: z.number().nullable().optional(),
      beamDeg: z.string().nullable().optional(),
      ip: z.array(z.string()).default([]),
      dimensionsMm: z.string().nullable().optional(),
      weightG: z.number().nullable().optional(),
      l70Hours: z.number().nullable().optional(),
      warrantyYears: z.number().nullable().optional(),
      operatingTemp: z.string().nullable().optional(),
      storageTemp: z.string().nullable().optional(),
    }),
    colors: z.array(z.string()).default([]),
    /** Datasheet "suitable for X–Y cm deep" range, in centimetres */
    scopeCm: z.object({ min: z.number(), max: z.number() }).nullable().optional(),
    colorOptions: z
      .array(z.object({ code: z.string(), cct: z.string(), flux: z.string() }))
      .default([]),
    /** Factual differentiator, rendered by templates in i18n/sku.ts */
    highlight: z.object({ key: z.string(), mm: z.number().optional() }).optional(),
    /** Max modules per power feed, as stated on the datasheet */
    cascade: z.object({ std: z.number(), max: z.number() }).nullable().optional(),
    applications: z.array(z.string()).default([]),
    certifications: z.array(z.string()).default([]),
    moq: z.number().nullable().optional(),
    leadTimeDays: z.number().nullable().optional(),
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: loc.optional(),
        })
      )
      .default([]),
  }),
});

const applications = defineCollection({
  loader: file('./src/content/data/applications.json'),
  schema: z.object({
    id: z.string(),
    order: z.number().default(99),
    name: loc,
    tagline: loc,
    /** Short <title> per language. The `name — tagline` pair runs past 62 chars and gets cut mid-list. */
    seoTitle: loc.optional(),
    intro: loc,
    /** Four figures a buyer can put on a specification sheet. Datasheet values only. */
    facts: z.array(z.object({ label: loc, value: z.string() })).default([]),
    sections: z.array(z.object({ title: loc, body: loc })).default([]),
    /** Models that make sense here, each with a reason grounded in its datasheet. */
    models: z.array(z.object({ slug: z.string(), reason: loc })).default([]),
    faq: z.array(z.object({ q: loc, a: loc })).default([]),
    series: z.array(z.string()).default([]),
  }),
});

/**
 * Long-form technical notes. One row per article, nine languages side by side,
 * same shape as series.json so the article template can reuse the page styles.
 */
const articles = defineCollection({
  loader: file('./src/content/data/articles.json'),
  schema: z.object({
    id: z.string(),
    order: z.number().default(99),
    date: z.string(),
    /** Reading time in minutes, as stated on the byline */
    reading: z.number().default(4),
    /** Series ids this note belongs to; rendered as "Goes with" links */
    series: z.array(z.string()).default([]),
    title: loc,
    standfirst: loc,
    sections: z.array(z.object({ h: loc, p: loc })).default([]),
    /** The four spec rows that decide the question, straight from the standard */
    ratings: z.array(z.object({ code: z.union([z.string(), loc]), text: loc })).default([]),
    faq: z.array(z.object({ q: loc, a: loc })).default([]),
  }),
});

export const collections = { series, countries, certifications, products, applications, articles };
