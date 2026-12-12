import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Chrome copy for long-form resource articles (/resources/<slug>/).
 *
 * The article body itself lives in src/content/data/articles.json with all nine
 * languages side by side; only the surrounding labels are kept here.
 */
export const articleUi: Record<Lang, Dict> = {
  en: {
    'art.crumbs': 'Technical notes',
    'art.inShort': 'In short',
    'art.faq': 'Questions this answers',
    'art.related': 'Goes with',
    'art.relatedLead': 'The pages where these numbers are specified.',
    'art.min': 'min read',
    'art.back': 'All technical Q&A',
    'art.more': 'More technical notes',
    'art.moreLead': 'One question per note, answered from the standard and the drawing rather than from a catalogue.',
  },
  zh: {
    'art.crumbs': '技术笔记',
    'art.inShort': '要点',
    'art.faq': '这篇回答的问题',
    'art.related': '配套阅读',
    'art.relatedLead': '这些数字被写进规格的那几个页面。',
    'art.min': '分钟读完',
    'art.back': '回到技术问答总表',
    'art.more': '更多技术笔记',
    'art.moreLead': '一篇只解一个问题，答案来自标准与图纸，不是来自产品目录。',
  },
  ar: {
    'art.crumbs': 'ملاحظات فنية',
    'art.inShort': 'باختصار',
    'art.faq': 'الأسئلة التي يجيب عنها',
    'art.related': 'يُقرأ مع',
    'art.relatedLead': 'الصفحات التي تُكتب فيها هذه الأرقام ضمن المواصفة.',
    'art.min': 'دقائق قراءة',
    'art.back': 'كل الأسئلة الفنية',
    'art.more': 'ملاحظات فنية أخرى',
    'art.moreLead': 'ملاحظة لكل سؤال، والجواب من المعيار والرسم لا من الكتالوج.',
  },
  es: {
    'art.crumbs': 'Notas técnicas',
    'art.inShort': 'En breve',
    'art.faq': 'Preguntas que responde',
    'art.related': 'Se lee con',
    'art.relatedLead': 'Las páginas donde estos números entran en la especificación.',
    'art.min': 'min de lectura',
    'art.back': 'Todas las preguntas técnicas',
    'art.more': 'Más notas técnicas',
    'art.moreLead': 'Una pregunta por nota, respondida desde la norma y el plano, no desde un catálogo.',
  },
  ru: {
    'art.crumbs': 'Технические заметки',
    'art.inShort': 'Коротко',
    'art.faq': 'На какие вопросы отвечает',
    'art.related': 'Читать вместе с',
    'art.relatedLead': 'Страницы, где эти числа попадают в спецификацию.',
    'art.min': 'мин чтения',
    'art.back': 'Все технические вопросы',
    'art.more': 'Другие технические заметки',
    'art.moreLead': 'Одна заметка — один вопрос, ответ из стандарта и чертежа, а не из каталога.',
  },
  de: {
    'art.crumbs': 'Technische Notizen',
    'art.inShort': 'Kurz gesagt',
    'art.faq': 'Fragen, die hier beantwortet werden',
    'art.related': 'Gehört zusammen mit',
    'art.relatedLead': 'Die Seiten, auf denen diese Zahlen in die Spezifikation gehen.',
    'art.min': 'Min. Lesezeit',
    'art.back': 'Alle technischen Fragen',
    'art.more': 'Weitere technische Notizen',
    'art.moreLead': 'Eine Notiz, eine Frage — beantwortet aus Norm und Zeichnung, nicht aus dem Katalog.',
  },
  fr: {
    'art.crumbs': 'Notes techniques',
    'art.inShort': 'En bref',
    'art.faq': 'Questions auxquelles cela répond',
    'art.related': 'À lire avec',
    'art.relatedLead': 'Les pages où ces chiffres entrent dans la spécification.',
    'art.min': 'min de lecture',
    'art.back': 'Toutes les questions techniques',
    'art.more': 'Autres notes techniques',
    'art.moreLead': 'Une note par question, répondue depuis la norme et le plan, pas depuis un catalogue.',
  },
  ja: {
    'art.crumbs': '技術ノート',
    'art.inShort': '要点',
    'art.faq': 'この記事が答える質問',
    'art.related': 'あわせて読む',
    'art.relatedLead': 'これらの数値が仕様に載るページです。',
    'art.min': '分で読めます',
    'art.back': '技術 Q&A 一覧へ',
    'art.more': '他の技術ノート',
    'art.moreLead': '1 本 1 問。答えはカタログではなく、規格と図面から。',
  },
  ko: {
    'art.crumbs': '기술 노트',
    'art.inShort': '요점',
    'art.faq': '이 글이 답하는 질문',
    'art.related': '함께 보기',
    'art.relatedLead': '이 숫자들이 사양에 들어가는 페이지입니다.',
    'art.min': '분 소요',
    'art.back': '기술 Q&A 전체',
    'art.more': '다른 기술 노트',
    'art.moreLead': '한 글에 한 질문. 답은 카탈로그가 아니라 규격과 도면에서 나옵니다.',
  },
  it: {
    'art.crumbs': 'Note tecniche',
    'art.inShort': 'In breve',
    'art.faq': 'Le domande a cui risponde',
    'art.related': 'Da leggere con',
    'art.relatedLead': 'Le pagine in cui questi numeri entrano nella specifica.',
    'art.min': 'min di lettura',
    'art.back': 'Tutte le domande tecniche',
    'art.more': 'Altre note tecniche',
    'art.moreLead': 'Una nota per domanda: la risposta viene dalla norma e dal disegno, non dal catalogo.',
  },
  pt: {
    'art.crumbs': 'Notas técnicas',
    'art.inShort': 'Em resumo',
    'art.faq': 'Perguntas que este texto responde',
    'art.related': 'Leia junto com',
    'art.relatedLead': 'As páginas em que estes números entram na especificação.',
    'art.min': 'min de leitura',
    'art.back': 'Todas as perguntas técnicas',
    'art.more': 'Mais notas técnicas',
    'art.moreLead': 'Uma nota por pergunta: a resposta vem da norma e do desenho, não do catálogo.',
  },
};

export function at(lang: Lang, key: string): string {
  return articleUi[lang]?.[key] ?? articleUi.en[key] ?? key;
}
