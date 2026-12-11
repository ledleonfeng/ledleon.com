import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the application pages (/applications/<scene>/).
 *
 * The scene copy itself lives in src/content/data/applications.json; this file
 * only carries the interface labels that surround it.
 */
export const appUi: Record<Lang, Dict> = {
  en: {
    'ap.eyebrow': 'Application',
    'ap.indexEyebrow': 'Applications',
    'ap.indexTitle': 'Where these modules are specified',
    'ap.indexLead':
      'Four situations cover most of the work: a box to be filled with even light, a letter that has to survive weather, a shopfront judged for colour, and a facade where the fixing must disappear. Each page states what decides the result and which models we would start from.',
    'ap.factsTitle': 'Figures that hold across the range',
    'ap.sectionEyebrow': 'How it is specified',
    'ap.sectionTitle': 'What decides the result',
    'ap.modelsEyebrow': 'Starting points',
    'ap.modelsTitle': 'Models we would quote first',
    'ap.modelsNote':
      'Each card names the datasheet value that makes the model worth starting with. It is a starting point, not the only option — the drawing decides.',
    'ap.viewModel': 'View model',
    'ap.faqEyebrow': 'Practical questions',
    'ap.faqTitle': 'What buyers ask before specifying',
    'ap.otherEyebrow': 'Other applications',
    'ap.otherTitle': 'Three more situations',
    'ap.allApplications': '← All applications',
    'ap.seriesEyebrow': 'Product ranges used here',
    'ap.crumbHome': 'Home',
    'ap.crumbApplications': 'Applications',
    'ap.notSureTitle': 'Not sure which applies?',
    'ap.notSureBody':
      'Send the drawing, the market and the quantity. We reply with two or three models, the module count for that geometry and a landed-cost estimate within one business day.',
    'ap.ctaQuote': 'Send an enquiry',
  },
  de: {
    'ap.eyebrow': 'Anwendung',
    'ap.indexEyebrow': 'Anwendungen',
    'ap.indexTitle': 'Wo diese Module eingesetzt werden',
    'ap.indexLead':
      'Vier Situationen decken den Großteil der Arbeit ab: ein Kasten, der gleichmäßig gefüllt werden muss, ein Buchstabe, der Wetter übersteht, eine Ladenfront, die nach Farbe beurteilt wird, und eine Fassade, an der die Befestigung verschwinden soll. Jede Seite nennt, was das Ergebnis entscheidet, und mit welchen Modellen wir beginnen würden.',
    'ap.factsTitle': 'Werte, die über die Reihe gelten',
    'ap.sectionEyebrow': 'So wird ausgelegt',
    'ap.sectionTitle': 'Was das Ergebnis entscheidet',
    'ap.modelsEyebrow': 'Startpunkte',
    'ap.modelsTitle': 'Modelle, die wir zuerst anbieten',
    'ap.modelsNote':
      'Jede Karte nennt den Datenblattwert, der das Modell zum Startpunkt macht. Ein Startpunkt, nicht die einzige Option — die Zeichnung entscheidet.',
    'ap.viewModel': 'Modell ansehen',
    'ap.faqEyebrow': 'Praktische Fragen',
    'ap.faqTitle': 'Was vor der Ausschreibung gefragt wird',
    'ap.otherEyebrow': 'Weitere Anwendungen',
    'ap.otherTitle': 'Drei weitere Situationen',
    'ap.allApplications': '← Alle Anwendungen',
    'ap.seriesEyebrow': 'Hier eingesetzte Produktreihen',
    'ap.crumbHome': 'Start',
    'ap.crumbApplications': 'Anwendungen',
    'ap.notSureTitle': 'Nicht sicher, was zutrifft?',
    'ap.notSureBody':
      'Senden Sie Zeichnung, Zielmarkt und Menge. Wir antworten mit zwei oder drei Modellen, der Stückzahl für diese Geometrie und einer Landed-Cost-Schätzung binnen eines Werktags.',
    'ap.ctaQuote': 'Anfrage senden',
  },
  es: {
    'ap.eyebrow': 'Aplicación',
    'ap.indexEyebrow': 'Aplicaciones',
    'ap.indexTitle': 'Dónde se especifican estos módulos',
    'ap.indexLead':
      'Cuatro situaciones cubren la mayor parte del trabajo: una caja que debe llenarse de luz uniforme, una letra que tiene que resistir la intemperie, un frente comercial que se juzga por color y una fachada donde la fijación debe desaparecer. Cada página dice qué decide el resultado y con qué modelos empezaríamos.',
    'ap.factsTitle': 'Cifras válidas en toda la gama',
    'ap.sectionEyebrow': 'Cómo se especifica',
    'ap.sectionTitle': 'Qué decide el resultado',
    'ap.modelsEyebrow': 'Puntos de partida',
    'ap.modelsTitle': 'Modelos que cotizaríamos primero',
    'ap.modelsNote':
      'Cada tarjeta cita el valor de ficha que hace del modelo un punto de partida. Es un punto de partida, no la única opción: el plano decide.',
    'ap.viewModel': 'Ver modelo',
    'ap.faqEyebrow': 'Preguntas prácticas',
    'ap.faqTitle': 'Lo que se pregunta antes de especificar',
    'ap.otherEyebrow': 'Otras aplicaciones',
    'ap.otherTitle': 'Tres situaciones más',
    'ap.allApplications': '← Todas las aplicaciones',
    'ap.seriesEyebrow': 'Gamas empleadas aquí',
    'ap.crumbHome': 'Inicio',
    'ap.crumbApplications': 'Aplicaciones',
    'ap.notSureTitle': '¿No sabe cuál aplica?',
    'ap.notSureBody':
      'Envíe el plano, el mercado y la cantidad. Respondemos con dos o tres modelos, la cantidad de módulos para esa geometría y una estimación de coste puesto en destino en un día laborable.',
    'ap.ctaQuote': 'Enviar consulta',
  },
};

/** Translate a key; unknown keys fall back to English, then to the key itself. */
export function ap(lang: Lang, key: string): string {
  return appUi[lang]?.[key] ?? appUi.en[key] ?? key;
}
