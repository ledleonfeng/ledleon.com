import { withTW } from './tw';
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
  { en: 'Drop', it: 'Caduta', zh: '压降', pt: 'Queda', de: 'Spannungsfall', es: 'Caída', fr: 'Chute', ja: '電圧降下', ko: '전압강하', ru: 'Падение', ar: 'هبوط الجهد' },
  { en: 'Mixing', it: 'Miscela', zh: '混批', pt: 'Mistura', de: 'Mischen', es: 'Mezclado', fr: 'Mixage', ja: '混在', ko: '혼용', ru: 'Смешивание', ar: 'خلط' },
  { en: 'Moulded', it: 'Stampato', zh: '注塑', pt: 'Injetado', de: 'Gespritzt', es: 'Inyectado', fr: 'Moulé', ja: '一体成形', ko: '일체 성형', ru: 'Литой корпус', ar: 'مقولب' },
  { en: 'Potted', it: 'Incapsulato', zh: '灌封', pt: 'Encapsulado', de: 'Vergossen', es: 'Encapsulado', fr: 'Enrobé', ja: 'ポッティング', ko: '포팅', ru: 'Залитой', ar: 'مصبوب بالراتنج' },
  { en: 'Tooling', it: 'Attrezzaggio', zh: '开模', pt: 'Ferramental', de: 'Werkzeug', es: 'Molde', fr: 'Moule', ja: '金型', ko: '금형', ru: 'Пресс-форма', ar: 'قالب' },
  { en: 'Service', it: 'Manutenzione', zh: '维护', pt: 'Manutenção', de: 'Wartung', es: 'Mantenimiento', fr: 'Maintenance', ja: '保守', ko: '유지보수', ru: 'Обслуживание', ar: 'صيانة' },
  { en: 'Edge', it: 'Bordo', zh: '边缘', pt: 'Borda', de: 'Rand', es: 'Borde', fr: 'Bord', ja: '端部', ko: '가장자리', ru: 'Край', ar: 'الحافة' },
  { en: 'Bin', it: 'Bin', zh: '档位', pt: 'Bin', de: 'Bin', es: 'Bin', fr: 'Bin', ja: 'ビン', ko: '빈', ru: 'Бин', ar: 'فئة' },
  { en: 'CCT', it: 'CCT', zh: '色温', pt: 'CCT', de: 'CCT', es: 'CCT', fr: 'CCT', ja: 'CCT', ko: 'CCT', ru: 'CCT', ar: 'CCT' },
  { en: 'duv', it: 'duv', zh: '色偏', pt: 'duv', de: 'duv', es: 'duv', fr: 'duv', ja: 'duv', ko: 'duv', ru: 'duv', ar: 'duv' },
  { en: 'Lot', it: 'Lotto', zh: '批次', pt: 'Lote', de: 'Los', es: 'Lote', fr: 'Lot', ja: 'ロット', ko: '로트', ru: 'Партия', ar: 'دفعة' },
  { en: 'COB bar', it: 'Barra COB', zh: 'COB 灯条', pt: 'Barra COB', de: 'COB-Leiste', es: 'Barra COB', fr: 'Réglette COB', ja: 'COBバー', ko: 'COB 바', ru: 'Планка COB', ar: 'شريط COB' },
  { en: 'Module', it: 'Modulo', zh: '模组', pt: 'Módulo', de: 'Modul', es: 'Módulo', fr: 'Module', ja: 'モジュール', ko: '모듈', ru: 'Модуль', ar: 'وحدة' },
  { en: 'Bar', it: 'Barra', zh: '灯条', pt: 'Barra', de: 'Leiste', es: 'Barra', fr: 'Réglette', ja: 'バー', ko: '바', ru: 'Планка', ar: 'شريط' },
  { en: 'String', it: 'Linea', zh: '串接', pt: 'Linha', de: 'Strang', es: 'Línea', fr: 'Ligne', ja: '系統', ko: '라인', ru: 'Цепь', ar: 'خط' },
  { en: 'Follow-up', it: 'Verifica', zh: '跟踪', pt: 'Acompanhamento', de: 'Nachverfolgung', es: 'Seguimiento', fr: 'Suivi', ja: 'フォロー', ko: '후속', ru: 'Контроль', ar: 'متابعة' },
  { en: 'Dielectric', it: 'Dielettrico', zh: '绝缘', pt: 'Dielétrico', de: 'Dielektrikum', es: 'Dieléctrico', fr: 'Diélectrique', ja: '絶縁層', ko: '절연층', ru: 'Диэлектрик', ar: 'عازل' },
  { en: 'Copper', it: 'Rame', zh: '铜阻', pt: 'Cobre', de: 'Kupfer', es: 'Cobre', fr: 'Cuivre', ja: '銅', ko: '구리', ru: 'Медь', ar: 'نحاس' },
  { en: 'Standard', it: 'Norma', zh: '标准', pt: 'Norma', de: 'Norm', es: 'Norma', fr: 'Norme', ja: '規格', ko: '규격', ru: 'Норма', ar: 'معيار' },
  { en: 'Blend', it: 'Fusione', zh: '混光', pt: 'Sobreposição', de: 'Mischung', es: 'Mezcla', fr: 'Mélange', ja: '混合', ko: '혼합', ru: 'Смесь', ar: 'مزيج' },
  { en: 'Run', it: 'Tratta', zh: '线路', pt: 'Trecho', de: 'Strecke', es: 'Tramo', fr: 'Tronçon', ja: '区間', ko: '구간', ru: 'Участок', ar: 'مقطع' },
  { en: 'Face', it: 'Faccia', zh: '面板', pt: 'Face', de: 'Front', es: 'Cara', fr: 'Face', ja: '面', ko: '면', ru: 'Полотно', ar: 'الوجه' },
  { en: 'Both ends', it: 'Due capi', zh: '双端', pt: 'Duas pontas', de: 'Beide Enden', es: 'Dos extremos', fr: 'Deux bouts', ja: '両端', ko: '양단', ru: 'Оба конца', ar: 'الطرفان' },
  { en: 'Load', it: 'Carico', zh: '负载', pt: 'Carga', de: 'Last', es: 'Carga', fr: 'Charge', ja: '負荷', ko: '부하', ru: 'Нагрузка', ar: 'حمل' },
  { en: 'Rails', it: 'Binari', zh: '母线', pt: 'Barramentos', de: 'Schienen', es: 'Colectoras', fr: 'Barres', ja: '母線', ko: '모선', ru: 'Шины', ar: 'قضبان التغذية' },
  { en: 'Vent', it: 'Sfiato', zh: '透气阀', pt: 'Respiro', de: 'Belüftung', es: 'Respiradero', fr: 'Évent', ja: 'ベント', ko: '벤트', ru: 'Клапан', ar: 'صمام تنفيس' },
  { en: 'Drain', it: 'Scarico', zh: '排水孔', pt: 'Dreno', de: 'Ablauf', es: 'Drenaje', fr: 'Drain', ja: '排水', ko: '배수', ru: 'Дренаж', ar: 'تصريف' },
  { en: 'Opal', it: 'Opale', zh: '乳白', pt: 'Opalino', de: 'Opal', es: 'Opal', fr: 'Opale', ja: '乳白', ko: '유백', ru: 'Опал', ar: 'أوبال' },
  { en: 'Depth', it: 'Profondità', zh: '深度', pt: 'Profundidade', de: 'Tiefe', es: 'Profundidad', fr: 'Profondeur', ja: '奥行', ko: '깊이', ru: 'Глубина', ar: 'العمق' },
  { en: 'Margin', it: 'Margine', zh: '余量', pt: 'Margem', de: 'Reserve', es: 'Margen', fr: 'Marge', ja: '余裕', ko: '여유', ru: 'Запас', ar: 'هامش' },
  { en: 'Cast', it: 'Colato', zh: '浇铸', pt: 'Fundido', de: 'Gegossen', es: 'Colado', fr: 'Coulé', ja: 'キャスト', ko: '캐스트', ru: 'Литьевой', ar: 'مصبوب' },
  { en: 'Haze', it: 'Velo', zh: '雾度', pt: 'Névoa', de: 'Trübung', es: 'Veladura', fr: 'Voile', ja: 'ヘイズ', ko: '헤이즈', ru: 'Мутность', ar: 'عكارة' },
  { en: 'Hours', it: 'Ore', zh: '小时', pt: 'Horas', de: 'Stunden', es: 'Horas', fr: 'Heures', ja: '時間', ko: '시간', ru: 'Часы', ar: 'ساعات' },
  { en: 'Lead', it: 'Cavo', zh: '引线', pt: 'Cabo', de: 'Kabel', es: 'Cable', fr: 'Câble', ja: 'リード線', ko: '리드선', ru: 'Провод', ar: 'سلك' },
  { en: 'Silicone', it: 'Silicone', zh: '硅胶', pt: 'Silicone', de: 'Silikon', es: 'Silicona', fr: 'Silicone', ja: 'シリコーン', ko: '실리콘', ru: 'Силикон', ar: 'سيليكون' },
  { en: 'Torque', it: 'Coppia', zh: '扭矩', pt: 'Torque', de: 'Drehmoment', es: 'Par', fr: 'Couple', ja: 'トルク', ko: '토크', ru: 'Момент', ar: 'عزم' },
  { en: 'Step', it: 'Passo', zh: '步长', pt: 'Passo', de: 'Step', es: 'Paso', fr: 'Pas', ja: 'ステップ', ko: '스텝', ru: 'Ступень', ar: 'خطوة' },
  { en: 'Batch', it: 'Lotto', zh: '批次', pt: 'Lote', de: 'Charge', es: 'Partida', fr: 'Série', ja: 'バッチ', ko: '배치', ru: 'Серия', ar: 'دفعة إنتاج' },
  { en: 'Spec', it: 'Specifica', zh: '规格', pt: 'Especificação', de: 'Spezifikation', es: 'Especificación', fr: 'Spécification', ja: '仕様', ko: '사양', ru: 'Спецификация', ar: 'مواصفة' },
  { en: 'Clause', it: 'Comma', zh: '条款', pt: 'Cláusula', de: 'Abschnitt', es: 'Cláusula', fr: 'Article', ja: '条項', ko: '조항', ru: 'Пункт', ar: 'بند' },
  { en: 'Soak', it: 'Immersione', zh: '浸泡', pt: 'Imersão', de: 'Tauchbad', es: 'Inmersión', fr: 'Immersion', ja: '浸漬', ko: '침지', ru: 'Погружение', ar: 'غمر' },
  { en: 'Void', it: 'Annulla', zh: '失效', pt: 'Anula', de: 'Ungültig', es: 'Anula', fr: 'Annule', ja: '無効', ko: '무효', ru: 'Отмена', ar: 'إبطال' },
  { en: 'Golden', it: 'Riferimento', zh: '封样', pt: 'Referência', de: 'Referenz', es: 'Patrón', fr: 'Référence', ja: '基準品', ko: '기준품', ru: 'Эталон', ar: 'عينة مرجعية' },
  { en: 'Record', it: 'Verbale', zh: '记录', pt: 'Registro', de: 'Protokoll', es: 'Registro', fr: 'Relevé', ja: '記録', ko: '기록', ru: 'Протокол', ar: 'سجل' },
  { en: 'Photo', it: 'Foto', zh: '照片', pt: 'Foto', de: 'Foto', es: 'Foto', fr: 'Photo', ja: '写真', ko: '사진', ru: 'Фото', ar: 'صورة' },
  { en: 'Target', it: 'Obiettivo', zh: '目标', pt: 'Meta', de: 'Ziel', es: 'Objetivo', fr: 'Cible', ja: '目標', ko: '목표', ru: 'Цель', ar: 'هدف' },
  { en: 'Pitch', it: 'Passo', zh: '间距', pt: 'Passo', de: 'Raster', es: 'Distancia', fr: 'Entraxe', ja: 'ピッチ', ko: '피치', ru: 'Шаг', ar: 'تباعد' },
  { en: 'Driver', it: 'Alimentatore', zh: '电源', pt: 'Fonte', de: 'Netzteil', es: 'Fuente', fr: 'Alimentation', ja: '電源', ko: '전원', ru: 'Блок питания', ar: 'مغذي' },
  { en: 'Static', it: 'Carica', zh: '静电', pt: 'Estática', de: 'Statik', es: 'Estática', fr: 'Statique', ja: '静電気', ko: '정전기', ru: 'Статика', ar: 'كهرباء ساكنة' },
  { en: 'Solvent', it: 'Solvente', zh: '溶剂', pt: 'Solvente', de: 'Lösungsmittel', es: 'Disolvente', fr: 'Solvant', ja: '溶剤', ko: '용제', ru: 'Растворитель', ar: 'مذيب' },
  { en: 'Cloth', it: 'Panno', zh: '抹布', pt: 'Pano', de: 'Tuch', es: 'Paño', fr: 'Chiffon', ja: '布', ko: '천', ru: 'Салфетка', ar: 'قماش' },
  { en: 'Cycle', it: 'Ciclo', zh: '循环', pt: 'Ciclo', de: 'Zyklus', es: 'Ciclo', fr: 'Cycle', ja: 'サイクル', ko: '사이클', ru: 'Цикл', ar: 'دورة' },
  { en: 'Cold', it: 'Freddo', zh: '低温', pt: 'Frio', de: 'Kälte', es: 'Frío', fr: 'Froid', ja: '低温', ko: '저온', ru: 'Холод', ar: 'برودة' },
  { en: 'Hot', it: 'Caldo', zh: '高温', pt: 'Calor', de: 'Hitze', es: 'Calor', fr: 'Chaud', ja: '高温', ko: '고온', ru: 'Жара', ar: 'حرارة' },
  { en: 'Ambient', it: 'Ambiente', zh: '环境', pt: 'Ambiente', de: 'Umgebung', es: 'Ambiente', fr: 'Ambiant', ja: '周囲', ko: '주위', ru: 'Среда', ar: 'المحيط' },
  { en: 'Reach', it: 'Accesso', zh: '可达', pt: 'Acesso', de: 'Zugang', es: 'Acceso', fr: 'Accès', ja: 'アクセス', ko: '접근', ru: 'Доступ', ar: 'الوصول' },
  { en: 'Gland', it: 'Pressacavo', zh: '格兰头', pt: 'Prensa-cabo', de: 'Verschraubung', es: 'Prensaestopas', fr: 'Presse-étoupe', ja: 'グランド', ko: '글랜드', ru: 'Ввод', ar: 'جلاند' },
  { en: 'ANGLE', it: 'ANGOLO', zh: '角度', pt: 'ÂNGULO', de: 'WINKEL', es: 'ÁNGULO', fr: 'ANGLE', ja: '角度', ko: '각도', ru: 'УГОЛ', ar: 'الزاوية' },
  { en: 'DEPTH', it: 'PROFONDITÀ', zh: '深度', pt: 'PROFUNDIDADE', de: 'TIEFE', es: 'PROFUNDIDAD', fr: 'PROFONDEUR', ja: '奥行', ko: '깊이', ru: 'ГЛУБИНА', ar: 'العمق' },
  { en: 'ONE CHANGE', it: 'UNA MODIFICA', zh: '单变量', pt: 'UMA MUDANÇA', de: 'EINE ÄNDERUNG', es: 'UN CAMBIO', fr: 'UN CHANGEMENT', ja: '一条件', ko: '한 변수', ru: 'ОДНО ИЗМЕНЕНИЕ', ar: 'تغيير واحد' },
  { en: 'PART NUMBER', it: 'CODICE', zh: '型号', pt: 'CÓDIGO', de: 'ARTIKELNUMMER', es: 'REFERENCIA', fr: 'RÉFÉRENCE', ja: '型番', ko: '품번', ru: 'АРТИКУЛ', ar: 'رمز الطراز' },
  { en: 'LABEL FIRST', it: "PRIMA L'ETICHETTA", zh: '先拍标签', pt: 'ETIQUETA PRIMEIRO', de: 'ETIKETT ZUERST', es: 'ETIQUETA PRIMERO', fr: "ÉTIQUETTE D'ABORD", ja: 'まずラベル', ko: '라벨 먼저', ru: 'СНАЧАЛА ЭТИКЕТКА', ar: 'الملصق أولاً' },
  { en: 'TWO READINGS', it: 'DUE LETTURE', zh: '两个读数', pt: 'DUAS LEITURAS', de: 'ZWEI MESSUNGEN', es: 'DOS LECTURAS', fr: 'DEUX MESURES', ja: '2点測定', ko: '두 번 측정', ru: 'ДВА ЗАМЕРА', ar: 'قراءتان' },
  { en: 'ONE ANSWER', it: 'UNA RISPOSTA', zh: '一次答复', pt: 'UMA RESPOSTA', de: 'EINE ANTWORT', es: 'UNA RESPUESTA', fr: 'UNE RÉPONSE', ja: '一つの回答', ko: '한 번의 답', ru: 'ОДИН ОТВЕТ', ar: 'جواب واحد' },
  { en: 'KEEP THE PART', it: 'TENETE IL PEZZO', zh: '留住坏件', pt: 'GUARDE A PEÇA', de: 'TEIL BEHALTEN', es: 'GUARDE LA PIEZA', fr: 'GARDEZ LA PIÈCE', ja: '不良品を保管', ko: '불량품 보관', ru: 'СОХРАНИТЕ ДЕТАЛЬ', ar: 'احتفظ بالقطعة' },
];
withTW(CODES);

const LOOKUP = new Map<string, Row>();
for (const row of CODES) LOOKUP.set(row.en, row);

/** Localised row label for a note table; falls back to the English code. */
export function ratingCode(lang: string, code: string): string {
  const row = LOOKUP.get(code.trim());
  return (row && row[lang]) || code;
}
