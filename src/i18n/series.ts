import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the series landing pages (/products/<series>/).
 * Kept out of ui.ts because it is only used by one page template.
 */
export const seriesUi: Record<Lang, Dict> = {
  en: {
    'crumbs.home': 'Home',
    'crumbs.products': 'Products',
    'series.eyebrow': 'Product series',
    'series.introCta': 'Request a quote',
    'series.overviewEyebrow': 'Overview',
    'series.overviewTitle': 'What this range is for',
    'series.hlEyebrow': 'Engineering',
    'series.hlTitle': 'What decides the result',
    'series.specEyebrow': 'Technical range',
    'series.specTitle': 'Values across the series',
    'series.specNote':
      'Figures describe the series as a whole. Every model carries its own datasheet — ask for the sheet of the model you are specifying.',
    'series.appEyebrow': 'Applications',
    'series.appTitle': 'Where it is specified',
    'series.faqEyebrow': 'Buyer questions',
    'series.faqTitle': 'The three questions that decide the order',
    'series.nextEyebrow': 'Also in the catalogue',
    'series.nextTitle': 'Other series',
    'series.allProducts': '← All product series',
    'spec.power': 'Power',
    'spec.voltage': 'Voltage',
    'spec.efficacy': 'Efficacy / type',
    'spec.beam': 'Beam',
    'spec.ip': 'Ingress protection',
    'spec.cct': 'Colour temperature',
    'series.ctaTitle': 'Send the drawing, get a model list back',
    'series.ctaLead':
      'Tell us the application, the market and the quantity. We reply with two or three models, MOQ and a landed-cost estimate within one business day.',
  },
  de: {
    'crumbs.home': 'Start',
    'crumbs.products': 'Produkte',
    'series.eyebrow': 'Produktserie',
    'series.introCta': 'Angebot anfordern',
    'series.overviewEyebrow': 'Überblick',
    'series.overviewTitle': 'Wofür diese Serie gedacht ist',
    'series.hlEyebrow': 'Technik',
    'series.hlTitle': 'Was das Ergebnis bestimmt',
    'series.specEyebrow': 'Technischer Bereich',
    'series.specTitle': 'Kennwerte der Serie',
    'series.specNote':
      'Die Angaben beschreiben die Serie als Ganzes. Jedes Modell hat sein eigenes Datenblatt — fordern Sie das Blatt des Modells an, das Sie ausschreiben.',
    'series.appEyebrow': 'Anwendungen',
    'series.appTitle': 'Wo sie eingesetzt wird',
    'series.faqEyebrow': 'Käuferfragen',
    'series.faqTitle': 'Die drei Fragen, die die Bestellung entscheiden',
    'series.nextEyebrow': 'Ebenfalls im Katalog',
    'series.nextTitle': 'Weitere Serien',
    'series.allProducts': '← Alle Produktserien',
    'spec.power': 'Leistung',
    'spec.voltage': 'Spannung',
    'spec.efficacy': 'Effizienz / Typ',
    'spec.beam': 'Abstrahlung',
    'spec.ip': 'Schutzart',
    'spec.cct': 'Lichtfarbe',
    'series.ctaTitle': 'Zeichnung senden, Modellliste zurückbekommen',
    'series.ctaLead':
      'Nennen Sie Anwendung, Markt und Menge. Wir antworten innerhalb eines Werktags mit zwei bis drei Modellen, MOQ und einer Landed-Cost-Schätzung.',
  },
  es: {
    'crumbs.home': 'Inicio',
    'crumbs.products': 'Productos',
    'series.eyebrow': 'Serie de producto',
    'series.introCta': 'Solicitar cotización',
    'series.overviewEyebrow': 'Resumen',
    'series.overviewTitle': 'Para qué sirve esta gama',
    'series.hlEyebrow': 'Ingeniería',
    'series.hlTitle': 'Lo que decide el resultado',
    'series.specEyebrow': 'Rango técnico',
    'series.specTitle': 'Valores de la serie',
    'series.specNote':
      'Las cifras describen la serie en conjunto. Cada modelo tiene su propia ficha: pida la del modelo que va a especificar.',
    'series.appEyebrow': 'Aplicaciones',
    'series.appTitle': 'Dónde se especifica',
    'series.faqEyebrow': 'Preguntas de compradores',
    'series.faqTitle': 'Las tres preguntas que deciden el pedido',
    'series.nextEyebrow': 'También en el catálogo',
    'series.nextTitle': 'Otras series',
    'series.allProducts': '← Todas las series',
    'spec.power': 'Potencia',
    'spec.voltage': 'Tensión',
    'spec.efficacy': 'Eficacia / tipo',
    'spec.beam': 'Haz',
    'spec.ip': 'Protección IP',
    'spec.cct': 'Temperatura de color',
    'series.ctaTitle': 'Envíe el plano y reciba una lista de modelos',
    'series.ctaLead':
      'Cuéntenos la aplicación, el mercado y la cantidad. Respondemos en un día laborable con dos o tres modelos, MOQ y una estimación de coste puesto en destino.',
  },
};

export function st(lang: Lang, key: string): string {
  return seriesUi[lang]?.[key] ?? seriesUi.en[key] ?? key;
}
