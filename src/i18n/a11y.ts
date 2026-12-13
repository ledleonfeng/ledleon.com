/**
 * The trail's accessible name. `aria-label="Breadcrumb"` was hard-wired English on every
 * locale, so a screen reader in Cairo or Osaka announced an English word in the middle of
 * an Arabic or Japanese page. Each label below is the term that country's own a11y
 * guidance uses, not a literal translation of "breadcrumb".
 */
export const CRUMB_LABEL: Record<string, string> = {
  'en': 'Breadcrumb',
  'es': 'Ruta de navegación',
  'pt': 'Trilha de navegação',
  'fr': 'Fil d\'Ariane',
  'de': 'Pfadnavigation',
  'ru': 'Навигационная цепочка',
  'ar': 'مسار التنقل',
  'it': 'Percorso di navigazione',
  'ja': 'パンくずリスト',
  'ko': '이동 경로',
  'vi': 'Đường dẫn điều hướng',
  'th': 'เส้นทางการนำทาง',
  'pl': 'Ścieżka nawigacji',
  'nl': 'Kruimelpad',
  'tr': 'Sayfa yolu',
  'cs': 'Drobečková navigace',
  'id': 'Jalur navigasi',
  'hi': 'पथ नेविगेशन',
  'ms': 'Jejak navigasi',
  'ro': 'Traseu de navigare',
  'he': 'נתיב ניווט',
  'el': 'Διαδρομή πλοήγησης',
  'zh': '面包屑导航',
  'zh-TW': '麵包屑導覽',
};

export const crumbLabel = (lang: string): string => CRUMB_LABEL[lang] ?? CRUMB_LABEL.en;
