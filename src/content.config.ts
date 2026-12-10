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
    series: z.string(),
    title: loc,
    summary: loc,
    specs: z.object({
      voltage: z.array(z.string()),
      powerW: z.number().nullable().optional(),
      efficacyLmW: z.number().nullable().optional(),
      lumens: z.number().nullable().optional(),
      cri: z.number().nullable().optional(),
      cctK: z.array(z.number()).default([]),
      beamDeg: z.number().nullable().optional(),
      ip: z.array(z.string()),
      chip: z.string().optional(),
      dimensionsMm: z.string(),
      warrantyYears: z.number().nullable().optional(),
      l70Hours: z.number().nullable().optional(),
    }),
    certifications: z.array(z.string()).default([]),
    moq: z.number().nullable().optional(),
    leadTimeDays: z.number().nullable().optional(),
    applications: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: loc,
        })
      )
      .default([]),
  }),
});

export const collections = { series, countries, certifications, products };
