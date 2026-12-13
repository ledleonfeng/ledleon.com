import { withTW } from './tw';
import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the topic index under /resources/questions/.
 *
 * Four strings only: the questions themselves, the family names and the reading times all
 * come from articles.json / series.json, so the index can never fall out of step with the
 * notes it points at. The lead sentence deliberately carries no count — the number is read
 * from the data and printed above the list.
 *
 * Hebrew and Arabic read the list start-aligned without special-casing: the page uses
 * logical properties throughout, so `direction: rtl` on <html> is enough.
 */
export const asksUi: Record<Lang, Dict> = {
  en: {
    'ask.eyebrow': 'Technical Q&A',
    'ask.title': 'Every question on the site, by topic',
    'ask.chip': 'By question',
    'ask.lead':
      'Each note answers one question. Here they are gathered by the part the question decides — depth, current, sealing, colour or paperwork — so you can start from the question you actually have and land on the note that answers it.',
    'ask.count': 'questions',
    'ask.trade': 'Orders, claims and paperwork',
    'ask.tradeLead': 'Where the money and the documents are settled, not the lumen.',
  },
  zh: {
    'ask.eyebrow': '技术问答',
    'ask.title': '站内所有问题，按主题排',
    'ask.chip': '按问题找',
    'ask.lead':
      '每篇笔记只回答一个问题。这里按问题所决定的那个部件分组——深度、电流、密封、颜色还是单证——你可以从手上真正的问题出发，直接落到回答它的那一篇。',
    'ask.count': '个问题',
    'ask.trade': '订单、索赔与单证',
    'ask.tradeLead': '这里定的是钱和单证，不是流明。',
  },
  /* Written out rather than generated: s2twp leaves 部件 and 单证 alone, and Taiwan copy in
     this market says 零件 and 單據. */
  'zh-TW': {
    'ask.eyebrow': '技術問答',
    'ask.title': '站內所有問題，按主題排',
    'ask.chip': '按問題找',
    'ask.lead':
      '每篇筆記只回答一個問題。這裡依問題所決定的那個零件分組——深度、電流、密封、顏色還是單據——你可以從手上真正的問題出發，直接落到回答它的那一篇。',
    'ask.count': '個問題',
    'ask.trade': '訂單、索賠與單據',
    'ask.tradeLead': '這裡定的是錢和單據，不是流明。',
  },
  ar: {
    'ask.eyebrow': 'أسئلة فنية',
    'ask.title': 'كل أسئلة الموقع، مرتّبة حسب الموضوع',
    'ask.chip': 'حسب السؤال',
    'ask.lead':
      'كل ملاحظة تجيب عن سؤال واحد. وهنا جُمعت حسب القطعة التي يحددها السؤال — العمق أو التيار أو الإحكام أو اللون أو الأوراق — لتبدأ من سؤالك أنت وتنتهي عند الملاحظة التي تجيب عنه.',
    'ask.count': 'سؤالاً',
    'ask.trade': 'الطلبات والمطالبات والأوراق',
    'ask.tradeLead': 'هنا يُحسم المال والأوراق، لا شدة الإضاءة.',
  },
  es: {
    'ask.eyebrow': 'Preguntas técnicas',
    'ask.title': 'Todas las preguntas del sitio, por tema',
    'ask.chip': 'Por pregunta',
    'ask.lead':
      'Cada nota responde a una pregunta. Aquí están agrupadas por la pieza que decide la pregunta —profundidad, corriente, sellado, color o papeles— para que empieces por la duda que tienes y acabes en la nota que la responde.',
    'ask.count': 'preguntas',
    'ask.trade': 'Pedidos, reclamaciones y papeles',
    'ask.tradeLead': 'Aquí se cierran el dinero y los papeles, no los lúmenes.',
  },
  ru: {
    'ask.eyebrow': 'Технические вопросы',
    'ask.title': 'Все вопросы сайта по темам',
    'ask.chip': 'По вопросу',
    'ask.lead':
      'Каждая заметка отвечает на один вопрос. Здесь они собраны по детали, которую этот вопрос определяет — глубина, ток, герметичность, цвет или документы, — чтобы можно было начать со своего вопроса и сразу попасть в заметку с ответом.',
    'ask.count': 'вопросов',
    'ask.trade': 'Заказы, претензии и документы',
    'ask.tradeLead': 'Здесь решают деньги и документы, а не люмены.',
  },
  de: {
    'ask.eyebrow': 'Technische Fragen',
    'ask.title': 'Alle Fragen der Website, nach Thema',
    'ask.chip': 'Nach Frage',
    'ask.lead':
      'Jede Notiz beantwortet eine Frage. Hier stehen sie nach dem Bauteil geordnet, das die Frage entscheidet — Tiefe, Strom, Dichtigkeit, Farbe oder Papiere. So startet man bei der eigenen Frage und landet bei der Notiz, die sie beantwortet.',
    'ask.count': 'Fragen',
    'ask.trade': 'Bestellungen, Reklamationen und Papiere',
    'ask.tradeLead': 'Hier werden Geld und Papiere geklärt, nicht die Lumen.',
  },
  fr: {
    'ask.eyebrow': 'Questions techniques',
    'ask.title': 'Toutes les questions du site, par thème',
    'ask.chip': 'Par question',
    'ask.lead':
      'Chaque note répond à une question. Elles sont ici classées par la pièce que la question tranche — profondeur, courant, étanchéité, couleur ou documents — pour partir de la question que vous vous posez et tomber sur la note qui y répond.',
    'ask.count': 'questions',
    'ask.trade': 'Commandes, litiges et documents',
    'ask.tradeLead': 'Ici se règlent l’argent et les documents, pas les lumens.',
  },
  it: {
    'ask.eyebrow': 'Domande tecniche',
    'ask.title': 'Tutte le domande del sito, per tema',
    'ask.chip': 'Per domanda',
    'ask.lead':
      'Ogni nota risponde a una domanda. Qui sono raccolte per il componente che la domanda decide — profondità, corrente, tenuta, colore o documenti — così si parte dal dubbio che si ha e si arriva alla nota che lo risolve.',
    'ask.count': 'domande',
    'ask.trade': 'Ordini, reclami e documenti',
    'ask.tradeLead': 'Qui si chiudono soldi e documenti, non i lumen.',
  },
  ja: {
    'ask.eyebrow': '技術 Q&A',
    'ask.title': 'サイトの質問をテーマ別に',
    'ask.chip': '質問から探す',
    'ask.lead':
      'ノートは 1 本につき 1 つの質問に答えます。ここでは、その質問が決める部品——奥行き、電流、密封、色、書類——ごとにまとめました。手元の疑問から入れば、答えのノートにそのまま辿り着きます。',
    'ask.count': '件の質問',
    'ask.trade': '受注・クレーム・書類',
    'ask.tradeLead': 'ここで決まるのは金額と書類で、ルーメンではありません。',
  },
  ko: {
    'ask.eyebrow': '기술 Q&A',
    'ask.title': '사이트의 모든 질문을 주제별로',
    'ask.chip': '질문으로 찾기',
    'ask.lead':
      '노트 한 편이 질문 하나에 답합니다. 여기서는 그 질문이 결정하는 부품—깊이, 전류, 밀봉, 색, 서류—별로 모았습니다. 지금 가진 질문에서 출발하면 답이 있는 노트로 바로 이어집니다.',
    'ask.count': '개 질문',
    'ask.trade': '주문·클레임·서류',
    'ask.tradeLead': '여기서 정하는 것은 돈과 서류이지 루멘이 아닙니다.',
  },
  pt: {
    'ask.eyebrow': 'Perguntas técnicas',
    'ask.title': 'Todas as perguntas do site, por tema',
    'ask.chip': 'Por pergunta',
    'ask.lead':
      'Cada nota responde a uma pergunta. Aqui elas estão agrupadas pela peça que a pergunta decide — profundidade, corrente, vedação, cor ou papéis — para começar pela dúvida que você tem e cair na nota que a responde.',
    'ask.count': 'perguntas',
    'ask.trade': 'Pedidos, reclamações e papéis',
    'ask.tradeLead': 'Aqui se acertam o dinheiro e os papéis, não os lúmens.',
  },
  vi: {
    'ask.eyebrow': 'Hỏi đáp kỹ thuật',
    'ask.title': 'Mọi câu hỏi trên site, theo chủ đề',
    'ask.chip': 'Theo câu hỏi',
    'ask.lead':
      'Mỗi ghi chú trả lời một câu hỏi. Ở đây chúng được xếp theo linh kiện mà câu hỏi quyết định — độ sâu, dòng điện, độ kín, màu hay giấy tờ — để bạn bắt đầu từ câu hỏi mình đang có và dừng đúng ở ghi chú trả lời nó.',
    'ask.count': 'câu hỏi',
    'ask.trade': 'Đơn hàng, khiếu nại và giấy tờ',
    'ask.tradeLead': 'Ở đây chốt tiền và giấy tờ, không phải lumen.',
  },
  id: {
    'ask.eyebrow': 'Tanya jawab teknis',
    'ask.title': 'Semua pertanyaan situs, per topik',
    'ask.chip': 'Per pertanyaan',
    'ask.lead':
      'Satu catatan menjawab satu pertanyaan. Di sini semuanya dikelompokkan menurut komponen yang ditentukan pertanyaan itu — kedalaman, arus, kekedapan, warna, atau dokumen — supaya Anda mulai dari pertanyaan yang sedang dihadapi dan berhenti di catatan yang menjawabnya.',
    'ask.count': 'pertanyaan',
    'ask.trade': 'Pesanan, klaim, dan dokumen',
    'ask.tradeLead': 'Di sini yang disepakati uang dan dokumen, bukan lumen.',
  },
  th: {
    'ask.eyebrow': 'ถาม-ตอบทางเทคนิค',
    'ask.title': 'ทุกคำถามในเว็บไซต์ แยกตามหัวข้อ',
    'ask.chip': 'ค้นจากคำถาม',
    'ask.lead':
      'หนึ่งบันทึกตอบหนึ่งคำถาม ที่นี่รวบรวมไว้ตามชิ้นส่วนที่คำถามนั้นเป็นตัวกำหนด — ความลึก กระแส ความแน่นของซีล สี หรือเอกสาร — เริ่มจากคำถามที่คุณมีอยู่ แล้วไปจบที่บันทึกที่ตอบมัน',
    'ask.count': 'คำถาม',
    'ask.trade': 'คำสั่งซื้อ ข้อเรียกร้อง และเอกสาร',
    'ask.tradeLead': 'ตรงนี้ตกลงกันที่เงินและเอกสาร ไม่ใช่ลูเมน',
  },
  hi: {
    'ask.eyebrow': 'तकनीकी सवाल-जवाब',
    'ask.title': 'साइट के सारे सवाल, विषय के हिसाब से',
    'ask.chip': 'सवाल से खोजें',
    'ask.lead':
      'एक नोट एक ही सवाल का जवाब देता है। यहाँ सब उस पुर्ज़े के हिसाब से रखे हैं जिसे वह सवाल तय करता है — गहराई, करंट, सील, रंग या कागज़ात — ताकि आप अपने सवाल से शुरू करें और सीधे जवाब वाले नोट पर पहुँचें।',
    'ask.count': 'सवाल',
    'ask.trade': 'ऑर्डर, दावे और कागज़ात',
    'ask.tradeLead': 'यहाँ पैसा और कागज़ात तय होते हैं, ल्यूमेन नहीं।',
  },
  tr: {
    'ask.eyebrow': 'Teknik sorular',
    'ask.title': 'Sitedeki tüm sorular, konuya göre',
    'ask.chip': 'Soruya göre',
    'ask.lead':
      'Her not bir soruyu yanıtlar. Burada soruların belirlediği parçaya göre toplandılar — derinlik, akım, sızdırmazlık, renk ya da evrak. Aklınızdaki sorudan başlar, yanıtı veren nota varırsınız.',
    'ask.count': 'soru',
    'ask.trade': 'Sipariş, tazminat ve evrak',
    'ask.tradeLead': 'Burada para ve evrak kesinleşir, lümen değil.',
  },
  ms: {
    'ask.eyebrow': 'Soal jawab teknikal',
    'ask.title': 'Semua soalan laman, ikut topik',
    'ask.chip': 'Ikut soalan',
    'ask.lead':
      'Satu nota menjawab satu soalan. Di sini semuanya dikumpulkan mengikut komponen yang ditentukan soalan itu — kedalaman, arus, kekedapan, warna atau dokumen — supaya anda mula daripada soalan yang ada dan berhenti pada nota yang menjawabnya.',
    'ask.count': 'soalan',
    'ask.trade': 'Pesanan, tuntutan dan dokumen',
    'ask.tradeLead': 'Di sini wang dan dokumen diselesaikan, bukan lumen.',
  },
  nl: {
    'ask.eyebrow': 'Technische vragen',
    'ask.title': 'Alle vragen van de site, per onderwerp',
    'ask.chip': 'Per vraag',
    'ask.lead':
      'Elke notitie beantwoordt één vraag. Hier staan ze gegroepeerd naar het onderdeel dat de vraag beslist — diepte, stroom, dichtheid, kleur of papieren. Zo begin je bij je eigen vraag en kom je uit bij de notitie met het antwoord.',
    'ask.count': 'vragen',
    'ask.trade': 'Orders, claims en papieren',
    'ask.tradeLead': 'Hier worden geld en papieren beslecht, niet de lumen.',
  },
  pl: {
    'ask.eyebrow': 'Pytania techniczne',
    'ask.title': 'Wszystkie pytania serwisu, według tematu',
    'ask.chip': 'Według pytania',
    'ask.lead':
      'Jedna notatka odpowiada na jedno pytanie. Tutaj są zebrane według elementu, który pytanie rozstrzyga — głębokość, prąd, szczelność, kolor albo dokumenty — żeby zacząć od własnego pytania i trafić prosto na notatkę z odpowiedzią.',
    'ask.count': 'pytań',
    'ask.trade': 'Zamówienia, reklamacje i dokumenty',
    'ask.tradeLead': 'Tu rozstrzyga się pieniądze i dokumenty, nie lumeny.',
  },
  cs: {
    'ask.eyebrow': 'Technické dotazy',
    'ask.title': 'Všechny otázky webu podle tématu',
    'ask.chip': 'Podle otázky',
    'ask.lead':
      'Jedna poznámka odpovídá na jednu otázku. Tady jsou seřazené podle dílu, který otázka určuje — hloubka, proud, těsnost, barva nebo doklady — takže začnete u své otázky a skončíte u poznámky s odpovědí.',
    'ask.count': 'otázek',
    'ask.trade': 'Objednávky, reklamace a doklady',
    'ask.tradeLead': 'Tady se rozhoduje o penězích a dokladech, ne o lumenech.',
  },
  ro: {
    'ask.eyebrow': 'Întrebări tehnice',
    'ask.title': 'Toate întrebările site-ului, pe teme',
    'ask.chip': 'După întrebare',
    'ask.lead':
      'O notă răspunde la o singură întrebare. Aici sunt strânse după piesa pe care o decide întrebarea — adâncime, curent, etanșeitate, culoare sau acte — ca să pornești de la întrebarea ta și să ajungi direct la nota care răspunde.',
    'ask.count': 'întrebări',
    'ask.trade': 'Comenzi, reclamații și acte',
    'ask.tradeLead': 'Aici se încheie banii și actele, nu lumenii.',
  },
  he: {
    'ask.eyebrow': 'שאלות טכניות',
    'ask.title': 'כל השאלות באתר, לפי נושא',
    'ask.chip': 'לפי שאלה',
    'ask.lead':
      'כל הערה עונה על שאלה אחת. כאן הן מסודרות לפי הרכיב שהשאלה קובעת — עומק, זרם, אטימות, צבע או מסמכים — כך שמתחילים מהשאלה שיש לכם ומגיעים ישר להערה שעונה עליה.',
    'ask.count': 'שאלות',
    'ask.trade': 'הזמנות, תביעות ומסמכים',
    'ask.tradeLead': 'כאן נסגרים הכסף והמסמכים, לא הלומן.',
  },
  el: {
    'ask.eyebrow': 'Τεχνικές ερωτήσεις',
    'ask.title': 'Όλες οι ερωτήσεις του ιστότοπου, ανά θέμα',
    'ask.chip': 'Ανά ερώτηση',
    'ask.lead':
      'Κάθε σημείωση απαντά σε μία ερώτηση. Εδώ είναι ομαδοποιημένες κατά το εξάρτημα που καθορίζει η ερώτηση — βάθος, ρεύμα, στεγανότητα, χρώμα ή χαρτιά — ώστε να ξεκινάτε από την απορία σας και να φτάνετε στη σημείωση που την απαντά.',
    'ask.count': 'ερωτήσεις',
    'ask.trade': 'Παραγγελίες, απαιτήσεις και χαρτιά',
    'ask.tradeLead': 'Εδώ κλείνουν τα χρήματα και τα χαρτιά, όχι τα lumen.',
  },
};

withTW(asksUi);

export function ask(lang: Lang, key: string): string {
  return asksUi[lang]?.[key] ?? asksUi.en[key] ?? key;
}
