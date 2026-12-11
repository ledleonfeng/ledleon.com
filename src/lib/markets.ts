import raw from '../content/data/markets.json';
import { LANGS, type Lang } from '../i18n/routes';

export interface MarketSection {
  h: string;
  p: string;
}

export interface MarketFaq {
  q: string;
  a: string;
}

export interface MarketCopy {
  title: string;
  desc: string;
  h1: string;
  lead: string;
  sections: MarketSection[];
  faq: MarketFaq[];
}

export interface Market {
  id: string;
  order: number;
  slug: string;
  name: Record<Lang, string>;
  currency: string;
  mains: string;
  certs: string;
  transit: string;
  ports: string;
  duty: string;
  copy: Record<Lang, MarketCopy>;
}

export const MARKETS = (raw as Market[]).slice().sort((a, b) => a.order - b.order);

export function marketCopy(m: Market, lang: Lang): MarketCopy {
  return m.copy[lang] ?? m.copy.en;
}

/** Every market ships a full nine-language copy set; this guards the build. */
export function marketLangs(m: Market): Lang[] {
  return LANGS.filter((l) => Boolean(m.copy[l]));
}

export function findMarket(slug: string): Market | undefined {
  return MARKETS.find((m) => m.slug === slug);
}
