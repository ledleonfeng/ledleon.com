import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDictMap } from './fill';

/* Long-tail qualifiers for the six series pages. The series name is already a product
   noun, so the qualifier after the colon carries the searchable specifics — voltage,
   beam, IP class, form factor — instead of repeating the noun. Keep it under ~35
   characters so the full title stays inside the 60–65 character display window. */

const RAW_SERIES_TAIL: Record<string, Partial<Record<Lang, string>>> = {
  'led-modules': {
    en: '12/24 V, 160° beam, 0.36–4 W',
    zh: '12/24 V，160° 配光，0.36–4 W',
    ar: '12/24 فولت، شعاع 160°، 0.36–4 واط',
    es: '12/24 V, haz 160°, 0,36–4 W',
    ru: '12/24 В, угол 160°, 0,36–4 Вт',
    de: '12/24 V, 160° Abstrahlung, 0,36–4 W',
    fr: '12/24 V, faisceau 160°, 0,36–4 W',
    ja: '12/24V・160° 配光・0.36〜4W',
    ko: '12/24V, 160° 배광, 0.36~4W',
  },
  'light-box-bars': {
    en: 'DC24V, 170° diffused optics',
    zh: 'DC24V，170° 扩散配光',
    ar: '24 فولت ثابت، بصريات منتشرة 170°',
    es: '24 V CC, óptica difusa 170°',
    ru: '24 В DC, оптика 170°',
    de: '24 V DC, 170° Streuoptik',
    fr: '24 V CC, optique 170°',
    ja: '24V 定電圧・170° 拡散配光',
    ko: '24V 정전압, 170° 확산 배광',
  },
  'led-strips': {
    en: 'COB, RGB and neon, IP20–IP67',
    zh: 'COB、RGB 与霓虹，IP20–IP67',
    ar: 'COB وRGB ونيون، IP20–IP67',
    es: 'COB, RGB y neón, IP20–IP67',
    ru: 'COB, RGB и неон, IP20–IP67',
    de: 'COB, RGB und Neon, IP20–IP67',
    fr: 'COB, RGB et néon, IP20–IP67',
    ja: 'COB・RGB・ネオン・IP20〜IP67',
    ko: 'COB·RGB·네온, IP20~IP67',
  },
  'power-supplies': {
    en: 'sealed and box-type, 12/24 V',
    zh: '灌封与箱式，12/24 V',
    ar: 'مغلفة وصندوقية، 12/24 فولت',
    es: 'encapsuladas y de caja, 12/24 V',
    ru: 'герметичные и в корпусе, 12/24 В',
    de: 'vergossen und im Gehäuse, 12/24 V',
    fr: 'moulées et en boîtier, 12/24 V',
    ja: 'モールドとボックス型・12/24V',
    ko: '몰드형·박스형, 12/24V',
  },
  'lenses-accessories': {
    en: 'beam angles, clips and gaskets',
    zh: '配光角度、卡扣与密封圈',
    ar: 'زوايا الشعاع والمشابك والحشوات',
    es: 'ángulos de haz, clips y juntas',
    ru: 'углы линз, клипсы, прокладки',
    de: 'Abstrahlwinkel, Clips, Dichtungen',
    fr: 'angles, clips et joints',
    ja: '配光角・クリップ・ガスケット',
    ko: '배광각·클립·개스킷',
  },
  'custom-oem': {
    en: 'your CCT, housing and label',
    zh: '你的色温、外壳与标签',
    ar: 'CCT وهيكل وملصق خاص بك',
    es: 'tu CCT, carcasa y etiqueta',
    ru: 'свои CCT, корпус и этикетка',
    de: 'eigene CCT, Gehäuse und Label',
    fr: 'votre CCT, boîtier et étiquette',
    ja: '色温度・筐体・ラベルのカスタム',
    ko: '맞춤 CCT·하우징·라벨',
  },
};
withTW(RAW_SERIES_TAIL);

/* Hindi wave — the qualifier after the colon carries voltage, beam and form factor,
   the same shape as the other fourteen languages. */
const HI_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, 160° बीम, 0.36–4 W',
  'light-box-bars': 'DC24V, 170° डिफ्यूज़ ऑप्टिक्स',
  'led-strips': 'COB, RGB और नियॉन, IP20–IP67',
  'power-supplies': 'सील्ड और बॉक्स टाइप, 12/24 V',
  'lenses-accessories': 'बीम एंगल, क्लिप और गैसकेट',
  'custom-oem': 'आपका CCT, हाउसिंग और लेबल',
};
for (const k of Object.keys(HI_SERIES_TAIL)) RAW_SERIES_TAIL[k].hi = HI_SERIES_TAIL[k];

const RAW_HUB_SEO: Record<
  'applications' | 'tools' | 'products',
  Partial<Record<Lang, { title: string; desc: string }>>
> = {
  products: {
    en: {
      title: 'LED Signage Products: Modules, Bars, Strips and Drivers',
      desc: 'Six series made in one factory: 12/24 V injection LED modules, light box bars, strips and neon, waterproof drivers, lenses and custom OEM runs.',
    },
    zh: {
      title: 'LED 标识产品：注塑模组、灯箱灯条、灯带与电源',
      desc: '六大系列同一工厂生产：12/24 V 注塑 LED 模组、灯箱灯条、灯带与霓虹、防水电源、透镜与定制 OEM。',
    },
    ar: {
      title: 'منتجات لافتات LED: وحدات بالحقن وشرائط ومحولات',
      desc: 'ست سلاسل من مصنع واحد: وحدات LED بالحقن 12/24 فولت، شرائط صناديق الإضاءة، شرائط ونيون، محولات مقاومة للماء، عدسات وتصنيع بعلامة خاصة.',
    },
    es: {
      title: 'Productos LED para rótulos: módulos, barras, tiras y fuentes',
      desc: 'Seis series de una sola fábrica: módulos LED inyectados 12/24 V, barras para cajas de luz, tiras y neón, fuentes estancas, lentes y OEM.',
    },
    ru: {
      title: 'LED-продукция для вывесок: модули, бары, ленты, драйверы',
      desc: 'Шесть серий с одного завода: литьевые LED-модули 12/24 В, бары для лайтбоксов, ленты и неон, герметичные драйверы, линзы и OEM.',
    },
    de: {
      title: 'LED-Beschilderung: Module, Leisten, Streifen, Netzteile',
      desc: 'Sechs Serien aus einer Fertigung: Spritzguss-LED-Module 12/24 V, Leisten für Lichtkästen, Streifen und Neon, wasserdichte Netzteile, Linsen und OEM.',
    },
    fr: {
      title: 'Produits LED pour enseignes : modules, barres et rubans',
      desc: 'Six séries d’une seule usine : modules LED injectés 12/24 V, barres pour caissons lumineux, rubans et néon, alimentations étanches, lentilles et OEM.',
    },
    ja: {
      title: 'LED 看板製品：射出モジュール・灯箱バー・テープ・電源',
      desc: '6 シリーズを一貫生産：12/24V 射出 LED モジュール、灯箱バー、テープとネオン、防水電源、レンズ、カスタム OEM。',
    },
    ko: {
      title: 'LED 사인 제품: 사출 모듈·라이트박스 바·스트립·전원',
      desc: '한 공장에서 만드는 6개 시리즈: 12/24V 사출 LED 모듈, 라이트박스 바, 스트립과 네온, 방수 전원, 렌즈, 맞춤 OEM.',
    },
  },
  applications: {
    en: {
      title: 'LED Modules for Light Boxes, Channel Letters and Shop Signs',
      desc: 'Four application guides: which module, pitch and depth for light boxes, channel letters, retail signage and architectural lighting, with the numbers behind each choice.',
    },
    zh: {
      title: '灯箱、发光字与店招用 LED 模组选型',
      desc: '四篇应用指南：灯箱、发光字、零售店招与建筑照明分别用哪款模组、间距与深度怎么定，每个选择的依据数字都写明。',
    },
    ar: {
      title: 'وحدات LED لصناديق الإضاءة والأحرف البارزة ولافتات المحلات',
      desc: 'أربعة أدلة تطبيقية: أي وحدة ومسافة وعمق لصندوق الإضاءة والأحرف البارزة ولافتة المحل والإضاءة المعمارية، مع الأرقام التي تسند كل اختيار.',
    },
    es: {
      title: 'Módulos LED para cajas de luz, letras de canal y rótulos',
      desc: 'Cuatro guías de aplicación: qué módulo, separación y profundidad para cajas de luz, letras de canal, rótulos comerciales e iluminación arquitectónica.',
    },
    ru: {
      title: 'LED-модули для лайтбоксов, объёмных букв и вывесок',
      desc: 'Четыре прикладных руководства: какой модуль, шаг и глубина для лайтбокса, объёмных букв, вывески магазина и архитектурной подсветки.',
    },
    de: {
      title: 'LED-Module für Lichtkasten, Buchstaben und Laden',
      desc: 'Vier Anwendungsleitfäden: welches Modul, welcher Abstand und welche Tiefe für Lichtkasten, Buchstaben, Ladenbeschilderung und Architekturlicht.',
    },
    fr: {
      title: 'Modules LED pour caissons, lettres et enseignes',
      desc: 'Quatre guides d’application : quel module, quel pas et quelle profondeur pour caisson lumineux, lettres boîtiers, enseigne de magasin et éclairage architectural.',
    },
    ja: {
      title: '灯箱・アクリル文字・店舗サイン向け LED モジュール',
      desc: '用途別ガイド 4 本：灯箱、アクリル文字、店舗サイン、建築照明それぞれのモジュール選定、ピッチ、奥行きと、その根拠の数値。',
    },
    ko: {
      title: '라이트박스·채널 레터·매장 사인용 LED 모듈',
      desc: '용도별 가이드 4편: 라이트박스, 채널 레터, 매장 사인, 건축 조명에 맞는 모듈과 피치, 깊이, 그리고 그 근거 수치.',
    },
  },
  tools: {
    en: {
      title: 'LED Calculators: Module Count, Voltage Drop, Driver, Cable',
      desc: 'Four calculators, no sign-up and no email gate: how many modules a sign needs, the voltage drop over a run, driver sizing with derating, and the smallest cable that holds 5%.',
    },
    zh: {
      title: 'LED 计算器：模组数量、压降、电源、线径',
      desc: '四个免注册计算器：一块标识要多少模组、线末压降多少、电源按降额怎么配、5% 压降下最小线径。',
    },
    ar: {
      title: 'حاسبات LED: عدد الوحدات وهبوط الجهد والمحول والكابل',
      desc: 'أربع حاسبات بلا تسجيل: عدد الوحدات في اللافتة، هبوط الجهد على الخط، حجم المحول مع التخفيض، وأصغر مقطع كابل يحقق 5%.',
    },
    es: {
      title: 'Calculadoras LED: módulos, caída de tensión, fuente y cable',
      desc: 'Cuatro calculadoras sin registro: módulos por rótulo, caída de tensión en la línea, fuente con desclasificación y sección mínima para 5%.',
    },
    ru: {
      title: 'Калькуляторы LED: модули, напряжение, драйвер, кабель',
      desc: 'Четыре калькулятора без регистрации: модули на вывеску, падение напряжения на линии, драйвер с дераттингом и минимальное сечение при 5%.',
    },
    de: {
      title: 'LED-Rechner: Modulzahl, Spannungsabfall, Netzteil, Kabel',
      desc: 'Vier Rechner ohne Anmeldung: Module pro Schild, Spannungsabfall auf der Leitung, Netzteil mit Derating und kleinster Querschnitt bei 5 %.',
    },
    fr: {
      title: 'Calculateurs LED : modules, tension, alimentation, câble',
      desc: 'Quatre calculateurs sans inscription : modules par enseigne, chute de tension sur la ligne, alimentation avec déclassement, section minimale à 5 %.',
    },
    ja: {
      title: 'LED 計算ツール：モジュール数・電圧降下・電源・ケーブル',
      desc: '登録不要の計算ツール 4 種：看板あたりのモジュール数、配線の電圧降下、ディレーティング込みの電源容量、5% に収まる最小線径。',
    },
    ko: {
      title: 'LED 계산기: 모듈 수량·전압 강하·전원·케이블',
      desc: '가입 없는 계산기 4종: 사인당 모듈 수, 배선 전압 강하, 디레이팅 반영 전원 용량, 5% 이내 최소 전선 굵기.',
    },
  },
};
withTW(RAW_HUB_SEO);

const HI_HUB_SEO: Record<string, { title: string; desc: string }> = {
  products: {
    title: 'LED साइनेज उत्पाद: मॉड्यूल, बार, स्ट्रिप और ड्राइवर',
    desc: 'एक ही फैक्टरी से छह सीरीज़: 12/24 V इंजेक्शन LED मॉड्यूल, लाइट बॉक्स बार, स्ट्रिप और नियॉन, वॉटरप्रूफ ड्राइवर, लेंस और कस्टम OEM।',
  },
  applications: {
    title: 'लाइट बॉक्स, चैनल लेटर और दुकान के साइन के लिए LED मॉड्यूल',
    desc: 'चार एप्लिकेशन गाइड: लाइट बॉक्स, चैनल लेटर, रिटेल साइनेज और आर्किटेक्चरल लाइटिंग में कौन-सा मॉड्यूल, कितनी पिच और कितनी गहराई — हर चुनाव के पीछे का आंकड़ा लिखा है।',
  },
  tools: {
    title: 'LED कैलकुलेटर: मॉड्यूल संख्या, वोल्टेज ड्रॉप, ड्राइवर, केबल',
    desc: 'चार कैलकुलेटर, बिना साइन-अप और बिना ईमेल: एक साइन में कितने मॉड्यूल लगेंगे, लाइन पर वोल्टेज ड्रॉप कितना होगा, डिरेटिंग के साथ ड्राइवर कितना बड़ा चाहिए, और 5% के अंदर रहने वाला सबसे पतला केबल।',
  },
};
for (const k of Object.keys(HI_HUB_SEO)) {
  (RAW_HUB_SEO as Record<string, Partial<Record<Lang, { title: string; desc: string }>>>)[k].hi = HI_HUB_SEO[k];
}

/* Portuguese (pt-BR) — product family wave. Assigned rather than inlined so the
   tables above stay one row per family and one column per language. */
const PT_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, feixe 160°, 0,36–4 W',
  'light-box-bars': 'DC24V, óptica difusa 170°',
  'led-strips': 'COB, RGB e néon, IP20–IP67',
  'power-supplies': 'encapsuladas e em caixa, 12/24 V',
  'lenses-accessories': 'ângulos de feixe, clipes e juntas',
  'custom-oem': 'sua CCT, carcaça e etiqueta',
};
withTW(PT_SERIES_TAIL);
for (const k of Object.keys(PT_SERIES_TAIL)) RAW_SERIES_TAIL[k].pt = PT_SERIES_TAIL[k];

RAW_HUB_SEO.products.pt = {
  title: 'Produtos LED para letreiros: módulos, barras, fitas e fontes',
  desc: 'Seis séries em uma fábrica: módulos LED injetados 12/24 V, barras para caixa de luz, fitas e néon, fontes à prova de água, lentes e OEM sob medida.',
};

/* Italian — series tails and the three hub titles. */
const IT_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, fascio 160°, 0,36–4 W',
  'light-box-bars': 'DC24V, ottica diffusa 170°',
  'led-strips': 'COB, RGB e neon, IP20–IP67',
  'power-supplies': 'stagne e in scatola, 12/24 V',
  'lenses-accessories': 'angoli di fascio, clip e guarnizioni',
  'custom-oem': 'la vostra CCT, scocca ed etichetta',
};
withTW(IT_SERIES_TAIL);
for (const k of Object.keys(IT_SERIES_TAIL)) RAW_SERIES_TAIL[k].it = IT_SERIES_TAIL[k];

RAW_HUB_SEO.products.it = {
  title: 'Prodotti LED per insegne: moduli, barre, strisce e alimentatori',
  desc: 'Sei serie in un solo stabilimento: moduli LED a iniezione 12/24 V, barre per cassoni luminosi, strisce e neon, alimentatori stagne, lenti e OEM su misura.',
};
RAW_HUB_SEO.applications.it = {
  title: 'Moduli LED per cassoni luminosi, lettere scatolate e insegne',
  desc: 'Quattro guide applicative: quale modulo, passo e profondità per cassoni, lettere scatolate, insegne retail e illuminazione architetturale, con i numeri che sostengono ogni scelta.',
};
RAW_HUB_SEO.tools.it = {
  title: 'Calcolatrici LED: numero moduli, caduta di tensione, alimentatore, cavo',
  desc: 'Quattro calcolatrici, senza registrazione e senza email: quanti moduli serve un’insegna, la caduta di tensione sulla linea, il dimensionamento dell’alimentatore con derating e la sezione minima al 5%.',
};

/* Portuguese hubs that were left in English on the first pt wave. */
RAW_HUB_SEO.applications.pt = {
  title: 'Módulos LED para caixas de luz, letras caixa e letreiros de loja',
  desc: 'Quatro guias de aplicação: qual módulo, passo e profundidade para caixas de luz, letras caixa, comunicação visual de varejo e iluminação arquitetônica, com os números que sustentam cada escolha.',
};
RAW_HUB_SEO.tools.pt = {
  title: 'Calculadoras LED: módulos, queda de tensão, driver e cabo',
  desc: 'Quatro calculadoras, sem cadastro e sem e-mail: quantos módulos um letreiro precisa, a queda de tensão no trecho, o dimensionamento do driver com redução e a seção mínima em 5%.',
};

/* Vietnamese — series tails and the three hub titles. */
const VI_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, góc 160°, 0,36–4 W',
  'light-box-bars': 'DC24V, quang học khuếch tán 170°',
  'led-strips': 'COB, RGB và neon, IP20–IP67',
  'power-supplies': 'đúc kín và dạng hộp, 12/24 V',
  'lenses-accessories': 'góc chiếu, kẹp và gioăng',
  'custom-oem': 'CCT, vỏ và nhãn riêng của bạn',
};
withTW(VI_SERIES_TAIL);
for (const k of Object.keys(VI_SERIES_TAIL)) RAW_SERIES_TAIL[k].vi = VI_SERIES_TAIL[k];

RAW_HUB_SEO.products.vi = {
  title: 'Sản phẩm LED cho biển hiệu: mô-đun, thanh, dây và nguồn',
  desc: 'Sáu dòng sản phẩm từ một xưởng: mô-đun LED đúc 12/24 V, thanh cho hộp đèn, dây và neon, nguồn chống nước, thấu kính và OEM theo yêu cầu.',
};
RAW_HUB_SEO.applications.vi = {
  title: 'Mô-đun LED cho hộp đèn, chữ nổi và biển cửa hàng',
  desc: 'Bốn hướng dẫn ứng dụng: chọn mô-đun nào, bước và độ sâu bao nhiêu cho hộp đèn, chữ nổi, biển bán lẻ và chiếu sáng kiến trúc, kèm con số cho từng lựa chọn.',
};
RAW_HUB_SEO.tools.vi = {
  title: 'Máy tính LED: số mô-đun, sụt áp, nguồn, dây',
  desc: 'Bốn công cụ tính, không cần đăng ký, không chặn email: một biển cần bao nhiêu mô-đun, sụt áp trên đoạn dây, chọn nguồn có giảm tải, và tiết diện dây nhỏ nhất giữ trong 5%.',
};


/* Indonesian — series tails and the three hub titles. */
const ID_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, sudut 160°, 0,36–4 W',
  'light-box-bars': 'DC24V, optik difus 170°',
  'led-strips': 'COB, RGB, dan neon, IP20–IP67',
  'power-supplies': 'cetak injeksi dan tipe kotak, 12/24 V',
  'lenses-accessories': 'sudut sinar, klip, dan gasket',
  'custom-oem': 'CCT, bodi, dan label sendiri',
};
withTW(ID_SERIES_TAIL);
for (const k of Object.keys(ID_SERIES_TAIL)) RAW_SERIES_TAIL[k].id = ID_SERIES_TAIL[k];

RAW_HUB_SEO.products.id = {
  title: 'Produk LED untuk signage: modul, bar, strip, dan catu daya',
  desc: 'Enam seri dari satu pabrik: modul LED injeksi 12/24 V, bar untuk light box, strip dan neon, catu daya tahan cuaca, lensa, dan OEM sesuai pesanan.',
};
RAW_HUB_SEO.applications.id = {
  title: 'Modul LED untuk light box, huruf timbul, dan papan toko',
  desc: 'Empat panduan aplikasi: modul mana, pitch dan kedalaman berapa untuk light box, huruf timbul, signage ritel, dan pencahayaan arsitektural, lengkap dengan angka di balik tiap pilihan.',
};
RAW_HUB_SEO.tools.id = {
  title: 'Kalkulator LED: jumlah modul, jatuh tegangan, catu daya, kabel',
  desc: 'Empat kalkulator, tanpa pendaftaran dan tanpa email: berapa modul yang dibutuhkan satu papan, jatuh tegangan sepanjang jalur, ukuran catu daya dengan derating, dan penampang kabel minimum pada 5%.',
};


/* Filled at module load so a preview language reads the English tail instead of
   rendering "undefined — LEDLEON" into a <title>. Translations land per language wave.
   Both maps are keyed by series/hub first and language second, hence cleanDictMap. */
const TH_TAIL: Record<string, string> = {
  'led-modules': '12/24 V มุม 160° 0.36–4 W',
  'light-box-bars': 'DC24V เลนส์กระจายแสง 170°',
  'led-strips': 'COB, RGB และนีออน, IP20–IP67',
  'power-supplies': 'แบบปิดผนึกและแบบกล่อง 12/24 V',
  'lenses-accessories': 'มุมเลนส์ คลิป และปะเก็น',
  'custom-oem': 'CCT ตัวเรือน และฉลากตามคุณ',
};
withTW(TH_TAIL);
for (const key of Object.keys(TH_TAIL)) {
  if (RAW_SERIES_TAIL[key]) RAW_SERIES_TAIL[key].th = TH_TAIL[key];
}

const TH_HUB: Record<'applications' | 'tools' | 'products', { title: string; desc: string }> = {
  products: {
    title: 'สินค้า LED สำหรับงานป้าย: โมดูล บาร์ สตรีป และดราฟเวอร์',
    desc: 'หกซีรีส์ผลิตในโรงงานเดียวกัน: โมดูล LED ฉีดขึ้นรูป 12/24 V บาร์ไลต์บ็อกซ์ สตรีปและนีออน ดราฟเวอร์กันน้ำ เลนส์ และงาน OEM ตามสั่ง',
  },
  applications: {
    title: 'โมดูล LED สำหรับไลต์บ็อกซ์ ตัวอักษรนูน และป้ายหน้าร้าน',
    desc: 'คู่มือการใช้งานสี่ชุด: เลือกโมดูล pitch และความลึกอย่างไรสำหรับไลต์บ็อกซ์ ตัวอักษรนูน ป้ายหน้าร้าน และไฟสถาปัตยกรรม พร้อมตัวเลขเบื้องหลังทุกทางเลือก',
  },
  tools: {
    title: 'เครื่องคำนวณ LED: จำนวนโมดูล แรงดันตก ดราฟเวอร์ สายไฟ',
    desc: 'เครื่องคำนวณสี่ตัว ไม่ต้องสมัคร ไม่ต้องกรอกอีเมล: ป้ายหนึ่งป้ายต้องใช้กี่โมดูล แรงดันตกตลอดเส้นทาง ขนาดดราฟเวอร์เมื่อคิด derating และสายที่เล็กที่สุดที่ยังคุมแรงดันตกไว้ 5%',
  },
};
withTW(TH_HUB);
for (const cat of Object.keys(TH_HUB) as ('applications' | 'tools' | 'products')[]) {
  RAW_HUB_SEO[cat].th = TH_HUB[cat];
}

const TR_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, 160° hüzme, 0,36–4 W',
  'light-box-bars': 'DC24V, 170° difüz optik',
  'led-strips': 'COB, RGB ve neon, IP20–IP67',
  'power-supplies': 'dökümlü ve kutu tipi, 12/24 V',
  'lenses-accessories': 'hüzme açıları, klips ve conta',
  'custom-oem': 'kendi CCT, gövde ve etiketiniz',
};
for (const k of Object.keys(TR_SERIES_TAIL)) {
  // @ts-expect-error partial language map
  RAW_SERIES_TAIL[k].tr = TR_SERIES_TAIL[k];
}

const TR_HUB = {
  products: { title: 'LED Tabela Ürünleri: Modüller, Barlar, Şeritler ve Sürücüler', desc: 'Tek fabrikada üretilen altı seri: 12/24 V enjeksiyon LED modüller, ışıklı kutu barları, şerit ve neon, su geçirmez sürücüler, lensler ve özel OEM üretimi.' },
  applications: { title: 'Işıklı Kutu, Kanal Harf ve Vitrin için LED Modüller', desc: 'Dört uygulama rehberi: ışıklı kutu, kanal harf, perakende tabela ve mimari aydınlatmada hangi modül, hangi aralık ve derinlik — her seçimin arkasındaki rakamlarla.' },
  tools: { title: 'LED Hesaplayıcılar: Modül Adedi, Gerilim Düşümü, Sürücü, Kablo', desc: 'Dört hesaplayıcı, kayıt yok ve e-posta kapısı yok: bir tabela kaç modül ister, hat boyunca gerilim düşümü, derating ile sürücü boyutlandırma ve %5 sınırını tutan en küçük kablo.' },
};
for (const cat of Object.keys(TR_HUB) as ('applications' | 'tools' | 'products')[]) {
  RAW_HUB_SEO[cat].tr = TR_HUB[cat];
}

/* Malay — series tails and the three hub titles. */
const MS_SERIES_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, sudut 160°, 0.36–4 W',
  'light-box-bars': 'DC24V, optik difus 170°',
  'led-strips': 'COB, RGB dan neon, IP20–IP67',
  'power-supplies': 'tertanam damar dan jenis kotak, 12/24 V',
  'lenses-accessories': 'sudut pancaran, klip dan gasket',
  'custom-oem': 'CCT, selongsong dan label anda',
};
for (const k of Object.keys(MS_SERIES_TAIL)) {
  // @ts-expect-error partial language map
  RAW_SERIES_TAIL[k].ms = MS_SERIES_TAIL[k];
}

RAW_HUB_SEO.products.ms = {
  title: 'Produk papan tanda LED: modul, bar, jalur dan pemacu',
  desc: 'Enam siri dari satu kilang: modul LED suntikan 12/24 V, bar kotak cahaya, jalur dan neon, pemacu kalis air, kanta dan OEM tersuai.',
};
RAW_HUB_SEO.applications.ms = {
  title: 'Modul LED untuk kotak cahaya, huruf timbul dan papan kedai',
  desc: 'Empat panduan aplikasi: modul mana, jarak dan kedalaman berapa untuk kotak cahaya, huruf timbul, papan tanda runcit dan pencahayaan seni bina, dengan angka di sebalik setiap pilihan.',
};
RAW_HUB_SEO.tools.ms = {
  title: 'Kalkulator LED: bilangan modul, kejatuhan voltan, pemacu, kabel',
  desc: 'Empat kalkulator, tanpa pendaftaran dan tanpa e-mel: berapa modul satu papan tanda perlukan, kejatuhan voltan sepanjang larian, saiz pemacu dengan penurunan kadar, dan kabel terkecil yang menahan 5%.',
};

/* Dutch — series tails and the three hub titles. */
const NL_TAIL: Record<string, string> = {
  'led-modules': '12/24 V, 160° bundel, 0,36–4 W',
  'light-box-bars': 'DC 24 V, 170° diffuse optiek',
  'led-strips': 'COB, RGB en neon, IP20–IP67',
  'power-supplies': 'gegoten en in behuizing, 12/24 V',
  'lenses-accessories': 'bundelhoeken, clips en pakkingen',
  'custom-oem': 'uw CCT, behuizing en label',
};
for (const k of Object.keys(NL_TAIL)) {
  // @ts-expect-error partial language map
  RAW_SERIES_TAIL[k].nl = NL_TAIL[k];
}

RAW_HUB_SEO.products.nl = {
  title: 'LED-reclameproducten: modules, balken, strips en drivers',
  desc: 'Zes series uit één fabriek: gespuitgietde LED-modules 12/24 V, balken voor lichtbakken, strips en neon, waterdichte drivers, lenzen en OEM-productie.',
};
RAW_HUB_SEO.applications.nl = {
  title: 'LED-modules voor lichtbakken, doosletters en winkelpuien',
  desc: 'Vier toepassingsgidsen: welke module, welke steek en welke diepte voor lichtbakken, doosletters, winkelreclame en architectuur, met de getallen achter elke keuze.',
};
RAW_HUB_SEO.tools.nl = {
  title: 'LED-calculators: moduleaantal, spanningsval, driver, kabel',
  desc: 'Vier calculators, zonder registratie en zonder e-mail: hoeveel modules een reclame nodig heeft, de spanningsval over een lijn, de voeding met derating, en de kleinste kabel die 5 % houdt.',
};

/* CS_WAVE */
RAW_SERIES_TAIL["led-modules"].cs = "12/24 V, úhel 160°, 0,36–4 W";
RAW_SERIES_TAIL["light-box-bars"].cs = "DC 24 V, difuzní optika 170°";
RAW_SERIES_TAIL["led-strips"].cs = "COB, RGB a neon, IP20–IP67";
RAW_SERIES_TAIL["power-supplies"].cs = "zalisované i v krabici, 12/24 V";
RAW_SERIES_TAIL["lenses-accessories"].cs = "vyzařovací úhly, klipy a těsnění";
RAW_SERIES_TAIL["custom-oem"].cs = "vaše CCT, korpus a etiketa";
RAW_HUB_SEO.products.cs = { title: "LED produkty pro reklamu: moduly, lišty, pásky a zdroje", desc: "Šest řad z jedné výroby: vstřikované LED moduly 12/24 V, lišty do světelných skříní, pásky a neon, vodotěsné zdroje, optika a zakázkové OEM série." };
RAW_HUB_SEO.applications.cs = { title: "LED moduly do světelných skříní, prostorových písem a výloh", desc: "Čtyři průvodce aplikacemi: který modul, jaká rozteč a hloubka pro světelné skříně, prostorová písma, výlohy a architektonické osvětlení — s čísly za každou volbou." };
RAW_HUB_SEO.tools.cs = { title: "LED kalkulačky: počet modulů, úbytek napětí, zdroj, kabel", desc: "Čtyři kalkulačky bez registrace a bez e-mailu: kolik modulů reklama potřebuje, jaký úbytek vznikne na vedení, dimenzování zdroje s rezervou a nejmenší kabel, který udrží 5 %." };

/* RO_WAVE_SEO */
RAW_SERIES_TAIL["led-modules"].ro = "12/24 V, unghi 160°, 0,36–4 W";
RAW_SERIES_TAIL["light-box-bars"].ro = "DC24V, optică difuză 170°";
RAW_SERIES_TAIL["led-strips"].ro = "COB, RGB și neon, IP20–IP67";
RAW_SERIES_TAIL["power-supplies"].ro = "capsulate și tip cutie, 12/24 V";
RAW_SERIES_TAIL["lenses-accessories"].ro = "unghiuri, cleme și etanșări";
RAW_SERIES_TAIL["custom-oem"].ro = "CCT, carcasă și etichetă proprie";
RAW_HUB_SEO.products.ro = { title: "Module LED pentru reclamă: module, bare, benzi și surse", desc: "Șase serii dintr-o singură fabrică: module LED turnate prin injecție la 12/24 V, bare pentru casete luminoase, benzi și neon, surse etanșe, optică și serii OEM personalizate." };
RAW_HUB_SEO.applications.ro = { title: "Module LED pentru casete luminoase, litere volumetrice și vitrine", desc: "Patru ghiduri de aplicare: ce modul, ce pas și ce adâncime pentru casete luminoase, litere volumetrice, vitrine de retail și iluminat arhitectural — cu cifrele din spatele fiecărei alegeri." };
RAW_HUB_SEO.tools.ro = { title: "Calculatoare LED: număr de module, cădere de tensiune, sursă, cablu", desc: "Patru calculatoare fără cont și fără e-mail: câte module cere o reclamă, ce cădere apare pe traseu, dimensionarea sursei cu rezervă și cel mai mic cablu care ține 5 %." };

/* HE_WAVE_SEO */
RAW_SERIES_TAIL["led-modules"].he = "12/24V, זווית 160°, 0,36–4W";
RAW_SERIES_TAIL["light-box-bars"].he = "DC24V, אופטיקה מפזרת 170°";
RAW_SERIES_TAIL["led-strips"].he = "COB, RGB וניאון, IP20–IP67";
RAW_SERIES_TAIL["power-supplies"].he = "מוטבעים ובתיבה, 12/24V";
RAW_SERIES_TAIL["lenses-accessories"].he = "זוויות, קליפסים ואטמים";
RAW_SERIES_TAIL["custom-oem"].he = "CCT, מארז ותווית משלכם";
RAW_HUB_SEO.products.he = { title: "מודולי LED לשילוט: מודולים, פסים, סרטים וספקים", desc: "שישה קווים ממקום ייצור אחד: מודולי LED מוטבעים ב־12/24V, פסים לתיבות אור, סרטים וניאון, ספקים אטומים, עדשות וקווי OEM בהתאמה." };
RAW_HUB_SEO.applications.he = { title: "מודולי LED לתיבות אור, אותיות נפח וחלונות ראווה", desc: "ארבעה מדריכים לפי יישום: איזה מודול, איזה מרווח ואיזה עומק לתיבת אור, לאותיות נפח, לחלון ראווה ולצורכי תאורה אדריכלית — עם המספרים שמאחורי כל בחירה." };
RAW_HUB_SEO.tools.he = { title: "מחשבוני LED: מספר מודולים, נפילת מתח, ספק וכבל", desc: "ארבעה מחשבונים בלי חשבון ובלי דוא״ל: כמה מודולים דורש שלט, איזו נפילה נוצרת לאורך הקו, בחירת ספק עם מרווח, והחתך הקטן שמחזיק 5%." };

/* EL_WAVE_SEO */
RAW_SERIES_TAIL["led-modules"].el = "12/24 V, δέσμη 160°, 0,36–4 W";
RAW_SERIES_TAIL["light-box-bars"].el = "DC24V, οπτικά διάχυσης 170°";
RAW_SERIES_TAIL["led-strips"].el = "COB, RGB και νέον, IP20–IP67";
RAW_SERIES_TAIL["power-supplies"].el = "χυτά και σε κουτί, 12/24 V";
RAW_SERIES_TAIL["lenses-accessories"].el = "γωνίες, κλιπ και στεγανώσεις";
RAW_SERIES_TAIL["custom-oem"].el = "CCT, περίβλημα και δική σας ετικέτα";
RAW_HUB_SEO.products.el = { title: "Μοντούλ LED για πινακίδες: μοντούλ, μπάρες, ταινίες και τροφοδοτικά", desc: "Έξι σειρές από μία παραγωγή: χυτά μοντούλ LED στα 12/24 V, μπάρες για φωτεινά κουτιά, ταινίες και νέον, στεγανά τροφοδοτικά, οπτικά και σειρές OEM κατά παραγγελία." };
RAW_HUB_SEO.applications.el = { title: "Μοντούλ LED για φωτεινά κουτιά, ανάγλυφα γράμματα και βιτρίνες", desc: "Τέσσερις οδηγοί ανά εφαρμογή: ποιο μοντούλ, ποιο βήμα και ποιο βάθος για φωτεινό κουτί, για ανάγλυφα γράμματα, για βιτρίνα και για αρχιτεκτονικό φωτισμό — με τα νούμερα πίσω από κάθε επιλογή." };
RAW_HUB_SEO.tools.el = { title: "Υπολογιστές LED: πλήθος μοντούλ, πτώση τάσης, τροφοδοτικό, καλώδιο", desc: "Τέσσερις υπολογιστές χωρίς λογαριασμό και χωρίς email: πόσα μοντούλ χρειάζεται μια πινακίδα, πόση πτώση δημιουργείται στη γραμμή, διαστασιολόγηση τροφοδοτικού με περιθώριο και η μικρότερη διατομή που κρατά το 5%." };

export const SERIES_TAIL: Record<string, Record<Lang, string>> = cleanDictMap(RAW_SERIES_TAIL);
export const HUB_SEO: Record<'applications' | 'tools' | 'products', Record<Lang, { title: string; desc: string }>> =
  cleanDictMap(RAW_HUB_SEO) as Record<'applications' | 'tools' | 'products', Record<Lang, { title: string; desc: string }>>;

/* PL_WAVE */
const PL_TAIL: Record<string, string> = {
  "led-modules": "12/24 V, kąt 160°, 0,36–4 W",
  "light-box-bars": "24 V DC, optyka dyfuzyjna 170°",
  "led-strips": "COB, RGB i neon, IP20–IP67",
  "power-supplies": "zalewane i w obudowie, 12/24 V",
  "lenses-accessories": "kąty świecenia, klipsy, uszczelki",
  "custom-oem": "Twoja CCT, obudowa i etykieta",
};
const PL_HUB_SEO = {
  products: {
    title: "Produkty LED do szyldów: moduły, listwy, taśmy i zasilacze",
    desc: "Sześć serii z jednej fabryki: moduły LED wtryskowe 12/24 V, listwy do kasetonów, taśmy i neon, zasilacze wodoodporne, soczewki oraz produkcja OEM.",
  },
  applications: {
    title: "Moduły LED do kasetonów, liter przestrzennych i witryn",
    desc: "Cztery przewodniki: jaki moduł, rozstaw i głębokość do kasetonu, liter przestrzennych, szyldu sklepowego i oświetlenia architektonicznego, z liczbami za każdym wyborem.",
  },
  tools: {
    title: "Kalkulatory LED: liczba modułów, spadek napięcia, zasilacz, kabel",
    desc: "Cztery kalkulatory bez rejestracji i bez podawania maila: ile modułów potrzebuje szyld, jaki jest spadek napięcia na odcinku, dobór zasilacza z obniżaniem i najmniejszy przekrój przy 5 % spadku.",
  },
};

/* These run after the exported maps are cleaned, so the Polish values have to be
   assigned to the exported constants rather than the raw source records. */
for (const k of Object.keys(PL_TAIL)) {
  (SERIES_TAIL as Record<string, Record<string, string>>)[k].pl = PL_TAIL[k];
}
for (const k of Object.keys(PL_HUB_SEO)) {
  (HUB_SEO as Record<string, Record<string, { title: string; desc: string }>>)[k].pl =
    (PL_HUB_SEO as Record<string, { title: string; desc: string }>)[k];
}

