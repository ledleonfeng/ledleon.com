/**
 * Copy for the contact entry that sits in the corner of every page.
 *
 * The card is written in the buyer's voice: the visitor does not have to compose
 * anything, and the model, the specs and the page they are reading are already in
 * the message. Only the six strings the script needs are shipped as JSON; the rest
 * is rendered on the server, so the block costs one small inline payload per page.
 *
 * `opener` is used on product pages, where the model is known. `plain` is used on
 * every other page — a section index, a market note, a glossary entry — because
 * pretending there is a model there would ask the buyer to correct us.
 */
import type { Lang } from './routes';

export type ContactCopy = {
  fab: string;
  who: string;
  q: [string, string, string];
  lines: [string, string, string];
  opener: string;
  plain: string;
  /** Used off the product pages: "I am reading about {topic}" in the page's own language. */
  topicOpener: string;
  page: string;
  send: string;
  mail: string;
  close: string;
  bar: string;
  quote: string;
  subject: string;
  msgLabel: string;
};

export const CONTACT: Record<Lang, ContactCopy> = {
  en: {
    fab: 'Ask on WhatsApp', who: 'Sales · Leon answers',
    q: ['Price & MOQ', 'Datasheet', 'Lead time'],
    lines: ['I need a price and the MOQ.', 'Please send the datasheet and the drawing.', 'What is the lead time for the quantity I need?'],
    opener: 'Hello Leon, I am looking at {model} ({spec}).',
    plain: 'Hello Leon, I would like a quotation.',
    topicOpener: 'Hello Leon, I am reading about {topic} on your site.',
    page: 'Page:', send: 'Send on WhatsApp', mail: 'Send the same by email', close: 'Close',
    bar: 'WhatsApp', quote: 'Quotation', subject: 'Quotation · {model}', msgLabel: 'Message to send',
  },
  es: {
    fab: 'Preguntar por WhatsApp', who: 'Ventas · responde Leon',
    q: ['Precio y MOQ', 'Ficha técnica', 'Plazo de entrega'],
    lines: ['Necesito el precio y el MOQ.', 'Envíeme la ficha técnica y el plano.', '¿Cuál es el plazo para la cantidad que necesito?'],
    opener: 'Hola Leon, estoy viendo {model} ({spec}).',
    plain: 'Hola Leon, necesito una cotización.',
    topicOpener: 'Hola Leon, estoy leyendo sobre {topic} en su web.',
    page: 'Página:', send: 'Enviar por WhatsApp', mail: 'Enviar lo mismo por correo', close: 'Cerrar',
    bar: 'WhatsApp', quote: 'Cotización', subject: 'Cotización · {model}', msgLabel: 'Mensaje que se enviará',
  },
  pt: {
    fab: 'Perguntar no WhatsApp', who: 'Vendas · o Leon responde',
    q: ['Preço e MOQ', 'Ficha técnica', 'Prazo de entrega'],
    lines: ['Preciso do preço e do MOQ.', 'Envie a ficha técnica e o desenho.', 'Qual é o prazo para a quantidade que preciso?'],
    opener: 'Olá Leon, estou a ver {model} ({spec}).',
    plain: 'Olá Leon, preciso de uma cotação.',
    topicOpener: 'Olá Leon, estou a ler sobre {topic} no seu site.',
    page: 'Página:', send: 'Enviar no WhatsApp', mail: 'Enviar o mesmo por e-mail', close: 'Fechar',
    bar: 'WhatsApp', quote: 'Cotação', subject: 'Cotação · {model}', msgLabel: 'Mensagem a enviar',
  },
  fr: {
    fab: 'Demander sur WhatsApp', who: 'Ventes · Leon répond',
    q: ['Prix et MOQ', 'Fiche technique', 'Délai'],
    lines: ["J'ai besoin du prix et du MOQ.", "Merci de m'envoyer la fiche technique et le plan.", "Quel est le délai pour la quantité dont j'ai besoin ?"],
    opener: 'Bonjour Leon, je regarde le {model} ({spec}).',
    plain: 'Bonjour Leon, je souhaite un devis.',
    topicOpener: 'Bonjour Leon, je lis la page sur {topic} sur votre site.',
    page: 'Page :', send: 'Envoyer sur WhatsApp', mail: 'Envoyer le même message par e-mail', close: 'Fermer',
    bar: 'WhatsApp', quote: 'Devis', subject: 'Devis · {model}', msgLabel: 'Message à envoyer',
  },
  de: {
    fab: 'Auf WhatsApp fragen', who: 'Vertrieb · Leon antwortet',
    q: ['Preis & MOQ', 'Datenblatt', 'Lieferzeit'],
    lines: ['Ich brauche den Preis und die Mindestmenge.', 'Bitte senden Sie Datenblatt und Zeichnung.', 'Wie lang ist die Lieferzeit für die Menge, die ich brauche?'],
    opener: 'Hallo Leon, ich sehe mir {model} an ({spec}).',
    plain: 'Hallo Leon, ich brauche ein Angebot.',
    topicOpener: 'Hallo Leon, ich lese gerade über {topic} auf Ihrer Website.',
    page: 'Seite:', send: 'Auf WhatsApp senden', mail: 'Dasselbe per E-Mail senden', close: 'Schließen',
    bar: 'WhatsApp', quote: 'Angebot', subject: 'Angebot · {model}', msgLabel: 'Nachricht',
  },
  ru: {
    fab: 'Спросить в WhatsApp', who: 'Продажи · отвечает Леон',
    q: ['Цена и MOQ', 'Даташит', 'Срок поставки'],
    lines: ['Нужны цена и минимальная партия.', 'Пришлите даташит и чертёж.', 'Какой срок поставки на нужное мне количество?'],
    opener: 'Здравствуйте, Леон. Смотрю {model} ({spec}).',
    plain: 'Здравствуйте, Леон. Нужен расчёт цены.',
    topicOpener: 'Здравствуйте, Леон. Читаю на вашем сайте про {topic}.',
    page: 'Страница:', send: 'Отправить в WhatsApp', mail: 'Отправить то же письмом', close: 'Закрыть',
    bar: 'WhatsApp', quote: 'Запрос цены', subject: 'Запрос цены · {model}', msgLabel: 'Сообщение',
  },
  ar: {
    fab: 'اسأل على واتساب', who: 'المبيعات · ليون يجيب',
    q: ['السعر والحد الأدنى', 'صحيفة البيانات', 'مدة التسليم'],
    lines: ['أحتاج السعر والحد الأدنى للطلب.', 'أرجو إرسال صحيفة البيانات والرسم.', 'ما مدة التسليم للكمية التي أحتاجها؟'],
    opener: 'مرحبًا ليون، أراجع الطراز {model} ({spec}).',
    plain: 'مرحبًا ليون، أريد عرض سعر.',
    topicOpener: 'مرحبًا ليون، أقرأ عن {topic} على موقعكم.',
    page: 'الصفحة:', send: 'أرسل على واتساب', mail: 'أرسل نفس الرسالة بالبريد', close: 'إغلاق',
    bar: 'واتساب', quote: 'عرض سعر', subject: 'عرض سعر · {model}', msgLabel: 'الرسالة',
  },
  it: {
    fab: 'Chiedi su WhatsApp', who: 'Vendite · risponde Leon',
    q: ['Prezzo e MOQ', 'Scheda tecnica', 'Tempi di consegna'],
    lines: ['Mi servono il prezzo e il MOQ.', 'Inviatemi la scheda tecnica e il disegno.', 'Quali sono i tempi per la quantità che mi serve?'],
    opener: 'Buongiorno Leon, sto guardando {model} ({spec}).',
    plain: 'Buongiorno Leon, vorrei un preventivo.',
    topicOpener: 'Ciao Leon, sto leggendo la pagina su {topic} sul vostro sito.',
    page: 'Pagina:', send: 'Invia su WhatsApp', mail: 'Invia lo stesso via e-mail', close: 'Chiudi',
    bar: 'WhatsApp', quote: 'Preventivo', subject: 'Preventivo · {model}', msgLabel: 'Messaggio da inviare',
  },
  ja: {
    fab: 'WhatsApp で質問', who: '営業 · Leon が返信',
    q: ['価格と MOQ', 'データシート', '納期'],
    lines: ['価格と MOQ を知りたいです。', 'データシートと図面を送ってください。', '必要数量の納期はどのくらいですか。'],
    opener: 'Leon さん、{model}（{spec}）を検討しています。',
    plain: 'Leon さん、見積りをお願いしたいです。',
    topicOpener: 'こんにちは、Leonさん。サイトの「{topic}」のページを読んでいます。',
    page: 'ページ：', send: 'WhatsApp で送信', mail: '同じ内容をメールで送る', close: '閉じる',
    bar: 'WhatsApp', quote: '見積依頼', subject: '見積依頼 · {model}', msgLabel: '送信するメッセージ',
  },
  ko: {
    fab: 'WhatsApp으로 문의', who: '영업 · Leon이 답변',
    q: ['가격과 MOQ', '데이터시트', '납기'],
    lines: ['가격과 MOQ가 필요합니다.', '데이터시트와 도면을 보내 주세요.', '필요한 수량의 납기는 얼마나 걸립니까?'],
    opener: 'Leon님, {model}({spec})을 보고 있습니다.',
    plain: 'Leon님, 견적을 요청드리고 싶습니다.',
    topicOpener: '안녕하세요 Leon, 사이트에서 {topic} 관련 내용을 보고 있습니다.',
    page: '페이지:', send: 'WhatsApp으로 보내기', mail: '같은 내용을 이메일로 보내기', close: '닫기',
    bar: 'WhatsApp', quote: '견적 요청', subject: '견적 요청 · {model}', msgLabel: '보낼 메시지',
  },
  vi: {
    fab: 'Hỏi qua WhatsApp', who: 'Kinh doanh · Leon trả lời',
    q: ['Giá và MOQ', 'Tài liệu kỹ thuật', 'Thời gian giao'],
    lines: ['Tôi cần giá và MOQ.', 'Vui lòng gửi tài liệu kỹ thuật và bản vẽ.', 'Thời gian giao hàng cho số lượng tôi cần là bao lâu?'],
    opener: 'Chào Leon, tôi đang xem {model} ({spec}).',
    plain: 'Chào Leon, tôi muốn nhận báo giá.',
    topicOpener: 'Chào Leon, tôi đang đọc về {topic} trên trang của anh.',
    page: 'Trang:', send: 'Gửi qua WhatsApp', mail: 'Gửi nội dung này bằng email', close: 'Đóng',
    bar: 'WhatsApp', quote: 'Báo giá', subject: 'Báo giá · {model}', msgLabel: 'Nội dung sẽ gửi',
  },
  th: {
    fab: 'สอบถามทาง WhatsApp', who: 'ฝ่ายขาย · Leon ตอบเอง',
    q: ['ราคาและ MOQ', 'เอกสารข้อมูล', 'ระยะเวลาส่ง'],
    lines: ['ต้องการราคาและ MOQ', 'ขอเอกสารข้อมูลและแบบ drawing', 'จำนวนที่ต้องการใช้เวลาส่งกี่วัน'],
    opener: 'สวัสดี Leon ผมกำลังดู {model} ({spec})',
    plain: 'สวัสดี Leon ผมขอใบเสนอราคา',
    topicOpener: 'สวัสดีครับคุณ Leon ผมกำลังอ่านข้อมูลเกี่ยวกับ {topic} บนเว็บไซต์ของคุณ',
    page: 'หน้า:', send: 'ส่งทาง WhatsApp', mail: 'ส่งข้อความเดียวกันทางอีเมล', close: 'ปิด',
    bar: 'WhatsApp', quote: 'ขอใบเสนอราคา', subject: 'ขอใบเสนอราคา · {model}', msgLabel: 'ข้อความที่จะส่ง',
  },
  pl: {
    fab: 'Zapytaj na WhatsApp', who: 'Sprzedaż · odpowiada Leon',
    q: ['Cena i MOQ', 'Karta katalogowa', 'Termin dostawy'],
    lines: ['Potrzebuję ceny i MOQ.', 'Proszę o kartę katalogową i rysunek.', 'Jaki jest termin dla potrzebnej mi ilości?'],
    opener: 'Dzień dobry, Leon. Oglądam {model} ({spec}).',
    plain: 'Dzień dobry, Leon. Proszę o wycenę.',
    topicOpener: 'Dzień dobry, Leon. Czytam na Państwa stronie o {topic}.',
    page: 'Strona:', send: 'Wyślij przez WhatsApp', mail: 'Wyślij to samo e-mailem', close: 'Zamknij',
    bar: 'WhatsApp', quote: 'Zapytanie ofertowe', subject: 'Zapytanie ofertowe · {model}', msgLabel: 'Wiadomość',
  },
  nl: {
    fab: 'Vragen via WhatsApp', who: 'Verkoop · Leon antwoordt',
    q: ['Prijs en MOQ', 'Datasheet', 'Levertijd'],
    lines: ['Ik wil de prijs en de MOQ weten.', 'Stuur het datasheet en de tekening.', 'Wat is de levertijd voor de hoeveelheid die ik nodig heb?'],
    opener: 'Hallo Leon, ik bekijk {model} ({spec}).',
    plain: 'Hallo Leon, ik wil graag een offerte.',
    topicOpener: 'Hallo Leon, ik lees op uw site over {topic}.',
    page: 'Pagina:', send: 'Versturen via WhatsApp', mail: 'Hetzelfde per e-mail sturen', close: 'Sluiten',
    bar: 'WhatsApp', quote: 'Offerte', subject: 'Offerte · {model}', msgLabel: 'Bericht',
  },
  tr: {
    fab: "WhatsApp'tan sor", who: 'Satış · Leon yanıtlıyor',
    q: ['Fiyat ve MOQ', 'Veri sayfası', 'Teslim süresi'],
    lines: ['Fiyat ve MOQ gerekiyor.', 'Veri sayfasını ve çizimi gönderin.', 'İhtiyacım olan miktar için teslim süresi nedir?'],
    opener: 'Merhaba Leon, {model} ({spec}) ürününe bakıyorum.',
    plain: 'Merhaba Leon, teklif almak istiyorum.',
    topicOpener: 'Merhaba Leon, sitenizde {topic} hakkında okuyorum.',
    page: 'Sayfa:', send: "WhatsApp'tan gönder", mail: 'Aynı mesajı e-postayla gönder', close: 'Kapat',
    bar: 'WhatsApp', quote: 'Teklif', subject: 'Teklif · {model}', msgLabel: 'Gönderilecek mesaj',
  },
  cs: {
    fab: 'Zeptat se na WhatsApp', who: 'Prodej · odpovídá Leon',
    q: ['Cena a MOQ', 'Datový list', 'Dodací lhůta'],
    lines: ['Potřebuji cenu a MOQ.', 'Pošlete mi datový list a výkres.', 'Jaká je dodací lhůta pro množství, které potřebuji?'],
    opener: 'Dobrý den, Leone, dívám se na {model} ({spec}).',
    plain: 'Dobrý den, Leone, prosím o cenovou nabídku.',
    topicOpener: 'Dobrý den, Leone. Na vašem webu si čtu o {topic}.',
    page: 'Stránka:', send: 'Odeslat přes WhatsApp', mail: 'Poslat totéž e-mailem', close: 'Zavřít',
    bar: 'WhatsApp', quote: 'Poptávka', subject: 'Poptávka · {model}', msgLabel: 'Zpráva',
  },
  id: {
    fab: 'Tanya lewat WhatsApp', who: 'Penjualan · Leon menjawab',
    q: ['Harga dan MOQ', 'Lembar data', 'Waktu pengiriman'],
    lines: ['Saya perlu harga dan MOQ.', 'Mohon kirim lembar data dan gambar.', 'Berapa lama pengiriman untuk jumlah yang saya butuhkan?'],
    opener: 'Halo Leon, saya sedang melihat {model} ({spec}).',
    plain: 'Halo Leon, saya ingin minta penawaran.',
    topicOpener: 'Halo Leon, saya sedang membaca tentang {topic} di situs Anda.',
    page: 'Halaman:', send: 'Kirim lewat WhatsApp', mail: 'Kirim hal yang sama lewat email', close: 'Tutup',
    bar: 'WhatsApp', quote: 'Minta penawaran', subject: 'Penawaran · {model}', msgLabel: 'Pesan',
  },
  hi: {
    fab: 'WhatsApp पर पूछें', who: 'बिक्री · लियोन जवाब देते हैं',
    q: ['कीमत और MOQ', 'डेटाशीट', 'डिलीवरी समय'],
    lines: ['मुझे कीमत और MOQ चाहिए।', 'कृपया डेटाशीट और ड्रॉइंग भेजें।', 'जितनी मात्रा चाहिए उसका डिलीवरी समय क्या है?'],
    opener: 'नमस्ते लियोन, मैं {model} ({spec}) देख रहा हूँ।',
    plain: 'नमस्ते लियोन, मुझे कोटेशन चाहिए।',
    topicOpener: 'नमस्ते लियोन, मैं आपकी साइट पर {topic} के बारे में पढ़ रहा हूँ।',
    page: 'पेज:', send: 'WhatsApp पर भेजें', mail: 'यही संदेश ईमेल से भेजें', close: 'बंद करें',
    bar: 'WhatsApp', quote: 'कोटेशन', subject: 'कोटेशन · {model}', msgLabel: 'भेजा जाने वाला संदेश',
  },
  ms: {
    fab: 'Tanya melalui WhatsApp', who: 'Jualan · Leon menjawab',
    q: ['Harga dan MOQ', 'Lembaran data', 'Masa penghantaran'],
    lines: ['Saya perlukan harga dan MOQ.', 'Sila hantar lembaran data dan lukisan.', 'Berapa lama penghantaran untuk kuantiti yang saya perlukan?'],
    opener: 'Hai Leon, saya sedang melihat {model} ({spec}).',
    plain: 'Hai Leon, saya ingin minta sebut harga.',
    topicOpener: 'Hai Leon, saya sedang membaca tentang {topic} di laman anda.',
    page: 'Halaman:', send: 'Hantar melalui WhatsApp', mail: 'Hantar perkara sama melalui e-mel', close: 'Tutup',
    bar: 'WhatsApp', quote: 'Sebut harga', subject: 'Sebut harga · {model}', msgLabel: 'Mesej',
  },
  ro: {
    fab: 'Întreabă pe WhatsApp', who: 'Vânzări · răspunde Leon',
    q: ['Preț și MOQ', 'Fișa tehnică', 'Termen de livrare'],
    lines: ['Am nevoie de preț și de MOQ.', 'Vă rog să trimiteți fișa tehnică și desenul.', 'Care este termenul pentru cantitatea de care am nevoie?'],
    opener: 'Bună ziua, Leon. Mă uit la {model} ({spec}).',
    plain: 'Bună ziua, Leon. Aș dori o ofertă.',
    topicOpener: 'Bună ziua, Leon. Citesc pe site-ul dumneavoastră despre {topic}.',
    page: 'Pagină:', send: 'Trimite pe WhatsApp', mail: 'Trimite același mesaj prin e-mail', close: 'Închide',
    bar: 'WhatsApp', quote: 'Cerere de ofertă', subject: 'Cerere de ofertă · {model}', msgLabel: 'Mesajul de trimis',
  },
  he: {
    fab: 'לשאול בוואטסאפ', who: 'מכירות · ליאון עונה',
    q: ['מחיר ו-MOQ', 'דף נתונים', 'זמן אספקה'],
    lines: ['אני צריך מחיר ו-MOQ.', 'נא לשלוח דף נתונים ושרטוט.', 'מה זמן האספקה לכמות שאני צריך?'],
    opener: 'היי ליאון, אני מסתכל על {model} ({spec}).',
    plain: 'היי ליאון, אני רוצה הצעת מחיר.',
    topicOpener: 'היי ליאון, אני קורא על {topic} באתר שלך.',
    page: 'עמוד:', send: 'שלח בוואטסאפ', mail: 'שלח את אותה הודעה במייל', close: 'סגור',
    bar: 'וואטסאפ', quote: 'בקשת הצעה', subject: 'בקשת הצעה · {model}', msgLabel: 'ההודעה',
  },
  el: {
    fab: 'Ρωτήστε στο WhatsApp', who: 'Πωλήσεις · απαντά ο Leon',
    q: ['Τιμή και MOQ', 'Φύλλο δεδομένων', 'Χρόνος παράδοσης'],
    lines: ['Χρειάζομαι τιμή και MOQ.', 'Στείλτε μου το φύλλο δεδομένων και το σχέδιο.', 'Πόσος είναι ο χρόνος παράδοσης για την ποσότητα που χρειάζομαι;'],
    opener: 'Γεια σου Λίον, κοιτάζω το {model} ({spec}).',
    plain: 'Γεια σου Λίον, θα ήθελα μια προσφορά.',
    topicOpener: 'Γεια σου Λίον, διαβάζω για {topic} στην ιστοσελίδα σου.',
    page: 'Σελίδα:', send: 'Αποστολή στο WhatsApp', mail: 'Αποστολή του ίδιου με email', close: 'Κλείσιμο',
    bar: 'WhatsApp', quote: 'Αίτημα προσφοράς', subject: 'Αίτημα προσφοράς · {model}', msgLabel: 'Το μήνυμα',
  },
  zh: {
    fab: '在 WhatsApp 上问', who: '销售 · Leon 直接回',
    q: ['价格与起订量', '规格书', '交期'],
    lines: ['我需要价格和起订量。', '请发规格书和图纸。', '我要的数量交期多久？'],
    opener: 'Leon 你好，我在看 {model}（{spec}）。',
    plain: 'Leon 你好，我想询个价。',
    topicOpener: 'Leon 你好，我在看你站上关于{topic}的内容。',
    page: '页面：', send: '在 WhatsApp 上发送', mail: '同样内容发邮件', close: '关闭',
    bar: 'WhatsApp', quote: '询价', subject: '询价 · {model}', msgLabel: '将发送的内容',
  },
  'zh-TW': {
    fab: '在 WhatsApp 上詢問', who: '業務 · Leon 直接回',
    q: ['價格與起訂量', '規格書', '交期'],
    lines: ['我需要價格和起訂量。', '請寄規格書和圖面。', '我要的數量交期多久？'],
    opener: 'Leon 你好，我在看 {model}（{spec}）。',
    plain: 'Leon 你好，我想詢個價。',
    topicOpener: 'Leon 你好，我在看你站上關於{topic}的內容。',
    page: '頁面：', send: '在 WhatsApp 上傳送', mail: '同樣內容寄郵件', close: '關閉',
    bar: 'WhatsApp', quote: '詢價', subject: '詢價 · {model}', msgLabel: '將傳送的內容',
  },
};

export function contactCopy(lang: Lang): ContactCopy {
  return CONTACT[lang] ?? CONTACT.en;
}
