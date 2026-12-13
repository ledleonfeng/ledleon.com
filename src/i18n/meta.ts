import { withTW } from './tw';
import type { Lang } from './routes';

export const homeMeta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'LEDLEON — Injection LED Modules & Signage Lighting Manufacturer',
    description:
      'Injection-moulded LED modules for channel letters and light boxes. IP65–IP68, up to 180 lm/W, L70 > 50,000 h. Nine factory buildings, 100+ lines, UL / CE / RoHS.',
  },
  zh: {
    title: 'LEDLEON — 注塑 LED 模组与标识照明制造商',
    description:
      '用于发光字与灯箱的注塑 LED 模组。IP65–IP68，光效最高 180 lm/W，L70 寿命超过 50,000 小时。九栋厂房、100 多条产线，UL / CE / RoHS。',
  },
  ar: {
    title: 'LEDLEON — وحدات LED مصنوعة بالحقن ومصنّع إضاءة اللوحات',
    description:
      'وحدات LED مصنوعة بالحقن لحروف اللوحات والصناديق المضيئة. IP65–IP68، كفاءة تصل إلى 180 lm/W، عمر L70 يتجاوز 50,000 ساعة. تسعة مبانٍ و100+ خط إنتاج وUL / CE / RoHS.',
  },
  es: {
    title: 'LEDLEON — Módulos LED inyectados y fabricante de iluminación para rótulos',
    description:
      'Módulos LED inyectados para letras corpóreas y cajas de luz. IP65–IP68, hasta 180 lm/W, L70 > 50.000 h. Nueve naves, más de 100 líneas, UL / CE / RoHS.',
  },
  ru: {
    title: 'LEDLEON — литьевые LED-модули и освещение для вывесок',
    description:
      'Литьевые LED-модули для объёмных букв и световых коробов. IP65–IP68, до 180 лм/Вт, ресурс L70 более 50 000 ч. Девять корпусов, более 100 линий, UL / CE / RoHS.',
  },
  de: {
    title: 'LEDLEON — Spritzguss-LED-Module & Lichtwerbung vom Hersteller',
    description:
      'Spritzgegossene LED-Module für Leuchtbuchstaben und Leuchtkästen. IP65–IP68, bis 180 lm/W, L70 > 50.000 h. Neun Werksgebäude, 100+ Linien, UL / CE / RoHS.',
  },
  fr: {
    title: 'LEDLEON — Modules LED injectés et éclairage d’enseignes',
    description:
      'Modules LED injectés pour lettres découpées et caissons lumineux. IP65–IP68, jusqu’à 180 lm/W, L70 > 50 000 h. Neuf bâtiments, plus de 100 lignes, UL / CE / RoHS.',
  },
  ja: {
    title: 'LEDLEON — 射出成型 LED モジュールとサイン照明の製造',
    description:
      'チャンネルレター・灯箱向け射出成型 LED モジュール。IP65–IP68、最大 180 lm/W、L70 寿命 50,000 時間以上。工場 9 棟、100 ライン以上、UL / CE / RoHS。',
  },
  ko: {
    title: 'LEDLEON — 사출 LED 모듈 및 사인 조명 제조사',
    description:
      '채널 레터와 라이트박스용 사출 LED 모듈. IP65–IP68, 최대 180 lm/W, L70 수명 50,000시간 이상. 공장 9개 동, 100개 이상 라인, UL / CE / RoHS.',
  },
  pt: {
    title: 'LEDLEON — Módulos LED injetados e iluminação para letreiros',
    description:
      'Módulos LED injetados para letras caixa e caixas de luz. IP65–IP68, até 180 lm/W, L70 > 50.000 h. Nove galpões, mais de 100 linhas, UL / CE / RoHS.',
  },
  it: {
    title: 'LEDLEON — Moduli LED a iniezione e illuminazione per insegne',
    description:
      'Moduli LED a iniezione per lettere scatolate e cassoni luminosi. IP65–IP68, fino a 180 lm/W, L70 > 50.000 h. Nove capannoni, oltre 100 linee, UL / CE / RoHS.',
  },
  vi: {
    title: 'LEDLEON — Mô-đun LED đúc và xưởng sản xuất chiếu sáng biển hiệu',
    description:
      'Mô-đun LED đúc phun cho chữ nổi và hộp đèn. IP65–IP68, tới 180 lm/W, L70 trên 50.000 giờ. Chín xưởng, hơn 100 dây chuyền, UL / CE / RoHS.',
  },
  id: {
    title: 'LEDLEON — Modul LED injeksi dan produsen lampu signage',
    description:
      'Modul LED cetak injeksi untuk huruf timbul dan light box. IP65–IP68, hingga 180 lm/W, L70 lebih dari 50.000 jam. Sembilan gedung pabrik, 100+ lini produksi, UL / CE / RoHS.',
  },
  th: {
    title: 'LEDLEON — โมดูล LED ฉีดขึ้นรูปและผู้ผลิตไฟป้าย',
    description:
      'โมดูล LED ฉีดขึ้นรูปสำหรับตัวอักษรนูนและไลต์บ็อกซ์ กันน้ำระดับ IP65–IP68 ประสิทธิภาพแสงถึง 180 lm/W อายุ L70 เกิน 50,000 ชั่วโมง โรงงานเก้าอาคาร สายการผลิตกว่า 100 สาย UL / CE / RoHS',
  },
  hi: {
    title: 'LEDLEON — इंजेक्शन LED मॉड्यूल और साइनेज लाइटिंग निर्माता',
    description:
      'चैनल लेटर और लाइट बॉक्स के लिए इंजेक्शन-मोल्डेड LED मॉड्यूल। IP65–IP68, 180 lm/W तक, L70 आयु 50,000 घंटे से अधिक। नौ फैक्टरी भवन, 100 से अधिक लाइनें, UL / CE / RoHS।',
  },
  tr: {
    title: 'LEDLEON — Enjeksiyon LED Modülleri ve Tabela Işığı',
    description:
      'Kanal harf ve ışıklı kutu için enjeksiyon LED modülleri. IP65–IP68, 180 lm/W’a kadar verim, L70 > 50.000 saat ve UL / CE / RoHS; fabrikadan doğrudan teklif.',
  },
};
withTW(homeMeta);

/* Malay home metadata. Kept under the 158-character description limit so the
   sentence is not cut mid-clause by metaDescription(). */
homeMeta.ms = {
  title: 'LEDLEON — Modul LED Suntikan & Pengilang Lampu Papan Tanda',
  description:
    'Modul LED suntikan untuk huruf timbul dan kotak cahaya. IP65–IP68, 180 lm/W, L70 > 50,000 jam. Sembilan bangunan kilang, 100+ barisan, UL / CE / RoHS.',
};

homeMeta.nl = {
  title: 'LEDLEON — Injectie-LED-modules en producent van reclameverlichting',
  description:
    'Injectiegegoten LED-modules voor doosletters en lichtbakken. IP65–IP68, tot 180 lm/W, L70 > 50.000 uur. Negen fabrieksgebouwen, 100+ lijnen, UL / CE / RoHS.',
};

/* PL_WAVE */
const PL_HOME_META = {
  title: "LEDLEON — moduły LED wtryskowe i oświetlenie do szyldów",
  description: "Moduły LED wtryskowe do liter przestrzennych i kasetonów. IP65–IP68, do 180 lm/W, L70 ponad 50 000 h. Dziewięć hal, ponad 100 linii, UL / CE / RoHS.",
};

homeMeta.pl = PL_HOME_META;

homeMeta.cs = {
  title: "LEDLEON — vstřikované LED moduly a osvětlení reklamy",
  description:
    "Vstřikované LED moduly pro prostorová písma a světelné skříně. IP65–IP68, až 180 lm/W, L70 nad 50 000 h. Devět výrobních hal, více než 100 linek, UL / CE / RoHS.",
};

/* RO_META_WAVE */
homeMeta.ro = {
  title: "LEDLEON — Module LED turnate prin injecție și iluminat pentru reclamă",
  description:
    "Module LED turnate prin injecție pentru litere volumetrice și casete luminoase. IP65–IP68, până la 180 lm/W, L70 > 50 000 h. Nouă hale de fabrică, peste 100 de linii, UL / CE / RoHS.",
};

/* HE_META_WAVE */
homeMeta.he = {
  title: "LEDLEON — מודולי LED בהזרקה ותאורה לשילוט",
  description:
    "מודולי LED בהזרקה לאותיות תלת־ממד ולתיבות אור. IP65–IP68, עד 180 lm/W, L70 מעל 50,000 שעות. תשעה מבני מפעל, יותר מ־100 קווי ייצור, UL / CE / RoHS.",
};

/* EL_META_WAVE */
homeMeta.el = {
  title: "LEDLEON — χυτά μοντούλ LED και φωτισμός για πινακίδες",
  description:
    "Χυτά μοντούλ LED για ανάγλυφα γράμματα και φωτεινά κουτιά. IP65–IP68, έως 180 lm/W, L70 πάνω από 50.000 ώρες. Εννέα κτίρια παραγωγής, πάνω από 100 γραμμές, UL / CE / RoHS.",
};
