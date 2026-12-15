import { withTW } from './tw';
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
  'art.toc': 'On this page',
    'art.crumbs': 'Technical notes',
    'art.inShort': 'In short',
    'art.faq': 'Questions this answers',
    'art.related': 'Goes with',
    'art.relatedLead': 'The pages where these numbers are specified.',
    'art.min': 'min read',
    'art.back': 'All technical Q&A',
    'art.more': 'More technical notes',
    'art.moreLead': 'One question per note, answered from the standard and the drawing rather than from a catalogue.',
    'art.prev': 'Previous note',
    'art.next': 'Next note',
  },
  zh: {
  'art.toc': '本页内容',
    'art.crumbs': '技术笔记',
    'art.inShort': '要点',
    'art.faq': '这篇回答的问题',
    'art.related': '配套阅读',
    'art.relatedLead': '这些数字被写进规格的那几个页面。',
    'art.min': '分钟读完',
    'art.back': '回到技术问答总表',
    'art.more': '更多技术笔记',
    'art.moreLead': '一篇只解一个问题，答案来自标准与图纸，不是来自产品目录。',
    'art.prev': '上一篇',
    'art.next': '下一篇',
  },
  ar: {
  'art.toc': 'في هذه الصفحة',
    'art.crumbs': 'ملاحظات فنية',
    'art.inShort': 'باختصار',
    'art.faq': 'الأسئلة التي يجيب عنها',
    'art.related': 'يُقرأ مع',
    'art.relatedLead': 'الصفحات التي تُكتب فيها هذه الأرقام ضمن المواصفة.',
    'art.min': 'دقائق قراءة',
    'art.back': 'كل الأسئلة الفنية',
    'art.more': 'ملاحظات فنية أخرى',
    'art.moreLead': 'ملاحظة لكل سؤال، والجواب من المعيار والرسم لا من الكتالوج.',
    'art.prev': 'الملاحظة السابقة',
    'art.next': 'الملاحظة التالية',
  },
  es: {
  'art.toc': 'En esta página',
    'art.crumbs': 'Notas técnicas',
    'art.inShort': 'En breve',
    'art.faq': 'Preguntas que responde',
    'art.related': 'Se lee con',
    'art.relatedLead': 'Las páginas donde estos números entran en la especificación.',
    'art.min': 'min de lectura',
    'art.back': 'Todas las preguntas técnicas',
    'art.more': 'Más notas técnicas',
    'art.moreLead': 'Una pregunta por nota, respondida desde la norma y el plano, no desde un catálogo.',
    'art.prev': 'Nota anterior',
    'art.next': 'Nota siguiente',
  },
  ru: {
  'art.toc': 'На этой странице',
    'art.crumbs': 'Технические заметки',
    'art.inShort': 'Коротко',
    'art.faq': 'На какие вопросы отвечает',
    'art.related': 'Читать вместе с',
    'art.relatedLead': 'Страницы, где эти числа попадают в спецификацию.',
    'art.min': 'мин чтения',
    'art.back': 'Все технические вопросы',
    'art.more': 'Другие технические заметки',
    'art.moreLead': 'Одна заметка — один вопрос, ответ из стандарта и чертежа, а не из каталога.',
    'art.prev': 'Предыдущая заметка',
    'art.next': 'Следующая заметка',
  },
  de: {
  'art.toc': 'Auf dieser Seite',
    'art.crumbs': 'Technische Notizen',
    'art.inShort': 'Kurz gesagt',
    'art.faq': 'Fragen, die hier beantwortet werden',
    'art.related': 'Gehört zusammen mit',
    'art.relatedLead': 'Die Seiten, auf denen diese Zahlen in die Spezifikation gehen.',
    'art.min': 'Min. Lesezeit',
    'art.back': 'Alle technischen Fragen',
    'art.more': 'Weitere technische Notizen',
    'art.moreLead': 'Eine Notiz, eine Frage — beantwortet aus Norm und Zeichnung, nicht aus dem Katalog.',
    'art.prev': 'Vorherige Notiz',
    'art.next': 'Nächste Notiz',
  },
  fr: {
  'art.toc': 'Sur cette page',
    'art.crumbs': 'Notes techniques',
    'art.inShort': 'En bref',
    'art.faq': 'Questions auxquelles cela répond',
    'art.related': 'À lire avec',
    'art.relatedLead': 'Les pages où ces chiffres entrent dans la spécification.',
    'art.min': 'min de lecture',
    'art.back': 'Toutes les questions techniques',
    'art.more': 'Autres notes techniques',
    'art.moreLead': 'Une note par question, répondue depuis la norme et le plan, pas depuis un catalogue.',
    'art.prev': 'Note précédente',
    'art.next': 'Note suivante',
  },
  ja: {
  'art.toc': 'この記事の内容',
    'art.crumbs': '技術ノート',
    'art.inShort': '要点',
    'art.faq': 'この記事が答える質問',
    'art.related': 'あわせて読む',
    'art.relatedLead': 'これらの数値が仕様に載るページです。',
    'art.min': '分で読めます',
    'art.back': '技術 Q&A 一覧へ',
    'art.more': '他の技術ノート',
    'art.moreLead': '1 本 1 問。答えはカタログではなく、規格と図面から。',
    'art.prev': '前のノート',
    'art.next': '次のノート',
  },
  ko: {
  'art.toc': '이 문서의 목차',
    'art.crumbs': '기술 노트',
    'art.inShort': '요점',
    'art.faq': '이 글이 답하는 질문',
    'art.related': '함께 보기',
    'art.relatedLead': '이 숫자들이 사양에 들어가는 페이지입니다.',
    'art.min': '분 소요',
    'art.back': '기술 Q&A 전체',
    'art.more': '다른 기술 노트',
    'art.moreLead': '한 글에 한 질문. 답은 카탈로그가 아니라 규격과 도면에서 나옵니다.',
    'art.prev': '이전 노트',
    'art.next': '다음 노트',
  },
  it: {
  'art.toc': 'In questa pagina',
    'art.crumbs': 'Note tecniche',
    'art.inShort': 'In breve',
    'art.faq': 'Le domande a cui risponde',
    'art.related': 'Da leggere con',
    'art.relatedLead': 'Le pagine in cui questi numeri entrano nella specifica.',
    'art.min': 'min di lettura',
    'art.back': 'Tutte le domande tecniche',
    'art.more': 'Altre note tecniche',
    'art.moreLead': 'Una nota per domanda: la risposta viene dalla norma e dal disegno, non dal catalogo.',
    'art.prev': 'Nota precedente',
    'art.next': 'Nota successiva',
  },
  pt: {
  'art.toc': 'Nesta página',
    'art.crumbs': 'Notas técnicas',
    'art.inShort': 'Em resumo',
    'art.faq': 'Perguntas que este texto responde',
    'art.related': 'Leia junto com',
    'art.relatedLead': 'As páginas em que estes números entram na especificação.',
    'art.min': 'min de leitura',
    'art.back': 'Todas as perguntas técnicas',
    'art.more': 'Mais notas técnicas',
    'art.moreLead': 'Uma nota por pergunta: a resposta vem da norma e do desenho, não do catálogo.',
    'art.prev': 'Nota anterior',
    'art.next': 'Próxima nota',
  },
  vi: {
  'art.toc': 'Trong bài này',
    'art.crumbs': 'Ghi chú kỹ thuật',
    'art.inShort': 'Tóm lại',
    'art.faq': 'Những câu hỏi bài này trả lời',
    'art.related': 'Đọc kèm',
    'art.relatedLead': 'Những trang ghi các con số này vào phần thông số.',
    'art.min': 'phút đọc',
    'art.back': 'Toàn bộ hỏi đáp kỹ thuật',
    'art.more': 'Ghi chú kỹ thuật khác',
    'art.moreLead': 'Mỗi bài một câu hỏi, trả lời từ tiêu chuẩn và bản vẽ chứ không từ danh mục sản phẩm.',
    'art.prev': 'Ghi chú trước',
    'art.next': 'Ghi chú tiếp theo',
  },
  id: {
  'art.toc': 'Di halaman ini',
    'art.crumbs': 'Catatan teknis',
    'art.inShort': 'Singkatnya',
    'art.faq': 'Pertanyaan yang dijawab di sini',
    'art.related': 'Baca bersama',
    'art.relatedLead': 'Halaman tempat angka-angka ini masuk ke spesifikasi.',
    'art.min': 'menit baca',
    'art.back': 'Semua tanya jawab teknis',
    'art.more': 'Catatan teknis lainnya',
    'art.moreLead': 'Satu catatan satu pertanyaan, dijawab dari standar dan gambar kerja, bukan dari katalog.',
    'art.prev': 'Catatan sebelumnya',
    'art.next': 'Catatan berikutnya',
  },  th: {
    'art.toc': 'ในหน้านี้',
    'art.crumbs': 'บันทึกทางเทคนิค',
    'art.inShort': 'สรุปสั้น ๆ',
    'art.faq': 'คำถามที่บทความนี้ตอบ',
    'art.related': 'อ่านควบกับ',
    'art.relatedLead': 'หน้าที่ตัวเลขเหล่านี้ถูกเขียนลงในสเปก',
    'art.min': 'นาทีในการอ่าน',
    'art.back': 'ถาม-ตอบทางเทคนิคทั้งหมด',
    'art.more': 'บันทึกทางเทคนิคอื่น ๆ',
    'art.moreLead': 'หนึ่งบันทึกตอบหนึ่งคำถาม คำตอบมาจากมาตรฐานและแบบก่อสร้าง ไม่ใช่จากแคตตาล็อก',
    'art.prev': 'บันทึกก่อนหน้า',
    'art.next': 'บันทึกถัดไป',
  },

  hi: {
  'art.toc': 'इस पृष्ठ पर',
    'art.crumbs': 'तकनीकी नोट्स',
    'art.inShort': 'संक्षेप में',
    'art.faq': 'इस नोट के जवाब',
    'art.related': 'साथ पढ़ें',
    'art.relatedLead': 'वे पेज जहाँ ये अंक स्पेक में लिखे जाते हैं।',
    'art.min': 'मिनट में पढ़ें',
    'art.back': 'सारे तकनीकी सवाल-जवाब',
    'art.more': 'दूसरे तकनीकी नोट्स',
    'art.moreLead': 'एक नोट, एक सवाल — जवाब मानक और ड्रॉइंग से, कैटलॉग से नहीं।',
    'art.prev': 'पिछला नोट',
    'art.next': 'अगला नोट',
  },
};
articleUi.tr = {
  'art.toc': 'Bu sayfada',
  'art.crumbs': 'Teknik notlar',
  'art.inShort': 'Kısaca',
  'art.faq': 'Bu notun yanıtladığı sorular',
  'art.related': 'Birlikte okunur',
  'art.relatedLead': 'Bu rakamların şartnameye girdiği sayfalar.',
  'art.min': 'dk okuma',
  'art.back': 'Tüm teknik sorular',
  'art.more': 'Diğer teknik notlar',
  'art.moreLead': 'Her notta tek soru; cevap katalogdan değil, standarttan ve çizimden.',
  'art.prev': 'Önceki not',
  'art.next': 'Sonraki not',
};
withTW(articleUi);

export function at(lang: Lang, key: string): string {
  return articleUi[lang]?.[key] ?? articleUi.en[key] ?? key;
}

/* Malay — article chrome. The 33 notes are merged one batch at a time into
   articles.json by tools/merge-lang.py so each one can be checked before it goes in. */
const MS_ART: Record<string, string> = {
  "art.toc": "Dalam halaman ini",
  'art.crumbs': 'Nota teknikal',
  'art.inShort': 'Ringkasnya',
  'art.faq': 'Soalan yang dijawab di sini',
  'art.related': 'Dibaca bersama',
  'art.relatedLead': 'Halaman tempat angka ini masuk ke dalam spesifikasi.',
  'art.min': 'min bacaan',
  'art.back': 'Semua soal jawab teknikal',
  'art.more': 'Nota teknikal lain',
  'art.moreLead': 'Satu soalan satu nota, dijawab daripada piawaian dan lukisan, bukan daripada katalog.',
  'art.prev': 'Nota sebelum',
  'art.next': 'Nota seterusnya',
};
Object.assign(articleUi, { ms: { ...(articleUi.ms ?? {}), ...MS_ART } });

/* Dutch — article chrome. */
const NL_ART: Record<string, string> = {
  "art.toc": "Op deze pagina",
  'art.crumbs': 'Technische notities',
  'art.inShort': 'In het kort',
  'art.faq': 'Vragen die dit beantwoordt',
  'art.related': 'Lees samen met',
  'art.relatedLead': 'De pagina’s waar deze getallen in de specificatie staan.',
  'art.min': 'min leestijd',
  'art.back': 'Alle technische Q&A',
  'art.more': 'Meer technische notities',
  'art.moreLead': 'Eén vraag per notitie, beantwoord vanuit de norm en de tekening in plaats van vanuit een catalogus.',
  'art.prev': 'Vorige notitie',
  'art.next': 'Volgende notitie',
};
Object.assign(articleUi, { nl: { ...(articleUi.nl ?? {}), ...NL_ART } });

/* PL_WAVE */
const PL_ART: Dict = {
  "art.toc": "Na tej stronie",
  "art.crumbs": "Notatki techniczne",
  "art.inShort": "W skrócie",
  "art.faq": "Na jakie pytania to odpowiada",
  "art.related": "Pasuje do",
  "art.relatedLead": "Strony, na których te liczby są wyspecyfikowane.",
  "art.min": "min czytania",
  "art.back": "Wszystkie pytania techniczne",
  "art.more": "Więcej notatek technicznych",
  "art.moreLead": "Jedno pytanie na notatkę, odpowiadane z normy i rysunku, a nie z katalogu.",
  "art.prev": "Poprzednia notatka",
  "art.next": "Następna notatka",
};

Object.assign(articleUi, { pl: { ...(articleUi.pl ?? {}), ...PL_ART } });

/* CS_WAVE */
const CS_ART: Record<string, string> = {
  "art.toc": "Na této stránce",
  "art.crumbs": "Technické poznámky",
  "art.inShort": "Stručně",
  "art.faq": "Na co to odpovídá",
  "art.related": "Souvisí s",
  "art.relatedLead": "Stránky, kde se tyto hodnoty specifikují.",
  "art.min": "min čtení",
  "art.back": "Všechny technické dotazy",
  "art.more": "Další technické poznámky",
  "art.moreLead": "Jedna otázka na poznámku, odpovězená z normy a z výkresu, ne z katalogu.",
  "art.prev": "Předchozí poznámka",
  "art.next": "Další poznámka",
};
Object.assign(articleUi, { cs: { ...(articleUi.cs ?? {}), ...CS_ART } });

/* RO_ART_WAVE */
Object.assign(articleUi, { ro: { ...(articleUi.ro ?? {}), ...{
  "art.toc": "Pe această pagină",
  "art.crumbs": "Note tehnice",
  "art.inShort": "Pe scurt",
  "art.faq": "Întrebările la care răspunde",
  "art.related": "Merge cu",
  "art.relatedLead": "Paginile unde se specifică aceste cifre.",
  "art.min": "min de citit",
  "art.back": "Toate întrebările tehnice",
  "art.more": "Mai multe note tehnice",
  "art.moreLead": "O întrebare pe notă, cu răspuns din standard și din desen, nu din catalog.",
  "art.prev": "Nota anterioară",
  "art.next": "Nota următoare",
} } });

/* HE_ARTICLE */
const HE_ART: Record<string, string> = {
  "art.toc": "בעמוד הזה",
  "art.crumbs": "הערות טכניות",
  "art.inShort": "בקצרה",
  "art.faq": "שאלות שהמאמר עונה עליהן",
  "art.related": "הולך יחד עם",
  "art.relatedLead": "העמודים שבהם הנתונים האלה מפורטים.",
  "art.min": "דקות קריאה",
  "art.back": "לכל השאלות הטכניות",
  "art.more": "הערות טכניות נוספות",
  "art.moreLead": "שאלה אחת לכל הערה, נענית מהתקן ומהשרטוט ולא מקטלוג.",
  "art.prev": "ההערה הקודמת",
  "art.next": "ההערה הבאה",
};
articleUi.he = { ...(articleUi.he ?? {}), ...HE_ART };

/* EL_ARTICLE */
const EL_ART: Record<string, string> = {
  "art.toc": "Σε αυτή τη σελίδα",
  "art.crumbs": "Τεχνικές σημειώσεις",
  "art.inShort": "Με λίγα λόγια",
  "art.faq": "Τι απαντά αυτό",
  "art.related": "Πάει μαζί με",
  "art.relatedLead": "Οι σελίδες όπου προδιαγράφονται αυτά τα νούμερα.",
  "art.min": "λεπτά ανάγνωσης",
  "art.back": "Όλες οι τεχνικές ερωτήσεις",
  "art.more": "Περισσότερες τεχνικές σημειώσεις",
  "art.moreLead": "Μία ερώτηση ανά σημείωση, απαντημένη από το πρότυπο και το σχέδιο, όχι από κατάλογο.",
  "art.prev": "Προηγούμενη σημείωση",
  "art.next": "Επόμενη σημείωση",
};
articleUi.el = { ...(articleUi.el ?? {}), ...EL_ART };
