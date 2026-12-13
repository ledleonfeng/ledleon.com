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
  'mk.indexLead': {
    en: 'Eight markets, eight sets of rules. Each page carries what actually decides a sign order there: the mains voltage and plug, the listing the inspector will ask for, the import code, and the realistic door-to-door time.',
    zh: '八个市场，八套规则。每页只放真正决定当地招牌订单的东西：市电电压和插头、验收要看的那张认证、进口编码，以及实际的门到门时间。',
    ar: 'ستة أسواق وست مجموعات من القواعد. كل صفحة تحمل ما يقرر طلب اللافتة هناك فعلًا: جهد الشبكة والقابس، والشهادة التي سيطلبها المفتش، ورمز الاستيراد، والزمن الواقعي من الباب إلى الباب.',
    es: 'Seis mercados, seis juegos de reglas. Cada página lleva lo que de verdad decide un pedido de rótulo allí: la tensión de red y el enchufe, la certificación que pedirá el inspector, el código de importación y el plazo real de puerta a puerta.',
    ru: 'Шесть рынков — шесть наборов правил. На каждой странице только то, что реально решает заказ на вывеску: напряжение сети и вилка, сертификат, который спросит инспектор, код импорта и реальный срок «от двери до двери».',
    de: 'Sechs Märkte, sechs Regelwerke. Jede Seite trägt, was eine Schilderbestellung dort wirklich entscheidet: Netzspannung und Stecker, das Zertifikat, nach dem der Prüfer fragt, die Zolltarifnummer und die realistische Tür-zu-Tür-Zeit.',
    fr: 'Six marchés, six jeux de règles. Chaque page porte ce qui décide vraiment une commande d’enseigne : la tension du réseau et la prise, la certification que demandera l’inspecteur, le code d’importation et le délai réel de porte à porte.',
    ja: '6 つの市場、6 つのルール。各ページには、現地のサイン発注を実際に決めるものだけを載せています。電源電圧とプラグ、検査で求められる認証、輸入コード、そして現実的なドアツードアの日数です。',
    ko: '여섯 시장, 여섯 가지 규칙. 각 페이지에는 현지 사인 주문을 실제로 결정하는 것만 담았습니다. 전원 전압과 플러그, 검사에서 요구하는 인증, 수입 코드, 그리고 현실적인 도어 투 도어 기간입니다.',
  },
  'mk.indexDesc': {
    en: 'LED module supply by market: mains voltage and plug, certification the inspector asks for, import code, duty and realistic transit for the US, UK, Canada, Australia, the UAE, Germany, Saudi Arabia and Mexico.',
    zh: '按市场看 LED 模组供应：美国、英国、加拿大、澳大利亚、阿联酋、德国、沙特、墨西哥的市电与插头、验收认证、进口编码、关税与实际运输时间。',
    ar: 'توريد وحدات LED حسب السوق: جهد الشبكة والقابس، والشهادة التي يطلبها المفتش، ورمز الاستيراد، والرسوم، والزمن الواقعي للولايات المتحدة وبريطانيا وكندا وأستراليا والإمارات وألمانيا.',
    es: 'Suministro de módulos LED por mercado: tensión y enchufe, certificación que pide el inspector, código de importación, aranceles y plazos reales para EE. UU., Reino Unido, Canadá, Australia, EAU y Alemania.',
    ru: 'Поставка LED-модулей по рынкам: напряжение и вилка, сертификат для инспектора, код импорта, пошлина и реальные сроки для США, Великобритании, Канады, Австралии, ОАЭ и Германии.',
    de: 'LED-Module nach Markt: Netzspannung und Stecker, Zertifikat für die Abnahme, Zolltarifnummer, Zoll und realistische Laufzeiten für USA, UK, Kanada, Australien, VAE und Deutschland.',
    fr: 'Modules LED par marché : tension et prise, certification demandée à l’inspection, code d’importation, droits de douane et délais réels pour les États-Unis, le Royaume-Uni, le Canada, l’Australie, les EAU et l’Allemagne.',
    ja: '市場別の LED モジュール供給。電源電圧とプラグ、検査で求められる認証、輸入コード、関税、現実的な輸送日数を米国・英国・カナダ・豪州・UAE・ドイツについて。',
    ko: '시장별 LED 모듈 공급. 전원 전압과 플러그, 검사에서 요구하는 인증, 수입 코드, 관세, 현실적인 운송 기간을 미국·영국·캐나다·호주·UAE·독일 기준으로 정리했습니다.',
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
  'mk.indexLead': 'Oito mercados, oito conjuntos de regras. Cada página traz o que realmente decide um pedido de letreiro ali: a tensão da rede e o plugue, a certificação que o inspetor vai pedir, o código de importação e o prazo real de porta a porta.',
  'mk.indexDesc': 'Fornecimento de módulos LED por mercado: tensão e plugue, certificação exigida na inspeção, código de importação, imposto de importação e prazo real para EUA, Reino Unido, Canadá, Austrália, Emirados Árabes Unidos, Alemanha, Arábia Saudita e México.',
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
  'mk.indexLead': 'Otto mercati, otto sistemi di regole. Ogni pagina porta ciò che decide davvero un ordine di insegne lì: tensione di rete e spina, la certificazione che chiederà l’ispettore, il codice di importazione e il tempo reale porta a porta.',
  'mk.indexDesc': 'Fornitura di moduli LED per mercato: tensione e spina, certificazione richiesta all’ispezione, codice di importazione, dazi e transito reale per Stati Uniti, Regno Unito, Canada, Australia, Emirati, Germania, Arabia Saudita e Messico.',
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
  'mk.indexLead': 'Tám thị trường, tám bộ quy định. Mỗi trang chỉ đưa những gì thực sự quyết định một đơn biển hiệu ở đó: điện áp lưới và phích cắm, chứng nhận mà bên kiểm tra sẽ hỏi, mã nhập khẩu và thời gian giao thực tế từ cửa đến cửa.',
  'mk.indexDesc': 'Cung ứng mô-đun LED theo thị trường: điện áp và phích cắm, chứng nhận khi kiểm tra, mã nhập khẩu, thuế và thời gian vận chuyển thực tế cho Mỹ, Anh, Canada, Úc, UAE, Đức, Ả Rập Xê Út và Mexico.',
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
  'mk.indexLead': 'Delapan pasar, delapan set aturan. Setiap halaman hanya memuat hal yang benar-benar menentukan pesanan signage di sana: tegangan jaringan dan colokan, sertifikasi yang akan ditanyakan inspektur, kode impor, dan waktu kirim pintu ke pintu yang realistis.',
  'mk.indexDesc': 'Pasokan modul LED per pasar: tegangan dan colokan, sertifikasi saat pemeriksaan, kode impor, bea masuk, dan waktu kirim nyata untuk Amerika Serikat, Inggris, Kanada, Australia, UEA, Jerman, Arab Saudi, dan Meksiko.',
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
  'mk.indexLead': 'แปดตลาด แปดชุดกฎ แต่ละหน้ารวมเฉพาะสิ่งที่ตัดสินออเดอร์งานป้ายที่นั่นจริง ๆ: แรงดันไฟบ้านและปลั๊ก ใบรับรองที่ผู้ตรวจจะถาม รหัสนำเข้า และเวลาขนส่งจากประตูถึงประตูตามจริง',
  'mk.indexDesc': 'การส่งมอบโมดูล LED แยกตามตลาด: แรงดันและปลั๊ก ใบรับรองตอนตรวจสอบ รหัสนำเข้า ภาษี และเวลาขนส่งจริงสำหรับสหรัฐฯ สหราชอาณาจักร แคนาดา ออสเตรเลีย สหรัฐอาหรับเอมิเรตส์ เยอรมนี ซาอุดีอาระเบีย และเม็กซิโก',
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
  'mk.indexLead': 'आठ बाज़ार, आठ नियम-सेट। हर पेज पर वही जो वहाँ साइनेज का ऑर्डर तय करता है: मेन्स वोल्टेज और प्लग, इंस्पेक्टर जो लिस्टिंग मांगेगा, इम्पोर्ट कोड, और असल दरवाज़े-से-दरवाज़े समय।',
  'mk.indexDesc': 'बाज़ार के हिसाब से LED मॉड्यूल सप्लाई: मेन्स वोल्टेज और प्लग, इंस्पेक्टर की मांगी सर्टिफिकेशन, इम्पोर्ट कोड, ड्यूटी और असल ट्रांज़िट — अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया, यूएई, जर्मनी, सऊदी अरब और मेक्सिको।',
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
  'mk.indexLead': 'Sekiz pazar, sekiz kural seti. Her sayfa orada bir tabela siparişini gerçekten belirleyeni taşır: şebeke gerilimi ve fiş tipi, denetçinin isteyeceği sertifika, ithalat kodu ve gerçekçi kapıdan kapıya süre.',
  'mk.indexDesc': 'Pazara göre LED modül tedariki: şebeke gerilimi ve fiş, denetçinin istediği sertifika, ithalat kodu, gümrük ve gerçekçi transit — ABD, BK, Kanada, Avustralya, BAE, Almanya, Suudi Arabistan ve Meksika.',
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
  'mk.indexLead':
    'Lapan pasaran, lapan set peraturan. Setiap halaman membawa apa yang sebenarnya menentukan pesanan papan tanda di sana: voltan bekalan dan palam, penyenaraian yang akan diminta pemeriksa, kod import, dan masa dari pintu ke pintu yang realistik.',
  'mk.indexDesc':
    'Bekalan modul LED mengikut pasaran: voltan bekalan dan palam, perakuan yang diminta pemeriksa, kod import, duti dan transit realistik untuk AS, UK, Kanada, Australia, UAE, Jerman, Arab Saudi dan Mexico.',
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
  'mk.indexLead': 'Acht markten, acht sets regels. Elke pagina bevat wat daar een reclameorder echt bepaalt: de netspanning en stekker, de goedkeuring die de inspecteur vraagt, de invoercode en de realistische deur-tot-deur tijd.',
  'mk.indexDesc': 'LED-modules per markt: netspanning en stekker, certificering die de inspecteur vraagt, invoercode, invoerrecht en realistische transittijd voor de VS, het VK, Canada, Australië, de VAE, Duitsland, Saoedi-Arabië en Mexico.',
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
DICT['mk.indexLead'].pl = 'Osiem rynków, osiem zestawów zasad. Każda strona podaje to, co faktycznie decyduje o zamówieniu szyldu: napięcie i wtyczkę, certyfikat, o który zapyta inspektor, kod importowy i realny czas door-to-door.';
DICT['mk.indexDesc'].pl = 'Dostawy modułów LED według rynku: napięcie i wtyczka, certyfikaty wymagane przez inspektora, kod importowy, cło i realny czas transportu dla USA, Wielkiej Brytanii, Kanady, Australii, ZEA, Niemiec, Arabii Saudyjskiej i Meksyku.';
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
((DICT['mk.indexLead'] ?? {}) as Record<string, string>).cs = 'Osm trhů, osm sad pravidel. Každá stránka nese to, co tam skutečně rozhoduje o zakázce na reklamu: síťové napětí a zástrčku, doklad, který bude chtít inspektor, celní kód a reálnou dobu od dveří ke dveřím.';
((DICT['mk.indexDesc'] ?? {}) as Record<string, string>).cs = 'Dodávky LED modulů podle trhu: síťové napětí a zástrčka, certifikace požadovaná inspektorem, celní kód, clo a reálná přeprava pro USA, Velkou Británii, Kanadu, Austrálii, SAE, Německo, Saúdskou Arábii a Mexiko.';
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
((DICT['mk.indexLead'] ?? {}) as Record<string, string>).ro = "Opt piețe, opt seturi de reguli. Fiecare pagină are ce decide de fapt o comandă de reclamă acolo: tensiunea și ștecherul, certificarea cerută de inspector, codul de import și termenul realist ușă-în-ușă.";
((DICT['mk.indexDesc'] ?? {}) as Record<string, string>).ro = "Furnizare de module LED pe piețe: tensiune și ștecher, certificarea cerută de inspector, cod de import, taxe vamale și tranzit realist pentru SUA, Marea Britanie, Canada, Australia, EAU, Germania, Arabia Saudită și Mexic.";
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
  "mk.indexLead": "שמונה שווקים, שמונה מערכי כללים. כל עמוד מביא את מה שמכריע הזמנת שלט שם: מתח הרשת והתקע, האישור שהבודק ידרוש, קוד היבוא וזמן האספקה הריאלי מדלת לדלת.",
  "mk.indexDesc": "אספקת מודולי LED לפי שוק: מתח רשת ותקע, התקינה שהבודק מבקש, קוד ייבוא, מכס וזמן שילוח ריאלי לארה״ב, בריטניה, קנדה, אוסטרליה, איחוד האמירויות, גרמניה, ערב הסעודית ומקסיקו.",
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
  "mk.indexLead": "Οκτώ αγορές, οκτώ σύνολα κανόνων. Κάθε σελίδα φέρει ό,τι κρίνει μια παραγγελία πινακίδας εκεί: τάση δικτύου και φις, την έγκριση που θα ζητήσει ο ελεγκτής, τον κωδικό εισαγωγής και τον ρεαλιστικό χρόνο από πόρτα σε πόρτα.",
  "mk.indexDesc": "Προμήθεια μοντούλ LED ανά αγορά: τάση δικτύου και φις, πιστοποίηση που ζητά ο ελεγκτής, κωδικός εισαγωγής, δασμός και ρεαλιστικός χρόνος για ΗΠΑ, Ηνωμένο Βασίλειο, Καναδά, Αυστραλία, ΗΑΕ, Γερμανία, Σαουδική Αραβία και Μεξικό.",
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
