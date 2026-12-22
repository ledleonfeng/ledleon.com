import type { APIRoute } from 'astro';
import { MARKETS } from '../../lib/markets';

/**
 * Machine-readable market facts, one record per export market.
 *
 * The market page and this file read the same `lib/markets` list, so a corrected transit
 * time or tariff line cannot drift between what a buyer reads and what a crawler cites.
 * Only fields already published on the market page are exposed.
 */
export const prerender = true;

export const GET: APIRoute = () => {
  const records = MARKETS.map((m) => ({
    id: m.id,
    name: m.name.en,
    url: `https://ledleon.com/markets/${m.slug}/`,
    currency: m.currency,
    mains: m.mains,
    certifications: m.certs,
    tariff: m.duty,
    transitDaysPortToPort: m.transit,
    ports: m.ports.split('·').map((p) => p.trim()).filter(Boolean),
  }));

  const body = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'LEDLEON market facts',
    description:
      'Mains, listing, tariff line, port-to-port transit and gateways for the sixteen markets LEDLEON publishes notes for. Values are identical to the market pages.',
    url: 'https://ledleon.com/facts/markets.json',
    creator: { '@type': 'Organization', name: 'LEDLEON', url: 'https://ledleon.com' },
    isAccessibleForFree: true,
    license: 'https://ledleon.com/terms/',
    dateModified: new Date().toISOString().slice(0, 10),
    numberOfItems: records.length,
    records,
  };

  return new Response(JSON.stringify(body, null, 1), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
