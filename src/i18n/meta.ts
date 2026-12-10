import type { Lang } from './routes';

export const homeMeta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'LEDLEON — Injection LED Modules & Signage Lighting Manufacturer',
    description:
      'Injection-moulded LED modules for channel letters and light boxes. IP65–IP68, up to 180 lm/W, L70 > 50,000 h. Nine factory buildings, 100+ lines, UL / CE / RoHS.',
  },
  de: {
    title: 'LEDLEON — Spritzguss-LED-Module & Lichtwerbung vom Hersteller',
    description:
      'Spritzgegossene LED-Module für Leuchtbuchstaben und Leuchtkästen. IP65–IP68, bis 180 lm/W, L70 > 50.000 h. Neun Werksgebäude, 100+ Linien, UL / CE / RoHS.',
  },
  es: {
    title: 'LEDLEON — Módulos LED inyectados y fabricante de iluminación para rótulos',
    description:
      'Módulos LED inyectados para letras corpóreas y cajas de luz. IP65–IP68, hasta 180 lm/W, L70 > 50.000 h. Nueve naves, más de 100 líneas, UL / CE / RoHS.',
  },
};
