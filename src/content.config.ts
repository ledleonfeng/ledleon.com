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
