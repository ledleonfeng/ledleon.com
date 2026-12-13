import type { Lang } from './routes';

/**
 * Lead and meta description for the market index, in every language.
 *
 * These two strings used to say "six markets, six sets of rules" in some languages and
 * "eight markets" in others, and the description listed only the first six to eight
 * markets by name. Neither number was true any more once the list grew to thirteen, and
 * nothing caught it because the sentence still rendered. Counting-free copy — the page
 * is described by what it contains, and the regions it covers — stays true at any count,
 * so adding a market no longer leaves 24 languages quietly lying.
 */
export const MK_INDEX_COPY: Record<'lead' | 'desc', Record<Lang, string>> = {
  lead: {
    en: 'Markets we ship to, each with its own set of rules. Every page carries what actually decides a signage order there: mains voltage and plug type, the approval the inspector will ask for, the import code and a realistic door-to-door time.',
    zh: '每个市场各有一套规则。每一页写的都是真正决定当地招牌订单的东西：市电电压与插头、验货方要的认证、进口编码，以及实际的门到门时效。',
    'zh-TW': '每個市場各有一套規則。每一頁寫的都是真正決定當地招牌訂單的東西：市電電壓與插頭、驗貨方要的認證、進口編碼，以及實際的門到門時效。',
    ar: 'أسواق نشحن إليها، ولكل سوق قواعده. تضم كل صفحة ما يحدد فعليًا طلب لوحة هناك: جهد الشبكة ونوع القابس، والاعتماد الذي سيطلبه المفتش، ورمز الاستيراد، ومدة واقعية من الباب إلى الباب.',
    es: 'Mercados a los que enviamos, cada uno con sus propias reglas. Cada página reúne lo que de verdad decide un pedido de rótulos allí: tensión de red y tipo de enchufe, la homologación que pedirá el inspector, el código de importación y un plazo real de puerta a puerta.',
    ru: 'Рынки, куда мы поставляем, и у каждого свои правила. На каждой странице — то, что действительно решает заказ на вывески: напряжение сети и тип вилки, допуск, который потребует инспектор, код импорта и реальный срок «от двери до двери».',
    de: 'Märkte, in die wir liefern — jeder mit eigenen Regeln. Jede Seite nennt, was einen Schilderauftrag dort wirklich entscheidet: Netzspannung und Steckertyp, die Zulassung, die der Prüfer verlangt, die Einfuhrnummer und eine realistische Tür-zu-Tür-Zeit.',
    fr: 'Des marchés où nous livrons, chacun avec ses règles. Chaque page réunit ce qui décide vraiment une commande d’enseignes sur place : tension du réseau et type de prise, l’homologation que réclamera l’inspecteur, le code d’importation et un délai porte-à-porte réaliste.',
    it: 'Mercati in cui spediamo, ognuno con le proprie regole. Ogni pagina raccoglie ciò che decide davvero un ordine di insegne lì: tensione di rete e tipo di spina, l’omologazione che chiederà l’ispettore, il codice di importazione e un tempo reale porta a porta.',
    ja: '輸出先の市場ごとに、ルールは異なります。各ページには、その土地で看板の受注を左右するものだけを載せています。電源電圧とプラグ形状、検査官が求める認証、輸入コード、そして現実的なドアツードアの日数です。',
    ko: '수출 시장마다 규정이 다릅니다. 각 페이지에는 그곳에서 간판 주문을 실제로 좌우하는 것만 담았습니다. 전원 전압과 플러그 형식, 검사관이 요구하는 인증, 수입 코드, 그리고 현실적인 도어투도어 기간입니다.',
    pt: 'Mercados para onde enviamos, cada um com o seu conjunto de regras. Cada página reúne o que realmente decide um pedido de letreiros ali: tensão da rede e tipo de tomada, a certificação que o inspetor vai exigir, o código de importação e um prazo real de porta a porta.',
    vi: 'Mỗi thị trường một bộ quy định riêng. Mỗi trang chỉ nêu những gì thực sự quyết định một đơn biển hiệu ở đó: điện áp lưới và loại phích cắm, chứng nhận mà bên kiểm tra sẽ yêu cầu, mã nhập khẩu và thời gian giao hàng thực tế từ cửa đến cửa.',
    id: 'Setiap pasar punya aturan sendiri. Tiap halaman memuat hal yang benar-benar menentukan pesanan signage di sana: tegangan jaringan dan jenis colokan, sertifikasi yang akan diminta inspektur, kode impor, dan waktu kirim pintu ke pintu yang realistis.',
    th: 'แต่ละตลาดมีชุดกฎของตัวเอง แต่ละหน้ารวบรวมเฉพาะสิ่งที่ตัดสินออเดอร์งานป้ายที่นั่นจริง ๆ: แรงดันไฟบ้านและชนิดปลั๊ก ใบรับรองที่ผู้ตรวจจะเรียก รหัสนำเข้า และเวลาขนส่งจากประตูถึงประตูตามจริง',
    tr: 'Her pazarın kendi kuralları var. Her sayfa, orada bir tabela siparişini gerçekten belirleyeni taşır: şebeke gerilimi ve fiş tipi, denetçinin isteyeceği onay, ithalat kodu ve gerçekçi kapıdan kapıya süre.',
    nl: 'Markten waar we naartoe verschepen, elk met eigen regels. Elke pagina noemt wat daar een reclameorder echt bepaalt: netspanning en stekkertype, de goedkeuring die de inspecteur vraagt, de invoercode en een realistische deur-tot-deur tijd.',
    pl: 'Każdy rynek ma własne przepisy. Na każdej stronie jest to, co naprawdę decyduje o zamówieniu na szyldy: napięcie sieci i typ wtyczki, dopuszczenie, którego zażąda inspektor, kod importowy i realny czas od drzwi do drzwi.',
    cs: 'Každý trh má vlastní pravidla. Každá stránka uvádí, co tam skutečně rozhoduje o zakázce na reklamní panely: síťové napětí a typ zástrčky, schválení, které bude vyžadovat inspektor, celní kód a reálnou dobu ode dveří ke dveřím.',
    ro: 'Fiecare piață are propriile reguli. Fiecare pagină cuprinde ce decide cu adevărat o comandă de firme acolo: tensiunea rețelei și tipul ștecherului, omologarea cerută de inspector, codul de import și un termen realist ușă-în-ușă.',
    he: 'שווקים שאנחנו שולחים אליהם, לכל אחד מערכת כללים משלו. כל עמוד מרכז את מה שבאמת מכריע הזמנת שלט שם: מתח הרשת וסוג התקע, האישור שהבודק ידרוש, קוד היבוא וזמן ריאלי מדלת לדלת.',
    el: 'Αγορές στις οποίες αποστέλλουμε, η καθεμία με τους δικούς της κανόνες. Κάθε σελίδα περιλαμβάνει ό,τι πραγματικά κρίνει μια παραγγελία πινακίδων εκεί: τάση δικτύου και τύπος φις, η έγκριση που θα ζητήσει ο ελεγκτής, ο κωδικός εισαγωγής και ένας ρεαλιστικός χρόνος από πόρτα σε πόρτα.',
    ms: 'Setiap pasaran ada peraturannya sendiri. Setiap halaman memuat apa yang benar-benar menentukan pesanan papan tanda di sana: voltan bekalan dan jenis palam, perakuan yang akan diminta pemeriksa, kod import dan masa penghantaran pintu ke pintu yang realistik.',
    hi: 'हर बाज़ार के अपने नियम हैं। हर पेज पर वही है जो वहाँ साइनेज का ऑर्डर तय करता है: मेन्स वोल्टेज और प्लग का प्रकार, इंस्पेक्टर जो मंज़ूरी माँगेगा, इम्पोर्ट कोड और असल दरवाज़े-से-दरवाज़े समय।',
  },
  desc: {
    en: 'LED modules by export market: mains voltage and plug, the certification an inspector asks for, import code, duty and realistic transit — North America, Europe, the Gulf, South Asia and Southeast Asia.',
    zh: '按出口市场整理的 LED 模组资料：市电电压与插头、验货所需认证、进口编码、关税与实际运输时效，覆盖北美、欧洲、海湾、南亚与东南亚。',
    'zh-TW': '依出口市場整理的 LED 模組資料：市電電壓與插頭、驗貨所需認證、進口編碼、關稅與實際運輸時效，涵蓋北美、歐洲、海灣、南亞與東南亞。',
    ar: 'وحدات LED حسب سوق التصدير: جهد الشبكة والقابس، والاعتماد الذي يطلبه المفتش، ورمز الاستيراد، والرسم، ومدة الشحن الفعلية — أمريكا الشمالية وأوروبا والخليج وجنوب آسيا وجنوب شرقها.',
    es: 'Módulos LED por mercado de exportación: tensión de red y enchufe, la certificación que pide el inspector, código de importación, arancel y tránsito real — Norteamérica, Europa, el Golfo, Asia del Sur y el Sudeste Asiático.',
    ru: 'Светодиодные модули по экспортным рынкам: напряжение сети и вилка, допуск от инспектора, код импорта, пошлина и реальный срок доставки — Северная Америка, Европа, Залив, Южная и Юго-Восточная Азия.',
    de: 'LED-Module nach Exportmarkt: Netzspannung und Stecker, die vom Prüfer verlangte Zulassung, Einfuhrnummer, Zoll und realistische Laufzeit — Nordamerika, Europa, Golfregion, Süd- und Südostasien.',
    fr: 'Modules LED par marché d’exportation : tension du réseau et prise, homologation demandée par l’inspecteur, code d’importation, droits de douane et délais réels — Amérique du Nord, Europe, Golfe, Asie du Sud et Asie du Sud-Est.',
    it: 'Moduli LED per mercato di export: tensione di rete e spina, omologazione richiesta dall’ispettore, codice di importazione, dazio e transito reale — Nord America, Europa, Golfo, Asia meridionale e Sud-est asiatico.',
    ja: '輸出市場別の LED モジュール情報：電源電圧とプラグ、検査官が求める認証、輸入コード、関税、実際の輸送日数。北米・欧州・湾岸・南アジア・東南アジアを収録。',
    ko: '수출 시장별 LED 모듈 정보: 전원 전압과 플러그, 검사관이 요구하는 인증, 수입 코드, 관세, 실제 운송 기간. 북미, 유럽, 걸프, 남아시아, 동남아시아를 담았습니다.',
    pt: 'Módulos LED por mercado de exportação: tensão da rede e tomada, certificação exigida pelo inspetor, código de importação, imposto e trânsito real — América do Norte, Europa, Golfo, Sul da Ásia e Sudeste Asiático.',
    vi: 'Mô-đun LED theo thị trường xuất khẩu: điện áp lưới và phích cắm, chứng nhận bên kiểm tra yêu cầu, mã nhập khẩu, thuế và thời gian vận chuyển thực tế — Bắc Mỹ, châu Âu, vùng Vịnh, Nam Á và Đông Nam Á.',
    id: 'Modul LED per pasar ekspor: tegangan jaringan dan colokan, sertifikasi yang diminta inspektur, kode impor, bea masuk, dan waktu kirim nyata — Amerika Utara, Eropa, Teluk, Asia Selatan, dan Asia Tenggara.',
    th: 'โมดูล LED แยกตามตลาดส่งออก: แรงดันและปลั๊ก ใบรับรองที่ผู้ตรวจเรียก รหัสนำเข้า ภาษี และเวลาขนส่งจริง — อเมริกาเหนือ ยุโรป อ่าวอาหรับ เอเชียใต้ และเอเชียตะวันออกเฉียงใต้',
    tr: 'İhracat pazarına göre LED modül: şebeke gerilimi ve fiş, denetçinin istediği sertifika, ithalat kodu, gümrük ve gerçek transit — Kuzey Amerika, Avrupa, Körfez, Güney ve Güneydoğu Asya.',
    nl: 'LED-modules per exportmarkt: netspanning en stekker, de goedkeuring die de inspecteur vraagt, invoercode, invoerrecht en realistische transittijd — Noord-Amerika, Europa, de Golf, Zuid- en Zuidoost-Azië.',
    pl: 'Moduły LED według rynku eksportowego: napięcie sieci i wtyczka, dopuszczenie wymagane przez inspektora, kod importowy, cło i realny czas transportu — Ameryka Północna, Europa, Zatoka, Azja Południowa i Południowo-Wschodnia.',
    cs: 'LED moduly podle exportního trhu: síťové napětí a zástrčka, schválení požadované inspektorem, celní kód, clo a reálná přepravní doba — Severní Amerika, Evropa, Záliv, Jižní a Jihovýchodní Asie.',
    ro: 'Module LED pe piață de export: tensiunea rețelei și ștecherul, omologarea cerută de inspector, codul de import, taxa vamală și tranzitul real — America de Nord, Europa, Golf, Asia de Sud și de Sud-Est.',
    he: 'מודולי LED לפי שוק יצוא: מתח הרשת והתקע, האישור שהבודק דורש, קוד היבוא, המכס וזמן השילוח בפועל — צפון אמריקה, אירופה, המפרץ, דרום אסיה ודרום־מזרח אסיה.',
    el: 'Μοντούλ LED ανά αγορά εξαγωγής: τάση δικτύου και φις, η έγκριση που ζητά ο ελεγκτής, κωδικός εισαγωγής, δασμός και πραγματικός χρόνος αποστολής — Βόρεια Αμερική, Ευρώπη, Κόλπος, Νότια και Νοτιοανατολική Ασία.',
    ms: 'Modul LED mengikut pasaran eksport: voltan bekalan dan palam, perakuan yang diminta pemeriksa, kod import, duti dan masa transit sebenar — Amerika Utara, Eropah, Teluk, Asia Selatan dan Asia Tenggara.',
    hi: 'निर्यात बाज़ार के अनुसार LED मॉड्यूल: मेन्स वोल्टेज और प्लग, इंस्पेक्टर की माँगी मंज़ूरी, इम्पोर्ट कोड, ड्यूटी और असल ट्रांज़िट — उत्तरी अमेरिका, यूरोप, खाड़ी, दक्षिण और दक्षिण-पूर्व एशिया।',
  },
};
