import { withTW } from './tw';
import type { Lang } from './routes';

/**
 * Strings for the glossary (/glossary/).
 * Definitions live in src/content/data/glossary.json; only chrome lives here.
 */
const DICT: Record<string, Record<Lang, string>> = {
  'gl.crumb': {
    en: 'Glossary',
    zh: '术语表',
    ar: 'المصطلحات',
    es: 'Glosario',
    ru: 'Глоссарий',
    de: 'Glossar',
    fr: 'Glossaire',
    ja: '用語集',
    ko: '용어집',
  },
  'gl.title': {
    en: 'LED signage glossary — the words buyers and inspectors use',
    zh: 'LED 招牌术语表——买家和验收员真正用的词',
    ar: 'مصطلحات لافتات LED — الكلمات التي يستخدمها المشترون والمفتشون',
    es: 'Glosario de rótulos LED: las palabras que usan compradores e inspectores',
    ru: 'Глоссарий LED-вывесок: слова, которыми пользуются покупатели и инспекторы',
    de: 'LED-Schilder-Glossar — die Begriffe von Einkäufern und Prüfern',
    fr: 'Glossaire des enseignes LED : les mots des acheteurs et des inspecteurs',
    ja: 'LED サイン用語集 — 買い手と検査官が実際に使う言葉',
    ko: 'LED 사인 용어집 — 구매자와 검사관이 실제로 쓰는 말',
  },
  'gl.desc': {
    en: 'Sixteen terms that decide a signage lighting order: module, SMD, COB, lens, beam angle, pitch, efficacy, CCT, CRI, bin, IP, L70, CV and CC drivers, voltage drop, return depth.',
    zh: '真正决定招牌照明订单的十六个词：模组、SMD、COB、透镜、光束角、间距、光效、色温、显色、色区、防护等级、L70、恒压与恒流电源、压降、字边深度。',
    ar: 'ستة عشر مصطلحًا تقرر طلب إضاءة اللافتات: الوحدة، وSMD، وCOB، والعدسة، وزاوية الشعاع، والمسافة، والفعالية، وحرارة اللون، وتجسيد اللون، والشريحة، وIP، وL70، ومصادر الجهد والتيار، وهبوط الجهد، وعمق الحرف.',
    es: 'Dieciséis términos que deciden un pedido de iluminación para rótulos: módulo, SMD, COB, lente, ángulo de haz, paso, eficacia, CCT, CRI, bin, IP, L70, fuentes CV y CC, caída de tensión y profundidad.',
    ru: 'Шестнадцать терминов, которые решают заказ на освещение вывески: модуль, SMD, COB, линза, угол луча, шаг, светоотдача, CCT, CRI, бин, IP, L70, блоки CV и CC, падение напряжения, глубина борта.',
    de: 'Sechzehn Begriffe, die einen Beleuchtungsauftrag entscheiden: Modul, SMD, COB, Linse, Abstrahlwinkel, Abstand, Lichtausbeute, CCT, CRI, Bin, IP, L70, CV- und CC-Netzteile, Spannungsfall, Rücktiefe.',
    fr: 'Seize termes qui décident une commande d’éclairage d’enseigne : module, SMD, COB, lentille, angle de faisceau, pas, efficacité, CCT, CRI, bin, IP, L70, alimentations CV et CC, chute de tension, profondeur de retour.',
    ja: 'サイン照明の発注を決める 16 の用語。モジュール、SMD、COB、レンズ、配光角、ピッチ、発光効率、色温度、演色性、色ビン、IP、L70、定電圧・定電流電源、電圧降下、戻り深さ。',
    ko: '사인 조명 주문을 결정하는 16개 용어. 모듈, SMD, COB, 렌즈, 빔 각도, 피치, 광효율, 색온도, 연색성, 색상 빈, IP, L70, 정전압·정전류 전원, 전압 강하, 리턴 깊이.',
  },
  'gl.lead': {
    en: 'Each entry is one sentence you can put in a quotation or a mail to an inspector. Where a number depends on your geometry, the entry says so instead of quoting a universal figure.',
    zh: '每条一句话，可以直接抄进报价单或写给验收员的邮件里。凡是要看你的箱体尺寸才能定的数字，条目会说明，而不是给一个万能数值。',
    ar: 'كل مدخل جملة واحدة يمكنك وضعها في عرض سعر أو في بريد إلى مفتش. وحيث يعتمد الرقم على مقاساتك، يقول المدخل ذلك بدل أن يقدّم رقمًا عامًا.',
    es: 'Cada entrada es una frase que puede ir en una cotización o en un correo a un inspector. Donde el número depende de su geometría, la entrada lo dice en lugar de dar una cifra universal.',
    ru: 'Каждая статья — одно предложение, которое можно вставить в коммерческое предложение или письмо инспектору. Где число зависит от вашей геометрии, статья это оговаривает, а не даёт универсальную цифру.',
    de: 'Jeder Eintrag ist ein Satz, den Sie in ein Angebot oder eine Mail an einen Prüfer setzen können. Wo eine Zahl von Ihrer Geometrie abhängt, sagt der Eintrag das, statt eine allgemeine Zahl zu nennen.',
    fr: 'Chaque entrée est une phrase que vous pouvez mettre dans un devis ou un mail à un inspecteur. Là où le chiffre dépend de votre géométrie, l’entrée le dit au lieu de donner une valeur universelle.',
    ja: '各項目は見積書や検査官へのメールにそのまま使える 1 文です。寸法で変わる数値は、万能値を出さずにその旨を明記しています。',
    ko: '각 항목은 견적서나 검사관에게 보내는 메일에 그대로 쓸 수 있는 한 문장입니다. 치수에 따라 달라지는 수치는 만능값을 제시하지 않고 그 사실을 밝힙니다.',
  },
  'gl.more': {
    en: 'Read the note',
    zh: '看详解',
    ar: 'اقرأ الشرح',
    es: 'Leer la nota',
    ru: 'Читать заметку',
    de: 'Notiz lesen',
    fr: 'Lire la note',
    ja: '解説を読む',
    ko: '해설 보기',
  },
  'gl.g1': {
    en: 'Module and optics',
    zh: '模组与光学',
    ar: 'الوحدة والبصريات',
    es: 'Módulo y óptica',
    ru: 'Модуль и оптика',
    de: 'Modul und Optik',
    fr: 'Module et optique',
    ja: 'モジュールと光学',
    ko: '모듈과 광학',
  },
  'gl.g2': {
    en: 'Light and colour',
    zh: '光与色',
    ar: 'الضوء واللون',
    es: 'Luz y color',
    ru: 'Свет и цвет',
    de: 'Licht und Farbe',
    fr: 'Lumière et couleur',
    ja: '光と色',
    ko: '빛과 색',
  },
  'gl.g3': {
    en: 'Sealing and life',
    zh: '防护与寿命',
    ar: 'الإحكام والعمر',
    es: 'Sellado y vida útil',
    ru: 'Герметизация и срок службы',
    de: 'Dichtung und Lebensdauer',
    fr: 'Étanchéité et durée de vie',
    ja: '防水と寿命',
    ko: '방수와 수명',
  },
  'gl.g4': {
    en: 'Electrical and installation',
    zh: '电气与安装',
    ar: 'الكهرباء والتركيب',
    es: 'Eléctrico e instalación',
    ru: 'Электрика и монтаж',
    de: 'Elektrik und Montage',
    fr: 'Électrique et pose',
    ja: '電気と施工',
    ko: '전기와 시공',
  },
  'gl.indexDesc': {
    en: 'Sixteen signage lighting terms in one page: module, beam angle, pitch, efficacy, CCT, CRI, bin, IP, L70, CV/CC drivers, voltage drop and return depth — each in one practical sentence.',
    zh: '一页看懂十六个招牌照明术语：模组、光束角、间距、光效、色温、显色、色区、防护等级、L70、恒压与恒流电源、压降、字边深度，每条一句实用话。',
    ar: 'ستة عشر مصطلحًا لإضاءة اللافتات في صفحة واحدة، كل منها في جملة عملية واحدة.',
    es: 'Dieciséis términos de iluminación para rótulos en una página, cada uno en una frase práctica.',
    ru: 'Шестнадцать терминов освещения вывесок на одной странице, каждый — в одном практичном предложении.',
    de: 'Sechzehn Begriffe der Schilderbeleuchtung auf einer Seite, jeder in einem praxistauglichen Satz.',
    fr: 'Seize termes d’éclairage d’enseigne sur une page, chacun en une phrase pratique.',
    ja: 'サイン照明の 16 用語を 1 ページに。それぞれ実務で使える 1 文で説明します。',
    ko: '사인 조명 16개 용어를 한 페이지에. 각각 실무에 쓸 수 있는 한 문장으로 정리했습니다.',
  },
};
withTW(DICT);


/* Portuguese (pt-BR). Assigned at load because the table above is keyed by
   string and the language blocks are inline. */
const PT_DICT: Record<string, string> = {
  'gl.crumb': 'Glossário',
  'gl.title': 'Glossário de iluminação para letreiros — as palavras que compradores e inspetores usam',
  'gl.desc': 'Dezesseis termos que decidem um pedido de iluminação de letreiro: módulo, SMD, COB, lente, ângulo de feixe, passo, eficiência, temperatura de cor, IRC, bin, IP, L70, fontes CV e CC, queda de tensão e profundidade da aba.',
  'gl.lead': 'Cada verbete é uma frase que você pode colocar em um orçamento ou em um e-mail para um inspetor. Onde um número depende da sua geometria, o verbete diz isso em vez de citar um valor universal.',
  'gl.more': 'Ler a nota',
  'gl.g1': 'Módulo e óptica',
  'gl.g2': 'Luz e cor',
  'gl.g3': 'Vedação e vida útil',
  'gl.g4': 'Elétrica e instalação',
  'gl.indexDesc': 'Dezesseis termos de iluminação para letreiros em uma página, cada um em uma frase prática.',
};
withTW(PT_DICT);
for (const key of Object.keys(PT_DICT)) DICT[key].pt = PT_DICT[key];

/* Italian. */
const IT_DICT: Record<string, string> = {
  'gl.crumb': 'Glossario',
  'gl.title': 'Glossario dell’illuminazione per insegne — le parole che usano compratori e ispettori',
  'gl.desc': 'Sedici termini che decidono un ordine di illuminazione per insegne: modulo, SMD, COB, lente, angolo di fascio, passo, efficienza, temperatura di colore, CRI, bin, IP, L70, alimentatori CV e CC, caduta di tensione e profondità della fascia.',
  'gl.lead': 'Ogni voce è una frase che potete mettere in un’offerta o in una mail a un ispettore. Dove un numero dipende dalla vostra geometria, la voce lo dice invece di citare un valore universale.',
  'gl.more': 'Leggi la nota',
  'gl.g1': 'Modulo e ottica',
  'gl.g2': 'Luce e colore',
  'gl.g3': 'Tenuta e durata',
  'gl.g4': 'Elettrico e installazione',
  'gl.indexDesc': 'Sedici termini di illuminazione per insegne in una pagina, ognuno in una frase pratica.',
};
withTW(IT_DICT);
for (const key of Object.keys(IT_DICT)) DICT[key].it = IT_DICT[key];

/* Vietnamese. */
const VI_DICT: Record<string, string> = {
  'gl.crumb': 'Thuật ngữ',
  'gl.title': 'Thuật ngữ chiếu sáng biển hiệu — những từ người mua và bên kiểm tra dùng',
  'gl.desc': 'Mười sáu thuật ngữ quyết định một đơn chiếu sáng biển hiệu: mô-đun, SMD, COB, thấu kính, góc chiếu, bước, hiệu suất, nhiệt độ màu, CRI, bin, IP, L70, nguồn CV và CC, sụt áp và độ sâu hộp.',
  'gl.lead': 'Mỗi mục là một câu bạn có thể đưa thẳng vào báo giá hoặc thư gửi bên kiểm tra. Chỗ nào con số còn phụ thuộc hình học của bạn, mục đó nói rõ thay vì đưa ra một giá trị chung.',
  'gl.more': 'Đọc ghi chú',
  'gl.g1': 'Mô-đun và quang học',
  'gl.g2': 'Ánh sáng và màu',
  'gl.g3': 'Độ kín và tuổi thọ',
  'gl.g4': 'Điện và lắp đặt',
  'gl.indexDesc': 'Mười sáu thuật ngữ chiếu sáng biển hiệu trên một trang, mỗi mục một câu thực dụng.',
};
withTW(VI_DICT);
for (const key of Object.keys(VI_DICT)) DICT[key].vi = VI_DICT[key];

/* Indonesian. */
const ID_DICT: Record<string, string> = {
  'gl.crumb': 'Glosarium',
  'gl.title': 'Glosarium lampu signage — istilah yang dipakai pembeli dan inspektur',
  'gl.desc': 'Enam belas istilah yang menentukan pesanan lampu signage: modul, SMD, COB, lensa, sudut sinar, pitch, efisiensi, suhu warna, CRI, bin, IP, L70, catu daya CV dan CC, jatuh tegangan, dan kedalaman huruf.',
  'gl.lead': 'Setiap entri adalah satu kalimat yang bisa Anda kutip langsung ke penawaran atau ke surat untuk inspektur. Bila angkanya bergantung pada geometri Anda, entri itu menyebutkannya alih-alih memberi satu nilai umum.',
  'gl.more': 'Baca catatan',
  'gl.g1': 'Modul dan optik',
  'gl.g2': 'Cahaya dan warna',
  'gl.g3': 'Kerapatan dan umur pakai',
  'gl.g4': 'Kelistrikan dan pemasangan',
  'gl.indexDesc': 'Enam belas istilah lampu signage dalam satu halaman, satu kalimat praktis per entri.',
};
withTW(ID_DICT);
for (const key of Object.keys(ID_DICT)) DICT[key].id = ID_DICT[key];

/* Thai. */
const TH_DICT: Record<string, string> = {
  'gl.crumb': 'อภิธานศัพท์',
  'gl.title': 'อภิธานศัพท์ไฟป้าย — คำที่ผู้ซื้อและผู้ตรวจใช้',
  'gl.desc': 'สิบหกคำที่ตัดสินออเดอร์ไฟป้าย: โมดูล SMD COB เลนส์ มุมแสง pitch ประสิทธิภาพ อุณหภูมิสี CRI bin ระดับ IP L70 ดราฟเวอร์ CV และ CC แรงดันตก และความลึกของตัวอักษร',
  'gl.lead': 'แต่ละรายการเป็นประโยคเดียวที่ยกไปใส่ในใบเสนอราคาหรือจดหมายถึงผู้ตรวจได้เลย ถ้าตัวเลขยังขึ้นกับรูปทรงงานของคุณ รายการนั้นจะบอกไว้ตรง ๆ แทนที่จะให้ค่ากลางค่าเดียว',
  'gl.more': 'อ่านบันทึก',
  'gl.g1': 'โมดูลและทัศนศาสตร์',
  'gl.g2': 'แสงและสี',
  'gl.g3': 'การกันน้ำและอายุใช้งาน',
  'gl.g4': 'ไฟฟ้าและการติดตั้ง',
  'gl.indexDesc': 'สิบหกคำศัพท์ไฟป้ายในหน้าเดียว แต่ละคำมีหนึ่งประโยคที่ใช้ได้จริงหน้างาน ตั้งแต่โมดูลและเลนส์ไปจนถึงแรงดันตกและความลึกของตัวอักษร',
};
withTW(TH_DICT);
for (const key of Object.keys(TH_DICT)) DICT[key].th = TH_DICT[key];

const TR_DICT: Record<string, string> = {
  'gl.crumb': 'Sözlük',
  'gl.title': 'LED tabela sözlüğü — alıcıların ve denetçilerin kullandığı kelimeler',
  'gl.desc': 'Bir tabela aydınlatma siparişini belirleyen on altı terim: modül, SMD, COB, lens, hüzme açısı, aralık, verim, CCT, CRI, bölme, IP, L70, CV ve CC sürücüler, gerilim düşümü, dönüş derinliği.',
  'gl.lead': 'Her madde, teklife ya da bir denetçiye yazacağınız e-postaya doğrudan koyabileceğiniz tek cümledir. Sayı sizin geometrinize bağlıysa madde bunu söyler, evrensel bir değer vermez.',
  'gl.more': 'Notu okuyun',
  'gl.g1': 'Modül ve optik',
  'gl.g2': 'Işık ve renk',
  'gl.g3': 'Sızdırmazlık ve ömür',
  'gl.g4': 'Elektrik ve montaj',
  'gl.indexDesc': 'On altı tabela aydınlatma terimi tek sayfada: modül, hüzme açısı, aralık, verim, CCT, CRI, bölme, IP, L70, CV/CC sürücüler, gerilim düşümü ve dönüş derinliği — her biri tek pratik cümleyle.',
};
for (const key of Object.keys(TR_DICT)) DICT[key].tr = TR_DICT[key];

export function gl(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}

/* Hindi — the sixteen definitions live in glossary.json; this is the page chrome. */
const HI_DICT: Record<string, string> = {
  'gl.crumb': 'शब्दावली',
  'gl.title': 'साइनेज लाइटिंग की शब्दावली — वे शब्द जो खरीदार और इंस्पेक्टर इस्तेमाल करते हैं',
  'gl.desc': 'सोलह शब्द जो साइनेज लाइटिंग का ऑर्डर तय करते हैं: मॉड्यूल, SMD, COB, लेंस, बीम एंगल, पिच, एफिकेसी, कलर टेम्परेचर, CRI, बिन, IP, L70, CV और CC ड्राइवर, वोल्टेज ड्रॉप तथा रिटर्न डेप्थ।',
  'gl.lead': 'हर प्रविष्टि एक वाक्य है जिसे आप सीधे कोटेशन या इंस्पेक्टर को भेजे ईमेल में रख सकते हैं। जहाँ संख्या आपकी ज्यामिति पर निर्भर है, प्रविष्टि यही कहती है — कोई सार्वभौमिक मान नहीं देती।',
  'gl.more': 'नोट पढ़ें',
  'gl.g1': 'मॉड्यूल और ऑप्टिक्स',
  'gl.g2': 'रोशनी और रंग',
  'gl.g3': 'सीलिंग और उम्र',
  'gl.g4': 'इलेक्ट्रिकल और इंस्टॉल',
  'gl.indexDesc': 'साइनेज लाइटिंग के सोलह शब्द एक ही पेज पर: मॉड्यूल, बीम एंगल, पिच, एफिकेसी, CCT, CRI, बिन, IP, L70, CV/CC ड्राइवर, वोल्टेज ड्रॉप और रिटर्न डेप्थ — हर एक एक व्यावहारिक वाक्य में।',
};
for (const key of Object.keys(HI_DICT)) DICT[key].hi = HI_DICT[key];

/* Malay — sixteen definitions live in glossary.json; this is the page chrome. */
const MS_DICT: Record<string, string> = {
  'gl.crumb': 'Glosari',
  'gl.title': 'Glosari papan tanda LED — perkataan yang digunakan pembeli dan pemeriksa',
  'gl.desc':
    'Enam belas istilah yang menentukan pesanan pencahayaan papan tanda: modul, SMD, COB, kanta, sudut pancaran, jarak, kecekapan, CCT, CRI, bin, IP, L70, pemacu CV dan CC, susutan voltan, kedalaman dinding.',
  'gl.lead':
    'Setiap entri ialah satu ayat yang boleh anda letakkan dalam sebut harga atau e-mel kepada pemeriksa. Di mana angkanya bergantung pada geometri anda, entri itu menyatakannya dan tidak memberi angka sejagat.',
  'gl.more': 'Baca nota',
  'gl.g1': 'Modul dan optik',
  'gl.g2': 'Cahaya dan warna',
  'gl.g3': 'Kedap dan hayat',
  'gl.g4': 'Elektrik dan pemasangan',
  'gl.indexDesc':
    'Enam belas istilah pencahayaan papan tanda dalam satu halaman: modul, sudut pancaran, jarak, kecekapan, CCT, CRI, bin, IP, L70, pemacu CV/CC, susutan voltan dan kedalaman dinding — masing-masing dalam satu ayat yang boleh dipakai.',
};
for (const key of Object.keys(MS_DICT)) DICT[key].ms = MS_DICT[key];

/* Dutch (Nederlands) — glossary page chrome. */
const NL_GLOSS: Record<string, string> = {
  'gl.crumb': 'Begrippenlijst',
  'gl.title': 'Begrippenlijst voor LED-reclame — de woorden die kopers en inspecteurs gebruiken',
  'gl.desc': 'Zestien termen die een order voor reclameverlichting beslissen: module, SMD, COB, lens, bundelhoek, steek, rendement, CCT, CRI, bin, IP, L70, CV- en CC-voedingen, spanningsval en zijkantdiepte.',
  'gl.lead': 'Elke omschrijving is één zin die u in een offerte of een mail aan een inspecteur kunt zetten. Waar een getal van uw geometrie afhangt, zegt de omschrijving dat in plaats van een universele waarde te noemen.',
  'gl.more': 'Lees de toelichting',
  'gl.g1': 'Module en optiek',
  'gl.g2': 'Licht en kleur',
  'gl.g3': 'Afdichting en levensduur',
  'gl.g4': 'Elektrisch en montage',
  'gl.indexDesc': 'Zestien termen voor reclameverlichting op één pagina: module, bundelhoek, steek, rendement, CCT, CRI, bin, IP, L70, CV/CC-voedingen, spanningsval en zijkantdiepte — elk in één praktische zin.',
};
for (const key of Object.keys(NL_GLOSS)) {
  const row = DICT[key];
  if (row) row.nl = NL_GLOSS[key];
}

/* PL_WAVE */
const PL_GLOSSARY: Record<string, string> = {
  "gl.crumb": "Słowniczek",
  "gl.title": "Słowniczek oświetlenia szyldów — słowa, których naprawdę używają kupujący i odbierający",
  "gl.desc": "Szesnaście pojęć, które rozstrzygają zamówienie na oświetlenie szyldu: moduł, SMD, COB, soczewka, kąt świecenia, rozstaw, skuteczność, CCT, CRI, bin, IP, L70, zasilacze CV i CC, spadek napięcia, głębokość kasetonu.",
  "gl.lead": "Każde hasło to jedno zdanie, które możesz wkleić do oferty albo w mailu do odbierającego. Tam, gdzie liczba zależy od Twojej geometrii, hasło to mówi, zamiast podawać uniwersalną wartość.",
  "gl.more": "Przeczytaj notatkę",
  "gl.g1": "Moduł i optyka",
  "gl.g2": "Światło i barwa",
  "gl.g3": "Szczelność i trwałość",
  "gl.g4": "Zasilanie i montaż",
  "gl.indexDesc": "Szesnaście pojęć oświetlenia szyldów na jednej stronie: moduł, kąt świecenia, rozstaw, skuteczność, CCT, CRI, bin, IP, L70, zasilacze CV/CC, spadek napięcia i głębokość kasetonu — każde w jednym praktycznym zdaniu.",
};

for (const key of Object.keys(PL_GLOSSARY)) {
  const row = DICT[key];
  if (row) row.pl = PL_GLOSSARY[key];
}

/* CS_GLOSS */
const CS_GLOSS: Record<string, string> = {
  "gl.crumb": "Slovník pojmů",
  "gl.title": "Slovník LED reklamy — slova, která používají odběratelé i inspektoři",
  "gl.desc": "Šestnáct pojmů, které rozhodují objednávku osvětlení reklamy: modul, SMD, COB, optika, vyzařovací úhel, rozteč, účinnost, CCT, CRI, bin, IP, L70, zdroje CV a CC, úbytek napětí, hloubka korpusu.",
  "gl.lead": "Každé heslo je jedna věta, kterou můžete vložit do nabídky nebo do e-mailu inspektorovi. Kde číslo závisí na vaší geometrii, heslo to řekne, místo aby uvedlo univerzální hodnotu.",
  "gl.more": "Přečíst poznámku",
  "gl.g1": "Modul a optika",
  "gl.g2": "Světlo a barva",
  "gl.g3": "Těsnost a životnost",
  "gl.g4": "Elektro a montáž",
  "gl.indexDesc": "Šestnáct pojmů osvětlení reklamy na jedné stránce: modul, vyzařovací úhel, rozteč, účinnost, CCT, CRI, bin, IP, L70, zdroje CV/CC, úbytek napětí a hloubka korpusu — každý v jedné praktické větě.",
};
for (const key of Object.keys(CS_GLOSS)) {
  const row = DICT[key];
  if (row) row.cs = CS_GLOSS[key];
}
/* CS_SAFE */

/* RO_GL_WAVE */
const RO_GL: Record<string, string> = {
  "gl.crumb": "Glosar",
  "gl.title": "Glosar de reclamă LED — cuvintele pe care le folosesc cumpărătorii și inspectorii",
  "gl.desc": "Șaisprezece termeni care decid o comandă de iluminat pentru reclamă: modul, SMD, COB, lentilă, unghi de emisie, pas, eficacitate, CCT, CRI, bin, IP, L70, surse CV și CC, cădere de tensiune, adâncimea literei.",
  "gl.lead": "Fiecare intrare este o frază pe care o poți pune într-o ofertă sau într-un e-mail către un inspector. Acolo unde cifra depinde de geometria ta, intrarea spune asta, în loc să dea o valoare universală.",
  "gl.more": "Citește nota",
  "gl.g1": "Modul și optică",
  "gl.g2": "Lumină și culoare",
  "gl.g3": "Etanșare și durată de viață",
  "gl.g4": "Electric și montaj",
  "gl.indexDesc": "Șaisprezece termeni de iluminat pentru reclamă într-o pagină: modul, unghi de emisie, pas, eficacitate, CCT, CRI, bin, IP, L70, surse CV/CC, cădere de tensiune și adâncimea literei — fiecare într-o frază practică.",
};
for (const k of Object.keys(RO_GL)) { ((DICT[k] ?? {}) as Record<string, string>).ro = RO_GL[k]; }

/* HE_GLOSS */
const HE_GL: Record<string, string> = {
  "gl.crumb": "מילון מונחים",
  "gl.title": "מילון שילוט LED — המילים שקונים ומפקחים משתמשים בהן",
  "gl.desc": "שישה־עשר מונחים שמכריעים הזמנת תאורת שילוט: מודול, SMD, COB, עדשה, זווית אלומה, מרווח, יעילות, טמפרטורת צבע, CRI, דירוג צבע, IP, L70, ספק CV ו־CC, נפילת מתח ועומק דופן.",
  "gl.lead": "כל ערך הוא משפט אחד שאפשר לשים בהצעת מחיר או במייל למפקח. כשהמספר תלוי בגאומטריה שלכם, הערך אומר זאת במקום לצטט נתון אוניברסלי.",
  "gl.more": "לקריאת ההערה",
  "gl.g1": "מודול ואופטיקה",
  "gl.g2": "אור וצבע",
  "gl.g3": "אטימות ואורך חיים",
  "gl.g4": "חשמל והתקנה",
  "gl.indexDesc": "שישה־עשר מונחי תאורת שילוט בעמוד אחד: מודול, זווית אלומה, מרווח, יעילות, טמפרטורת צבע, CRI, דירוג צבע, IP, L70, ספקי CV/CC, נפילת מתח ועומק דופן — כל אחד במשפט מעשי אחד.",
};
Object.keys(HE_GL).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_GL[k]; });

/* EL_GLOSS */
const EL_GL: Record<string, string> = {
  "gl.crumb": "Γλωσσάρι",
  "gl.title": "Γλωσσάρι LED για επιγραφές — οι λέξεις που χρησιμοποιούν αγοραστές και ελεγκτές",
  "gl.desc": "Δεκαέξι όροι που κρίνουν μια παραγγελία φωτισμού επιγραφών: μοντούλ, SMD, COB, φακός, γωνία δέσμης, βήμα, απόδοση, CCT, CRI, κατηγορία χρώματος, IP, L70, τροφοδοτικά CV και CC, πτώση τάσης, βάθος γράμματος.",
  "gl.lead": "Κάθε λήμμα είναι μία πρόταση που μπορείτε να βάλετε σε προσφορά ή σε email προς ελεγκτή. Όπου ένα νούμερο εξαρτάται από τη γεωμετρία σας, το λήμμα το λέει αντί να δίνει καθολική τιμή.",
  "gl.more": "Διαβάστε τη σημείωση",
  "gl.g1": "Μοντούλ και οπτικά",
  "gl.g2": "Φως και χρώμα",
  "gl.g3": "Στεγάνωση και ζωή",
  "gl.g4": "Ηλεκτρικά και εγκατάσταση",
  "gl.indexDesc": "Δεκαέξι όροι φωτισμού επιγραφών σε μία σελίδα: μοντούλ, γωνία δέσμης, βήμα, απόδοση, CCT, CRI, κατηγορία χρώματος, IP, L70, τροφοδοτικά CV/CC, πτώση τάσης και βάθος γράμματος — ο καθένας σε μία πρακτική πρόταση.",
};
Object.keys(EL_GL).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_GL[k]; });
