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

/**
 * The home carousel's three names: the region, and the two arrows. Same reason as the crumb —
 * the arrows are icon-only, so their aria-label is the only thing a screen reader has, and it
 * was never going to be English on twenty-three of the twenty-four locales. The photographs
 * are decorative, so the region name describes the section rather than an image.
 */
export const CAROUSEL_LABEL: Record<string, string> = {
  'en': 'Product and project photographs',
  'es': 'Fotografías de producto y obra',
  'pt': 'Fotos de produto e obra',
  'fr': 'Photos de produit et de chantier',
  'de': 'Produkt- und Projektfotos',
  'ru': 'Фотографии продукции и объектов',
  'ar': 'صور المنتجات والمشاريع',
  'it': 'Foto di prodotto e di cantiere',
  'ja': '製品と施工事例の写真',
  'ko': '제품 및 시공 사진',
  'vi': 'Ảnh sản phẩm và công trình',
  'th': 'ภาพสินค้าและผลงานติดตั้ง',
  'pl': 'Zdjęcia produktów i realizacji',
  'nl': 'Product- en projectfoto’s',
  'tr': 'Ürün ve proje fotoğrafları',
  'cs': 'Fotografie produktů a realizací',
  'id': 'Foto produk dan proyek',
  'hi': 'उत्पाद और परियोजना की तस्वीरें',
  'ms': 'Foto produk dan projek',
  'ro': 'Fotografii de produs și de șantier',
  'he': 'תמונות מוצר ופרויקט',
  'el': 'Φωτογραφίες προϊόντων και έργων',
  'zh': '产品与工程实景图',
  'zh-TW': '產品與工程實景圖',
};

export const PREV_SLIDE: Record<string, string> = {
  'en': 'Previous photograph',
  'es': 'Fotografía anterior',
  'pt': 'Foto anterior',
  'fr': 'Photo précédente',
  'de': 'Vorheriges Foto',
  'ru': 'Предыдущее фото',
  'ar': 'الصورة السابقة',
  'it': 'Foto precedente',
  'ja': '前の写真',
  'ko': '이전 사진',
  'vi': 'Ảnh trước',
  'th': 'ภาพก่อนหน้า',
  'pl': 'Poprzednie zdjęcie',
  'nl': 'Vorige foto',
  'tr': 'Önceki fotoğraf',
  'cs': 'Předchozí fotografie',
  'id': 'Foto sebelumnya',
  'hi': 'पिछली तस्वीर',
  'ms': 'Foto sebelumnya',
  'ro': 'Fotografia anterioară',
  'he': 'התמונה הקודמת',
  'el': 'Προηγούμενη φωτογραφία',
  'zh': '上一张',
  'zh-TW': '上一張',
};

export const NEXT_SLIDE: Record<string, string> = {
  'en': 'Next photograph',
  'es': 'Fotografía siguiente',
  'pt': 'Próxima foto',
  'fr': 'Photo suivante',
  'de': 'Nächstes Foto',
  'ru': 'Следующее фото',
  'ar': 'الصورة التالية',
  'it': 'Foto successiva',
  'ja': '次の写真',
  'ko': '다음 사진',
  'vi': 'Ảnh tiếp theo',
  'th': 'ภาพถัดไป',
  'pl': 'Następne zdjęcie',
  'nl': 'Volgende foto',
  'tr': 'Sonraki fotoğraf',
  'cs': 'Další fotografie',
  'id': 'Foto berikutnya',
  'hi': 'अगली तस्वीर',
  'ms': 'Foto seterusnya',
  'ro': 'Fotografia următoare',
  'he': 'התמונה הבאה',
  'el': 'Επόμενη φωτογραφία',
  'zh': '下一张',
  'zh-TW': '下一張',
};

export const carouselLabel = (lang: string): string => CAROUSEL_LABEL[lang] ?? CAROUSEL_LABEL.en;
export const prevSlideLabel = (lang: string): string => PREV_SLIDE[lang] ?? PREV_SLIDE.en;
export const nextSlideLabel = (lang: string): string => NEXT_SLIDE[lang] ?? NEXT_SLIDE.en;
