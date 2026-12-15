import type { Lang } from './routes';

/**
 * Lead and meta description for the market index, in every language.
 *
 * These two strings used to say "six markets, six sets of rules" in some languages and
 * "eight markets" in others, and the description listed only the first six to eight
 * markets by name. Neither number was true any more once the list grew past ten, and
 * nothing caught it because the sentence still rendered. Counting-free copy — the page
 * is described by what it contains, and the regions it covers — stays true at any count,
 * so adding a market no longer leaves 24 languages quietly lying. The stale literals in
 * market.ts are gone as well: this file is now the only source for the index lead and
 * description, and the page's own h1 is not repeated in the lead.
 */
export const MK_INDEX_COPY: Record<'lead' | 'desc', Record<Lang, string>> = {
  lead: {
    en: 'Each market has its own set of rules. Every page carries what actually decides a signage order there: mains voltage and plug type, the approval the inspector will ask for, the import code and a realistic door-to-door time.',
    zh: '每个市场各有一套规则。每一页写的都是真正决定当地招牌订单的东西：市电电压与插头、验货方要的认证、进口编码，以及实际的门到门时效。',
    'zh-TW': '每個市場各有一套規則。每一頁寫的都是真正決定當地招牌訂單的東西：市電電壓與插頭、驗貨方要的認證、進口編碼，以及實際的門到門時效。',
    ar: 'لكل سوق قواعده الخاصة. تضم كل صفحة ما يحدد فعليًا الطلب هناك: جهد الشبكة ونوع القابس، والاعتماد الذي سيطلبه المفتش، ورمز الاستيراد، ومدة واقعية من الباب إلى الباب.',
    es: 'Cada mercado tiene sus propias reglas. Cada página reúne lo que de verdad decide un pedido de rótulos allí: tensión de red y tipo de enchufe, la homologación que pedirá el inspector, el código de importación y un plazo real de puerta a puerta.',
    ru: 'У каждого рынка свои правила. На каждой странице — то, что действительно решает заказ на вывески: напряжение сети и тип вилки, допуск, который потребует инспектор, код импорта и реальный срок «от двери до двери».',
    de: 'Jeder Markt hat eigene Regeln. Jede Seite nennt, was einen Schilderauftrag dort wirklich entscheidet: Netzspannung und Steckertyp, die Zulassung, die der Prüfer verlangt, die Zolltarifnummer und eine realistische Tür-zu-Tür-Zeit.',
    fr: 'Chaque marché a ses propres règles. Chaque page réunit ce qui décide vraiment une commande d’enseignes sur place : tension du réseau et type de prise, l’homologation que réclamera l’inspecteur, le code d’importation et un délai porte-à-porte réaliste.',
    it: 'Ogni mercato ha le proprie regole. Ogni pagina raccoglie ciò che decide davvero un ordine di insegne lì: tensione di rete e tipo di spina, l’omologazione che chiederà l’ispettore, il codice di importazione e un tempo reale porta a porta.',
    ja: '輸出先の市場ごとに、ルールは異なります。各ページには、その土地で看板の受注を左右するものだけを載せています。電源電圧とプラグ形状、検査官が求める認証、輸入コード、そして現実的なドアツードアの日数です。',
    ko: '수출 시장마다 규정이 다릅니다. 각 페이지에는 그곳에서 간판 주문을 실제로 좌우하는 것만 담았습니다. 전원 전압과 플러그 형식, 검사관이 요구하는 인증, 수입 코드, 그리고 현실적인 도어투도어 기간입니다.',
    pt: 'Cada mercado tem o seu conjunto de regras. Cada página reúne o que realmente decide um pedido de letreiros ali: tensão da rede e tipo de tomada, a certificação que o inspetor vai exigir, o código de importação e um prazo real de porta a porta.',
    vi: 'Mỗi thị trường một bộ quy định riêng. Mỗi trang chỉ nêu những gì thực sự quyết định một đơn biển hiệu ở đó: điện áp lưới và loại phích cắm, chứng nhận mà bên kiểm tra sẽ yêu cầu, mã nhập khẩu và thời gian giao hàng thực tế từ cửa đến cửa.',
    id: 'Setiap pasar punya aturan sendiri. Tiap halaman memuat hal yang benar-benar menentukan pesanan signage di sana: tegangan jaringan dan jenis colokan, sertifikasi yang akan diminta inspektur, kode impor, dan waktu kirim pintu ke pintu yang realistis.',
    th: 'แต่ละตลาดมีชุดกฎของตัวเอง แต่ละหน้ารวบรวมเฉพาะสิ่งที่ตัดสินออเดอร์งานป้ายที่นั่นจริง ๆ: แรงดันไฟบ้านและชนิดปลั๊ก ใบรับรองที่ผู้ตรวจจะเรียก รหัสนำเข้า และเวลาขนส่งจากประตูถึงประตูตามจริง',
    tr: 'Her pazarın kendi kuralları var. Her sayfa, orada bir tabela siparişini gerçekten belirleyeni taşır: şebeke gerilimi ve fiş tipi, denetçinin isteyeceği onay, ithalat kodu ve gerçekçi kapıdan kapıya süre.',
    nl: 'Elke markt heeft eigen regels. Elke pagina noemt wat daar een reclameopdracht echt bepaalt: netspanning en stekkertype, de goedkeuring die de inspecteur vraagt, de invoercode en een realistische deur-tot-deur tijd.',
    pl: 'Każdy rynek ma własne przepisy. Na każdej stronie jest to, co naprawdę decyduje o zamówieniu na szyldy: napięcie sieci i typ wtyczki, dopuszczenie, którego zażąda inspektor, kod importowy i realny czas od drzwi do drzwi.',
    cs: 'Každý trh má vlastní pravidla. Každá stránka uvádí, co tam skutečně rozhoduje o zakázce na reklamní panely: síťové napětí a typ zástrčky, schválení, které bude vyžadovat inspektor, celní kód a reálnou dobu ode dveří ke dveřím.',
    ro: 'Fiecare piață are propriile reguli. Fiecare pagină cuprinde ce decide cu adevărat o comandă de firme acolo: tensiunea rețelei și tipul ștecherului, omologarea cerută de inspector, codul de import și un termen realist ușă-în-ușă.',
    he: 'לכל שוק מערכת כללים משלו. כל עמוד מרכז את מה שבאמת מכריע הזמנת שלט שם: מתח הרשת וסוג התקע, האישור שהבודק ידרוש, קוד היבוא וזמן ריאלי מדלת לדלת.',
    el: 'Κάθε αγορά έχει τους δικούς της κανόνες. Κάθε σελίδα περιλαμβάνει ό,τι πραγματικά κρίνει μια παραγγελία πινακίδων εκεί: τάση δικτύου και τύπο φις, την έγκριση που θα ζητήσει ο ελεγκτής, τον κωδικό εισαγωγής και έναν ρεαλιστικό χρόνο από πόρτα σε πόρτα.',
    ms: 'Setiap pasaran ada peraturannya sendiri. Setiap halaman memuat apa yang benar-benar menentukan pesanan papan tanda di sana: voltan bekalan dan jenis palam, perakuan yang akan diminta pemeriksa, kod import dan masa penghantaran pintu ke pintu yang realistik.',
    hi: 'हर बाज़ार के अपने नियम हैं। हर पेज पर वही है जो वहाँ साइनेज का ऑर्डर तय करता है: मेन्स वोल्टेज और प्लग का प्रकार, इंस्पेक्टर जो मंज़ूरी माँगेगा, इम्पोर्ट कोड और असल दरवाज़े-से-दरवाज़े समय।',
  },
  desc: {
    en: 'LED modules by export market: mains voltage and plug, the certification an inspector asks for, import code, duty and realistic transit — North and South America, Europe, Africa, the Gulf and Asia.',
    zh: '按出口市场整理的 LED 模组资料：市电电压与插头、验货所需认证、进口编码、关税与实际运输时效，覆盖北美与南美、欧洲、非洲、海湾与亚洲。',
    'zh-TW': '依出口市場整理的 LED 模組資料：市電電壓與插頭、驗貨所需認證、進口編碼、關稅與實際運輸時效，涵蓋北美與南美、歐洲、非洲、海灣與亞洲。',
    ar: 'وحدات LED حسب سوق التصدير: جهد الشبكة والقابس، والاعتماد الذي يطلبه المفتش، ورمز الاستيراد، والرسم، ومدة الشحن الفعلية — أمريكا الشمالية والجنوبية وأوروبا وأفريقيا والخليج وآسيا.',
    es: 'Módulos LED por mercado de exportación: tensión de red y enchufe, la certificación que pide el inspector, código de importación, arancel y tránsito real — América del Norte y del Sur, Europa, África, el Golfo y Asia.',
    ru: 'Светодиодные модули по экспортным рынкам: напряжение сети и вилка, допуск от инспектора, код импорта, пошлина и реальный срок доставки — Северная и Южная Америка, Европа, Африка, Залив и Азия.',
    de: 'LED-Module nach Exportmarkt: Netzspannung und Stecker, die vom Prüfer verlangte Zulassung, Zolltarifnummer, Zoll und realistische Laufzeit — Nord- und Südamerika, Europa, Afrika, Golfregion und Asien.',
    fr: 'Modules LED par marché d’exportation : tension du réseau et prise, homologation demandée par l’inspecteur, code d’importation, droits de douane et délais réels — Amériques, Europe, Afrique, Golfe et Asie.',
    it: 'Moduli LED per mercato di export: tensione di rete e spina, omologazione richiesta dall’ispettore, codice di importazione, dazio e transito reale — America del Nord e del Sud, Europa, Africa, Golfo e Asia.',
    ja: '輸出市場別の LED モジュール情報：電源電圧とプラグ、検査官が求める認証、輸入コード、関税、実際の輸送日数。北米・南米・欧州・アフリカ・湾岸・アジアを収録。',
    ko: '수출 시장별 LED 모듈 정보: 전원 전압과 플러그, 검사관이 요구하는 인증, 수입 코드, 관세, 실제 운송 기간. 북미·남미, 유럽, 아프리카, 걸프, 아시아를 담았습니다.',
    pt: 'Módulos LED por mercado de exportação: tensão da rede e tomada, certificação exigida pelo inspetor, código de importação, imposto e trânsito real — América do Norte e do Sul, Europa, África, o Golfo e a Ásia.',
    vi: 'Mô-đun LED theo thị trường xuất khẩu: điện áp lưới và phích cắm, chứng nhận bên kiểm tra yêu cầu, mã nhập khẩu, thuế và thời gian vận chuyển thực tế — Bắc và Nam Mỹ, châu Âu, châu Phi, vùng Vịnh và châu Á.',
    id: 'Modul LED per pasar ekspor: tegangan jaringan dan colokan, sertifikasi yang diminta inspektur, kode impor, bea masuk, dan waktu kirim nyata — Amerika Utara dan Selatan, Eropa, Afrika, Teluk, dan Asia.',
    th: 'โมดูล LED แยกตามตลาดส่งออก: แรงดันและปลั๊ก ใบรับรองที่ผู้ตรวจเรียก รหัสนำเข้า ภาษี และเวลาขนส่งจริง — อเมริกาเหนือและใต้ ยุโรป แอฟริกา อ่าวอาหรับ และเอเชีย',
    tr: 'İhracat pazarına göre LED modül: şebeke gerilimi ve fiş, denetçinin istediği sertifika, ithalat kodu, gümrük ve gerçek transit — Kuzey ve Güney Amerika, Avrupa, Afrika, Körfez ve Asya.',
    nl: 'LED-modules per exportmarkt: netspanning en stekker, de goedkeuring die de inspecteur vraagt, invoercode, invoerrecht en realistische transittijd — Noord- en Zuid-Amerika, Europa, Afrika, de Golf en Azië.',
    pl: 'Moduły LED według rynku eksportowego: napięcie sieci i wtyczka, dopuszczenie wymagane przez inspektora, kod importowy, cło i realny czas transportu — Ameryka Północna i Południowa, Europa, Afryka, Zatoka i Azja.',
    cs: 'LED moduly podle exportního trhu: síťové napětí a zástrčka, schválení požadované inspektorem, celní kód, clo a reálná přepravní doba — Severní a Jižní Amerika, Evropa, Afrika, Záliv a Asie.',
    ro: 'Module LED pe piață de export: tensiunea rețelei și ștecherul, omologarea cerută de inspector, codul de import, taxa vamală și tranzitul real — America de Nord și de Sud, Europa, Africa, Golf și Asia.',
    he: 'מודולי LED לפי שוק יצוא: מתח הרשת והתקע, האישור שהבודק דורש, קוד היבוא, המכס וזמן השילוח בפועל — צפון ודרום אמריקה, אירופה, אפריקה, המפרץ ואסיה.',
    el: 'Μοντούλ LED ανά αγορά εξαγωγής: τάση δικτύου και φις, η έγκριση που ζητά ο ελεγκτής, κωδικός εισαγωγής, δασμός και πραγματικός χρόνος αποστολής — Βόρεια και Νότια Αμερική, Ευρώπη, Αφρική, Κόλπος και Ασία.',
    ms: 'Modul LED mengikut pasaran eksport: voltan bekalan dan palam, perakuan yang diminta pemeriksa, kod import, duti dan masa transit sebenar — Amerika Utara dan Selatan, Eropah, Afrika, Teluk dan Asia.',
    hi: 'निर्यात बाज़ार के अनुसार LED मॉड्यूल: मेन्स वोल्टेज और प्लग, इंस्पेक्टर की माँगी मंज़ूरी, इम्पोर्ट कोड, ड्यूटी और असल ट्रांज़िट — उत्तरी और दक्षिणी अमेरिका, यूरोप, अफ़्रीका, खाड़ी और एशिया।',
  },
};
