import { withTW } from './tw';
import type { Lang } from './routes';

/**
 * A handful of series spec values are free text rather than figures — the shape of the
 * optics, the options inside a range. Rendering the English string on an Italian or
 * Japanese page was the last visible English left on an indexed page, so the seven
 * phrases are localised here instead of in series.json.
 *
 * series.json stays the single source of truth for the English value: anything not in
 * this table falls back to it.
 */
const SPECS: Record<string, Record<string, Record<string, string>>> = {
  'light-box-bars': {
    efficacy: {
      en: 'diffused secondary optics',
      zh: '二次扩散光学',
      ar: 'بصريات ثانوية منتشرة',
      es: 'óptica secundaria difusa',
      ru: 'рассеивающая вторичная оптика',
      de: 'diffuse Sekundäroptik',
      fr: 'optique secondaire diffusante',
      it: 'ottica secondaria diffondente',
      ja: '拡散二次光学',
      ko: '확산 2차 광학',
      pt: 'óptica secundária difusa',
    },
  },
  'led-strips': {
    efficacy: {
      en: 'single colour / RGB / COB',
      zh: '单色 / RGB / COB',
      ar: 'لون واحد / RGB / COB',
      es: 'un solo color / RGB / COB',
      ru: 'один цвет / RGB / COB',
      de: 'Einfarbig / RGB / COB',
      fr: 'monochrome / RGB / COB',
      it: 'tinta unica / RGB / COB',
      ja: '単色 / RGB / COB',
      ko: '단색 / RGB / COB',
      pt: 'cor única / RGB / COB',
    },
    beam: {
      en: 'flexible neon: 360° or side-bend',
      zh: '柔性霓虹：360° 或侧弯',
      ar: 'نيون مرن: 360° أو انحناء جانبي',
      es: 'neón flexible: 360° o curvatura lateral',
      ru: 'гибкий неон: 360° или боковой изгиб',
      de: 'Flexibler Neon: 360° oder seitlich biegsam',
      fr: 'néon flexible : 360° ou courbure latérale',
      it: 'neon flessibile: 360° o curva laterale',
      ja: 'フレキシブルネオン：360°または側面曲げ',
      ko: '플렉서블 네온: 360° 또는 측면 굽힘',
      pt: 'neon flexível: 360° ou curvatura lateral',
    },
  },
  'power-supplies': {
    ip: {
      en: 'potted / rainproof / box type',
      zh: '灌封 / 防雨 / 盒式',
      ar: 'مغلف بالراتنج / مقاوم للمطر / نوع صندوقي',
      es: 'encapsulada / a prueba de lluvia / tipo caja',
      ru: 'залитые компаундом / дождезащитные / в корпусе',
      de: 'vergossen / regengeschützt / Gehäusebauform',
      fr: 'coulée / résistante à la pluie / type boîtier',
      it: 'incapsulato / antipioggia / tipo scatola',
      ja: '樹脂充填 / 防雨 / ボックス型',
      ko: '포팅 / 방우 / 박스형',
      pt: 'encapsulada / à prova de chuva / tipo caixa',
    },
  },
  'custom-oem': {
    power: {
      en: 'per drawing',
      zh: '按图纸',
      ar: 'حسب الرسم',
      es: 'según plano',
      ru: 'по чертежу',
      de: 'nach Zeichnung',
      fr: 'sur plan',
      it: 'su disegno',
      ja: '図面対応',
      ko: '도면 기준',
      pt: 'conforme desenho',
    },
    cct: {
      en: 'custom Kelvin on request',
      zh: '色温按要求定制',
      ar: 'كلفن مخصص حسب الطلب',
      es: 'Kelvin a medida bajo pedido',
      ru: 'цветовая температура по запросу',
      de: 'Kelvin nach Wunsch',
      fr: 'Kelvin sur mesure',
      it: 'Kelvin su misura',
      ja: '色温度は特注対応',
      ko: '색온도 맞춤',
      pt: 'Kelvin sob medida',
    },
    ip: {
      en: 'per housing',
      zh: '按外壳',
      ar: 'حسب الهيكل',
      es: 'según carcasa',
      ru: 'по корпусу',
      de: 'je nach Gehäuse',
      fr: 'selon boîtier',
      it: 'secondo involucro',
      ja: '筐体による',
      ko: '하우징 기준',
      pt: 'conforme carcaça',
    },
  },
};
withTW(SPECS);

/* Seven free-text spec values, not figures — the same seven the Italian and Japanese
   waves localised. */
const HI_SPEC: Record<string, Record<string, string>> = {
  'light-box-bars': { efficacy: 'डिफ्यूज़ सेकंडरी ऑप्टिक्स' },
  'led-strips': { efficacy: 'सिंगल कलर / RGB / COB', beam: 'फ्लेक्सिबल नियॉन: 360° या साइड-बेंड' },
  'power-supplies': { ip: 'पॉटेड / रेनप्रूफ / बॉक्स टाइप' },
  'custom-oem': { power: 'ड्रॉइंग के अनुसार', cct: 'मांग पर कस्टम केल्विन', ip: 'हाउसिंग के अनुसार' },
};
for (const series of Object.keys(HI_SPEC)) {
  for (const field of Object.keys(HI_SPEC[series])) {
    const row = SPECS[series]?.[field];
    if (row) row.hi = HI_SPEC[series][field];
  }
}

const VI_SPECS: Record<string, Record<string, string>> = {
  'light-box-bars': { efficacy: 'quang học khuếch tán bậc hai' },
  'led-strips': { efficacy: 'một màu / RGB / COB', beam: 'neon dẻo: 360° hoặc uốn ngang' },
  'power-supplies': { ip: 'đúc kín / chống mưa / dạng hộp' },
  'custom-oem': { power: 'theo bản vẽ', cct: 'Kelvin theo yêu cầu', ip: 'theo vỏ' },
};
withTW(VI_SPECS);
for (const seriesId of Object.keys(VI_SPECS)) {
  for (const key of Object.keys(VI_SPECS[seriesId])) {
    if (SPECS[seriesId]?.[key]) SPECS[seriesId][key].vi = VI_SPECS[seriesId][key];
  }
}


const ID_SPECS: Record<string, Record<string, string>> = {
  'light-box-bars': { efficacy: 'optik difus sekunder' },
  'led-strips': { efficacy: 'satu warna / RGB / COB', beam: 'neon fleksibel: 360° atau tekuk samping' },
  'power-supplies': { ip: 'cetak injeksi / tahan hujan / tipe kotak' },
  'custom-oem': { power: 'sesuai gambar', cct: 'Kelvin sesuai pesanan', ip: 'sesuai bodi' },
};
withTW(ID_SPECS);
for (const seriesId of Object.keys(ID_SPECS)) {
  for (const key of Object.keys(ID_SPECS[seriesId])) {
    if (SPECS[seriesId]?.[key]) SPECS[seriesId][key].id = ID_SPECS[seriesId][key];
  }
}

const TH_SPECS: Record<string, Record<string, string>> = {
  'light-box-bars': { efficacy: 'เลนส์ทุติยภูมิแบบกระจายแสง' },
  'led-strips': { efficacy: 'สีเดียว / RGB / COB', beam: 'นีออนดัดโค้ง: 360° หรือดัดข้าง' },
  'power-supplies': { ip: 'หล่อเรซิน / กันฝน / แบบกล่อง' },
  'custom-oem': { power: 'ตามแบบ', cct: 'เคลวินตามสั่ง', ip: 'ตามตัวเรือน' },
};
withTW(TH_SPECS);
for (const seriesId of Object.keys(TH_SPECS)) {
  for (const key of Object.keys(TH_SPECS[seriesId])) {
    if (SPECS[seriesId]?.[key]) SPECS[seriesId][key].th = TH_SPECS[seriesId][key];
  }
}

const TR_SPECS: Record<string, Record<string, string>> = {
  'light-box-bars': {
    efficacy: 'difüz ikincil optik',
  },
  'led-strips': {
    efficacy: 'tek renk / RGB / COB',
    beam: 'esnek neon: 360° veya yandan bükülür',
  },
  'power-supplies': {
    ip: 'tam dökümlü / yağmura dayanıklı / kutu tipi',
  },
  'custom-oem': {
    power: 'çizime göre',
    cct: 'talep üzerine özel Kelvin',
    ip: 'gövdeye göre',
  },
};
for (const seriesId of Object.keys(TR_SPECS)) {
  for (const key of Object.keys(TR_SPECS[seriesId])) {
    if (SPECS[seriesId]?.[key]) SPECS[seriesId][key].tr = TR_SPECS[seriesId][key];
  }
}

/* Late-wave languages plus the one value that stayed English on every non-English
   series page: led-modules efficacy. Kept as data, not prose, so every page of a
   language reads in that language. */
const SPEC_FILL: Record<string, Record<string, string>> = {
  'led-modules|efficacy': {
    en: 'up to 180 lm/W',
    zh: '最高 180 lm/W',
    ar: 'حتى 180 lm/W',
    es: 'hasta 180 lm/W',
    ru: 'до 180 лм/Вт',
    de: 'bis 180 lm/W',
    fr: 'jusqu’à 180 lm/W',
    it: 'fino a 180 lm/W',
    ja: '最大 180 lm/W',
    ko: '최대 180 lm/W',
    pt: 'até 180 lm/W',
    vi: 'tới 180 lm/W',
    id: 'hingga 180 lm/W',
    th: 'สูงถึง 180 lm/W',
    hi: '180 lm/W तक',
    tr: '180 lm/W’a kadar',
    ms: 'sehingga 180 lm/W',
    pl: 'do 180 lm/W',
    nl: 'tot 180 lm/W',
    cs: 'až 180 lm/W',
    ro: 'până la 180 lm/W',
    he: 'עד 180 lm/W',
    el: 'έως 180 lm/W',
  },
  'light-box-bars|efficacy': {
    ms: 'optik sekunder difus',
    pl: 'optyka dyfuzyjna wtórna',
    nl: 'diffuse secundaire optiek',
    cs: 'difuzní sekundární optika',
    ro: 'optică secundară difuză',
    he: 'אופטיקה משנית מפוזרת',
    el: 'διάχυτη δευτερεύουσα οπτική',
  },
  'led-strips|efficacy': {
    ms: 'satu warna / RGB / COB',
    pl: 'jeden kolor / RGB / COB',
    nl: 'één kleur / RGB / COB',
    cs: 'jednobarevné / RGB / COB',
    ro: 'o singură culoare / RGB / COB',
    he: 'צבע אחד / RGB / COB',
    el: 'μονόχρωμο / RGB / COB',
  },
  'led-strips|beam': {
    ms: 'neon fleksibel: 360° atau bengkok sisi',
    pl: 'neon giętki: 360° lub zgięcie boczne',
    nl: 'flexibele neon: 360° of zijwaarts gebogen',
    cs: 'flexibilní neon: 360° nebo boční ohyb',
    ro: 'neon flexibil: 360° sau îndoire laterală',
    he: 'ניאון גמיש: 360° או כיפוף צד',
    el: 'εύκαμπτο νέον: 360° ή πλάγια κάμψη',
  },
  'power-supplies|ip': {
    ms: 'dituang penuh / tahan hujan / jenis kotak',
    pl: 'zalewane / deszczoodporne / w obudowie',
    nl: 'volgegoten / regenbestendig / kastmodel',
    cs: 'zalévané / odolné proti dešti / boxové',
    ro: 'turnate / rezistente la ploaie / tip cutie',
    he: 'יצוק בשרף / עמיד לגשם / מסוג קופסה',
    el: 'χυτό σε ρητίνη / ανθεκτικό στη βροχή / τύπου κουτιού',
  },
  'custom-oem|power': {
    ms: 'mengikut lukisan',
    pl: 'według rysunku',
    nl: 'volgens tekening',
    cs: 'podle výkresu',
    ro: 'conform desenului',
    he: 'לפי שרטוט',
    el: 'βάσει σχεδίου',
  },
  'custom-oem|cct': {
    ms: 'Kelvin tersuai atas permintaan',
    pl: 'Kelvin na zamówienie',
    nl: 'Kelvin op verzoek',
    cs: 'Kelvin na zakázku',
    ro: 'Kelvin la cerere',
    he: 'קלווין לפי דרישה',
    el: 'Kelvin κατά παραγγελία',
  },
  'custom-oem|ip': {
    ms: 'mengikut rumah lampu',
    pl: 'według obudowy',
    nl: 'afhankelijk van behuizing',
    cs: 'podle krytu',
    ro: 'în funcție de carcasă',
    he: 'לפי בית הנורה',
    el: 'ανάλογα με το περίβλημα',
  },
};
withTW(SPEC_FILL);
for (const pair of Object.keys(SPEC_FILL)) {
  const [seriesId, field] = pair.split('|');
  if (!SPECS[seriesId]) SPECS[seriesId] = {};
  if (!SPECS[seriesId][field]) SPECS[seriesId][field] = { en: '' };
  for (const lang of Object.keys(SPEC_FILL[pair])) {
    SPECS[seriesId][field][lang] = SPEC_FILL[pair][lang];
  }
}

export function seriesSpec(lang: Lang, seriesId: string, key: string, fallback: string): string {
  const row = SPECS[seriesId]?.[key];
  if (!row) return fallback;
  return row[lang] ?? row.en ?? fallback;
}
