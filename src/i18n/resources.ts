import { withTW } from './tw';
import type { Lang } from './routes';

type Dict = Record<string, string>;

/**
 * Copy for the technical Q&A index (/resources/).
 *
 * The questions and answers are not written here: the page pulls the FAQ blocks that
 * already live in series.json and applications.json, so every answer is the same text a
 * buyer reads on the page it belongs to, in the same language.
 */
export const resourcesUi: Record<Lang, Dict> = {
  en: {
    'crumbs.home': 'Home',
    'crumbs.resources': 'Technical Q&A',
    'res.eyebrow': 'Technical Q&A',
    'res.title': 'Every buyer question on the site, in one place',
    'res.lead':
      'Questions collected from the product series and application pages — the ones that decide a specification before price is discussed. Each answer links back to the page it belongs to, with the drawing, the datasheet and the request form next to it.',
    'res.seriesEyebrow': 'By series',
    'res.seriesTitle': 'Questions about the product',
    'res.seriesLead': 'Power, depth, beam and sealing — the four numbers a sign job turns on.',
    'res.appEyebrow': 'By application',
    'res.appTitle': 'Questions about the installation',
    'res.appLead': 'What changes when the same module goes into a light box, a channel letter, a shopfront or a facade.',
    'res.view': 'Open the page',
    'res.ctaTitle': 'Question not answered here?',
    'res.ctaLead': 'Send the drawing, the market and the quantity. We answer with two or three models and a landed-cost estimate within one business day.',
    'res.ctaBtn': 'Send an enquiry',
    'res.count': 'questions',
  },
  zh: {
    'crumbs.home': '首页',
    'crumbs.resources': '技术问答',
    'res.eyebrow': '技术问答',
    'res.title': '全站买家问题，集中在这一页',
    'res.lead':
      '从产品线页与场景页汇总来的买家问题——都是定价之前先把规格定下来的那几个。每条答案都链回它原本所在的页面，图纸、规格书与询价单就在旁边。',
    'res.seriesEyebrow': '按系列',
    'res.seriesTitle': '关于产品本身',
    'res.seriesLead': '功率、深度、配光、密封——一个标识工程翻来覆去就这四个数。',
    'res.appEyebrow': '按场景',
    'res.appTitle': '关于怎么装',
    'res.appLead': '同一颗模组进灯箱、进立体字、进店招、上立面，分别要改什么。',
    'res.view': '打开页面',
    'res.ctaTitle': '这里没有你要的答案？',
    'res.ctaLead': '把图纸、市场与数量发来。一个工作日内回两到三个型号，附到岸成本估算。',
    'res.ctaBtn': '发送询价',
    'res.count': '条问答',
  },
  ar: {
    'crumbs.home': 'الرئيسية',
    'crumbs.resources': 'الأسئلة الفنية',
    'res.eyebrow': 'الأسئلة الفنية',
    'res.title': 'كل أسئلة المشترين في صفحة واحدة',
    'res.lead':
      'أسئلة مجمّعة من صفحات السلاسل والتطبيقات — الأسئلة التي تحسم المواصفة قبل الحديث عن السعر. وكل جواب يعود برابط إلى صفحته الأصلية، وبجانبه الرسم وصحيفة البيانات ونموذج الطلب.',
    'res.seriesEyebrow': 'حسب السلسلة',
    'res.seriesTitle': 'أسئلة عن المنتج',
    'res.seriesLead': 'القدرة والعمق والشعاع والإحكام — الأرقام الأربعة التي يقوم عليها عمل اللافتة.',
    'res.appEyebrow': 'حسب التطبيق',
    'res.appTitle': 'أسئلة عن التركيب',
    'res.appLead': 'ما الذي يتغيّر حين تدخل الوحدة نفسها صندوقًا ضوئيًا أو حرفًا بارزًا أو واجهة متجر أو واجهة معمارية.',
    'res.view': 'افتح الصفحة',
    'res.ctaTitle': 'سؤالك غير موجود هنا؟',
    'res.ctaLead': 'أرسل الرسم والسوق والكمية. نرد خلال يوم عمل بطرازين أو ثلاثة مع تقدير الكلفة الواصلة.',
    'res.ctaBtn': 'أرسل استفسارًا',
    'res.count': 'سؤالًا',
  },
  es: {
    'crumbs.home': 'Inicio',
    'crumbs.resources': 'Preguntas técnicas',
    'res.eyebrow': 'Preguntas técnicas',
    'res.title': 'Todas las preguntas de comprador del sitio, en una página',
    'res.lead':
      'Preguntas recogidas de las páginas de serie y de aplicación: las que fijan la especificación antes de hablar de precio. Cada respuesta enlaza a su página original, con el plano, la ficha y el formulario de consulta al lado.',
    'res.seriesEyebrow': 'Por serie',
    'res.seriesTitle': 'Preguntas sobre el producto',
    'res.seriesLead': 'Potencia, profundidad, haz y estanqueidad: los cuatro números de los que depende un rótulo.',
    'res.appEyebrow': 'Por aplicación',
    'res.appTitle': 'Preguntas sobre la instalación',
    'res.appLead': 'Qué cambia cuando el mismo módulo entra en una caja de luz, una letra de canal, un escaparate o una fachada.',
    'res.view': 'Abrir la página',
    'res.ctaTitle': '¿Su pregunta no está aquí?',
    'res.ctaLead': 'Envíe el plano, el mercado y la cantidad. Respondemos con dos o tres modelos y una estimación de coste puesto en destino en un día laborable.',
    'res.ctaBtn': 'Enviar consulta',
    'res.count': 'preguntas',
  },
  ru: {
    'crumbs.home': 'Главная',
    'crumbs.resources': 'Технические вопросы',
    'res.eyebrow': 'Технические вопросы',
    'res.title': 'Все вопросы покупателей — на одной странице',
    'res.lead':
      'Вопросы, собранные со страниц серий и применений: те, что определяют спецификацию до разговора о цене. Каждый ответ ведёт обратно на свою страницу, где рядом лежат чертёж, паспорт и форма запроса.',
    'res.seriesEyebrow': 'По сериям',
    'res.seriesTitle': 'Вопросы о продукте',
    'res.seriesLead': 'Мощность, глубина, луч и герметичность — четыре числа, на которых держится вывеска.',
    'res.appEyebrow': 'По применениям',
    'res.appTitle': 'Вопросы о монтаже',
    'res.appLead': 'Что меняется, когда один и тот же модуль идёт в короб, объёмную букву, витрину или на фасад.',
    'res.view': 'Открыть страницу',
    'res.ctaTitle': 'Не нашли ответ?',
    'res.ctaLead': 'Пришлите чертёж, рынок и количество. Ответим двумя-тремя моделями и оценкой стоимости с доставкой в течение рабочего дня.',
    'res.ctaBtn': 'Отправить запрос',
    'res.count': 'вопросов',
  },
  de: {
    'crumbs.home': 'Start',
    'crumbs.resources': 'Technische Fragen',
    'res.eyebrow': 'Technische Fragen',
    'res.title': 'Alle Käuferfragen der Website auf einer Seite',
    'res.lead':
      'Fragen aus den Serien- und Anwendungsseiten — die, die eine Spezifikation entscheiden, bevor über den Preis gesprochen wird. Jede Antwort verlinkt zurück auf ihre Seite, mit Zeichnung, Datenblatt und Anfrageformular daneben.',
    'res.seriesEyebrow': 'Nach Serie',
    'res.seriesTitle': 'Fragen zum Produkt',
    'res.seriesLead': 'Leistung, Tiefe, Abstrahlung und Schutzart — die vier Zahlen, um die sich ein Signjob dreht.',
    'res.appEyebrow': 'Nach Anwendung',
    'res.appTitle': 'Fragen zur Montage',
    'res.appLead': 'Was sich ändert, wenn dasselbe Modul in einen Leuchtkasten, ein Profilbuchstaben, eine Ladenfront oder an eine Fassade kommt.',
    'res.view': 'Seite öffnen',
    'res.ctaTitle': 'Ihre Frage fehlt?',
    'res.ctaLead': 'Senden Sie Zeichnung, Markt und Menge. Wir antworten innerhalb eines Werktags mit zwei oder drei Modellen und einer Landed-Cost-Schätzung.',
    'res.ctaBtn': 'Anfrage senden',
    'res.count': 'Fragen',
  },
  fr: {
    'crumbs.home': 'Accueil',
    'crumbs.resources': 'Questions techniques',
    'res.eyebrow': 'Questions techniques',
    'res.title': 'Toutes les questions d’acheteurs du site, sur une page',
    'res.lead':
      'Questions reprises des pages de série et d’application : celles qui fixent la spécification avant de parler prix. Chaque réponse renvoie à sa page d’origine, avec le plan, la fiche et le formulaire de demande à côté.',
    'res.seriesEyebrow': 'Par série',
    'res.seriesTitle': 'Questions sur le produit',
    'res.seriesLead': 'Puissance, profondeur, faisceau et étanchéité : les quatre chiffres autour desquels tourne une enseigne.',
    'res.appEyebrow': 'Par application',
    'res.appTitle': 'Questions sur la pose',
    'res.appLead': 'Ce qui change quand le même module entre dans un caisson, une lettre boîtier, une devanture ou une façade.',
    'res.view': 'Ouvrir la page',
    'res.ctaTitle': 'Votre question n’y est pas ?',
    'res.ctaLead': 'Envoyez le plan, le marché et la quantité. Nous répondons sous un jour ouvré avec deux ou trois modèles et une estimation du coût rendu.',
    'res.ctaBtn': 'Envoyer une demande',
    'res.count': 'questions',
  },
  ja: {
    'crumbs.home': 'ホーム',
    'crumbs.resources': '技術 Q&A',
    'res.eyebrow': '技術 Q&A',
    'res.title': 'サイト内の購入前の質問を 1 ページに',
    'res.lead':
      'シリーズページと用途ページから集めた質問。価格の話に入る前に仕様を決める質問です。各回答は元のページへリンクし、図面・データシート・問い合わせフォームが隣にあります。',
    'res.seriesEyebrow': 'シリーズ別',
    'res.seriesTitle': '製品についての質問',
    'res.seriesLead': '電力・奥行き・配光・密封。サイン案件はこの 4 つの数字で決まります。',
    'res.appEyebrow': '用途別',
    'res.appTitle': '施工についての質問',
    'res.appLead': '同じモジュールをライトボックス・チャンネルレター・店頭・ファサードに入れると、何が変わるか。',
    'res.view': 'ページを開く',
    'res.ctaTitle': 'ここにない質問は',
    'res.ctaLead': '図面・市場・数量をお送りください。1 営業日以内に 2〜3 型番と着地コスト概算を返信します。',
    'res.ctaBtn': '問い合わせを送る',
    'res.count': '件の質問',
  },
  ko: {
    'crumbs.home': '홈',
    'crumbs.resources': '기술 Q&A',
    'res.eyebrow': '기술 Q&A',
    'res.title': '사이트의 구매 전 질문을 한 페이지에',
    'res.lead':
      '시리즈 페이지와 적용 페이지에서 모은 질문. 가격 이야기 전에 사양을 정하는 질문입니다. 각 답변은 원래 페이지로 연결되며 도면·데이터시트·문의 양식이 옆에 있습니다.',
    'res.seriesEyebrow': '시리즈별',
    'res.seriesTitle': '제품에 관한 질문',
    'res.seriesLead': '전력·깊이·배광·밀봉. 사인 현장은 이 네 숫자로 결정됩니다.',
    'res.appEyebrow': '적용별',
    'res.appTitle': '시공에 관한 질문',
    'res.appLead': '같은 모듈을 라이트박스, 채널 레터, 점포 전면, 파사드에 넣을 때 무엇이 달라지는가.',
    'res.view': '페이지 열기',
    'res.ctaTitle': '여기에 없는 질문은',
    'res.ctaLead': '도면과 시장, 수량을 보내주십시오. 영업일 1일 내에 모델 2~3개와 도착 원가 추정을 회신합니다.',
    'res.ctaBtn': '문의 보내기',
    'res.count': '개의 질문',
  },
  it: {
    'crumbs.home': 'Home',
    'crumbs.resources': 'Domande tecniche',
    'res.eyebrow': 'Domande tecniche',
    'res.title': 'Tutte le domande dei compratori del sito, in una pagina',
    'res.lead':
      'Domande raccolte dalle pagine delle serie e delle applicazioni: quelle che fissano la specifica prima di parlare di prezzo. Ogni risposta rimanda alla sua pagina, con il disegno, la scheda tecnica e il modulo di richiesta accanto.',
    'res.seriesEyebrow': 'Per serie',
    'res.seriesTitle': 'Domande sul prodotto',
    'res.seriesLead': 'Potenza, profondità, fascio e tenuta: i quattro numeri su cui gira un lavoro d’insegna.',
    'res.appEyebrow': 'Per applicazione',
    'res.appTitle': 'Domande sul montaggio',
    'res.appLead':
      'Che cosa cambia quando lo stesso modulo entra in un cassone luminoso, in una lettera scatolata, in una vetrina o su una facciata.',
    'res.view': 'Apri la pagina',
    'res.ctaTitle': 'La sua domanda non è qui?',
    'res.ctaLead':
      'Invii il disegno, il mercato e la quantità. Rispondiamo entro un giorno lavorativo con due o tre modelli e una stima del costo reso.',
    'res.ctaBtn': 'Invia una richiesta',
    'res.count': 'domande',
  },
  pt: {
    'crumbs.home': 'Início',
    'crumbs.resources': 'Perguntas técnicas',
    'res.eyebrow': 'Perguntas técnicas',
    'res.title': 'Todas as perguntas de comprador do site, em uma página',
    'res.lead':
      'Perguntas reunidas das páginas de série e de aplicação: as que fecham a especificação antes de falar de preço. Cada resposta leva de volta à página de origem, com o desenho, a ficha técnica e o formulário de consulta ao lado.',
    'res.seriesEyebrow': 'Por série',
    'res.seriesTitle': 'Perguntas sobre o produto',
    'res.seriesLead': 'Potência, profundidade, facho e vedação: os quatro números de que depende um letreiro.',
    'res.appEyebrow': 'Por aplicação',
    'res.appTitle': 'Perguntas sobre a instalação',
    'res.appLead':
      'O que muda quando o mesmo módulo entra em uma caixa de luz, em uma letra caixa, em uma vitrine ou em uma fachada.',
    'res.view': 'Abrir a página',
    'res.ctaTitle': 'Sua pergunta não está aqui?',
    'res.ctaLead':
      'Envie o desenho, o mercado e a quantidade. Respondemos em um dia útil com dois ou três modelos e uma estimativa de custo posto no destino.',
    'res.ctaBtn': 'Enviar consulta',
    'res.count': 'perguntas',
  },
  vi: {
    'crumbs.home': 'Trang chủ',
    'crumbs.resources': 'Hỏi đáp kỹ thuật',
    'res.eyebrow': 'Hỏi đáp kỹ thuật',
    'res.title': 'Mọi câu hỏi của người mua, gom về một chỗ',
    'res.lead':
      'Câu hỏi thu thập từ các trang dòng sản phẩm và trang ứng dụng — những câu quyết định thông số trước khi bàn tới giá. Mỗi câu trả lời đều dẫn về đúng trang gốc, kèm bản vẽ, bảng thông số và phiếu yêu cầu báo giá.',
    'res.seriesEyebrow': 'Theo dòng sản phẩm',
    'res.seriesTitle': 'Câu hỏi về sản phẩm',
    'res.seriesLead': 'Công suất, độ sâu, góc chiếu và khả năng chống nước — bốn con số mà mọi công trình biển hiệu xoay quanh.',
    'res.appEyebrow': 'Theo ứng dụng',
    'res.appTitle': 'Câu hỏi về lắp đặt',
    'res.appLead': 'Điều gì thay đổi khi cùng một mô-đun vào hộp đèn, chữ nổi, mặt tiền cửa hàng hay mặt dựng.',
    'res.view': 'Mở trang',
    'res.ctaTitle': 'Chưa thấy câu trả lời ở đây?',
    'res.ctaLead': 'Gửi bản vẽ, thị trường và số lượng. Trong một ngày làm việc chúng tôi trả về hai đến ba mã hàng kèm ước tính chi phí về tận nơi.',
    'res.ctaBtn': 'Gửi yêu cầu',
    'res.count': 'câu hỏi',
  },
  id: {
    'crumbs.home': 'Beranda',
    'crumbs.resources': 'Tanya jawab teknis',
    'res.eyebrow': 'Tanya jawab teknis',
    'res.title': 'Semua pertanyaan pembeli di situs ini, dalam satu halaman',
    'res.lead':
      'Pertanyaan yang dihimpun dari halaman seri dan halaman aplikasi — pertanyaan yang menentukan spesifikasi sebelum harga dibicarakan. Setiap jawaban tertaut balik ke halaman asalnya, lengkap dengan gambar kerja, lembar data, dan formulir permintaan di sampingnya.',
    'res.seriesEyebrow': 'Per seri',
    'res.seriesTitle': 'Pertanyaan tentang produk',
    'res.seriesLead': 'Daya, kedalaman, sudut sinar, dan penyekatan — empat angka yang menentukan hasil sebuah papan nama.',
    'res.appEyebrow': 'Per aplikasi',
    'res.appTitle': 'Pertanyaan tentang pemasangan',
    'res.appLead': 'Apa yang berubah saat modul yang sama masuk ke light box, huruf timbul, depan toko, atau fasad.',
    'res.view': 'Buka halaman',
    'res.ctaTitle': 'Pertanyaan Anda belum terjawab di sini?',
    'res.ctaLead':
      'Kirim gambar kerja, negara tujuan, dan jumlahnya. Kami balas dalam satu hari kerja dengan dua atau tiga model dan perkiraan biaya sampai tujuan.',
    'res.ctaBtn': 'Kirim permintaan',
    'res.count': 'pertanyaan',
  },  th: {
    'crumbs.home': 'หน้าแรก',
    'crumbs.resources': 'ถาม-ตอบทางเทคนิค',
    'res.eyebrow': 'ถาม-ตอบทางเทคนิค',
    'res.title': 'รวมคำถามก่อนซื้อจากทั้งเว็บไว้ในหน้าเดียว',
    'res.lead':
      'คำถามที่ดึงมาจากหน้าซีรีส์และหน้าการใช้งาน คือคำถามที่กำหนดสเปกก่อนจะคุยเรื่องราคา แต่ละคำตอบลิงก์กลับไปยังหน้าต้นทาง พร้อมแบบ เอกสารข้อมูล และแบบฟอร์มสอบถามอยู่ข้าง ๆ',
    'res.seriesEyebrow': 'ตามซีรีส์',
    'res.seriesTitle': 'คำถามเกี่ยวกับสินค้า',
    'res.seriesLead': 'กำลังไฟ ความลึก การกระจายแสง และการกันน้ำ สี่ตัวเลขที่ตัดสินงานป้าย',
    'res.appEyebrow': 'ตามการใช้งาน',
    'res.appTitle': 'คำถามเกี่ยวกับการติดตั้ง',
    'res.appLead': 'อะไรเปลี่ยนไปเมื่อโมดูลตัวเดียวกันถูกใส่ในไลต์บ็อกซ์ ตัวอักษรนูน หน้าร้าน หรือ facade',
    'res.view': 'เปิดหน้านี้',
    'res.ctaTitle': 'ไม่พบคำถามของคุณ?',
    'res.ctaLead': 'ส่งแบบ ตลาด และจำนวนมาให้เรา เราตอบภายในหนึ่งวันทำการ พร้อมรุ่น 2–3 รุ่นและประมาณการต้นทุนถึงปลายทาง',
    'res.ctaBtn': 'ส่งคำถาม',
    'res.count': 'คำถาม',
  },
  hi: {
    'crumbs.home': 'मुख्य पेज',
    'crumbs.resources': 'टेक्निकल सवाल-जवाब',
    'res.eyebrow': 'टेक्निकल सवाल-जवाब',
    'res.title': 'साइट के सारे ख़रीदार सवाल, एक ही पेज पर',
    'res.lead':
      'सीरीज़ और एप्लिकेशन पेजों से जमा किए सवाल — वही जो क़ीमत की बात से पहले स्पेक तय करते हैं। हर जवाब अपने पेज पर वापस जुड़ता है, और उसके बग़ल ड्रॉइंग, डेटाशीट और पूछताछ फ़ॉर्म रहता है।',
    'res.seriesEyebrow': 'सीरीज़ के हिसाब से',
    'res.seriesTitle': 'प्रोडक्ट के बारे में सवाल',
    'res.seriesLead': 'पावर, गहराई, बीम और सीलिंग — साइन का काम इन्हीं चार अंकों पर घूमता है।',
    'res.appEyebrow': 'एप्लिकेशन के हिसाब से',
    'res.appTitle': 'इंस्टॉलेशन के बारे में सवाल',
    'res.appLead':
      'वही मॉड्यूल जब लाइट बॉक्स, चैनल लेटर, दुकान के साइन या फ़ासिया में जाता है, तो क्या बदलता है।',
    'res.view': 'पेज खोलें',
    'res.ctaTitle': 'यहाँ आपका सवाल नहीं है?',
    'res.ctaLead':
      'ड्रॉइंग, बाज़ार और मात्रा भेजें। एक कारोबारी दिन में दो-तीन मॉडल और लैंडेड कॉस्ट का अनुमान लौटाते हैं।',
    'res.ctaBtn': 'पूछताछ भेजें',
    'res.count': 'सवाल',
  },

};
resourcesUi.tr = {
  'crumbs.home': 'Ana sayfa',
  'crumbs.resources': 'Teknik sorular',
  'res.eyebrow': 'Teknik sorular',
  'res.title': 'Sitedeki bütün alıcı soruları tek yerde',
  'res.lead': 'Ürün serisi ve uygulama sayfalarından toplanan sorular — fiyat konuşulmadan önce şartnameyi belirleyenler. Her cevap ait olduğu sayfaya geri bağlanır; çizim, veri sayfası ve teklif formu yanındadır.',
  'res.seriesEyebrow': 'Seriye göre',
  'res.seriesTitle': 'Ürünle ilgili sorular',
  'res.seriesLead': 'Güç, derinlik, hüzme ve sızdırmazlık — bir tabela işinin döndüğü dört sayı.',
  'res.appEyebrow': 'Uygulamaya göre',
  'res.appTitle': 'Montajla ilgili sorular',
  'res.appLead': 'Aynı modül ışıklı kutuya, kanal harfe, vitrine ya da cepheye girdiğinde ne değişir.',
  'res.view': 'Sayfayı aç',
  'res.ctaTitle': 'Sorunuz burada yok mu?',
  'res.ctaLead': 'Çizimi, pazarı ve miktarı gönderin. Bir iş günü içinde iki üç model ve teslim maliyeti tahminiyle dönüyoruz.',
  'res.ctaBtn': 'Soru gönderin',
  'res.count': 'soru',
};
withTW(resourcesUi);

/* Malay — resources index and the enquiry block reused at the foot of every note. */
const MS_RES: Dict = {
  'crumbs.home': 'Laman utama',
  'crumbs.resources': 'Soal jawab teknikal',
  'res.eyebrow': 'Soal jawab teknikal',
  'res.title': 'Semua soalan pembeli di laman ini, di satu tempat',
  'res.lead':
    'Soalan pembeli yang dikumpul daripada halaman siri produk dan halaman aplikasi — yang menentukan spesifikasi sebelum harga dibincangkan. Setiap jawapan berpaut kembali ke halaman asalnya, dengan lukisan, helaian data dan borang pertanyaan di sebelahnya.',
  'res.seriesEyebrow': 'Mengikut siri',
  'res.seriesTitle': 'Soalan tentang produk',
  'res.seriesLead': 'Kuasa, kedalaman, sudut dan pengedapan — empat angka yang menentukan kerja papan tanda.',
  'res.appEyebrow': 'Mengikut aplikasi',
  'res.appTitle': 'Soalan tentang pemasangan',
  'res.appLead': 'Apa yang berubah apabila modul yang sama masuk ke kotak cahaya, huruf timbul, muka kedai atau fasad.',
  'res.view': 'Buka halaman',
  'res.ctaTitle': 'Soalan anda tiada di sini?',
  'res.ctaLead': 'Hantar lukisan, pasaran dan kuantiti. Kami jawab dengan dua atau tiga model serta anggaran kos sampai dalam satu hari bekerja.',
  'res.ctaBtn': 'Hantar pertanyaan',
  'res.count': 'soalan',
};
resourcesUi.ms = { ...resourcesUi.en, ...MS_RES };

export function rz(lang: Lang, key: string): string {
  return resourcesUi[lang]?.[key] ?? resourcesUi.en[key] ?? key;
}

/* Dutch — resources index. */
const NL_RES: Dict = {
  'crumbs.home': 'Home',
  'crumbs.resources': 'Technische Q&A',
  'res.eyebrow': 'Technische Q&A',
  'res.title': 'Elke kopersvraag op de site, op één plek',
  'res.lead':
    'Vragen verzameld van de productreeksen en de toepassingspagina’s — de vragen die de specificatie vastleggen voordat er over prijs wordt gesproken. Elk antwoord linkt terug naar de pagina waar het hoort, met de tekening, de datasheet en het aanvraagformulier ernaast.',
  'res.seriesEyebrow': 'Per reeks',
  'res.seriesTitle': 'Vragen over het product',
  'res.seriesLead': 'Vermogen, diepte, bundel en afdichting — de vier getallen waar een reclameklus op draait.',
  'res.appEyebrow': 'Per toepassing',
  'res.appTitle': 'Vragen over de montage',
  'res.appLead': 'Wat er verandert wanneer dezelfde module in een lichtbak, een doosletter, een winkelpui of op een gevel komt.',
  'res.view': 'Pagina openen',
  'res.ctaTitle': 'Staat uw vraag er niet bij?',
  'res.ctaLead': 'Stuur de tekening, de markt en de aantallen. We antwoorden met twee of drie modellen en een landed-cost-schatting binnen één werkdag.',
  'res.ctaBtn': 'Aanvraag versturen',
  'res.count': 'vragen',
};
resourcesUi.nl = { ...resourcesUi.en, ...NL_RES };

/* PL_WAVE */
const PL_RES: Dict = {
  "crumbs.home": "Start",
  "crumbs.resources": "Pytania techniczne",
  "res.eyebrow": "Pytania techniczne",
  "res.title": "Wszystkie pytania kupujących z tej strony w jednym miejscu",
  "res.lead": "Pytania zebrane ze stron serii i zastosowań — te, które rozstrzygają specyfikację, zanim padnie cena. Każda odpowiedź prowadzi z powrotem na swoją stronę, a obok są rysunek, karta katalogowa i formularz zapytania.",
  "res.seriesEyebrow": "Według serii",
  "res.seriesTitle": "Pytania o produkt",
  "res.seriesLead": "Moc, głębokość, wiązka i szczelność — cztery liczby, na których stoi każdy szyld.",
  "res.appEyebrow": "Według zastosowania",
  "res.appTitle": "Pytania o montaż",
  "res.appLead": "Co się zmienia, gdy ten sam moduł trafia do kasetonu, litery przestrzennej, witryny sklepu albo na elewację.",
  "res.view": "Otwórz stronę",
  "res.ctaTitle": "Nie ma tu Twojego pytania?",
  "res.ctaLead": "Wyślij rysunek, rynek i ilość. Odpowiadamy dwoma–trzema modelami i szacunkiem kosztu z dostawą w ciągu jednego dnia roboczego.",
  "res.ctaBtn": "Wyślij zapytanie",
  "res.count": "pytań",
};

resourcesUi.pl = { ...(resourcesUi.pl ?? {}), ...PL_RES };

/* CS_WAVE */
const CS_RES: Record<string, string> = {
  "crumbs.home": "Domů",
  "crumbs.resources": "Technické dotazy",
  "res.eyebrow": "Technické dotazy",
  "res.title": "Všechny dotazy odběratelů na jednom místě",
  "res.lead": "Otázky sebrané ze stránek řad a aplikací — ty, které rozhodnou specifikaci dřív, než se mluví o ceně. Každá odpověď vede zpět na stránku, kam patří, s výkresem, datovým listem a formulářem poptávky po ruce.",
  "res.seriesEyebrow": "Podle řady",
  "res.seriesTitle": "Dotazy k produktu",
  "res.seriesLead": "Příkon, hloubka, úhel a těsnění — čtyři čísla, na kterých zakázka na reklamu stojí.",
  "res.appEyebrow": "Podle aplikace",
  "res.appTitle": "Dotazy k instalaci",
  "res.appLead": "Co se změní, když stejný modul jde do světelné skříně, prostorového písmene, výlohy nebo na fasádu.",
  "res.view": "Otevřít stránku",
  "res.ctaTitle": "Nenašli jste odpověď?",
  "res.ctaLead": "Pošlete výkres, trh a množství. Do jednoho pracovního dne odpovíme dvěma až třemi modely a odhadem ceny včetně dopravy.",
  "res.ctaBtn": "Odeslat poptávku",
  "res.count": "dotazů",
};
resourcesUi.cs = { ...(resourcesUi.cs ?? {}), ...CS_RES };

/* RO_RES_WAVE */
const RO_RES: Record<string, string> = {
  "crumbs.home": "Acasă",
  "crumbs.resources": "Întrebări tehnice",
  "res.eyebrow": "Întrebări tehnice",
  "res.title": "Toate întrebările cumpărătorilor de pe site, într-un singur loc",
  "res.lead": "Întrebări adunate din paginile de serie și de aplicație — cele care decid o specificație înainte de a se discuta prețul. Fiecare răspuns trimite înapoi la pagina lui, cu desenul, fișa tehnică și formularul de cerere alături.",
  "res.seriesEyebrow": "După serie",
  "res.seriesTitle": "Întrebări despre produs",
  "res.seriesLead": "Putere, adâncime, unghi și etanșare — cele patru cifre de care depinde o lucrare de reclamă.",
  "res.appEyebrow": "După aplicație",
  "res.appTitle": "Întrebări despre montaj",
  "res.appLead": "Ce se schimbă când același modul ajunge într-o casetă luminoasă, într-o literă volumetrică, într-o vitrină sau pe o fațadă.",
  "res.view": "Deschide pagina",
  "res.ctaTitle": "Întrebarea nu are răspuns aici?",
  "res.ctaLead": "Trimite desenul, piața și cantitatea. Răspundem cu două-trei modele și o estimare a costului livrat, în aceeași zi lucrătoare.",
  "res.ctaBtn": "Trimite o cerere",
  "res.count": "întrebări",
};
resourcesUi.ro = { ...(resourcesUi.ro ?? {}), ...RO_RES };

/* HE_RES */
const HE_RES: Record<string, string> = {
  "crumbs.home": "בית",
  "crumbs.resources": "שאלות טכניות",
  "res.eyebrow": "שאלות טכניות",
  "res.title": "כל שאלות הקונים באתר, במקום אחד",
  "res.lead": "שאלות שנאספו מעמודי הסדרות והיישומים — אלה שמכריעות מפרט עוד לפני שמדברים על מחיר. כל תשובה מחזירה לעמוד שאליו היא שייכת, עם השרטוט, הגיליון וטופס הבקשה לצידה.",
  "res.seriesEyebrow": "לפי סדרה",
  "res.seriesTitle": "שאלות על המוצר",
  "res.seriesLead": "הספק, העומק, האלומה והאטימות — ארבעת המספרים שעליהם סובבת עבודת שילוט.",
  "res.appEyebrow": "לפי יישום",
  "res.appTitle": "שאלות על ההתקנה",
  "res.appLead": "מה משתנה כשהמודול הזה נכנס לתיבת אור, לאות תלת־ממד, לחזית חנות או לחזית בניין.",
  "res.view": "לפתיחת העמוד",
  "res.ctaTitle": "השאלה לא נענתה כאן?",
  "res.ctaLead": "שלחו את השרטוט, השוק והכמות. נענה עם שניים־שלושה דגמים והערכת מחיר עד ליעד בתוך יום עסקים אחד.",
  "res.ctaBtn": "שליחת בקשה",
  "res.count": "שאלות",
};
resourcesUi.he = { ...(resourcesUi.he ?? {}), ...HE_RES };

/* EL_RES */
const EL_RES: Record<string, string> = {
  "crumbs.home": "Αρχική",
  "crumbs.resources": "Τεχνικές ερωτήσεις",
  "res.eyebrow": "Τεχνικές ερωτήσεις",
  "res.title": "Κάθε ερώτηση αγοραστή στον ιστότοπο, σε ένα σημείο",
  "res.lead": "Ερωτήσεις που συγκεντρώθηκαν από τις σελίδες σειρών και εφαρμογών — εκείνες που κρίνουν μια προδιαγραφή πριν συζητηθεί η τιμή. Κάθε απάντηση οδηγεί πίσω στη σελίδα της, με το σχέδιο, το φύλλο δεδομένων και τη φόρμα αιτήματος δίπλα.",
  "res.seriesEyebrow": "Ανά σειρά",
  "res.seriesTitle": "Ερωτήσεις για το προϊόν",
  "res.seriesLead": "Ισχύς, βάθος, δέσμη και στεγάνωση — τα τέσσερα νούμερα στα οποία κρίνεται μια δουλειά πινακίδας.",
  "res.appEyebrow": "Ανά εφαρμογή",
  "res.appTitle": "Ερωτήσεις για την εγκατάσταση",
  "res.appLead": "Τι αλλάζει όταν το ίδιο μοντούλ μπαίνει σε κουτί φωτός, σε φωτεινό γράμμα, σε βιτρίνα ή σε πρόσοψη.",
  "res.view": "Ανοίξτε τη σελίδα",
  "res.ctaTitle": "Η ερώτησή σας δεν απαντήθηκε εδώ;",
  "res.ctaLead": "Στείλτε το σχέδιο, την αγορά και την ποσότητα. Απαντάμε με δύο ή τρία μοντέλα και εκτίμηση κόστους μέχρι τον προορισμό εντός μίας εργάσιμης ημέρας.",
  "res.ctaBtn": "Στείλτε αίτημα",
  "res.count": "ερωτήσεις",
};
resourcesUi.el = { ...(resourcesUi.el ?? {}), ...EL_RES };
