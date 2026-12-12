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
  { en: 'Drop', it: 'Caduta', zh: '压降', pt: 'Queda' },
  { en: 'Mixing', it: 'Miscela', zh: '混批', pt: 'Mistura' },
  { en: 'Moulded', it: 'Stampato', zh: '注塑', pt: 'Injetado' },
  { en: 'Potted', it: 'Incapsulato', zh: '灌封', pt: 'Encapsulado' },
  { en: 'Tooling', it: 'Attrezzaggio', zh: '开模', pt: 'Ferramental' },
  { en: 'Service', it: 'Manutenzione', zh: '维护', pt: 'Manutenção' },
  { en: 'Edge', it: 'Bordo', zh: '边缘', pt: 'Borda' },
  { en: 'Bin', it: 'Bin', zh: '档位', pt: 'Bin' },
  { en: 'CCT', it: 'CCT', zh: '色温', pt: 'CCT' },
  { en: 'duv', it: 'duv', zh: '色偏', pt: 'duv' },
  { en: 'Lot', it: 'Lotto', zh: '批次', pt: 'Lote' },
  { en: 'COB bar', it: 'Barra COB', zh: 'COB 灯条', pt: 'Barra COB' },
  { en: 'Module', it: 'Modulo', zh: '模组', pt: 'Módulo' },
  { en: 'Bar', it: 'Barra', zh: '灯条', pt: 'Barra' },
  { en: 'String', it: 'Linea', zh: '串接', pt: 'Linha' },
  { en: 'Follow-up', it: 'Verifica', zh: '跟踪', pt: 'Acompanhamento' },
  { en: 'Dielectric', it: 'Dielettrico', zh: '绝缘', pt: 'Dielétrico' },
  { en: 'Copper', it: 'Rame', zh: '铜阻', pt: 'Cobre' },
  { en: 'Standard', it: 'Norma', zh: '标准', pt: 'Norma' },
  { en: 'Blend', it: 'Fusione', zh: '混光', pt: 'Sobreposição' },
  { en: 'Run', it: 'Tratta', zh: '线路', pt: 'Trecho' },
  { en: 'Face', it: 'Faccia', zh: '面板', pt: 'Face' },
  { en: 'Both ends', it: 'Due capi', zh: '双端', pt: 'Duas pontas' },
  { en: 'Load', it: 'Carico', zh: '负载', pt: 'Carga' },
  { en: 'Rails', it: 'Binari', zh: '母线', pt: 'Barramentos' },
  { en: 'Vent', it: 'Sfiato', zh: '透气阀', pt: 'Respiro' },
  { en: 'Drain', it: 'Scarico', zh: '排水孔', pt: 'Dreno' },
  { en: 'Opal', it: 'Opale', zh: '乳白', pt: 'Opalino' },
  { en: 'Depth', it: 'Profondità', zh: '深度', pt: 'Profundidade' },
  { en: 'Margin', it: 'Margine', zh: '余量', pt: 'Margem' },
  { en: 'Cast', it: 'Colato', zh: '浇铸', pt: 'Fundido' },
  { en: 'Haze', it: 'Velo', zh: '雾度', pt: 'Névoa' },
  { en: 'Hours', it: 'Ore', zh: '小时', pt: 'Horas' },
  { en: 'Lead', it: 'Cavo', zh: '引线', pt: 'Cabo' },
  { en: 'Silicone', it: 'Silicone', zh: '硅胶', pt: 'Silicone' },
  { en: 'Torque', it: 'Coppia', zh: '扭矩', pt: 'Torque' },
  { en: 'Step', it: 'Passo', zh: '步长', pt: 'Passo' },
  { en: 'Batch', it: 'Lotto', zh: '批次', pt: 'Lote' },
  { en: 'Spec', it: 'Specifica', zh: '规格', pt: 'Especificação' },
  { en: 'Clause', it: 'Comma', zh: '条款', pt: 'Cláusula' },
  { en: 'Soak', it: 'Immersione', zh: '浸泡', pt: 'Imersão' },
  { en: 'Void', it: 'Annulla', zh: '失效', pt: 'Anula' },
  { en: 'Golden', it: 'Riferimento', zh: '封样', pt: 'Referência' },
  { en: 'Record', it: 'Verbale', zh: '记录', pt: 'Registro' },
  { en: 'Photo', it: 'Foto', zh: '照片', pt: 'Foto' },
  { en: 'Target', it: 'Obiettivo', zh: '目标', pt: 'Meta' },
  { en: 'Pitch', it: 'Passo', zh: '间距', pt: 'Passo' },
  { en: 'Driver', it: 'Alimentatore', zh: '电源', pt: 'Fonte' },
  { en: 'Static', it: 'Carica', zh: '静电', pt: 'Estática' },
  { en: 'Solvent', it: 'Solvente', zh: '溶剂', pt: 'Solvente' },
  { en: 'Cloth', it: 'Panno', zh: '抹布', pt: 'Pano' },
  { en: 'Cycle', it: 'Ciclo', zh: '循环', pt: 'Ciclo' },
  { en: 'Cold', it: 'Freddo', zh: '低温', pt: 'Frio' },
  { en: 'Hot', it: 'Caldo', zh: '高温', pt: 'Calor' },
  { en: 'Ambient', it: 'Ambiente', zh: '环境', pt: 'Ambiente' },
  { en: 'Reach', it: 'Accesso', zh: '可达', pt: 'Acesso' },
  { en: 'Gland', it: 'Pressacavo', zh: '格兰头', pt: 'Prensa-cabo' },
  { en: 'ANGLE', it: 'ANGOLO', zh: '角度', pt: 'ÂNGULO' },
  { en: 'DEPTH', it: 'PROFONDITÀ', zh: '深度', pt: 'PROFUNDIDADE' },
  { en: 'ONE CHANGE', it: 'UNA MODIFICA', zh: '单变量', pt: 'UMA MUDANÇA' },
  { en: 'PART NUMBER', it: 'CODICE', zh: '型号', pt: 'CÓDIGO' },
  { en: 'LABEL FIRST', it: "PRIMA L'ETICHETTA", zh: '先拍标签', pt: 'ETIQUETA PRIMEIRO' },
  { en: 'TWO READINGS', it: 'DUE LETTURE', zh: '两个读数', pt: 'DUAS LEITURAS' },
  { en: 'ONE ANSWER', it: 'UNA RISPOSTA', zh: '一次答复', pt: 'UMA RESPOSTA' },
  { en: 'KEEP THE PART', it: 'TENETE IL PEZZO', zh: '留住坏件', pt: 'GUARDE A PEÇA' },
];

const LOOKUP = new Map<string, Row>();
for (const row of CODES) LOOKUP.set(row.en, row);

/** Localised row label for a note table; falls back to the English code. */
export function ratingCode(lang: string, code: string): string {
  const row = LOOKUP.get(code.trim());
  return (row && row[lang]) || code;
}
