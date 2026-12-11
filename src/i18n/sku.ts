import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the model pages (/products/<series>/<model>/).
 *
 * Nothing here invents a figure: every placeholder is filled from that model's
 * datasheet frontmatter in src/content/products/*.mdx. If a datasheet omits a
 * field, the page prints an em dash instead of a guess.
 */
export const skuUi: Record<Lang, Dict> = {
  en: {
    'crumbs.home': 'Home',
    'crumbs.products': 'Products',
    'sku.eyebrow': 'Model',
    'sku.summary': '{power} W module · {ip} · {beam} beam · {size}',
    'sku.datasheet': 'Datasheet figures',
  'sku.metaTail': 'Datasheet, drawing and a quote within one business day.',

    'sku.overviewEyebrow': 'Overview',
    'sku.overviewTitle': 'What this module is',
    'sku.bodyEncapsulation':
      'An injection-moulded module: the lens and the housing are formed in one shot, so the LED, the board and the contacts sit inside a sealed body rated {ip}. The moulded secondary optic spreads light to {beam}, which is the part that decides how evenly a letter face lights up.',
    'sku.bodyScope':
      'The datasheet rates this model for single-sided light boxes and channel letters between {min} and {max} cm deep. Depth matters more than letter height: a shallow letter needs a wide beam close to the face, a deep one needs reach.',
    'sku.bodyCascade':
      'Modules are wired in series on a constant-voltage feed. The datasheet allows {std} modules per string as standard and {max} as the maximum with a double-ended feed — plan the layout inside that limit and keep the cable run short at the far end.',
    'sku.bodyNoEstimate':
      'This page only repeats what the datasheet states. Where a value is missing the field is left empty on purpose rather than filled with an estimate — ask and we will confirm it against the test record for the batch.',

    'sku.specEyebrow': 'Specification',
    'sku.specTitle': 'Full datasheet values',
    'sku.specNote': 'Copied from the model datasheet. A dash means the datasheet does not state that value.',

    'sku.colourEyebrow': 'Colour',
    'sku.colourTitle': 'Options and flux per option',
    'sku.colourNote':
      'Flux per module for each colour option, as listed on the datasheet. Mixed colour sets are built to the project, not from stock.',

    'sku.qualityEyebrow': 'Lifetime',
    'sku.qualityTitle': 'Rated life and conditions',
    'sku.bodyQuality':
      'Rated L70 life is {l70} hours with a {warranty}-year warranty. Operating range is {optemp}; storage is {stemp}. Figures are quoted at 25 °C ambient, and the datasheet allows ±15 % tolerance on luminous intensity.',

    'sku.docEyebrow': 'Documents',
    'sku.docTitle': 'What we can send with the quote',
    'sku.bodyDocs':
      'The model datasheet, the dimension drawing and the CE/RoHS documents we hold go out with every quotation. Batch test records are available on request. Certification for a specific destination market is confirmed per order rather than assumed.',

    'sku.relatedEyebrow': 'Same series',
    'sku.relatedTitle': 'Other models in this range',

    'sku.faqEyebrow': 'Before you specify',
    'sku.faqTitle': 'Three practical questions',
    'sku.faq1q': 'How many modules can I run on one power feed?',
    'sku.faq1a':
      'Up to {max} modules, with {std} as the standard string. Stay inside that count and size the power supply with headroom for cable loss.',
    'sku.faq2q': 'Will it suit a shallow letter?',
    'sku.faq2a':
      'The datasheet rates it for {min}–{max} cm of depth. Below that range, ask for a wide-beam model instead of over-driving this one.',
    'sku.faq3q': 'Can I see the test report before ordering?',
    'sku.faq3a':
      'Yes. Send the model code and the destination market and we return the datasheet, the drawing and the certificates we hold for that market.',

    'sku.lbl.model': 'Model',
    'sku.lbl.power': 'Power per module',
    'sku.lbl.flux': 'Luminous flux',
    'sku.lbl.efficacy': 'Efficacy',
    'sku.lbl.voltage': 'Input voltage',
    'sku.lbl.current': 'Forward current',
    'sku.lbl.cri': 'Colour rendering',
    'sku.lbl.beam': 'Beam angle',
    'sku.lbl.ip': 'Ingress protection',
    'sku.lbl.size': 'Dimensions',
    'sku.lbl.weight': 'Weight',
    'sku.lbl.l70': 'Rated L70 life',
    'sku.lbl.warranty': 'Warranty',
    'sku.lbl.optemp': 'Operating temperature',
    'sku.lbl.stemp': 'Storage temperature',
    'sku.lbl.colors': 'Colours',
    'sku.lbl.scope': 'Letter / box depth',
    'sku.lbl.cascade': 'Modules per feed',
    'sku.lbl.code': 'Code',
    'sku.lbl.cct': 'Colour temperature',
    'sku.lbl.fluxopt': 'Flux per module',
    'sku.na': '—',
    'sku.unit.w': 'W',
    'sku.unit.lm': 'lm',
    'sku.unit.lmw': 'lm/W',
    'sku.unit.h': 'h',
    'sku.unit.g': 'g',
    'sku.unit.y': 'years',
    'sku.unit.cm': 'cm',
    'sku.unit.pcs': 'pcs',

    'hl.eff180': 'A 180 lm/W class module — the highest efficacy in this catalogue, for projects where the wattage budget is the constraint.',
    'hl.maxPower': 'The highest output per module in this catalogue, built for deep boxes where fewer, stronger modules beat a dense grid.',
    'hl.slim': 'Only {mm} mm thick — for letters where the return depth leaves almost no room behind the face.',
    'hl.maxFlux': 'The highest flux per module in this range, so a layout needs fewer pieces to reach the target lux.',
    'hl.ip68': 'Rated IP68, the highest sealing class here, for exterior letters that take driven rain.',
    'hl.plain': 'A volume model: standard dimensions, standard beam, and stock colour options across the four white bins.',

    'sku.allModels': 'All models in this series',
    'sku.backSeries': '← Back to the series',

    'models.eyebrow': 'Models',
    'models.title': 'Every model we publish figures for',
    'models.note':
      'One card per model, each carrying only the values its datasheet states. Open a model for the full table, colour options and string limits.',
    'models.count': '{n} models',
    'models.view': 'View model',
  },
  de: {
    'crumbs.home': 'Start',
    'crumbs.products': 'Produkte',
    'sku.eyebrow': 'Modell',
    'sku.summary': '{power} W Modul · {ip} · {beam} Abstrahlung · {size}',
    'sku.datasheet': 'Datenblattwerte',
  'sku.metaTail': 'Datenblatt, Zeichnung und Angebot innerhalb eines Werktags.',

    'sku.overviewEyebrow': 'Überblick',
    'sku.overviewTitle': 'Was dieses Modul ist',
    'sku.bodyEncapsulation':
      'Ein spritzgegossenes Modul: Linse und Gehäuse entstehen in einem Schuss, LED, Platine und Kontakte liegen im verschlossenen Körper der Klasse {ip}. Die angeformte Sekundäroptik verteilt das Licht auf {beam} — das entscheidet, wie gleichmäßig eine Buchstabenfläche ausgeleuchtet wird.',
    'sku.bodyScope':
      'Laut Datenblatt ist dieses Modell für einseitige Lichtkästen und Leuchtbuchstaben von {min} bis {max} cm Tiefe vorgesehen. Die Tiefe zählt mehr als die Buchstabenhöhe: flache Buchstaben brauchen eine breite Abstrahlung nahe der Fläche, tiefe brauchen Reichweite.',
    'sku.bodyCascade':
      'Die Module werden in Reihe an einer Konstantspannungsversorgung betrieben. Das Datenblatt nennt {std} Module pro Strang als Standard und {max} als Maximum bei zweiseitiger Einspeisung. Planen Sie innerhalb dieser Grenze und halten Sie die Leitung am Strangende kurz.',
    'sku.bodyNoEstimate':
      'Diese Seite gibt nur wieder, was im Datenblatt steht. Fehlt ein Wert, bleibt das Feld bewusst leer statt geschätzt zu werden — auf Anfrage prüfen wir ihn gegen das Prüfprotokoll der Charge.',

    'sku.specEyebrow': 'Spezifikation',
    'sku.specTitle': 'Vollständige Datenblattwerte',
    'sku.specNote': 'Aus dem Datenblatt übernommen. Ein Strich bedeutet: dort nicht angegeben.',

    'sku.colourEyebrow': 'Farbe',
    'sku.colourTitle': 'Optionen und Lichtstrom je Option',
    'sku.colourNote':
      'Lichtstrom pro Modul je Farbvariante, wie im Datenblatt aufgeführt. Gemischte Farbsätze werden projektbezogen gefertigt, nicht ab Lager.',

    'sku.qualityEyebrow': 'Lebensdauer',
    'sku.qualityTitle': 'Nennlebensdauer und Bedingungen',
    'sku.bodyQuality':
      'Die Nennlebensdauer L70 beträgt {l70} Stunden bei {warranty} Jahren Garantie. Der Betriebsbereich liegt bei {optemp}, die Lagerung bei {stemp}. Alle Werte gelten bei 25 °C Umgebungstemperatur; das Datenblatt erlaubt ±15 % Toleranz beim Lichtstrom.',

    'sku.docEyebrow': 'Unterlagen',
    'sku.docTitle': 'Was dem Angebot beiliegt',
    'sku.bodyDocs':
      'Datenblatt, Maßzeichnung und die vorliegenden CE-/RoHS-Unterlagen gehen mit jedem Angebot mit. Prüfprotokolle der Charge sind auf Anfrage erhältlich. Eine Zertifizierung für einen bestimmten Zielmarkt bestätigen wir je Auftrag und nicht pauschal.',

    'sku.relatedEyebrow': 'Gleiche Serie',
    'sku.relatedTitle': 'Weitere Modelle dieser Reihe',

    'sku.faqEyebrow': 'Vor der Auslegung',
    'sku.faqTitle': 'Drei praktische Fragen',
    'sku.faq1q': 'Wie viele Module laufen an einer Einspeisung?',
    'sku.faq1a':
      'Bis zu {max} Module, Standard sind {std}. Bleiben Sie innerhalb dieser Zahl und dimensionieren Sie das Netzteil mit Reserve für Leitungsverluste.',
    'sku.faq2q': 'Passt es in einen flachen Buchstaben?',
    'sku.faq2a':
      'Das Datenblatt nennt {min}–{max} cm Tiefe. Darunter fragen Sie besser ein Modell mit breiter Abstrahlung an, statt dieses zu übersteuern.',
    'sku.faq3q': 'Sehe ich das Prüfprotokoll vor der Bestellung?',
    'sku.faq3a':
      'Ja. Nennen Sie Modellcode und Zielmarkt, und wir senden Datenblatt, Zeichnung und die für diesen Markt vorliegenden Zertifikate.',

    'sku.lbl.model': 'Modell',
    'sku.lbl.power': 'Leistung pro Modul',
    'sku.lbl.flux': 'Lichtstrom',
    'sku.lbl.efficacy': 'Lichtausbeute',
    'sku.lbl.voltage': 'Eingangsspannung',
    'sku.lbl.current': 'Betriebsstrom',
    'sku.lbl.cri': 'Farbwiedergabe',
    'sku.lbl.beam': 'Abstrahlwinkel',
    'sku.lbl.ip': 'Schutzart',
    'sku.lbl.size': 'Abmessungen',
    'sku.lbl.weight': 'Gewicht',
    'sku.lbl.l70': 'Nennlebensdauer L70',
    'sku.lbl.warranty': 'Garantie',
    'sku.lbl.optemp': 'Betriebstemperatur',
    'sku.lbl.stemp': 'Lagertemperatur',
    'sku.lbl.colors': 'Farben',
    'sku.lbl.scope': 'Buchstaben-/Kastentiefe',
    'sku.lbl.cascade': 'Module pro Einspeisung',
    'sku.lbl.code': 'Code',
    'sku.lbl.cct': 'Farbtemperatur',
    'sku.lbl.fluxopt': 'Lichtstrom pro Modul',
    'sku.na': '—',
    'sku.unit.w': 'W',
    'sku.unit.lm': 'lm',
    'sku.unit.lmw': 'lm/W',
    'sku.unit.h': 'h',
    'sku.unit.g': 'g',
    'sku.unit.y': 'Jahre',
    'sku.unit.cm': 'cm',
    'sku.unit.pcs': 'Stk.',

    'hl.eff180': 'Ein Modul der 180-lm/W-Klasse — die höchste Lichtausbeute dieses Katalogs, für Projekte mit engem Wattbudget.',
    'hl.maxPower': 'Die höchste Leistung pro Modul im Katalog, gedacht für tiefe Kästen, in denen wenige starke Module ein dichtes Raster schlagen.',
    'hl.slim': 'Nur {mm} mm dick — für Buchstaben, deren Rücktiefe kaum Platz hinter der Fläche lässt.',
    'hl.maxFlux': 'Der höchste Lichtstrom pro Modul dieser Reihe, sodass ein Layout mit weniger Teilen die Zielbeleuchtungsstärke erreicht.',
    'hl.ip68': 'Mit IP68 die höchste Dichteklasse hier, für Außenbuchstaben in Schlagregen.',
    'hl.plain': 'Ein Volumenmodell: Standardmaße, Standardabstrahlung und Lagerfarben über die vier Weißtöne.',

    'sku.allModels': 'Alle Modelle dieser Serie',
    'sku.backSeries': '← Zurück zur Serie',

    'models.eyebrow': 'Modelle',
    'models.title': 'Alle Modelle mit veröffentlichten Werten',
    'models.note':
      'Eine Karte pro Modell, jede nur mit den Werten, die das Datenblatt nennt. Ein Modell öffnen Sie für die vollständige Tabelle, Farboptionen und Stranggrenzen.',
    'models.count': '{n} Modelle',
    'models.view': 'Modell ansehen',
  },
  es: {
    'crumbs.home': 'Inicio',
    'crumbs.products': 'Productos',
    'sku.eyebrow': 'Modelo',
    'sku.summary': 'Módulo de {power} W · {ip} · haz de {beam} · {size}',
    'sku.datasheet': 'Datos de ficha técnica',
  'sku.metaTail': 'Ficha técnica, plano y cotización en un día hábil.',

    'sku.overviewEyebrow': 'Resumen',
    'sku.overviewTitle': 'Qué es este módulo',
    'sku.bodyEncapsulation':
      'Un módulo inyectado: lente y carcasa se forman en una sola pieza, de modo que el LED, la placa y los contactos quedan dentro de un cuerpo sellado con clasificación {ip}. La óptica secundaria moldeada reparte la luz a {beam}, que es lo que decide la uniformidad de la cara de una letra.',
    'sku.bodyScope':
      'La ficha técnica indica este modelo para cajas de luz de una cara y letras corpóreas de {min} a {max} cm de profundidad. La profundidad importa más que la altura: una letra poco profunda necesita un haz ancho cerca de la cara, una profunda necesita alcance.',
    'sku.bodyCascade':
      'Los módulos se conectan en serie sobre una alimentación de tensión constante. La ficha admite {std} módulos por línea como estándar y {max} como máximo con alimentación por ambos extremos: planifique dentro de ese límite y mantenga corto el tramo final.',
    'sku.bodyNoEstimate':
      'Esta página solo repite lo que indica la ficha. Cuando falta un valor, el campo se deja vacío a propósito en lugar de rellenarlo con una estimación: consúltenos y lo confirmamos con el registro de ensayo del lote.',

    'sku.specEyebrow': 'Especificación',
    'sku.specTitle': 'Valores completos de la ficha',
    'sku.specNote': 'Copiados de la ficha del modelo. Una raya significa que la ficha no indica ese valor.',

    'sku.colourEyebrow': 'Color',
    'sku.colourTitle': 'Opciones y flujo por opción',
    'sku.colourNote':
      'Flujo por módulo de cada variante de color, tal como figura en la ficha. Los conjuntos de color mixto se fabrican por proyecto, no de almacén.',

    'sku.qualityEyebrow': 'Vida útil',
    'sku.qualityTitle': 'Vida nominal y condiciones',
    'sku.bodyQuality':
      'La vida nominal L70 es de {l70} horas con {warranty} años de garantía. El rango de funcionamiento es {optemp} y el de almacenamiento {stemp}. Los valores se dan a 25 °C de ambiente y la ficha admite ±15 % de tolerancia en el flujo luminoso.',

    'sku.docEyebrow': 'Documentación',
    'sku.docTitle': 'Qué enviamos con la cotización',
    'sku.bodyDocs':
      'La ficha del modelo, el plano de dimensiones y la documentación CE/RoHS disponible acompañan cada cotización. Los registros de ensayo del lote se envían a petición. La certificación para un mercado concreto se confirma por pedido, no por defecto.',

    'sku.relatedEyebrow': 'Misma serie',
    'sku.relatedTitle': 'Otros modelos de esta gama',

    'sku.faqEyebrow': 'Antes de especificar',
    'sku.faqTitle': 'Tres preguntas prácticas',
    'sku.faq1q': '¿Cuántos módulos puedo alimentar en una línea?',
    'sku.faq1a':
      'Hasta {max} módulos, con {std} como línea estándar. Manténgase dentro de esa cifra y dimensione la fuente con margen para la caída en el cable.',
    'sku.faq2q': '¿Sirve para una letra poco profunda?',
    'sku.faq2a':
      'La ficha lo indica para {min}–{max} cm de profundidad. Por debajo conviene pedir un modelo de haz ancho en lugar de forzar este.',
    'sku.faq3q': '¿Puedo ver el informe de ensayo antes de pedir?',
    'sku.faq3a':
      'Sí. Indique el código del modelo y el mercado de destino y le enviamos la ficha, el plano y los certificados disponibles para ese mercado.',

    'sku.lbl.model': 'Modelo',
    'sku.lbl.power': 'Potencia por módulo',
    'sku.lbl.flux': 'Flujo luminoso',
    'sku.lbl.efficacy': 'Eficacia',
    'sku.lbl.voltage': 'Tensión de entrada',
    'sku.lbl.current': 'Corriente directa',
    'sku.lbl.cri': 'Reproducción cromática',
    'sku.lbl.beam': 'Ángulo de haz',
    'sku.lbl.ip': 'Protección IP',
    'sku.lbl.size': 'Dimensiones',
    'sku.lbl.weight': 'Peso',
    'sku.lbl.l70': 'Vida nominal L70',
    'sku.lbl.warranty': 'Garantía',
    'sku.lbl.optemp': 'Temperatura de trabajo',
    'sku.lbl.stemp': 'Temperatura de almacenamiento',
    'sku.lbl.colors': 'Colores',
    'sku.lbl.scope': 'Profundidad de letra / caja',
    'sku.lbl.cascade': 'Módulos por línea',
    'sku.lbl.code': 'Código',
    'sku.lbl.cct': 'Temperatura de color',
    'sku.lbl.fluxopt': 'Flujo por módulo',
    'sku.na': '—',
    'sku.unit.w': 'W',
    'sku.unit.lm': 'lm',
    'sku.unit.lmw': 'lm/W',
    'sku.unit.h': 'h',
    'sku.unit.g': 'g',
    'sku.unit.y': 'años',
    'sku.unit.cm': 'cm',
    'sku.unit.pcs': 'uds.',

    'hl.eff180': 'Un módulo de la clase 180 lm/W: la eficacia más alta del catálogo, para proyectos donde el presupuesto de vatios manda.',
    'hl.maxPower': 'La mayor potencia por módulo del catálogo, pensada para cajas profundas donde pocos módulos potentes superan una retícula densa.',
    'hl.slim': 'Solo {mm} mm de grosor: para letras cuya profundidad de retorno no deja casi espacio tras la cara.',
    'hl.maxFlux': 'El flujo por módulo más alto de la gama, así que un montaje necesita menos piezas para alcanzar el lux objetivo.',
    'hl.ip68': 'Con IP68, la clase de estanqueidad más alta aquí, para letras exteriores expuestas a lluvia batiente.',
    'hl.plain': 'Un modelo de volumen: medidas estándar, haz estándar y colores de stock en los cuatro blancos.',

    'sku.allModels': 'Todos los modelos de esta serie',
    'sku.backSeries': '← Volver a la serie',

    'models.eyebrow': 'Modelos',
    'models.title': 'Todos los modelos con datos publicados',
    'models.note':
      'Una tarjeta por modelo, con solo los valores que indica su ficha. Abra un modelo para ver la tabla completa, las opciones de color y los límites de línea.',
    'models.count': '{n} modelos',
    'models.view': 'Ver modelo',
  },
};

/** Translate a key; unknown keys fall back to English, then to the key itself. */
export function sk(lang: Lang, key: string): string {
  return skuUi[lang]?.[key] ?? skuUi.en[key] ?? key;
}

/** Translate and fill {placeholders}. */
export function skt(lang: Lang, key: string, vars: Record<string, string | number>): string {
  const raw = sk(lang, key);
  return raw.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}
