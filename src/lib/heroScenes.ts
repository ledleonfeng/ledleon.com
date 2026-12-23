/**
 * Hero plates, one per page subject.
 *
 * Kept here rather than inside the component because Astro components cannot export
 * values from their frontmatter, and the page files want the type.
 *
 * Two rules for choosing a plate:
 *  - it must not repeat the photo the page already shows below the fold (Resources and
 *    About both did at first, and the duplication read as a mistake rather than a mood);
 *  - it carries no lettering, so nothing on it can be mistaken for a brand or a typo.
 */
import productsImg from '../assets/hero/products.jpg';
import applicationsImg from '../assets/hero/applications.jpg';
import factoryImg from '../assets/hero/factory.jpg';
import marketsImg from '../assets/hero/markets.jpg';
import resourcesImg from '../assets/hero/resources.jpg';
import solutionsImg from '../assets/hero/solutions.jpg';
import aboutImg from '../assets/hero/about.jpg';
import askImg from '../assets/hero/ask.jpg';
import toolsImg from '../assets/hero/tools.jpg';
import buyImg from '../assets/hero/buy.jpg';

export const HERO_SCENES = {
  products: productsImg,
  applications: applicationsImg,
  factory: factoryImg,
  markets: marketsImg,
  resources: resourcesImg,
  solutions: solutionsImg,
  about: aboutImg,
  ask: askImg,
  tools: toolsImg,
  buy: buyImg,
} as const;

export type HeroScene = keyof typeof HERO_SCENES;
