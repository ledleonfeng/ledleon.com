import { withTW } from './tw';
import type { Lang } from './routes';

/**
 * The lens series carries three free-text spec values instead of the usual
 * key list, so they are localised here rather than inside series.json.
 */
const SPECS: Record<string, Record<string, string>> = {
  beam: {
    en: '160° – 178° and custom profiles',
    zh: '160° – 178°，角度可定制',
    ar: '160° – 178° ومقاطع حسب الطلب',
    es: '160° – 178° y perfiles a medida',
    ru: '160° – 178° и профили по заказу',
    de: '160° – 178° und kundenspezifische Profile',
    fr: '160° – 178° et profils sur mesure',
    it: '160° – 178° e profili su misura',
    ja: '160° – 178°、特注プロファイル',
    ko: '160° – 178°, 맞춤 프로파일',
    pt: '160° – 178° e perfis sob medida',
  },
  efficacy: {
    en: 'PC optics, UV stabilised',
    zh: 'PC 光学件，抗紫外',
    ar: 'بصريات من البولي كربونات مثبّتة ضد الأشعة فوق البنفسجية',
    es: 'Óptica de PC, estabilizada a los UV',
    ru: 'Оптика из поликарбоната, стабилизирована к УФ',
    de: 'PC-Optik, UV-stabilisiert',
    fr: 'Optique en PC, stabilisée UV',
    it: 'Ottica in PC, stabilizzata UV',
    ja: 'PC 光学、UV 安定化',
    ko: 'PC 광학, UV 안정화',
    pt: 'Óptica em PC, estabilizada a UV',
  },
  ip: {
    en: 'matched to the module housing',
    zh: '与模组外壳匹配',
    ar: 'مطابقة لهيكل الوحدة',
    es: 'ajustada a la carcasa del módulo',
    ru: 'под корпус модуля',
    de: 'auf das Modulgehäuse abgestimmt',
    fr: 'ajustée au boîtier du module',
    it: 'allineata all’involucro del modulo',
    ja: 'モジュール筐体に合わせて調整',
    ko: '모듈 하우징에 맞춤',
    pt: 'ajustada à carcaça do módulo',
  },
};
withTW(SPECS);

const VI_LENS: Record<string, string> = {
  beam: '160° – 178° và biên dạng theo yêu cầu',
  efficacy: 'Quang học PC, ổn định UV',
  ip: 'khớp với vỏ mô-đun',
};
withTW(VI_LENS);
for (const key of Object.keys(VI_LENS)) {
  if (SPECS[key]) SPECS[key].vi = VI_LENS[key];
}


const ID_LENS: Record<string, string> = {
  beam: '160° – 178° dan profil khusus',
  efficacy: 'optik PC, stabil terhadap UV',
  ip: 'sesuai bodi modul',
};
withTW(ID_LENS);
for (const key of Object.keys(ID_LENS)) {
  if (SPECS[key]) SPECS[key].id = ID_LENS[key];
}

const TH_LENS: Record<string, string> = {
  beam: '160° – 178° และโปรไฟล์ตามสั่ง',
  efficacy: 'เลนส์ PC ทนแสง UV',
  ip: 'จับคู่กับตัวเรือนโมดูล',
};
withTW(TH_LENS);
for (const key of Object.keys(TH_LENS)) {
  if (SPECS[key]) SPECS[key].th = TH_LENS[key];
}

const HI_LENS: Record<string, string> = {
  beam: '160° – 178° और कस्टम प्रोफ़ाइल',
  efficacy: 'PC ऑप्टिक्स, यूवी स्थिरीकृत',
  ip: 'मॉड्यूल हाउसिंग से मिलाकर',
};
for (const key of Object.keys(HI_LENS)) {
  if (SPECS[key]) SPECS[key].hi = HI_LENS[key];
}

const TR_LENS: Record<string, string> = {
  beam: '160° – 178° ve özel profiller',
  efficacy: 'PC optik, UV stabil',
  ip: 'modül gövdesine göre eşleşir',
};
for (const key of Object.keys(TR_LENS)) {
  if (SPECS[key]) SPECS[key].tr = TR_LENS[key];
}

export function lensSpec(lang: Lang, key: string, fallback: string): string {
  const row = SPECS[key];
  if (!row) return fallback;
  return row[lang] ?? row.en ?? fallback;
}
