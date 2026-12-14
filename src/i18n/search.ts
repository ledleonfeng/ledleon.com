import { withTW } from './tw';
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
  zh: {
    'search.eyebrow': '搜索',
    'search.title': '查找型号、系列或应用场景',
    'search.lead': '索引覆盖全部型号页、系列页与应用页，包含防护等级、功率、发光角度等规格书数值。',
    'search.aria': '站内搜索',
    'search.placeholder': 'TH-A4514、灯箱灯条、IP68、发光字……',
    'search.submit': '搜索',
    'search.loading': '搜索中…',
    'search.count': '“{q}” 有 {n} 条结果',
    'search.one': '“{q}” 有 1 条结果',
    'search.empty': '没有匹配“{q}”的结果。可以试型号（TH-A4514）、系列名，或“发光字”这类应用场景。',
    'search.hint': '从型号、系列，或你要做的标识类型开始。结果直接跳到带参数的那一页。',
    'search.nojs': '搜索需要启用 JavaScript。每个系列也可以从产品菜单进入。',
  },
  ar: {
    'search.eyebrow': 'بحث',
    'search.title': 'ابحث عن موديل أو سلسلة أو تطبيق',
    'search.lead': 'يغطي الفهرس كل صفحات الموديلات والسلاسل والتطبيقات، بما فيها قيم صحائف البيانات مثل درجة الحماية والقدرة وزاوية الشعاع.',
    'search.aria': 'البحث في الموقع',
    'search.placeholder': 'TH-A4514، قضبان الصناديق المضيئة، IP68، حروف مضيئة…',
    'search.submit': 'بحث',
    'search.loading': 'جارٍ البحث…',
    'search.count': '{n} نتيجة عن «{q}»',
    'search.one': 'نتيجة واحدة عن «{q}»',
    'search.empty': 'لا نتائج لـ «{q}». جرّب رقم موديل (TH-A4514) أو اسم سلسلة أو تطبيقًا مثل «حروف مضيئة».',
    'search.hint': 'ابدأ برقم قطعة أو سلسلة أو نوع اللوحة التي تنفّذها. تنتقل النتائج مباشرة إلى الصفحة التي تحمل الأرقام.',
    'search.nojs': 'البحث يحتاج JavaScript. ويمكن الوصول إلى كل سلسلة من قائمة المنتجات.',
  },
  ru: {
    'search.eyebrow': 'Поиск',
    'search.title': 'Найдите модель, серию или применение',
    'search.lead': 'Индекс охватывает все страницы моделей, серий и применений, включая значения из спецификаций: степень защиты, мощность, угол луча.',
    'search.aria': 'Поиск по сайту',
    'search.placeholder': 'TH-A4514, линейки для световых коробов, IP68, объёмные буквы…',
    'search.submit': 'Найти',
    'search.loading': 'Поиск…',
    'search.count': '{n} результатов по запросу «{q}»',
    'search.one': '1 результат по запросу «{q}»',
    'search.empty': 'По запросу «{q}» ничего не найдено. Попробуйте номер модели (TH-A4514), название серии или тип вывески.',
    'search.hint': 'Начните с артикула, серии или типа вывески. Результаты ведут прямо на страницу с цифрами.',
    'search.nojs': 'Для поиска нужен JavaScript. Любую серию можно открыть из меню продукции.',
  },
  fr: {
    'search.eyebrow': 'Recherche',
    'search.title': 'Trouver un modèle, une série ou une application',
    'search.lead': 'L’index couvre toutes les pages modèle, série et application, y compris les valeurs des fiches techniques : indice de protection, puissance, angle de faisceau.',
    'search.aria': 'Rechercher sur le site',
    'search.placeholder': 'TH-A4514, barres pour caissons lumineux, IP68, lettres découpées…',
    'search.submit': 'Rechercher',
    'search.loading': 'Recherche…',
    'search.count': '{n} résultats pour « {q} »',
    'search.one': '1 résultat pour « {q} »',
    'search.empty': 'Aucun résultat pour « {q} ». Essayez une référence (TH-A4514), une série ou une application comme « lettres découpées ».',
    'search.hint': 'Commencez par une référence, une série ou le type d’enseigne. Les résultats mènent directement à la page avec les valeurs.',
    'search.nojs': 'La recherche nécessite JavaScript. Chaque série reste accessible depuis le menu Produits.',
  },
  ja: {
    'search.eyebrow': '検索',
    'search.title': '型式・シリーズ・用途から探す',
    'search.lead': '型式ページ、シリーズページ、用途ページをすべて対象に、保護等級・電力・配光角などの仕様値も検索できます。',
    'search.aria': 'サイト内検索',
    'search.placeholder': 'TH-A4514、灯箱用バー、IP68、チャンネルレター…',
    'search.submit': '検索',
    'search.loading': '検索中…',
    'search.count': '「{q}」の結果 {n} 件',
    'search.one': '「{q}」の結果 1 件',
    'search.empty': '「{q}」に一致する結果はありません。型式（TH-A4514）、シリーズ名、「チャンネルレター」などの用途でお試しください。',
    'search.hint': '型式、シリーズ、または制作するサインの種類から始めてください。結果は数値の掲載ページへ直接移動します。',
    'search.nojs': '検索には JavaScript が必要です。各シリーズは製品メニューからも開けます。',
  },
  ko: {
    'search.eyebrow': '검색',
    'search.title': '모델, 시리즈, 적용 분야 찾기',
    'search.lead': '모든 모델·시리즈·적용 분야 페이지를 대상으로 하며, 보호 등급·전력·배광각 같은 데이터시트 값도 검색됩니다.',
    'search.aria': '사이트 검색',
    'search.placeholder': 'TH-A4514, 라이트박스 바, IP68, 채널 레터…',
    'search.submit': '검색',
    'search.loading': '검색 중…',
    'search.count': '“{q}” 결과 {n}건',
    'search.one': '“{q}” 결과 1건',
    'search.empty': '“{q}”에 대한 결과가 없습니다. 모델명(TH-A4514), 시리즈명, 또는 “채널 레터” 같은 적용 분야로 시도해 보세요.',
    'search.hint': '모델명, 시리즈, 또는 제작할 사인 종류로 시작하세요. 결과는 수치가 있는 페이지로 바로 연결됩니다.',
    'search.nojs': '검색에는 JavaScript가 필요합니다. 각 시리즈는 제품 메뉴에서도 열 수 있습니다.',
  },
  /* Portuguese (pt-BR). */
  pt: {
    'search.eyebrow': 'Busca',
    'search.title': 'Encontre um modelo, uma série ou uma aplicação',
    'search.lead': 'O índice cobre todas as páginas de modelo, de série e de aplicação, inclusive valores de ficha técnica como grau de proteção, potência e ângulo de feixe.',
    'search.aria': 'Buscar no site',
    'search.placeholder': 'TH-A4514, barras para caixa de luz, IP68, letras caixa…',
    'search.submit': 'Buscar',
    'search.loading': 'Buscando…',
    'search.count': '{n} resultados para “{q}”',
    'search.one': '1 resultado para “{q}”',
    'search.empty': 'Nada corresponde a “{q}”. Tente um código de modelo (TH-A4514), o nome de uma série ou uma aplicação como “letras caixa”.',
    'search.hint': 'Comece pelo código do modelo, pela série ou pelo tipo de letreiro que você vai montar. Os resultados levam direto à página com os números.',
    'search.nojs': 'A busca precisa de JavaScript. Cada série também está no menu Produtos.',
  },

  it: {
    'search.eyebrow': 'Ricerca',
    'search.title': 'Trovate un modello, una serie o un’applicazione',
    'search.lead': 'L’indice copre ogni pagina modello, serie e applicazione, compresi i valori di scheda tecnica come grado IP, potenza e angolo di fascio.',
    'search.aria': 'Cerca nel sito',
    'search.placeholder': 'TH-A4514, barre per cassoni, IP68, lettere scatolate…',
    'search.submit': 'Cerca',
    'search.loading': 'Ricerca in corso…',
    'search.count': '{n} risultati per «{q}»',
    'search.one': '1 risultato per «{q}»',
    'search.empty': 'Nessun risultato per «{q}». Provate un codice modello (TH-A4514), il nome di una serie o un’applicazione come «lettere scatolate».',
    'search.hint': 'Partite da un codice, da una serie o dal tipo di insegna che state costruendo. I risultati portano dritti alla pagina con i numeri.',
    'search.nojs': 'La ricerca richiede JavaScript. Ogni serie resta raggiungibile dal menu Prodotti.',
  },
  vi: {
    'search.eyebrow': 'Tìm kiếm',
    'search.title': 'Tìm một mã hàng, một dòng sản phẩm hoặc một ứng dụng',
    'search.lead': 'Chỉ mục phủ toàn bộ trang mã hàng, trang dòng sản phẩm và trang ứng dụng, kể cả các giá trị trong bảng thông số như cấp bảo vệ, công suất và góc chiếu.',
    'search.aria': 'Tìm trong trang',
    'search.placeholder': 'TH-A4514, thanh hộp đèn, IP68, chữ nổi…',
    'search.submit': 'Tìm',
    'search.loading': 'Đang tìm…',
    'search.count': '{n} kết quả cho “{q}”',
    'search.one': '1 kết quả cho “{q}”',
    'search.empty': 'Không có kết quả cho “{q}”. Thử mã hàng (TH-A4514), tên dòng sản phẩm, hoặc ứng dụng như “chữ nổi”.',
    'search.hint': 'Bắt đầu bằng mã hàng, tên dòng hoặc kiểu biển bạn đang làm. Kết quả dẫn thẳng tới trang có số liệu.',
    'search.nojs': 'Tìm kiếm cần JavaScript. Mọi dòng sản phẩm vẫn vào được từ menu Sản phẩm.',
  },
  id: {
    'search.eyebrow': 'Pencarian',
    'search.title': 'Cari model, seri, atau aplikasi',
    'search.lead': 'Indeks mencakup seluruh halaman model, seri, dan aplikasi, termasuk nilai lembar data seperti kelas IP, daya, dan sudut sinar.',
    'search.aria': 'Cari di situs',
    'search.placeholder': 'TH-A4514, bar untuk light box, IP68, huruf timbul…',
    'search.submit': 'Cari',
    'search.loading': 'Mencari…',
    'search.count': '{n} hasil untuk “{q}”',
    'search.one': '1 hasil untuk “{q}”',
    'search.empty': 'Tidak ada yang cocok dengan “{q}”. Coba nomor model (TH-A4514), nama seri, atau aplikasi seperti “huruf timbul”.',
    'search.hint': 'Mulai dari nomor model, nama seri, atau jenis papan yang sedang Anda buat. Hasilnya langsung menuju halaman yang memuat angkanya.',
    'search.nojs': 'Pencarian memerlukan JavaScript. Setiap seri juga bisa dibuka dari menu Produk.',
  },  th: {
    'search.eyebrow': 'ค้นหา',
    'search.title': 'ค้นหารุ่น ซีรีส์ หรือการใช้งาน',
    'search.lead': 'ดัชนีครอบคลุมหน้าของรุ่น ซีรีส์ และการใช้งานทั้งหมด รวมถึงค่าต่าง ๆ ในเอกสารข้อมูล เช่น ระดับ IP กำลังไฟ และมุมแสง',
    'search.aria': 'ค้นหาในเว็บไซต์',
    'search.placeholder': 'TH-A4514, บาร์ไลต์บ็อกซ์, IP68, ตัวอักษรนูน…',
    'search.submit': 'ค้นหา',
    'search.loading': 'กำลังค้นหา…',
    'search.count': '{n} ผลลัพธ์สำหรับ “{q}”',
    'search.one': '1 ผลลัพธ์สำหรับ “{q}”',
    'search.empty': 'ไม่พบสิ่งใดที่ตรงกับ “{q}” ลองใส่รหัสรุ่น (TH-A4514) ชื่อซีรีส์ หรือประเภทงานป้าย เช่น “ตัวอักษรนูน”',
    'search.hint': 'เริ่มจากรหัสรุ่น ชื่อซีรีส์ หรือประเภทป้ายที่คุณกำลังทำ ผลลัพธ์จะพาไปยังหน้าที่มีตัวเลขเหล่านั้นโดยตรง',
    'search.nojs': 'การค้นหาต้องใช้ JavaScript ทุกซีรีส์ยังเปิดได้จากเมนูสินค้า',
  },

};
searchUi.tr = {
  'search.eyebrow': 'Arama',
  'search.title': 'Bir model, bir seri ya da bir uygulama bulun',
  'search.lead': 'Dizin bütün model, seri ve uygulama sayfalarını kapsar; IP sınıfı, güç ve hüzme açısı gibi veri sayfası değerleri dahil.',
  'search.aria': 'Sitede ara',
  'search.placeholder': 'TH-A4514, ışıklı kutu barları, IP68, kanal harf…',
  'search.submit': 'Ara',
  'search.loading': 'Aranıyor…',
  'search.count': '“{q}” için {n} sonuç',
  'search.one': '“{q}” için 1 sonuç',
  'search.empty': '“{q}” ile eşleşen bir şey yok. Bir model numarası (TH-A4514), seri adı ya da “kanal harf” gibi bir uygulama deneyin.',
  'search.hint': 'Parça numarasıyla, seriyle ya da kurduğunuz tabela tipiyle başlayın. Sonuçlar doğrudan rakamların olduğu sayfaya gider.',
  'search.nojs': 'Arama JavaScript ister. Bütün serilere Ürünler menüsünden de ulaşabilirsiniz.',
};
withTW(searchUi);

export const sq = (lang: Lang, key: string): string => searchUi[lang]?.[key] ?? searchUi.en[key] ?? key;

/* Hindi wave — search page and header placeholder. */
const HI_SEARCH: Record<string, string> = {
  'search.eyebrow': 'खोज',
  'search.title': 'मॉडल, सीरीज़ या उपयोग खोजें',
  'search.lead': 'इंडेक्स में हर मॉडल पेज, सीरीज़ पेज और एप्लिकेशन पेज है, साथ में IP रेटिंग, पावर और बीम एंगल जैसे डेटाशीट मान भी।',
  'search.aria': 'साइट में खोजें',
  'search.placeholder': 'TH-A4514, लाइट बॉक्स बार, IP68, चैनल लेटर…',
  'search.submit': 'खोजें',
  'search.loading': 'खोजा जा रहा है…',
  'search.count': '“{q}” के लिए {n} नतीजे',
  'search.one': '“{q}” के लिए 1 नतीजा',
  'search.empty': '“{q}” से कुछ नहीं मिला। मॉडल नंबर (TH-A4514), सीरीज़ का नाम, या “channel letters” जैसा उपयोग आज़माएं।',
  'search.hint': 'पार्ट नंबर, सीरीज़ या जिस तरह का साइन बना रहे हैं उससे शुरू करें। नतीजे सीधे आंकड़ों वाले पेज पर ले जाते हैं।',
  'search.nojs': 'खोज के लिए JavaScript चाहिए। हर सीरीज़ उत्पाद मेन्यू से भी खुलती है।',
};
searchUi.hi = { ...(searchUi.hi ?? {}), ...HI_SEARCH };

/* Malay — the search page is reached from the header icon on every page, so this
   block also removes the last English chrome strings from ms market and tool pages. */
const MS_SEARCH: Record<string, string> = {
  'search.eyebrow': 'Carian',
  'search.title': 'Cari model, siri atau aplikasi',
  'search.lead':
    'Indeks meliputi setiap halaman model, siri dan aplikasi, termasuk nilai helaian data seperti kelas IP, kuasa dan sudut pancaran.',
  'search.aria': 'Cari di laman ini',
  'search.placeholder': 'TH-A4514, bar kotak cahaya, IP68, huruf kanal…',
  'search.submit': 'Cari',
  'search.loading': 'Mencari…',
  'search.count': '{n} hasil untuk “{q}”',
  'search.one': '1 hasil untuk “{q}”',
  'search.empty':
    'Tiada yang sepadan dengan “{q}”. Cuba nombor model (TH-A4514), nama siri, atau aplikasi seperti “huruf kanal”.',
  'search.hint':
    'Mulakan dengan nombor bahagian, satu siri, atau jenis papan tanda yang anda bina. Hasilnya terus ke halaman yang membawa angka itu.',
  'search.nojs': 'Carian memerlukan JavaScript. Setiap siri juga boleh dicapai dari menu Produk.',
};
searchUi.ms = MS_SEARCH;

const NL_SEARCH: Record<string, string> = {
  'search.eyebrow': 'Zoeken',
  'search.title': 'Vind een model, een serie of een toepassing',
  'search.lead': 'De index dekt elke modelpagina, seriepagina en toepassingspagina, inclusief datasheetwaarden zoals IP-classificatie, vermogen en bundelhoek.',
  'search.aria': 'Zoek op de site',
  'search.placeholder': 'TH-A4514, lichtbakbalken, IP68, doosletters…',
  'search.submit': 'Zoeken',
  'search.loading': 'Zoeken…',
  'search.count': '{n} resultaten voor “{q}”',
  'search.one': '1 resultaat voor “{q}”',
  'search.empty':
    'Niets gevonden voor “{q}”. Probeer een modelnummer (TH-A4514), een serienaam of een toepassing zoals “doosletters”.',
  'search.hint':
    'Begin met een artikelnummer, een serie of het type reclame dat u bouwt. De resultaten linken direct naar de pagina met de cijfers.',
  'search.nojs': 'Zoeken vereist JavaScript. Elke serie is ook bereikbaar via het menu Producten.',
};
searchUi.nl = NL_SEARCH;

/* PL_WAVE */
const PL_SEARCH: Dict = {
  'search.eyebrow': 'Szukaj',
  'search.title': 'Znajdź model, serię lub zastosowanie',
  'search.lead': 'Indeks obejmuje wszystkie strony modeli, serii i zastosowań, wraz z danymi z kart katalogowych, takimi jak szczelność IP, moc i kąt świecenia.',
  'search.aria': 'Szukaj w serwisie',
  'search.placeholder': 'TH-A4514, listwy do kasetonów, IP68, litery przestrzenne…',
  'search.submit': 'Szukaj',
  'search.loading': 'Szukam…',
  'search.count': '{n} wyników dla „{q}”',
  'search.one': '1 wynik dla „{q}”',
  'search.empty': 'Brak wyników dla „{q}”. Spróbuj numeru modelu (TH-A4514), nazwy serii albo zastosowania, np. „litery przestrzenne”.',
  'search.hint': 'Zacznij od numeru katalogowego, serii albo typu szyldu, który budujesz. Wyniki prowadzą prosto na stronę z danymi.',
  'search.nojs': 'Wyszukiwanie wymaga JavaScriptu. Każdą serię znajdziesz też w menu Produkty.',
};
searchUi.pl = { ...(searchUi.pl ?? {}), ...PL_SEARCH };

/* CS_WAVE */
const CS_SEARCH: Record<string, string> = {
  "search.eyebrow": "Hledání",
  "search.title": "Najděte model, řadu nebo aplikaci",
  "search.lead": "Index pokrývá všechny stránky modelů, řad i aplikací, včetně hodnot z datových listů, jako je krytí IP, příkon a vyzařovací úhel.",
  "search.aria": "Hledat na webu",
  "search.placeholder": "TH-A4514, lišty do světelných skříní, IP68, prostorová písma…",
  "search.submit": "Hledat",
  "search.loading": "Hledám…",
  "search.count": "{n} výsledků pro „{q}“",
  "search.one": "1 výsledek pro „{q}“",
  "search.empty": "Nic neodpovídá „{q}“. Zkuste označení modelu (TH-A4514), název řady nebo aplikaci, například „prostorová písma“.",
  "search.hint": "Začněte kódem modelu, řadou nebo typem reklamy, kterou stavíte. Výsledky vedou přímo na stránku s údaji.",
  "search.nojs": "Hledání potřebuje JavaScript. Každá řada je dostupná i z menu Produkty.",
};
searchUi.cs = { ...(searchUi.cs ?? {}), ...CS_SEARCH };

/* RO_WAVE */
const RO_SEARCHV: Record<string, string> = {
  "search.eyebrow": "Căutare",
  "search.title": "Găsește un model, o serie sau o aplicație",
  "search.lead": "Indexul acoperă fiecare pagină de model, de serie și de aplicație, inclusiv valori din fișa tehnică precum gradul IP, puterea și unghiul.",
  "search.aria": "Caută pe site",
  "search.placeholder": "TH-A4514, bare pentru casete luminoase, IP68, litere volumetrice…",
  "search.submit": "Caută",
  "search.loading": "Se caută…",
  "search.count": "{n} rezultate pentru „{q}”",
  "search.one": "1 rezultat pentru „{q}”",
  "search.empty": "Nimic nu s-a potrivit cu „{q}”. Încearcă un cod de model (TH-A4514), numele unei serii sau o aplicație precum „litere volumetrice”.",
  "search.hint": "Începe cu un cod de piesă, o serie sau tipul de reclamă pe care îl construiești. Rezultatele duc direct la pagina cu cifrele.",
  "search.nojs": "Căutarea are nevoie de JavaScript. Fiecare serie este accesibilă și din meniul Produse.",
};
searchUi.ro = { ...(searchUi.ro ?? {}), ...RO_SEARCHV };

/* HE_WAVE */
const HE_SEARCH: Record<string, string> = {
  "search.eyebrow": "חיפוש",
  "search.title": "מצאו דגם, סדרה או יישום",
  "search.lead": "האינדקס מכסה כל עמוד דגם, עמוד סדרה ועמוד יישום, כולל נתוני גיליון כמו דרגת IP, הספק וזווית אלומה.",
  "search.aria": "חיפוש באתר",
  "search.placeholder": "TH-A4514, פסים לתיבות אור, IP68, אותיות תלת־ממד…",
  "search.submit": "חיפוש",
  "search.loading": "מחפש…",
  "search.count": "{n} תוצאות עבור „{q}”",
  "search.one": "תוצאה אחת עבור „{q}”",
  "search.empty": "לא נמצאה התאמה ל„{q}”. נסו מספר דגם (TH-A4514), שם סדרה, או יישום כמו „אותיות תלת־ממד”.",
  "search.hint": "התחילו ממספר דגם, מסדרה או מסוג השלט שאתם בונים. התוצאות מובילות ישר לעמוד עם הנתונים.",
  "search.nojs": "החיפוש דורש JavaScript. כל הסדרות זמינות גם מתפריט המוצרים.",
};
searchUi.he = { ...(searchUi.he ?? {}), ...HE_SEARCH };

/* EL_WAVE_SEARCH */
const EL_SEARCH: Record<string, string> = {
  "search.eyebrow": "Αναζήτηση",
  "search.title": "Βρείτε μοντέλο, σειρά ή εφαρμογή",
  "search.lead": "Ο κατάλογος καλύπτει κάθε σελίδα μοντέλου, σειράς και εφαρμογής, μαζί με τιμές φύλλου δεδομένων όπως βαθμός IP, ισχύς και γωνία δέσμης.",
  "search.aria": "Αναζήτηση στον ιστότοπο",
  "search.placeholder": "TH-A4514, μπάρες κουτιού φωτός, IP68, φωτεινά γράμματα…",
  "search.submit": "Αναζήτηση",
  "search.loading": "Αναζήτηση…",
  "search.count": "{n} αποτελέσματα για «{q}»",
  "search.one": "1 αποτέλεσμα για «{q}»",
  "search.empty": "Κανένα αποτέλεσμα για «{q}». Δοκιμάστε κωδικό μοντέλου (TH-A4514), όνομα σειράς ή εφαρμογή όπως «φωτεινά γράμματα».",
  "search.hint": "Ξεκινήστε με κωδικό, σειρά ή τον τύπο πινακίδας που κατασκευάζετε. Τα αποτελέσματα οδηγούν απευθείας στη σελίδα με τα νούμερα.",
  "search.nojs": "Η αναζήτηση χρειάζεται JavaScript. Κάθε σειρά είναι επίσης προσβάσιμη από το μενού Προϊόντα.",
};
searchUi.el = { ...(searchUi.el ?? {}), ...EL_SEARCH };

/* When the index cannot load — offline, a blocked CDN, a stale cache — the page has to
   say so in its own language instead of dropping an English sentence into a Greek or
   Japanese page. One short sentence, written per language rather than translated. */
const SEARCH_ERR: Record<Lang, string> = {
  en: 'The search index did not load. Check your connection and try again, or browse the products index.',
  zh: '搜索索引未能加载。请检查网络后重试，或直接浏览产品总览。',
  'zh-TW': '搜尋索引未能載入。請檢查網路後重試，或直接瀏覽產品總覽。',
  ar: 'لم يتم تحميل فهرس البحث. تحقّق من الاتصال وأعد المحاولة، أو تصفّح فهرس المنتجات.',
  es: 'No se pudo cargar el índice de búsqueda. Compruebe la conexión e inténtelo de nuevo, o consulte el índice de productos.',
  pt: 'Não foi possível carregar o índice de pesquisa. Verifique a ligação e tente novamente, ou consulte o índice de produtos.',
  fr: 'L’index de recherche n’a pas pu être chargé. Vérifiez votre connexion et réessayez, ou parcourez l’index des produits.',
  de: 'Der Suchindex wurde nicht geladen. Prüfen Sie die Verbindung und versuchen Sie es erneut, oder sehen Sie sich die Produktübersicht an.',
  it: 'Impossibile caricare l’indice di ricerca. Controlla la connessione e riprova, oppure sfoglia l’indice prodotti.',
  ru: 'Индекс поиска не загрузился. Проверьте соединение и повторите попытку либо откройте каталог продукции.',
  ja: '検索インデックスを読み込めませんでした。通信状況を確認して再試行するか、製品一覧をご覧ください。',
  ko: '검색 색인을 불러오지 못했습니다. 연결을 확인한 뒤 다시 시도하거나 제품 목록을 이용해 주세요.',
  vi: 'Không tải được chỉ mục tìm kiếm. Vui lòng kiểm tra kết nối và thử lại, hoặc xem danh mục sản phẩm.',
  id: 'Indeks pencarian gagal dimuat. Periksa koneksi lalu coba lagi, atau buka daftar produk.',
  th: 'โหลดดัชนีค้นหาไม่สำเร็จ ตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง หรือเปิดหน้าสินค้าทั้งหมด',
  pl: 'Nie udało się wczytać indeksu wyszukiwania. Sprawdź połączenie i spróbuj ponownie albo przejrzyj listę produktów.',
  nl: 'De zoekindex is niet geladen. Controleer uw verbinding en probeer het opnieuw, of bekijk het productoverzicht.',
  tr: 'Arama dizini yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin ya da ürün listesine göz atın.',
  cs: 'Index vyhledávání se nepodařilo načíst. Zkontrolujte připojení a zkuste to znovu, nebo si projděte přehled produktů.',
  ro: 'Indexul de căutare nu s-a încărcat. Verificați conexiunea și încercați din nou sau răsfoiți lista de produse.',
  he: 'אינדקס החיפוש לא נטען. בדקו את החיבור ונסו שוב, או עיינו ברשימת המוצרים.',
  el: 'Το ευρετήριο αναζήτησης δεν φορτώθηκε. Ελέγξτε τη σύνδεση και δοκιμάστε ξανά ή δείτε τον κατάλογο προϊόντων.',
  hi: 'खोज सूची लोड नहीं हो सकी। कनेक्शन जाँचकर फिर कोशिश करें, या उत्पाद सूची देखें।',
  ms: 'Indeks carian gagal dimuatkan. Semak sambungan dan cuba lagi, atau layari senarai produk.',
};

(Object.keys(SEARCH_ERR) as Lang[]).forEach((l) => {
  searchUi[l] = { ...(searchUi[l] ?? {}), 'search.error': SEARCH_ERR[l] };
});

/* The list is capped at twelve, but the index usually holds far more: "module" matches
   over a hundred pages. Saying "12 results" when a hundred exist is a quiet lie, so when
   the cap bites the page states both numbers. Only English needs no number agreement
   juggling; the others are phrased around it ("showing the first N of T"). */
const SEARCH_SHOWN: Record<Lang, string> = {
  en: 'Showing the first {n} of {total} matches',
  zh: '共 {total} 条结果，先显示前 {n} 条',
  'zh-TW': '共 {total} 筆結果，先顯示前 {n} 筆',
  ar: 'عرض أول {n} من {total} نتيجة',
  es: 'Se muestran los primeros {n} de {total} resultados',
  pt: 'A mostrar os primeiros {n} de {total} resultados',
  fr: 'Les {n} premiers résultats sur {total} sont affichés',
  de: 'Die ersten {n} von {total} Treffern werden angezeigt',
  it: 'Mostrati i primi {n} di {total} risultati',
  ru: 'Показаны первые {n} из {total} результатов',
  ja: '全 {total} 件のうち、先頭 {n} 件を表示しています',
  ko: '전체 {total}건 중 {n}건을 표시합니다',
  vi: 'Đang hiển thị {n} trên {total} kết quả',
  id: 'Menampilkan {n} dari {total} hasil',
  th: 'แสดง {n} รายการแรกจากทั้งหมด {total} รายการ',
  pl: 'Pokazano pierwsze {n} z {total} wyników',
  nl: 'De eerste {n} van {total} resultaten worden getoond',
  tr: '{total} sonuçtan ilk {n} tanesi gösteriliyor',
  cs: 'Zobrazeno prvních {n} z {total} výsledků',
  ro: 'Se afișează primele {n} din {total} rezultate',
  he: 'מוצגים {n} מתוך {total} תוצאות',
  el: 'Εμφανίζονται τα πρώτα {n} από {total} αποτελέσματα',
  hi: 'कुल {total} में से पहले {n} परिणाम दिखाए जा रहे हैं',
  ms: 'Memaparkan {n} daripada {total} hasil',
};

(Object.keys(SEARCH_SHOWN) as Lang[]).forEach((l) => {
  searchUi[l] = { ...(searchUi[l] ?? {}), 'search.shown': SEARCH_SHOWN[l] };
});

/* One more batch, named plainly. The verb is what a reader expects on a results list,
   not a button label invented for the page. */
const SEARCH_MORE: Record<Lang, string> = {
  en: 'Show more results',
  zh: '显示更多结果',
  'zh-TW': '顯示更多結果',
  ja: 'さらに結果を表示',
  ko: '결과 더 보기',
  ar: 'عرض مزيد من النتائج',
  he: 'הצג תוצאות נוספות',
  el: 'Περισσότερα αποτελέσματα',
  es: 'Ver más resultados',
  pt: 'Ver mais resultados',
  fr: 'Afficher plus de résultats',
  de: 'Weitere Ergebnisse anzeigen',
  it: 'Mostra altri risultati',
  nl: 'Meer resultaten tonen',
  pl: 'Pokaż więcej wyników',
  cs: 'Zobrazit další výsledky',
  ro: 'Arată mai multe rezultate',
  ru: 'Показать ещё результаты',
  tr: 'Daha fazla sonuç göster',
  vi: 'Xem thêm kết quả',
  id: 'Tampilkan hasil lainnya',
  ms: 'Tunjukkan hasil lain',
  th: 'ดูผลลัพธ์เพิ่มเติม',
  hi: 'और परिणाम दिखाएँ',
};

(Object.keys(SEARCH_MORE) as Lang[]).forEach((l) => {
  searchUi[l] = { ...(searchUi[l] ?? {}), 'search.more': SEARCH_MORE[l] };
});
