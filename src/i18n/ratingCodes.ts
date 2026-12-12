/**
 * Short row labels for the "the numbers" table on every technical note.
 *
 * `articles.json` stores these as a single English string (`ratings[].code`) because
 * they are mnemonics, not prose — a schema change to 24 languages would bloat the file
 * for four words per page. This table localises the ones that are real words; symbols,
 * units and standard numbers (IP67, L70, Ra, 0.5 mm², UL 8750, X6) pass through as-is
 * because translating them would be wrong.
 *
 * Fill a language and the note table switches over on the next build. Anything absent
 * falls back to the English code, which is what the notes looked like before this file.
 */

type Row = Record<string, string>;

const CODES: Row[] = [
  // words that carry meaning on an Italian or Chinese page
  { en: 'Drop', it: 'Caduta', zh: '压降' },
  { en: 'Mixing', it: 'Miscela', zh: '混批' },
  { en: 'Moulded', it: 'Stampato', zh: '注塑' },
  { en: 'Potted', it: 'Incapsulato', zh: '灌封' },
  { en: 'Tooling', it: 'Attrezzaggio', zh: '开模' },
  { en: 'Service', it: 'Manutenzione', zh: '维护' },
  { en: 'Edge', it: 'Bordo', zh: '边缘' },
  { en: 'Bin', it: 'Bin', zh: '档位' },
  { en: 'CCT', it: 'CCT', zh: '色温' },
  { en: 'duv', it: 'duv', zh: '色偏' },
  { en: 'Lot', it: 'Lotto', zh: '批次' },
  { en: 'COB bar', it: 'Barra COB', zh: 'COB 灯条' },
  { en: 'Module', it: 'Modulo', zh: '模组' },
  { en: 'Bar', it: 'Barra', zh: '灯条' },
  { en: 'String', it: 'Linea', zh: '串接' },
  { en: 'Follow-up', it: 'Verifica', zh: '跟踪' },
  { en: 'Dielectric', it: 'Dielettrico', zh: '绝缘' },
  { en: 'Copper', it: 'Rame', zh: '铜阻' },
  { en: 'Standard', it: 'Norma', zh: '标准' },
  { en: 'Blend', it: 'Fusione', zh: '混光' },
  { en: 'Run', it: 'Tratta', zh: '线路' },
  { en: 'Face', it: 'Faccia', zh: '面板' },
  { en: 'Both ends', it: 'Due capi', zh: '双端' },
  { en: 'Load', it: 'Carico', zh: '负载' },
  { en: 'Rails', it: 'Binari', zh: '母线' },
  { en: 'Vent', it: 'Sfiato', zh: '透气阀' },
  { en: 'Drain', it: 'Scarico', zh: '排水孔' },
  { en: 'Opal', it: 'Opale', zh: '乳白' },
  { en: 'Depth', it: 'Profondità', zh: '深度' },
  { en: 'Margin', it: 'Margine', zh: '余量' },
  { en: 'Cast', it: 'Colato', zh: '浇铸' },
  { en: 'Haze', it: 'Velo', zh: '雾度' },
  { en: 'Hours', it: 'Ore', zh: '小时' },
  { en: 'Lead', it: 'Cavo', zh: '引线' },
  { en: 'Silicone', it: 'Silicone', zh: '硅胶' },
  { en: 'Torque', it: 'Coppia', zh: '扭矩' },
  { en: 'Step', it: 'Passo', zh: '步长' },
  { en: 'Batch', it: 'Lotto', zh: '批次' },
  { en: 'Spec', it: 'Specifica', zh: '规格' },
  { en: 'Clause', it: 'Comma', zh: '条款' },
  { en: 'Soak', it: 'Immersione', zh: '浸泡' },
  { en: 'Void', it: 'Annulla', zh: '失效' },
  { en: 'Golden', it: 'Riferimento', zh: '封样' },
  { en: 'Record', it: 'Verbale', zh: '记录' },
  { en: 'Photo', it: 'Foto', zh: '照片' },
  { en: 'Target', it: 'Obiettivo', zh: '目标' },
  { en: 'Pitch', it: 'Passo', zh: '间距' },
  { en: 'Driver', it: 'Alimentatore', zh: '电源' },
  { en: 'Static', it: 'Carica', zh: '静电' },
  { en: 'Solvent', it: 'Solvente', zh: '溶剂' },
  { en: 'Cloth', it: 'Panno', zh: '抹布' },
  { en: 'Cycle', it: 'Ciclo', zh: '循环' },
  { en: 'Cold', it: 'Freddo', zh: '低温' },
  { en: 'Hot', it: 'Caldo', zh: '高温' },
  { en: 'Ambient', it: 'Ambiente', zh: '环境' },
  { en: 'Reach', it: 'Accesso', zh: '可达' },
  { en: 'Gland', it: 'Pressacavo', zh: '格兰头' },
  { en: 'ANGLE', it: 'ANGOLO', zh: '角度' },
  { en: 'DEPTH', it: 'PROFONDITÀ', zh: '深度' },
  { en: 'ONE CHANGE', it: 'UNA MODIFICA', zh: '单变量' },
  { en: 'PART NUMBER', it: 'CODICE', zh: '型号' },
  { en: 'LABEL FIRST', it: "PRIMA L'ETICHETTA", zh: '先拍标签' },
  { en: 'TWO READINGS', it: 'DUE LETTURE', zh: '两个读数' },
  { en: 'ONE ANSWER', it: 'UNA RISPOSTA', zh: '一次答复' },
  { en: 'KEEP THE PART', it: 'TENETE IL PEZZO', zh: '留住坏件' },
];

const LOOKUP = new Map<string, Row>();
for (const row of CODES) LOOKUP.set(row.en, row);

/** Localised row label for a note table; falls back to the English code. */
export function ratingCode(lang: string, code: string): string {
  const row = LOOKUP.get(code.trim());
  return (row && row[lang]) || code;
}
