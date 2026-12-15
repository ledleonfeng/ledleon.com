import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the model comparison table that sits on a series landing page when the
 * range carries six models or more (`/products/<series>/`).
 *
 * Column headings are **not** repeated here: they come from `sku.lbl.*` in
 * i18n/sku.ts, the same strings the model page and the spec table already use, so
 * a reader meets one word for "luminous flux" everywhere on the site.
 *
 * Wording notes per locale, because a literal translation of the English reads
 * like machine output:
 *  - de/ru/cs/pl: "sortierbar" / "сортировка" describe the interaction, not "click".
 *  - ja/ko/th/vi: address the reader the way that country's own retail B2B pages do
 *    (です・ます, -습니다, ครับ-free neutral, impersonal imperative).
 *  - ar/he: verb-first, no "please"; the dash explanation is a separate clause so
 *    the RTL line does not break mid-phrase.
 *  - zh/zh-TW: 规格书 / 規格書, matching the term used everywhere else in the site.
 */
export const CMP_UI: Record<Lang, Dict> = {
  en: {
    'cmp.eyebrow': 'Model comparison',
    'cmp.title': 'All models in one table',
    'cmp.note':
      'Datasheet values only. Sort by any column; a dash means the datasheet does not state that figure.',
    'cmp.sortBy': 'Sort by {col}',
    'cmp.a11y': 'Model comparison table. Scroll sideways to see the remaining columns.',
    'cmp.swipe': 'Swipe sideways for the remaining columns.',
    'cmp.open': 'Open the {model} page',
    'cmp.filter': 'Filter by ingress protection',
    'cmp.all': 'All models',
    'cmp.none': 'No model has this ingress protection.',
  },
  de: {
    'cmp.eyebrow': 'Modellvergleich',
    'cmp.title': 'Alle Modelle in einer Tabelle',
    'cmp.note':
      'Nur Werte aus dem Datenblatt. Über jede Spalte sortierbar; ein Strich bedeutet, dass das Datenblatt den Wert nicht nennt.',
    'cmp.sortBy': 'Nach {col} sortieren',
    'cmp.a11y': 'Modellvergleichstabelle. Seitlich scrollen, um die übrigen Spalten zu sehen.',
    'cmp.swipe': 'Seitlich wischen für die übrigen Spalten.',
    'cmp.open': 'Seite des {model} öffnen',
    'cmp.filter': 'Nach Schutzart filtern',
    'cmp.all': 'Alle Modelle',
    'cmp.none': 'Kein Modell hat diese Schutzart.',
  },
  es: {
    'cmp.eyebrow': 'Comparativa de modelos',
    'cmp.title': 'Todos los modelos en una sola tabla',
    'cmp.note':
      'Solo cifras de la ficha técnica. Ordene por cualquier columna; un guion significa que la ficha no indica ese dato.',
    'cmp.sortBy': 'Ordenar por {col}',
    'cmp.a11y': 'Tabla comparativa de modelos. Desplácese en horizontal para ver el resto de columnas.',
    'cmp.swipe': 'Desliza en horizontal para ver el resto de columnas.',
    'cmp.open': 'Abrir la ficha del {model}',
    'cmp.filter': 'Filtrar por protección IP',
    'cmp.all': 'Todos los modelos',
    'cmp.none': 'Ningún modelo tiene esta protección IP.',
  },
  pt: {
    'cmp.eyebrow': 'Comparativo de modelos',
    'cmp.title': 'Todos os modelos em uma tabela',
    'cmp.note':
      'Apenas números da ficha técnica. Ordene por qualquer coluna; o traço indica que a ficha não informa aquele dado.',
    'cmp.sortBy': 'Ordenar por {col}',
    'cmp.a11y': 'Tabela comparativa de modelos. Role para o lado para ver as demais colunas.',
    'cmp.swipe': 'Deslize para o lado para ver as demais colunas.',
    'cmp.open': 'Abrir a página do {model}',
    'cmp.filter': 'Filtrar por grau de proteção',
    'cmp.all': 'Todos os modelos',
    'cmp.none': 'Nenhum modelo tem este grau de proteção.',
  },
  fr: {
    'cmp.eyebrow': 'Comparatif des modèles',
    'cmp.title': 'Tous les modèles dans un seul tableau',
    'cmp.note':
      'Uniquement les valeurs de la fiche technique. Triez par n’importe quelle colonne ; un tiret signale une valeur que la fiche ne donne pas.',
    'cmp.sortBy': 'Trier par {col}',
    'cmp.a11y': 'Tableau comparatif des modèles. Faites défiler horizontalement pour voir les autres colonnes.',
    'cmp.swipe': 'Faites glisser sur le côté pour les autres colonnes.',
    'cmp.open': 'Ouvrir la page du {model}',
    'cmp.filter': 'Filtrer par indice de protection',
    'cmp.all': 'Tous les modèles',
    'cmp.none': 'Aucun modèle ne porte cet indice de protection.',
  },
  it: {
    'cmp.eyebrow': 'Confronto modelli',
    'cmp.title': 'Tutti i modelli in un’unica tabella',
    'cmp.note':
      'Solo valori di scheda tecnica. Ordina da qualsiasi colonna; il trattino indica un dato che la scheda non riporta.',
    'cmp.sortBy': 'Ordina per {col}',
    'cmp.a11y': 'Tabella di confronto modelli. Scorri lateralmente per vedere le altre colonne.',
    'cmp.swipe': 'Scorri di lato per le altre colonne.',
    'cmp.open': 'Apri la pagina di {model}',
    'cmp.filter': 'Filtra per grado di protezione',
    'cmp.all': 'Tutti i modelli',
    'cmp.none': 'Nessun modello ha questo grado di protezione.',
  },
  nl: {
    'cmp.eyebrow': 'Modellen vergelijken',
    'cmp.title': 'Alle modellen in één tabel',
    'cmp.note':
      'Alleen waarden uit de datasheet. Klik op een kolomkop om te sorteren; een streepje betekent dat de datasheet die waarde niet vermeldt.',
    'cmp.sortBy': 'Sorteren op {col}',
    'cmp.a11y': 'Vergelijkingstabel van modellen. Scroll zijwaarts voor de overige kolommen.',
    'cmp.swipe': 'Veeg zijwaarts voor de overige kolommen.',
    'cmp.open': 'Pagina van {model} openen',
    'cmp.filter': 'Filteren op beschermingsgraad',
    'cmp.all': 'Alle modellen',
    'cmp.none': 'Geen model heeft deze beschermingsgraad.',
  },
  pl: {
    'cmp.eyebrow': 'Porównanie modeli',
    'cmp.title': 'Wszystkie modele w jednej tabeli',
    'cmp.note':
      'Wyłącznie wartości z karty technicznej. Sortowanie po każdej kolumnie; myślnik oznacza, że karta nie podaje tej wartości.',
    'cmp.sortBy': 'Sortuj według: {col}',
    'cmp.a11y': 'Tabela porównawcza modeli. Przewiń w bok, aby zobaczyć pozostałe kolumny.',
    'cmp.swipe': 'Przesuń w bok, aby zobaczyć pozostałe kolumny.',
    'cmp.open': 'Otwórz stronę modelu {model}',
    'cmp.filter': 'Filtruj według szczelności (IP)',
    'cmp.all': 'Wszystkie modele',
    'cmp.none': 'Żaden model nie ma tej szczelności.',
  },
  cs: {
    'cmp.eyebrow': 'Srovnání modelů',
    'cmp.title': 'Všechny modely v jedné tabulce',
    'cmp.note':
      'Pouze hodnoty z datasheetu. Řadí se podle každého sloupce; pomlčka znamená, že datasheet údaj neuvádí.',
    'cmp.sortBy': 'Seřadit podle: {col}',
    'cmp.a11y': 'Srovnávací tabulka modelů. Posunutím do strany zobrazíte další sloupce.',
    'cmp.swipe': 'Posunutím do strany zobrazíte další sloupce.',
    'cmp.open': 'Otevřít stránku modelu {model}',
    'cmp.filter': 'Filtrovat podle krytí',
    'cmp.all': 'Všechny modely',
    'cmp.none': 'Žádný model nemá toto krytí.',
  },
  ro: {
    'cmp.eyebrow': 'Comparație de modele',
    'cmp.title': 'Toate modelele într-un singur tabel',
    'cmp.note':
      'Doar valori din fișa tehnică. Se sortează după orice coloană; liniuța înseamnă că fișa nu indică acea valoare.',
    'cmp.sortBy': 'Sortează după {col}',
    'cmp.a11y': 'Tabel comparativ de modele. Glisați lateral pentru restul coloanelor.',
    'cmp.swipe': 'Glisați lateral pentru restul coloanelor.',
    'cmp.open': 'Deschide pagina {model}',
    'cmp.filter': 'Filtrează după gradul de protecție',
    'cmp.all': 'Toate modelele',
    'cmp.none': 'Niciun model nu are acest grad de protecție.',
  },
  tr: {
    'cmp.eyebrow': 'Model karşılaştırma',
    'cmp.title': 'Tüm modeller tek tabloda',
    'cmp.note':
      'Yalnızca veri sayfasındaki değerler. Her sütuna göre sıralanabilir; tire, değerin veri sayfasında belirtilmediği anlamına gelir.',
    'cmp.sortBy': '{col} ölçütüne göre sırala',
    'cmp.a11y': 'Model karşılaştırma tablosu. Kalan sütunlar için yana kaydırın.',
    'cmp.swipe': 'Diğer sütunlar için yana kaydırın.',
    'cmp.open': '{model} sayfasını aç',
    'cmp.filter': 'Koruma sınıfına göre filtrele',
    'cmp.all': 'Tüm modeller',
    'cmp.none': 'Bu koruma sınıfında model yok.',
  },
  ru: {
    'cmp.eyebrow': 'Сравнение моделей',
    'cmp.title': 'Все модели в одной таблице',
    'cmp.note':
      'Только значения из спецификации. Сортировка по любому столбцу; прочерк означает, что значение не указано.',
    'cmp.sortBy': 'Сортировка по столбцу {col}',
    'cmp.a11y': 'Таблица сравнения моделей. Прокрутите по горизонтали, чтобы увидеть остальные столбцы.',
    'cmp.swipe': 'Прокрутите в сторону, чтобы увидеть остальные столбцы.',
    'cmp.open': 'Открыть страницу {model}',
    'cmp.filter': 'Фильтр по степени защиты',
    'cmp.all': 'Все модели',
    'cmp.none': 'Ни у одной модели нет такой степени защиты.',
  },
  ar: {
    'cmp.eyebrow': 'مقارنة الطُرز',
    'cmp.title': 'كل الطُرز في جدول واحد',
    'cmp.note':
      'أرقام من ورقة البيانات فقط. رتّب الجدول من أي عمود، والشرطة تعني أن الورقة لا تذكر هذه القيمة.',
    'cmp.sortBy': 'ترتيب حسب {col}',
    'cmp.a11y': 'جدول مقارنة الطُرز. مرّر أفقيًا لعرض الأعمدة الباقية.',
    'cmp.swipe': 'مرّر أفقيًا لعرض الأعمدة الباقية.',
    'cmp.open': 'فتح صفحة {model}',
    'cmp.filter': 'تصفية حسب درجة الحماية',
    'cmp.all': 'كل الطُرز',
    'cmp.none': 'لا يوجد طراز بهذه الدرجة من الحماية.',
  },
  he: {
    'cmp.eyebrow': 'השוואת דגמים',
    'cmp.title': 'כל הדגמים בטבלה אחת',
    'cmp.note':
      'ערכים מתוך גיליון הנתונים בלבד. אפשר למיין לפי כל עמודה; מקף פירושו שהערך אינו מופיע בגיליון.',
    'cmp.sortBy': 'מיון לפי {col}',
    'cmp.a11y': 'טבלת השוואת דגמים. גללו הצידה כדי לראות את שאר העמודות.',
    'cmp.swipe': 'גללו הצידה לשאר העמודות.',
    'cmp.open': 'פתיחת העמוד של {model}',
    'cmp.filter': 'סינון לפי אטימות',
    'cmp.all': 'כל הדגמים',
    'cmp.none': 'אין דגם באטימות הזו.',
  },
  el: {
    'cmp.eyebrow': 'Σύγκριση μοντέλων',
    'cmp.title': 'Όλα τα μοντέλα σε έναν πίνακα',
    'cmp.note':
      'Μόνο τιμές από το φύλλο δεδομένων. Ταξινόμηση από οποιαδήποτε στήλη· η παύλα σημαίνει ότι το φύλλο δεν αναφέρει την τιμή.',
    'cmp.sortBy': 'Ταξινόμηση κατά {col}',
    'cmp.a11y': 'Πίνακας σύγκρισης μοντέλων. Σύρετε στο πλάι για τις υπόλοιπες στήλες.',
    'cmp.swipe': 'Σύρετε στο πλάι για τις υπόλοιπες στήλες.',
    'cmp.open': 'Άνοιγμα της σελίδας {model}',
    'cmp.filter': 'Φιλτράρισμα κατά στεγανότητα',
    'cmp.all': 'Όλα τα μοντέλα',
    'cmp.none': 'Κανένα μοντέλο δεν έχει αυτή τη στεγανότητα.',
  },
  ja: {
    'cmp.eyebrow': 'モデル比較',
    'cmp.title': '全モデルを一覧で比較',
    'cmp.note':
      '数値はデータシートの記載値のみです。列の見出しを選ぶと並べ替えできます。ダッシュはデータシートに記載がない項目です。',
    'cmp.sortBy': '{col}で並べ替え',
    'cmp.a11y': 'モデル比較表です。横にスクロールすると残りの列が表示されます。',
    'cmp.swipe': '横にスクロールすると残りの列が表示されます。',
    'cmp.open': '{model} のページを開く',
    'cmp.filter': '保護等級で絞り込む',
    'cmp.all': 'すべてのモデル',
    'cmp.none': 'この保護等級のモデルはありません。',
  },
  ko: {
    'cmp.eyebrow': '모델 비교',
    'cmp.title': '전 모델을 한 표에서 비교',
    'cmp.note':
      '수치는 데이터시트 기재값만 사용했습니다. 열 제목을 누르면 정렬되고, 줄표는 데이터시트에 해당 값이 없음을 뜻합니다.',
    'cmp.sortBy': '{col} 기준 정렬',
    'cmp.a11y': '모델 비교표입니다. 옆으로 밀면 나머지 열이 보입니다.',
    'cmp.swipe': '옆으로 밀면 나머지 열이 보입니다.',
    'cmp.open': '{model} 페이지 열기',
    'cmp.filter': '보호 등급으로 추리기',
    'cmp.all': '모든 모델',
    'cmp.none': '이 보호 등급에 해당하는 모델이 없습니다.',
  },
  vi: {
    'cmp.eyebrow': 'So sánh model',
    'cmp.title': 'Toàn bộ model trong một bảng',
    'cmp.note':
      'Chỉ dùng số liệu trên datasheet. Chọn tiêu đề cột để sắp xếp; dấu gạch ngang nghĩa là datasheet không nêu giá trị đó.',
    'cmp.sortBy': 'Sắp xếp theo {col}',
    'cmp.a11y': 'Bảng so sánh model. Vuốt ngang để xem các cột còn lại.',
    'cmp.swipe': 'Vuốt ngang để xem các cột còn lại.',
    'cmp.open': 'Mở trang {model}',
    'cmp.filter': 'Lọc theo cấp bảo vệ',
    'cmp.all': 'Tất cả mẫu',
    'cmp.none': 'Không có mẫu nào đạt cấp bảo vệ này.',
  },
  th: {
    'cmp.eyebrow': 'เปรียบเทียบรุ่น',
    'cmp.title': 'ทุกรุ่นในตารางเดียว',
    'cmp.note':
      'ใช้เฉพาะค่าจากดาต้าชีต เลือกหัวคอลัมน์เพื่อเรียงลำดับ เครื่องหมายขีดหมายถึงดาต้าชีตไม่ได้ระบุค่านั้น',
    'cmp.sortBy': 'เรียงตาม {col}',
    'cmp.a11y': 'ตารางเปรียบเทียบรุ่น เลื่อนไปด้านข้างเพื่อดูคอลัมน์ที่เหลือ',
    'cmp.swipe': 'เลื่อนไปด้านข้างเพื่อดูคอลัมน์ที่เหลือ',
    'cmp.open': 'เปิดหน้ารุ่น {model}',
    'cmp.filter': 'กรองตามระดับการกันน้ำกันฝุ่น',
    'cmp.all': 'ทุกรุ่น',
    'cmp.none': 'ไม่มีรุ่นใดมีระดับการกันน้ำกันฝุ่นนี้',
  },
  id: {
    'cmp.eyebrow': 'Perbandingan model',
    'cmp.title': 'Semua model dalam satu tabel',
    'cmp.note':
      'Hanya angka dari datasheet. Klik judul kolom untuk mengurutkan; tanda hubung berarti datasheet tidak mencantumkan nilai itu.',
    'cmp.sortBy': 'Urutkan menurut {col}',
    'cmp.a11y': 'Tabel perbandingan model. Geser ke samping untuk melihat kolom lainnya.',
    'cmp.swipe': 'Geser ke samping untuk kolom lainnya.',
    'cmp.open': 'Buka halaman {model}',
    'cmp.filter': 'Saring menurut kelas IP',
    'cmp.all': 'Semua model',
    'cmp.none': 'Tidak ada model dengan kelas IP ini.',
  },
  ms: {
    'cmp.eyebrow': 'Perbandingan model',
    'cmp.title': 'Semua model dalam satu jadual',
    'cmp.note':
      'Hanya nilai daripada helaian data. Klik tajuk lajur untuk menyusun; tanda sempang bermaksud helaian data tidak menyatakan nilai itu.',
    'cmp.sortBy': 'Susun mengikut {col}',
    'cmp.a11y': 'Jadual perbandingan model. Leret ke sisi untuk melihat lajur selebihnya.',
    'cmp.swipe': 'Leret ke sisi untuk lajur selebihnya.',
    'cmp.open': 'Buka halaman {model}',
    'cmp.filter': 'Tapis mengikut tahap perlindungan',
    'cmp.all': 'Semua model',
    'cmp.none': 'Tiada model dengan tahap perlindungan ini.',
  },
  hi: {
    'cmp.eyebrow': 'मॉडल तुलना',
    'cmp.title': 'सभी मॉडल एक ही तालिका में',
    'cmp.note':
      'केवल डेटाशीट में दिए मान। किसी भी कॉलम के शीर्षक से क्रम बदलें; डैश का अर्थ है कि डेटाशीट में वह मान नहीं दिया गया।',
    'cmp.sortBy': '{col} के अनुसार क्रमबद्ध करें',
    'cmp.a11y': 'मॉडल तुलना तालिका। बाकी कॉलम देखने के लिए बगल में स्क्रॉल करें।',
    'cmp.swipe': 'बाकी कॉलम देखने के लिए बगल में स्क्रॉल करें।',
    'cmp.open': '{model} का पेज खोलें',
    'cmp.filter': 'IP रेटिंग के अनुसार फ़िल्टर करें',
    'cmp.all': 'सभी मॉडल',
    'cmp.none': 'इस IP रेटिंग वाला कोई मॉडल नहीं है।',
  },
  zh: {
    'cmp.eyebrow': '型号对比',
    'cmp.title': '全系型号同表比较',
    'cmp.note': '只列规格书原有数值。点选列标题可排序，短横线表示规格书未标注该项。',
    'cmp.sortBy': '按{col}排序',
    'cmp.a11y': '型号对比表，可左右滑动查看其余列。',
    'cmp.swipe': '左右滑动查看其余列。',
    'cmp.open': '打开 {model} 页面',
    'cmp.filter': '按防护等级筛选',
    'cmp.all': '全部型号',
    'cmp.none': '没有这个防护等级的型号。',
  },
  'zh-TW': {
    'cmp.eyebrow': '型號對比',
    'cmp.title': '全系列型號同表比較',
    'cmp.note': '只列規格書原有數值。點選欄標題可排序，短橫線表示規格書未標註該項。',
    'cmp.sortBy': '依{col}排序',
    'cmp.a11y': '型號對比表，可左右滑動查看其餘欄位。',
    'cmp.swipe': '左右滑動查看其餘欄位。',
    'cmp.open': '開啟 {model} 頁面',
    'cmp.filter': '依防護等級篩選',
    'cmp.all': '全部型號',
    'cmp.none': '沒有這個防護等級的型號。',
  },
};

export function ct(lang: Lang, key: string): string {
  const dict = CMP_UI[lang] ?? CMP_UI.en;
  return dict[key] ?? CMP_UI.en[key] ?? '';
}

export function ctt(lang: Lang, key: string, vars: Record<string, string | number>): string {
  return ct(lang, key).replace(/\{(\w+)\}/g, (_, k: string) =>
    vars[k] === undefined ? `{${k}}` : String(vars[k])
  );
}
