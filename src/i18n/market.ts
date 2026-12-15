import { withTW } from './tw';
import type { Lang } from './routes';
import { MK_INDEX_COPY } from './marketIndex';

/**
 * Strings for the market pages (/markets/, /markets/<slug>/).
 * Kept separate from ui.ts so the market template can grow without touching the
 * nine-language core dictionary that every other page depends on.
 */
const DICT: Record<string, Record<Lang, string>> = {
  'mk.crumb': {
    en: 'Markets',
    zh: '市场',
    ar: 'الأسواق',
    es: 'Mercados',
    ru: 'Рынки',
    de: 'Märkte',
    fr: 'Marchés',
    ja: '市場',
    ko: '시장',
  },
  'mk.eyebrow': {
    en: 'Market',
    zh: '市场',
    ar: 'سوق',
    es: 'Mercado',
    ru: 'Рынок',
    de: 'Markt',
    fr: 'Marché',
    ja: '市場',
    ko: '시장',
  },
  'mk.cta': {
    en: 'Request a quote',
    zh: '获取报价',
    ar: 'اطلب عرض سعر',
    es: 'Pedir cotización',
    ru: 'Запросить цену',
    de: 'Angebot anfordern',
    fr: 'Demander un devis',
    ja: '見積もりを依頼',
    ko: '견적 요청',
  },
  'mk.factsEyebrow': {
    en: 'Local conditions',
    zh: '当地条件',
    ar: 'الظروف المحلية',
    es: 'Condiciones locales',
    ru: 'Местные условия',
    de: 'Vor Ort',
    fr: 'Conditions locales',
    ja: '現地条件',
    ko: '현지 조건',
  },
  'mk.buyEyebrow': {
    en: 'How buying works here',
    zh: '在这里怎么买',
    ar: 'كيف تجري عملية الشراء هنا',
    es: 'Cómo se compra aquí',
    ru: 'Как здесь покупают',
    de: 'So läuft der Einkauf hier',
    fr: 'Comment on achète ici',
    ja: 'この市場での買い方',
    ko: '이 시장에서 사는 방식',
  },
  'mk.faqEyebrow': {
    en: 'Buyer questions',
    zh: '买家问题',
    ar: 'أسئلة المشترين',
    es: 'Preguntas de compradores',
    ru: 'Вопросы покупателей',
    de: 'Fragen von Käufern',
    fr: 'Questions d’acheteurs',
    ja: '買い手の質問',
    ko: '구매자 질문',
  },
  'mk.faqTitle': {
    en: 'What buyers in this market actually ask',
    zh: '这个市场的买家真正会问的',
    ar: 'ما يسأله المشترون في هذا السوق فعلًا',
    es: 'Lo que preguntan de verdad los compradores de este mercado',
    ru: 'Что покупатели на этом рынке спрашивают в действительности',
    de: 'Was Käufer auf diesem Markt wirklich fragen',
    fr: 'Ce que demandent vraiment les acheteurs de ce marché',
    ja: 'この市場の買い手が実際に聞くこと',
    ko: '이 시장 구매자가 실제로 묻는 것',
  },
  'mk.otherTitle': {
    en: 'Other markets',
    zh: '其他市场',
    ar: 'أسواق أخرى',
    es: 'Otros mercados',
    ru: 'Другие рынки',
    de: 'Weitere Märkte',
    fr: 'Autres marchés',
    ja: '他の市場',
    ko: '다른 시장',
  },
  'mk.allMarkets': {
    en: 'All markets',
    zh: '全部市场',
    ar: 'كل الأسواق',
    es: 'Todos los mercados',
    ru: 'Все рынки',
    de: 'Alle Märkte',
    fr: 'Tous les marchés',
    ja: 'すべての市場',
    ko: '전체 시장',
  },
  'mk.indexTitle': {
    en: 'Markets we ship to',
    zh: '我们发货的市场',
    ar: 'الأسواق التي نشحن إليها',
    es: 'Mercados a los que enviamos',
    ru: 'Рынки, куда мы поставляем',
    de: 'Märkte, in die wir liefern',
    fr: 'Marchés que nous livrons',
    ja: '出荷している市場',
    ko: '우리가 출하하는 시장',
  },
  /* Title tag for the hub. The H1 stays "Markets we ship to"; the tag carries the
     four things buyers search for per market, which the plain H1 does not. */
  'mk.indexSeo': {
    en: 'Export markets: mains, certification, duty and transit',
    zh: 'LED 模组出口市场：市电、认证、关税与到货时间',
    ar: 'أسواق التصدير: الجهد والشهادة والرسوم ومدة الشحن',
    es: 'Mercados de exportación: tensión, certificación, arancel y plazo',
    ru: 'Рынки экспорта: напряжение, сертификат, пошлина, срок',
    de: 'Exportmärkte: Netzspannung, Zertifikat, Zoll und Laufzeit',
    fr: 'Marchés d’export : tension, certification, droits et délais',
    ja: '輸出市場：電源電圧・認証・関税・輸送日数',
    ko: '수출 시장: 전원 전압·인증·관세·운송 기간',
    pt: 'Mercados de exportação: tensão, certificação, imposto e prazo',
  },
  'mk.view': {
    en: 'Open market page',
    zh: '查看市场页',
    ar: 'افتح صفحة السوق',
    es: 'Abrir la página del mercado',
    ru: 'Открыть страницу рынка',
    de: 'Marktseite öffnen',
    fr: 'Ouvrir la page du marché',
    ja: '市場ページを開く',
    ko: '시장 페이지 열기',
  },
  'mk.days': {
    en: 'days to port',
    zh: '天到港',
    ar: 'يومًا إلى الميناء',
    es: 'días a puerto',
    ru: 'дней до порта',
    de: 'Tage bis Hafen',
    fr: 'jours jusqu’au port',
    ja: '日で港着',
    ko: '일 후 항구 도착',
  },
  'mk.factCurrency': {
    en: 'Currency',
    zh: '结算货币',
    ar: 'العملة',
    es: 'Moneda',
    ru: 'Валюта',
    de: 'Währung',
    fr: 'Devise',
    ja: '通貨',
    ko: '통화',
  },
  'mk.factVoltage': {
    en: 'Mains / plug',
    zh: '市电 / 插头',
    ar: 'الشبكة / القابس',
    es: 'Red / enchufe',
    ru: 'Сеть / вилка',
    de: 'Netz / Stecker',
    fr: 'Réseau / prise',
    ja: '電源 / プラグ',
    ko: '전원 / 플러그',
  },
  'mk.factCerts': {
    en: 'Listing asked for',
    zh: '验收要的认证',
    ar: 'الشهادة المطلوبة',
    es: 'Certificación exigida',
    ru: 'Требуемый сертификат',
    de: 'Verlangte Zertifizierung',
    fr: 'Certification exigée',
    ja: '求められる認証',
    ko: '요구되는 인증',
  },
  'mk.factTransit': {
    en: 'Sea transit',
    zh: '海运时间',
    ar: 'النقل البحري',
    es: 'Tránsito marítimo',
    ru: 'Морская доставка',
    de: 'Seefracht',
    fr: 'Transit maritime',
    ja: '海上輸送',
    ko: '해상 운송',
  },
  'mk.factPorts': {
    en: 'Main ports',
    zh: '主要港口',
    ar: 'الموانئ الرئيسية',
    es: 'Puertos principales',
    ru: 'Основные порты',
    de: 'Haupthäfen',
    fr: 'Ports principaux',
    ja: '主要港',
    ko: '주요 항구',
  },
  'mk.factDuty': {
    en: 'Import code',
    zh: '进口编码',
    ar: 'رمز الاستيراد',
    es: 'Código de importación',
    ru: 'Код импорта',
    de: 'Zolltarifnummer',
    fr: 'Code d’importation',
    ja: '輸入コード',
    ko: '수입 코드',
  },
  'mk.note': {
    en: 'Voltage, duty and transit are indicative and change with the tariff schedule and the sailing — confirm with your broker before you quote a client.',
    zh: '电压、关税与运输时间为参考值，会随税则与船期变化；对外报价前请与你的货代确认。',
    ar: 'الجهد والرسوم وزمن النقل تقديرية وتتغير مع الجدول الجمركي والرحلات — أكّدها مع وسيطك قبل أن تسعّر لعميل.',
    es: 'Tensión, aranceles y tránsito son indicativos y cambian con el arancel y la naviera: confírmelos con su agente antes de cotizar a un cliente.',
    ru: 'Напряжение, пошлина и сроки — ориентировочные и меняются с тарифом и расписанием: уточняйте у брокера до того, как назовёте цену клиенту.',
    de: 'Spannung, Zoll und Laufzeit sind Richtwerte und ändern sich mit Tarif und Schiffsplan — klären Sie sie mit Ihrem Spediteur, bevor Sie einem Kunden ein Angebot machen.',
    fr: 'Tension, droits et transit sont indicatifs et varient avec le tarif et la rotation : confirmez avec votre transitaire avant de chiffrer un client.',
    ja: '電圧・関税・輸送日数は目安で、関税率表や配船で変わります。客先に見積もる前に乙仲へ確認してください。',
    ko: '전압·관세·운송 기간은 참고치이며 관세율표와 선복에 따라 달라집니다. 고객에게 견적을 내기 전에 포워더와 확인하십시오.',
  },
};
withTW(DICT);


/* Portuguese (pt-BR). Assigned at load because the table above is keyed by
   string and the language blocks are inline. */
const PT_DICT: Record<string, string> = {
  'mk.crumb': 'Mercados',
  'mk.eyebrow': 'Mercado',
  'mk.cta': 'Pedir orçamento',
  'mk.factsEyebrow': 'Condições locais',
  'mk.buyEyebrow': 'Como se compra aqui',
  'mk.faqEyebrow': 'Perguntas de compradores',
  'mk.faqTitle': 'O que os compradores deste mercado realmente perguntam',
  'mk.otherTitle': 'Outros mercados',
  'mk.allMarkets': 'Todos os mercados',
  'mk.indexTitle': 'Mercados para onde enviamos',
  'mk.view': 'Abrir a página do mercado',
  'mk.days': 'dias até o porto',
  'mk.factCurrency': 'Moeda',
  'mk.factVoltage': 'Rede / plugue',
  'mk.factCerts': 'Certificação pedida',
  'mk.factTransit': 'Trânsito marítimo',
  'mk.factPorts': 'Portos principais',
  'mk.factDuty': 'Código de importação',
  'mk.note': 'Tensão, imposto e trânsito são indicativos e mudam com a tarifa e a escala — confirme com o seu despachante antes de cotar para um cliente.',
};
withTW(PT_DICT);
for (const key of Object.keys(PT_DICT)) DICT[key].pt = PT_DICT[key];

/* Italian market chrome. The eight country pages themselves are in markets.json. */
const IT_DICT: Record<string, string> = {
  'mk.crumb': 'Mercati',
  'mk.eyebrow': 'Mercato',
  'mk.allMarkets': 'Tutti i mercati',
  'mk.indexTitle': 'I mercati a cui spediamo',
  'mk.indexSeo': 'Mercati di export: rete elettrica, certificazione, dazi e transito',
  'mk.view': 'Apri la pagina del mercato',
  'mk.days': 'giorni al porto',
  'mk.factCurrency': 'Valuta',
  'mk.factVoltage': 'Rete / spina',
  'mk.factCerts': 'Certificazione richiesta',
  'mk.factTransit': 'Transito marittimo',
  'mk.factPorts': 'Porti principali',
  'mk.factDuty': 'Codice di importazione',
  'mk.note': 'Tensione, dazi e transito sono indicativi e cambiano con la tariffa e con la partenza — confermateli con il vostro spedizioniere prima di quotare un cliente.',
  'mk.cta': 'Richiedi un preventivo',
  'mk.factsEyebrow': 'Condizioni locali',
  'mk.buyEyebrow': 'Come si compra qui',
  'mk.faqEyebrow': 'Domande dei compratori',
  'mk.faqTitle': 'Quello che i compratori di questo mercato chiedono davvero',
  'mk.otherTitle': 'Altri mercati',
};
withTW(IT_DICT);
for (const key of Object.keys(IT_DICT)) DICT[key].it = IT_DICT[key];

/* Vietnamese market chrome. The eight country pages themselves are in markets.json. */
const VI_DICT: Record<string, string> = {
  'mk.crumb': 'Thị trường',
  'mk.eyebrow': 'Thị trường',
  'mk.cta': 'Yêu cầu báo giá',
  'mk.factsEyebrow': 'Điều kiện tại chỗ',
  'mk.buyEyebrow': 'Cách mua ở thị trường này',
  'mk.faqEyebrow': 'Câu hỏi của người mua',
  'mk.faqTitle': 'Người mua ở thị trường này thực sự hỏi gì',
  'mk.otherTitle': 'Thị trường khác',
  'mk.allMarkets': 'Tất cả thị trường',
  'mk.indexTitle': 'Những thị trường chúng tôi giao hàng',
  'mk.indexSeo': 'Thị trường xuất khẩu: điện áp, chứng nhận, thuế và thời gian vận chuyển',
  'mk.view': 'Mở trang thị trường',
  'mk.days': 'ngày đến cảng',
  'mk.factCurrency': 'Đồng tiền',
  'mk.factVoltage': 'Điện lưới / phích cắm',
  'mk.factCerts': 'Chứng nhận được yêu cầu',
  'mk.factTransit': 'Vận chuyển đường biển',
  'mk.factPorts': 'Cảng chính',
  'mk.factDuty': 'Mã nhập khẩu',
  'mk.note': 'Điện áp, thuế và thời gian vận chuyển chỉ là tham khảo và thay đổi theo biểu thuế cùng lịch tàu — hãy xác nhận với đại lý hải quan trước khi báo giá cho khách.',
};
withTW(VI_DICT);
for (const key of Object.keys(VI_DICT)) DICT[key].vi = VI_DICT[key];

/* Indonesian market chrome. The eight country pages themselves are in markets.json. */
const ID_DICT: Record<string, string> = {
  'mk.crumb': 'Pasar',
  'mk.eyebrow': 'Pasar',
  'mk.cta': 'Minta penawaran',
  'mk.factsEyebrow': 'Kondisi setempat',
  'mk.buyEyebrow': 'Cara membeli di pasar ini',
  'mk.faqEyebrow': 'Pertanyaan pembeli',
  'mk.faqTitle': 'Yang benar-benar ditanyakan pembeli di pasar ini',
  'mk.otherTitle': 'Pasar lain',
  'mk.allMarkets': 'Semua pasar',
  'mk.indexTitle': 'Pasar yang kami layani',
  'mk.indexSeo': 'Pasar ekspor: tegangan, sertifikasi, bea masuk, dan waktu kirim',
  'mk.view': 'Buka halaman pasar',
  'mk.days': 'hari ke pelabuhan',
  'mk.factCurrency': 'Mata uang',
  'mk.factVoltage': 'Jaringan / colokan',
  'mk.factCerts': 'Sertifikasi yang diminta',
  'mk.factTransit': 'Waktu laut',
  'mk.factPorts': 'Pelabuhan utama',
  'mk.factDuty': 'Kode impor',
  'mk.note': 'Tegangan, bea masuk, dan waktu kirim hanya sebagai acuan dan berubah mengikuti tarif serta jadwal kapal — konfirmasikan ke broker bea cukai Anda sebelum mengutip ke klien.',
};
withTW(ID_DICT);
for (const key of Object.keys(ID_DICT)) DICT[key].id = ID_DICT[key];

/* Thai market chrome. The eight country pages themselves are in markets.json. */
const TH_DICT: Record<string, string> = {
  'mk.crumb': 'ตลาด',
  'mk.eyebrow': 'ตลาด',
  'mk.cta': 'ขอใบเสนอราคา',
  'mk.factsEyebrow': 'สภาพท้องถิ่น',
  'mk.buyEyebrow': 'วิธีซื้อในตลาดนี้',
  'mk.faqEyebrow': 'คำถามจากผู้ซื้อ',
  'mk.faqTitle': 'สิ่งที่ผู้ซื้อในตลาดนี้ถามจริง ๆ',
  'mk.otherTitle': 'ตลาดอื่น ๆ',
  'mk.allMarkets': 'ตลาดทั้งหมด',
  'mk.indexTitle': 'ตลาดที่เราจัดส่ง',
  'mk.indexSeo': 'ตลาดส่งออก: แรงดัน ใบรับรอง ภาษี และเวลาขนส่ง',
  'mk.view': 'เปิดหน้าตลาด',
  'mk.days': 'วันถึงท่าเรือ',
  'mk.factCurrency': 'สกุลเงิน',
  'mk.factVoltage': 'ไฟบ้าน / ปลั๊ก',
  'mk.factCerts': 'ใบรับรองที่ต้องมี',
  'mk.factTransit': 'เวลาทางเรือ',
  'mk.factPorts': 'ท่าเรือหลัก',
  'mk.factDuty': 'รหัสนำเข้า',
  'mk.note': 'แรงดัน ภาษี และเวลาขนส่งเป็นเพียงข้อมูลอ้างอิง และเปลี่ยนตามอัตราภาษีกับตารางเรือ — โปรดยืนยันกับตัวแทนพิธีการศุลกากรก่อนเสนอราคาให้ลูกค้า',
};
/* Hindi — the eight market pages carry the local rules, so the chrome travels with them. */
const HI_DICT: Record<string, string> = {
  'mk.crumb': 'बाज़ार',
  'mk.eyebrow': 'बाज़ार',
  'mk.cta': 'कोटेशन मांगें',
  'mk.factsEyebrow': 'वहाँ की शर्तें',
  'mk.buyEyebrow': 'वहाँ खरीद कैसे होती है',
  'mk.faqEyebrow': 'खरीदार के सवाल',
  'mk.faqTitle': 'उस बाज़ार के खरीदार असल में क्या पूछते हैं',
  'mk.otherTitle': 'दूसरे बाज़ार',
  'mk.allMarkets': 'सभी बाज़ार',
  'mk.indexTitle': 'जिन बाज़ारों में हम भेजते हैं',
  'mk.indexSeo': 'निर्यात बाज़ार: मेन्स, सर्टिफिकेशन, ड्यूटी और ट्रांज़िट',
  'mk.view': 'बाज़ार पेज खोलें',
  'mk.days': 'दिन में बंदरगाह तक',
  'mk.factCurrency': 'मुद्रा',
  'mk.factVoltage': 'मेन्स / प्लग',
  'mk.factCerts': 'मांगी जाने वाली लिस्टिंग',
  'mk.factTransit': 'समुद्री ट्रांज़िट',
  'mk.factPorts': 'मुख्य बंदरगाह',
  'mk.factDuty': 'इम्पोर्ट कोड',
  'mk.note': 'वोल्टेज, ड्यूटी और ट्रांज़िट सिर्फ़ अनुमान हैं और टैरिफ़ शेड्यूल तथा जहाज़ के समय से बदलते हैं — ग्राहक को कोटेशन देने से पहले अपने ब्रोकर से पुष्टि कर लें।',
};
for (const key of Object.keys(HI_DICT)) DICT[key].hi = HI_DICT[key];
withTW(TH_DICT);
for (const key of Object.keys(TH_DICT)) DICT[key].th = TH_DICT[key];

const TR_DICT: Record<string, string> = {
  'mk.crumb': 'Pazarlar',
  'mk.eyebrow': 'Pazar',
  'mk.cta': 'Teklif isteyin',
  'mk.factsEyebrow': 'Yerel koşullar',
  'mk.buyEyebrow': 'Burada satın alma nasıl işler',
  'mk.faqEyebrow': 'Alıcı soruları',
  'mk.faqTitle': 'Bu pazardaki alıcılar gerçekte ne sorar',
  'mk.otherTitle': 'Diğer pazarlar',
  'mk.allMarkets': 'Tüm pazarlar',
  'mk.indexTitle': 'Sevkiyat yaptığımız pazarlar',
  'mk.indexSeo': 'İhracat pazarları: şebeke, sertifika, gümrük ve transit',
  'mk.view': 'Pazar sayfasını aç',
  'mk.days': 'limana gün',
  'mk.factCurrency': 'Para birimi',
  'mk.factVoltage': 'Şebeke / fiş',
  'mk.factCerts': 'İstenen sertifika',
  'mk.factTransit': 'Deniz transit süresi',
  'mk.factPorts': 'Ana limanlar',
  'mk.factDuty': 'İthalat kodu',
  'mk.note': 'Gerilim, gümrük ve transit göstergeseldir; tarife takvimine ve sefere göre değişir — müşteriye teklif vermeden önce müşavirinizle teyit edin.',
};
for (const key of Object.keys(TR_DICT)) DICT[key].tr = TR_DICT[key];

export function mk(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}

/* Malay market pages. The chrome is neutral; the eight market pages carry their own
   rules (duty line, VAT rate, listing body, realistic transit) and those numbers are
   never rounded or re-expressed — only the surrounding sentence is Malay. */
const MS_MARKET: Record<string, string> = {
  'mk.crumb': 'Pasaran',
  'mk.eyebrow': 'Pasaran',
  'mk.cta': 'Minta sebut harga',
  'mk.factsEyebrow': 'Keadaan setempat',
  'mk.buyEyebrow': 'Cara pembelian di sini',
  'mk.faqEyebrow': 'Soalan pembeli',
  'mk.faqTitle': 'Apa yang pembeli di pasaran ini sebenarnya tanya',
  'mk.otherTitle': 'Pasaran lain',
  'mk.allMarkets': 'Semua pasaran',
  'mk.indexTitle': 'Pasaran yang kami hantar',
  'mk.indexSeo': 'Pasaran eksport: bekalan utama, perakuan, duti dan transit',
  'mk.view': 'Buka halaman pasaran',
  'mk.days': 'hari ke pelabuhan',
  'mk.factCurrency': 'Mata wang',
  'mk.factVoltage': 'Bekalan / palam',
  'mk.factCerts': 'Penyenaraian diminta',
  'mk.factTransit': 'Transit laut',
  'mk.factPorts': 'Pelabuhan utama',
  'mk.factDuty': 'Kod import',
  'mk.note':
    'Voltan, duti dan transit ialah indikatif dan berubah mengikut jadual tarif serta pelayaran — sahkan dengan broker anda sebelum anda sebut harga kepada pelanggan.',
};
for (const key of Object.keys(MS_MARKET)) DICT[key].ms = MS_MARKET[key];

/* Dutch (Nederlands) — market index and market pages. */
const NL_MARKET: Record<string, string> = {
  'mk.crumb': 'Markten',
  'mk.eyebrow': 'Markt',
  'mk.cta': 'Offerte aanvragen',
  'mk.factsEyebrow': 'Plaatselijke omstandigheden',
  'mk.buyEyebrow': 'Hoe de inkoop hier werkt',
  'mk.faqEyebrow': 'Vragen van inkopers',
  'mk.faqTitle': 'Wat kopers in deze markt echt vragen',
  'mk.otherTitle': 'Andere markten',
  'mk.allMarkets': 'Alle markten',
  'mk.indexTitle': 'Markten waar wij naartoe verschepen',
  'mk.indexSeo': 'Exportmarkten: netspanning, certificering, invoerrecht en transit',
  'mk.view': 'Marktpagina openen',
  'mk.days': 'dagen tot haven',
  'mk.factCurrency': 'Valuta',
  'mk.factVoltage': 'Net / stekker',
  'mk.factCerts': 'Gevraagde goedkeuring',
  'mk.factTransit': 'Zeetransit',
  'mk.factPorts': 'Belangrijkste havens',
  'mk.factDuty': 'Invoercode',
  'mk.note': 'Spanning, invoerrecht en transit zijn indicatief en veranderen met het tarief en de afvaart — bevestig ze met uw douaneagent voordat u een klant een prijs geeft.',
};
for (const key of Object.keys(NL_MARKET)) {
  const row = DICT[key];
  if (row) row.nl = NL_MARKET[key];
}

/* PL_WAVE */
DICT['mk.crumb'].pl = 'Rynki';
DICT['mk.eyebrow'].pl = 'Rynek';
DICT['mk.cta'].pl = 'Poproś o wycenę';
DICT['mk.factsEyebrow'].pl = 'Warunki lokalne';
DICT['mk.buyEyebrow'].pl = 'Jak wygląda zakup na tym rynku';
DICT['mk.faqEyebrow'].pl = 'Pytania kupujących';
DICT['mk.faqTitle'].pl = 'O co naprawdę pytają kupujący na tym rynku';
DICT['mk.otherTitle'].pl = 'Inne rynki';
DICT['mk.allMarkets'].pl = 'Wszystkie rynki';
DICT['mk.indexTitle'].pl = 'Rynki, do których wysyłamy';
DICT['mk.indexSeo'].pl = 'Rynki eksportowe: zasilanie, certyfikaty, cło i transport';
DICT['mk.view'].pl = 'Otwórz stronę rynku';
DICT['mk.days'].pl = 'dni do portu';
DICT['mk.factCurrency'].pl = 'Waluta';
DICT['mk.factVoltage'].pl = 'Zasilanie / wtyczka';
DICT['mk.factCerts'].pl = 'Wymagany certyfikat';
DICT['mk.factTransit'].pl = 'Transport morski';
DICT['mk.factPorts'].pl = 'Główne porty';
DICT['mk.factDuty'].pl = 'Kod importowy';
DICT['mk.note'].pl = 'Napięcie, cło i czas transportu są orientacyjne i zmieniają się wraz z taryfą i rejsem — potwierdź u swojego spedytora, zanim wycenisz klienta.';

/* CS_WAVE */
((DICT['mk.crumb'] ?? {}) as Record<string, string>).cs = 'Trhy';
((DICT['mk.eyebrow'] ?? {}) as Record<string, string>).cs = 'Trh';
((DICT['mk.cta'] ?? {}) as Record<string, string>).cs = 'Chci nabídku';
((DICT['mk.factsEyebrow'] ?? {}) as Record<string, string>).cs = 'Místní podmínky';
((DICT['mk.buyEyebrow'] ?? {}) as Record<string, string>).cs = 'Jak se tu nakupuje';
((DICT['mk.faqEyebrow'] ?? {}) as Record<string, string>).cs = 'Dotazy odběratelů';
((DICT['mk.faqTitle'] ?? {}) as Record<string, string>).cs = 'Na co se odběratelé na tomto trhu skutečně ptají';
((DICT['mk.otherTitle'] ?? {}) as Record<string, string>).cs = 'Další trhy';
((DICT['mk.allMarkets'] ?? {}) as Record<string, string>).cs = 'Všechny trhy';
((DICT['mk.indexTitle'] ?? {}) as Record<string, string>).cs = 'Trhy, kam dodáváme';
((DICT['mk.indexSeo'] ?? {}) as Record<string, string>).cs = 'Exportní trhy: síť, certifikace, clo a přeprava';
((DICT['mk.view'] ?? {}) as Record<string, string>).cs = 'Otevřít stránku trhu';
((DICT['mk.days'] ?? {}) as Record<string, string>).cs = 'dní do přístavu';
((DICT['mk.factCurrency'] ?? {}) as Record<string, string>).cs = 'Měna';
((DICT['mk.factVoltage'] ?? {}) as Record<string, string>).cs = 'Síť / zástrčka';
((DICT['mk.factCerts'] ?? {}) as Record<string, string>).cs = 'Požadovaný doklad';
((DICT['mk.factTransit'] ?? {}) as Record<string, string>).cs = 'Námořní přeprava';
((DICT['mk.factPorts'] ?? {}) as Record<string, string>).cs = 'Hlavní přístavy';
((DICT['mk.factDuty'] ?? {}) as Record<string, string>).cs = 'Celní kód';
((DICT['mk.note'] ?? {}) as Record<string, string>).cs = 'Napětí, clo i doba přepravy jsou orientační a mění se s celním sazebníkem i s plavbou — před nabídkou klientovi si je potvrďte u svého deklaranta.';
/* CS_SAFE */

/* RO_MARKET_WAVE */
((DICT['mk.crumb'] ?? {}) as Record<string, string>).ro = "Piețe";
((DICT['mk.eyebrow'] ?? {}) as Record<string, string>).ro = "Piață";
((DICT['mk.cta'] ?? {}) as Record<string, string>).ro = "Cere o ofertă";
((DICT['mk.factsEyebrow'] ?? {}) as Record<string, string>).ro = "Condiții locale";
((DICT['mk.buyEyebrow'] ?? {}) as Record<string, string>).ro = "Cum se cumpără aici";
((DICT['mk.faqEyebrow'] ?? {}) as Record<string, string>).ro = "Întrebările cumpărătorilor";
((DICT['mk.faqTitle'] ?? {}) as Record<string, string>).ro = "Ce întreabă de fapt cumpărătorii din această piață";
((DICT['mk.otherTitle'] ?? {}) as Record<string, string>).ro = "Alte piețe";
((DICT['mk.allMarkets'] ?? {}) as Record<string, string>).ro = "Toate piețele";
((DICT['mk.indexTitle'] ?? {}) as Record<string, string>).ro = "Piețele în care livrăm";
((DICT['mk.indexSeo'] ?? {}) as Record<string, string>).ro = "Piețe de export: tensiune, certificare, taxe și tranzit";
((DICT['mk.view'] ?? {}) as Record<string, string>).ro = "Deschide pagina pieței";
((DICT['mk.days'] ?? {}) as Record<string, string>).ro = "zile până în port";
((DICT['mk.factCurrency'] ?? {}) as Record<string, string>).ro = "Monedă";
((DICT['mk.factVoltage'] ?? {}) as Record<string, string>).ro = "Tensiune / ștecher";
((DICT['mk.factCerts'] ?? {}) as Record<string, string>).ro = "Certificare cerută";
((DICT['mk.factTransit'] ?? {}) as Record<string, string>).ro = "Tranzit maritim";
((DICT['mk.factPorts'] ?? {}) as Record<string, string>).ro = "Porturi principale";
((DICT['mk.factDuty'] ?? {}) as Record<string, string>).ro = "Cod de import";
((DICT['mk.note'] ?? {}) as Record<string, string>).ro = "Tensiunea, taxele și tranzitul sunt orientative și se schimbă cu tariful vamal și cu cursa — confirmă cu brokerul înainte să dai un preț clientului.";

/* HE_MARKET */
const HE_MK: Record<string, string> = {
  "mk.crumb": "שווקים",
  "mk.eyebrow": "שוק",
  "mk.cta": "בקשת הצעת מחיר",
  "mk.factsEyebrow": "תנאים מקומיים",
  "mk.buyEyebrow": "איך קונים כאן",
  "mk.faqEyebrow": "שאלות קונים",
  "mk.faqTitle": "מה קונים בשוק הזה באמת שואלים",
  "mk.otherTitle": "שווקים נוספים",
  "mk.allMarkets": "כל השווקים",
  "mk.indexTitle": "השווקים שאנחנו שולחים אליהם",
  "mk.indexSeo": "שווקי יצוא: רשת, תקינה, מכס וזמני שילוח",
  "mk.view": "לעמוד השוק",
  "mk.days": "ימים עד הנמל",
  "mk.factCurrency": "מטבע",
  "mk.factVoltage": "רשת / תקע",
  "mk.factCerts": "האישור הנדרש",
  "mk.factTransit": "זמן שילוח ימי",
  "mk.factPorts": "נמלים עיקריים",
  "mk.factDuty": "קוד ייבוא",
  "mk.note": "מתח, מכס וזמני שילוח הם להערכה בלבד ומשתנים עם תעריף המכס ועם ההפלגה — אמתו מול העמלן לפני שאתם נותנים מחיר ללקוח.",
};
Object.keys(HE_MK).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_MK[k]; });

/* EL_MARKET */
const EL_MK: Record<string, string> = {
  "mk.crumb": "Αγορές",
  "mk.eyebrow": "Αγορά",
  "mk.cta": "Αίτημα προσφοράς",
  "mk.factsEyebrow": "Τοπικές συνθήκες",
  "mk.buyEyebrow": "Πώς γίνεται η αγορά εδώ",
  "mk.faqEyebrow": "Ερωτήσεις αγοραστών",
  "mk.faqTitle": "Τι ρωτούν πραγματικά οι αγοραστές σε αυτή την αγορά",
  "mk.otherTitle": "Άλλες αγορές",
  "mk.allMarkets": "Όλες οι αγορές",
  "mk.indexTitle": "Αγορές στις οποίες αποστέλλουμε",
  "mk.indexSeo": "Αγορές εξαγωγής: δίκτυο, πιστοποίηση, δασμός και χρόνος",
  "mk.view": "Ανοίξτε τη σελίδα αγοράς",
  "mk.days": "ημέρες έως το λιμάνι",
  "mk.factCurrency": "Νόμισμα",
  "mk.factVoltage": "Δίκτυο / φις",
  "mk.factCerts": "Έγκριση που ζητείται",
  "mk.factTransit": "Θαλάσσιος χρόνος",
  "mk.factPorts": "Κύρια λιμάνια",
  "mk.factDuty": "Κωδικός εισαγωγής",
  "mk.note": "Τάση, δασμός και χρόνος είναι ενδεικτικά και αλλάζουν με το τιμολόγιο και το δρομολόγιο — επιβεβαιώστε με τον εκτελωνιστή σας πριν δώσετε τιμή σε πελάτη.",
};
Object.keys(EL_MK).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_MK[k]; });


/* The index lead and description come from marketIndex.ts, which replaced copy that
   still announced "six markets" or "eight markets" and named only the first few. */
(['lead', 'desc'] as const).forEach((kind) => {
  const key = kind === 'lead' ? 'mk.indexLead' : 'mk.indexDesc';
  DICT[key] = DICT[key] ?? ({} as Record<Lang, string>);
  Object.entries(MK_INDEX_COPY[kind]).forEach(([lg, text]) => {
    DICT[key][lg as Lang] = text;
  });
});
