import type { Lang } from './routes';

export const searchUi: Record<Lang, Record<string, string>> = {
  en: {
    'search.eyebrow': 'Search',
    'search.title': 'Find a model, a series or an application',
    'search.lead': 'The index covers every model page, series page and application page, including datasheet values such as IP rating, power and beam angle.',
    'search.aria': 'Search the site',
    'search.placeholder': 'TH-A4514, light box bars, IP68, channel letters…',
    'search.submit': 'Search',
    'search.loading': 'Searching…',
    'search.count': '{n} results for “{q}”',
    'search.one': '1 result for “{q}”',
    'search.empty': 'Nothing matched “{q}”. Try a model number (TH-A4514), a series name, or an application such as “channel letters”.',
    'search.hint': 'Start with a part number, a series, or the sign type you are building. Results link straight to the page with the figures.',
    'search.nojs': 'Search needs JavaScript. Every series is also reachable from the Products menu.',
  },
  de: {
    'search.eyebrow': 'Suche',
    'search.title': 'Modell, Serie oder Anwendung finden',
    'search.lead': 'Der Index umfasst alle Modell-, Serien- und Anwendungsseiten — inklusive Datenblattwerten wie Schutzart, Leistung und Abstrahlwinkel.',
    'search.aria': 'Website durchsuchen',
    'search.placeholder': 'TH-A4514, Leuchtkastenleisten, IP68, Leuchtbuchstaben …',
    'search.submit': 'Suchen',
    'search.loading': 'Suche läuft …',
    'search.count': '{n} Treffer für „{q}“',
    'search.one': '1 Treffer für „{q}“',
    'search.empty': 'Kein Treffer für „{q}“. Versuchen Sie eine Modellnummer (TH-A4514), einen Seriennamen oder eine Anwendung wie „Leuchtbuchstaben“.',
    'search.hint': 'Beginnen Sie mit einer Artikelnummer, einer Serie oder der Bauart des Schildes. Die Treffer führen direkt zu den Seiten mit den Werten.',
    'search.nojs': 'Die Suche benötigt JavaScript. Jede Serie ist auch über das Produktmenü erreichbar.',
  },
  es: {
    'search.eyebrow': 'Buscar',
    'search.title': 'Encuentre un modelo, una serie o una aplicación',
    'search.lead': 'El índice cubre todas las páginas de modelo, serie y aplicación, incluidos datos de ficha como grado de protección, potencia y ángulo de haz.',
    'search.aria': 'Buscar en el sitio',
    'search.placeholder': 'TH-A4514, barras para cajas de luz, IP68, letras corpóreas…',
    'search.submit': 'Buscar',
    'search.loading': 'Buscando…',
    'search.count': '{n} resultados para «{q}»',
    'search.one': '1 resultado para «{q}»',
    'search.empty': 'Nada coincide con «{q}». Pruebe una referencia (TH-A4514), una serie o una aplicación como «letras corpóreas».',
    'search.hint': 'Empiece por una referencia, una serie o el tipo de rótulo. Los resultados llevan directamente a la página con los datos.',
    'search.nojs': 'La búsqueda necesita JavaScript. Cada serie también está en el menú de productos.',
  },
};

export const sq = (lang: Lang, key: string): string => searchUi[lang][key] ?? searchUi.en[key] ?? key;
