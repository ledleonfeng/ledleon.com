import type { Lang } from './routes';

/* Exported so tools/audit_i18n.py can prove every language has a pair; the page code
   only ever calls imgAlt(). */

/* Alt text describes what the photograph shows, not the page topic: the hero image is a
   single injection-moulded module, the trust image is a lit batch on the bench. Written
   per language rather than translated word for word, because Greek, Hebrew and Japanese
   readers describe a product photo differently — and an English alt on a Greek page is
   read aloud by a Greek screen reader. */

type Pair = { hero: string; lit: string };

export const ALT: Record<Lang, Pair> = {
  en: {
    hero: 'LEDLEON injection-moulded LED module with SMD 2835 chips and a moulded lens',
    lit: 'LEDLEON LED modules lit during a production batch',
  },
  zh: {
    hero: 'LEDLEON 注塑 LED 模组：SMD 2835 灯珠与一体成型透镜',
    lit: '生产批次中的 LEDLEON 模组点亮实拍',
  },
  'zh-TW': {
    hero: 'LEDLEON 射出成型 LED 模組：SMD 2835 燈珠與一體成型透鏡',
    lit: '生產批次中的 LEDLEON 模組點亮實拍',
  },
  ar: {
    hero: 'وحدة LED مصبوبة بالحقن من LEDLEON مع شرائح SMD 2835 وعدسة مصبوبة',
    lit: 'وحدات LEDLEON مضاءة أثناء دفعة إنتاج',
  },
  es: {
    hero: 'Módulo LED inyectado de LEDLEON con chips SMD 2835 y lente moldeada',
    lit: 'Módulos LEDLEON encendidos en una tanda de producción',
  },
  pt: {
    hero: 'Módulo LED injetado da LEDLEON com chips SMD 2835 e lente moldada',
    lit: 'Módulos LEDLEON acesos em um lote de produção',
  },
  fr: {
    hero: 'Module LED injecté LEDLEON avec puces SMD 2835 et lentille moulée',
    lit: 'Modules LEDLEON allumés lors d’un lot de production',
  },
  ru: {
    hero: 'Литой LED-модуль LEDLEON с кристаллами SMD 2835 и линзой',
    lit: 'Модули LEDLEON во включённом состоянии на производстве',
  },
  de: {
    hero: 'Spritzgegossenes LED-Modul von LEDLEON mit SMD-2835-Chips und Gusslinse',
    lit: 'LEDLEON-Module im eingeschalteten Zustand in einer Produktionscharge',
  },
  it: {
    hero: 'Modulo LED a iniezione LEDLEON con chip SMD 2835 e lente stampata',
    lit: 'Moduli LEDLEON accesi in un lotto di produzione',
  },
  ja: {
    hero: 'SMD 2835 チップと一体成形レンズを備えた LEDLEON 射出成形 LED モジュール',
    lit: '生産ロットで点灯する LEDLEON モジュール',
  },
  ko: {
    hero: 'SMD 2835 칩과 일체형 렌즈를 갖춘 LEDLEON 사출 LED 모듈',
    lit: '생산 로트에서 점등된 LEDLEON 모듈',
  },
  vi: {
    hero: 'Mô-đun LED đúc của LEDLEON với chip SMD 2835 và thấu kính đúc liền',
    lit: 'Mô-đun LEDLEON đang sáng trong một lô sản xuất',
  },
  id: {
    hero: 'Modul LED cetak injeksi LEDLEON dengan chip SMD 2835 dan lensa cetak',
    lit: 'Modul LEDLEON menyala dalam satu batch produksi',
  },
  th: {
    hero: 'โมดูล LED ฉีดขึ้นรูปของ LEDLEON พร้อมชิป SMD 2835 และเลนส์ขึ้นรูป',
    lit: 'โมดูล LEDLEON ที่เปิดสว่างในล็อตการผลิต',
  },
  pl: {
    hero: 'Moduł LED formowany wtryskowo LEDLEON z chipami SMD 2835 i formowaną soczewką',
    lit: 'Moduły LEDLEON świecące w partii produkcyjnej',
  },
  nl: {
    hero: 'Gesproten LED-module van LEDLEON met SMD 2835-chips en meegegoten lens',
    lit: 'LEDLEON-modules brandend in een productiepartij',
  },
  tr: {
    hero: 'SMD 2835 çipli ve dökme lensli LEDLEON enjeksiyon LED modülü',
    lit: 'Üretim partisinde yanan LEDLEON modülleri',
  },
  cs: {
    hero: 'Lisovaný LED modul LEDLEON s čipy SMD 2835 a lisovanou čočkou',
    lit: 'Moduly LEDLEON svítící ve výrobní dávce',
  },
  ro: {
    hero: 'Modul LED injectat LEDLEON cu cipuri SMD 2835 și lentilă turnată',
    lit: 'Module LEDLEON aprinse într-un lot de producție',
  },
  he: {
    hero: 'מודול LED מוזרק של LEDLEON עם שבבי SMD 2835 ועדשה יצוקה',
    lit: 'מודולי LEDLEON דולקים באצוות ייצור',
  },
  el: {
    hero: 'Χυτό μοντούλ LED της LEDLEON με τσιπ SMD 2835 και χυτό φακό',
    lit: 'Μοντούλ LEDLEON αναμμένα σε παρτίδα παραγωγής',
  },
  hi: {
    hero: 'SMD 2835 चिप और ढली लेंस वाला LEDLEON इंजेक्शन LED मॉड्यूल',
    lit: 'उत्पादन बैच में जलते LEDLEON मॉड्यूल',
  },
  ms: {
    hero: 'Modul LED acuan suntikan LEDLEON dengan cip SMD 2835 dan kanta acuan',
    lit: 'Modul LEDLEON menyala dalam kelompok pengeluaran',
  },
};

export const imgAlt = (lang: Lang, which: 'hero' | 'lit'): string =>
  ALT[lang]?.[which] ?? ALT.en[which];
