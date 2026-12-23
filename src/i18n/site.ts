import type { Lang } from './routes';

/**
 * Copy for the two stand-alone company pages: /solutions/ and /about/.
 *
 * They exist because "Solutions" and "About" used to be anchors on the home page —
 * `#solutions` landed on the quote band and `#about` on an empty span. An anchor cannot be
 * titled, described or ranked on its own, and a buyer who searches for the plant found the
 * home page instead. Each page now has its own URL, title, description and breadcrumb in
 * all 24 languages.
 *
 * /factory/ was a third page until 2026-12-23; it is now the second half of /about/ under
 * `id="factory"`, and the `fac.*` keys below still dress that section. The dictionary
 * entries did not move, so the section needed no new translation when the pages merged.
 *
 * Kept in its own file so the two templates can grow without touching ui.ts, which the
 * header and footer read on every page. Values are written per language, not per key:
 * a page title has to sound like the language, not like a translated key name.
 */
type Key =
  | "sol.eyebrow"
  | "sol.title"
  | "sol.lead"
  | "sol.byApp"
  | "sol.bySeries"
  | "sol.byMarket"
  | "fac.eyebrow"
  | "fac.title"
  | "fac.lead"
  | "fac.capacity"
  | "fac.certs"
  | "ab.eyebrow"
  | "ab.title"
  | "ab.lead"
  | "ab.how"
  | "ab.reach"
  | "ab.mail";

const COPY: Record<Lang, Record<Key, string>> = {
  en: {
    "sol.eyebrow": "Solutions",
    "sol.title": "Start from what you are building",
    "sol.lead":
      "A module only becomes a solution when it fits the box depth, the letter return, the market and the deadline. Pick the case you are on; the numbers are on the pages behind it.",
    "sol.byApp": "By what you build",
    "sol.bySeries": "By the range behind it",
    "sol.byMarket": "By the market you ship to",
    "fac.eyebrow": "Factory",
    "fac.title": "Nine buildings, one tolerance",
    "fac.lead":
      "Lens, housing, board, cable and carton are made on the same site, in the same units. That is why the second order matches the first without a colour argument.",
    "fac.capacity": "Made in-house, start to finish",
    "fac.certs": "Tested, certified, patented",
    "ab.eyebrow": "About",
    "ab.title": "Leon Feng, the person who answers",
    "ab.lead":
      "Behind LEDLEON there is one person you reach directly. I read the drawings, work out the quote and answer on WhatsApp myself — no call centre, no ticket number.",
    "ab.how": "How a project runs",
    "ab.reach": "No form maze, no ticket number. Write in your own words, in your own language — I answer myself.",
    "ab.mail": "E-mail",
  },
  zh: {
    "sol.eyebrow": "解决方案",
    "sol.title": "从你要做的东西开始",
    "sol.lead":
      "模组只有装进那只箱体、那圈字壳，并同时符合目标市场与交期，才算方案。先选你在做的场景，具体数字在各页里。",
    "sol.byApp": "按场景",
    "sol.bySeries": "按产品系列",
    "sol.byMarket": "按出货市场",
    "fac.eyebrow": "工厂",
    "fac.title": "九栋厂房，一套公差",
    "fac.lead":
      "透镜、外壳、线路板、线材、纸箱都在同一个园区、同一套单位里做出来。所以第二批货能对上第一批，不必为色差争论。",
    "fac.capacity": "全流程自制",
    "fac.certs": "检测、认证、专利",
    "ab.eyebrow": "关于",
    "ab.title": "冯亮，直接回你消息的人",
    "ab.lead":
      "LEDLEON 背后是一个你能直接找到的人。图纸我自己看，报价我自己算，WhatsApp 上的消息我自己回——没有客服台，没有工单号。",
    "ab.how": "一个项目怎么走",
    "ab.reach": "没有冗长表单，也没有工单号。用你自己的话、你自己的语言写来就行，回复由我本人写。",
    "ab.mail": "邮箱",
  },
  "zh-TW": {
    "sol.eyebrow": "解決方案",
    "sol.title": "從你要做的東西開始",
    "sol.lead":
      "模組只有裝進那個箱體、那圈字殼，並同時符合目標市場與交期，才算方案。先選你正在做的場景，具體數字在各頁裡。",
    "sol.byApp": "按場景",
    "sol.bySeries": "按產品系列",
    "sol.byMarket": "按出貨市場",
    "fac.eyebrow": "工廠",
    "fac.title": "九棟廠房，一套公差",
    "fac.lead":
      "透鏡、外殼、電路板、線材、紙箱都在同一個園區、同一套單位裡做出來。所以第二批貨能對上第一批，不必為色差爭論。",
    "fac.capacity": "全流程自製",
    "fac.certs": "檢測、認證、專利",
    "ab.eyebrow": "關於",
    "ab.title": "馮亮，直接回你訊息的人",
    "ab.lead":
      "LEDLEON 背後是一個你能直接找到的人。圖紙我自己看，報價我自己算，WhatsApp 上的訊息我自己回——沒有客服台，沒有工單號。",
    "ab.how": "一個專案怎麼走",
    "ab.reach": "沒有冗長表單，也沒有工單號。用你自己的話、你自己的語言寫來就行，回覆由我本人寫。",
    "ab.mail": "電郵",
  },
  ar: {
    "sol.eyebrow": "الحلول",
    "sol.title": "ابدأ من الشيء الذي تبنيه",
    "sol.lead":
      "الوحدة لا تصبح حلًّا إلا عندما تناسب عمق الصندوق، وعمق الحرف، والسوق المستهدف، والموعد. ابدأ من الحالة التي تعمل عليها، والأرقام في الصفحات التالية.",
    "sol.byApp": "حسب ما تبنيه",
    "sol.bySeries": "حسب السلسلة التي تقف خلفه",
    "sol.byMarket": "حسب السوق التي تشحن إليها",
    "fac.eyebrow": "المصنع",
    "fac.title": "تسعة مبانٍ، ومقاس واحد",
    "fac.lead":
      "العدسة والجسم واللوحة والسلك والكرتون تُصنع في المجمّع نفسه وبالوحدات نفسها. لذلك يطابق الطلب الثاني الأول دون جدال على اللون.",
    "fac.capacity": "تصنيع داخلي من البداية إلى النهاية",
    "fac.certs": "مُختبر ومُعتمد ومُسجّل ببراءات",
    "ab.eyebrow": "من نحن",
    "ab.title": "ليون فينغ، الشخص الذي يرد عليك",
    "ab.lead":
      "خلف LEDLEON شخص واحد يمكنك الوصول إليه مباشرة. أقرأ الرسومات بنفسي، وأحسب العرض بنفسي، وأرد على واتساب بنفسي — لا مركز اتصال ولا رقم تذكرة.",
    "ab.how": "كيف يسير المشروع",
    "ab.reach": "لا نماذج طويلة ولا أرقام تذاكر. اكتب بكلماتك وبلغتك — وأنا من يرد بنفسه.",
    "ab.mail": "البريد الإلكتروني",
  },
  es: {
    "sol.eyebrow": "Soluciones",
    "sol.title": "Empieza por lo que estás construyendo",
    "sol.lead":
      "Un módulo solo es una solución cuando encaja en la caja, en el retorno de la letra, en el mercado y en la fecha. Elige el caso en el que estás; los números están en las páginas siguientes.",
    "sol.byApp": "Según lo que construyes",
    "sol.bySeries": "Según la gama que lo sostiene",
    "sol.byMarket": "Según el mercado de destino",
    "fac.eyebrow": "Fábrica",
    "fac.title": "Nueve naves, una sola tolerancia",
    "fac.lead":
      "La lente, la carcasa, la placa, el cable y la caja se fabrican en el mismo recinto y con las mismas unidades. Por eso el segundo pedido coincide con el primero sin discutir el color.",
    "fac.capacity": "Fabricado íntegramente en casa",
    "fac.certs": "Ensayado, certificado, patentado",
    "ab.eyebrow": "Quiénes somos",
    "ab.title": "Leon Feng, quien contesta",
    "ab.lead":
      "Detrás de LEDLEON hay una persona a la que puedes escribir directamente. Leo los planos, calculo la cotización y contesto yo mismo en WhatsApp: sin centralita ni número de ticket.",
    "ab.how": "Cómo avanza un proyecto",
    "ab.reach": "Sin formularios eternos ni números de ticket. Escribe como quieras, en tu idioma: respondo yo.",
    "ab.mail": "Correo",
  },
  pt: {
    "sol.eyebrow": "Soluções",
    "sol.title": "Comece pelo que você está construindo",
    "sol.lead":
      "Um módulo só é solução quando cabe na caixa, no retorno da letra, no mercado e no prazo. Escolha o caso em que você está; os números estão nas páginas seguintes.",
    "sol.byApp": "Pelo que você constrói",
    "sol.bySeries": "Pela linha que sustenta",
    "sol.byMarket": "Pelo mercado de destino",
    "fac.eyebrow": "Fábrica",
    "fac.title": "Nove galpões, uma tolerância",
    "fac.lead":
      "Lente, carcaça, placa, cabo e caixa saem do mesmo parque fabril, nas mesmas unidades. É por isso que o segundo pedido bate com o primeiro sem discussão de cor.",
    "fac.capacity": "Fabricação própria do início ao fim",
    "fac.certs": "Ensaio, certificação, patente",
    "ab.eyebrow": "Sobre",
    "ab.title": "Leon Feng, quem responde",
    "ab.lead":
      "Atrás da LEDLEON existe uma pessoa que você alcança direto. Leio os desenhos, faço a cotação e respondo no WhatsApp eu mesmo — sem call center, sem número de protocolo.",
    "ab.how": "Como um projeto anda",
    "ab.reach": "Sem formulário interminável nem número de ticket. Escreva como quiser, no seu idioma — eu mesmo respondo.",
    "ab.mail": "E-mail",
  },
  fr: {
    "sol.eyebrow": "Solutions",
    "sol.title": "Partez de ce que vous construisez",
    "sol.lead":
      "Un module ne devient une solution que lorsqu’il tient dans le caisson, dans le retour de lettre, dans le marché visé et dans le délai. Choisissez votre cas : les chiffres sont sur les pages suivantes.",
    "sol.byApp": "Selon ce que vous fabriquez",
    "sol.bySeries": "Selon la gamme qui le porte",
    "sol.byMarket": "Selon le marché de livraison",
    "fac.eyebrow": "Usine",
    "fac.title": "Neuf bâtiments, une seule tolérance",
    "fac.lead":
      "Lentille, boîtier, circuit, câble et carton sortent du même site, dans les mêmes unités. C’est pourquoi la deuxième commande correspond à la première sans débat sur la couleur.",
    "fac.capacity": "Fabriqué chez nous, de bout en bout",
    "fac.certs": "Testé, certifié, breveté",
    "ab.eyebrow": "À propos",
    "ab.title": "Leon Feng, la personne qui répond",
    "ab.lead":
      "Derrière LEDLEON, il y a une personne que vous joignez directement. Je lis les plans, je calcule le devis et je réponds moi-même sur WhatsApp — sans centre d’appel, sans numéro de ticket.",
    "ab.how": "Comment se déroule un projet",
    "ab.reach": "Pas de formulaire interminable ni de numéro de ticket. Écrivez avec vos mots, dans votre langue : je réponds moi-même.",
    "ab.mail": "E-mail",
  },
  de: {
    "sol.eyebrow": "Lösungen",
    "sol.title": "Anfangen bei dem, was Sie bauen",
    "sol.lead":
      "Ein Modul wird erst dann zur Lösung, wenn es in den Kasten, in den Buchstabenrücksprung, in den Zielmarkt und in den Termin passt. Wählen Sie Ihren Fall — die Zahlen stehen auf den folgenden Seiten.",
    "sol.byApp": "Nach Anwendung",
    "sol.bySeries": "Nach der Serie dahinter",
    "sol.byMarket": "Nach Zielmarkt",
    "fac.eyebrow": "Werk",
    "fac.title": "Neun Gebäude, eine Toleranz",
    "fac.lead":
      "Linse, Gehäuse, Platine, Kabel und Karton entstehen auf demselben Gelände und in denselben Einheiten. Deshalb passt die zweite Bestellung zur ersten, ohne Farbdiskussion.",
    "fac.capacity": "Durchgängig im eigenen Haus gefertigt",
    "fac.certs": "Geprüft, zertifiziert, patentiert",
    "ab.eyebrow": "Über uns",
    "ab.title": "Leon Feng — derjenige, der antwortet",
    "ab.lead":
      "Hinter LEDLEON steht eine Person, die Sie direkt erreichen. Ich lese die Zeichnungen, rechne das Angebot und antworte selbst auf WhatsApp — keine Hotline, keine Ticketnummer.",
    "ab.how": "Wie ein Projekt läuft",
    "ab.reach": "Kein Endlosformular, keine Ticketnummer. Schreiben Sie in Ihren Worten, in Ihrer Sprache – ich antworte selbst.",
    "ab.mail": "E-Mail",
  },
  ru: {
    "sol.eyebrow": "Решения",
    "sol.title": "Начните с того, что вы делаете",
    "sol.lead":
      "Модуль становится решением только тогда, когда подходит к коробу, к глубине буквы, к рынку и к сроку. Выберите свой случай — цифры на следующих страницах.",
    "sol.byApp": "По применению",
    "sol.bySeries": "По серии, которая за ним стоит",
    "sol.byMarket": "По рынку поставки",
    "fac.eyebrow": "Производство",
    "fac.title": "Девять корпусов, один допуск",
    "fac.lead":
      "Линза, корпус, плата, провод и коробка делаются на одной площадке и в одних единицах. Поэтому вторая партия совпадает с первой без спора о цвете.",
    "fac.capacity": "Полный цикл у себя",
    "fac.certs": "Испытано, сертифицировано, запатентовано",
    "ab.eyebrow": "О нас",
    "ab.title": "Леон Фэн — тот, кто отвечает",
    "ab.lead":
      "За LEDLEON стоит человек, до которого можно добраться напрямую. Чертежи читаю сам, цену считаю сам, в WhatsApp отвечаю сам — без колл-центра и номера заявки.",
    "ab.how": "Как идёт проект",
    "ab.reach": "Без длинных анкет и номеров заявок. Пишите своими словами, на своём языке — отвечаю я сам.",
    "ab.mail": "Почта",
  },
  it: {
    "sol.eyebrow": "Soluzioni",
    "sol.title": "Parti da ciò che stai costruendo",
    "sol.lead":
      "Un modulo diventa soluzione solo quando entra nella cassa, nel ritorno della lettera, nel mercato e nella data. Scegli il tuo caso: i numeri sono nelle pagine che seguono.",
    "sol.byApp": "Per ciò che costruisci",
    "sol.bySeries": "Per la serie che lo sostiene",
    "sol.byMarket": "Per il mercato di destinazione",
    "fac.eyebrow": "Stabilimento",
    "fac.title": "Nove capannoni, una sola tolleranza",
    "fac.lead":
      "Lente, corpo, circuito, cavo e cartone escono dallo stesso sito e dalle stesse unità. Per questo il secondo ordine combacia col primo senza discussioni sul colore.",
    "fac.capacity": "Prodotto in casa, dall’inizio alla fine",
    "fac.certs": "Testato, certificato, brevettato",
    "ab.eyebrow": "Chi siamo",
    "ab.title": "Leon Feng, chi risponde",
    "ab.lead":
      "Dietro LEDLEON c’è una persona che raggiungi direttamente. Leggo i disegni, calcolo l’offerta e rispondo io su WhatsApp: niente call center, niente numero di ticket.",
    "ab.how": "Come procede un progetto",
    "ab.reach": "Nessun modulo infinito, nessun numero di ticket. Scrivi con parole tue, nella tua lingua: rispondo io.",
    "ab.mail": "E-mail",
  },
  ja: {
    "sol.eyebrow": "ソリューション",
    "sol.title": "つくるものから選ぶ",
    "sol.lead":
      "モジュールは、箱の奥行き・文字の返し・販売市場・納期に収まって初めて解決策になります。まず用途を選んでください。数字は各ページに載せています。",
    "sol.byApp": "用途から",
    "sol.bySeries": "支えるシリーズから",
    "sol.byMarket": "出荷市場から",
    "fac.eyebrow": "工場",
    "fac.title": "9棟の建屋、1つの公差",
    "fac.lead":
      "レンズ、筐体、基板、電線、化粧箱まで同じ敷地で同じ単位で作っています。だから2回目のご注文も、色の議論なしに1回目と揃います。",
    "fac.capacity": "全工程を自社で",
    "fac.certs": "試験・認証・特許",
    "ab.eyebrow": "私たちについて",
    "ab.title": "Leon Feng、返信する本人",
    "ab.lead":
      "LEDLEON の後ろにいるのは、直接連絡できる一人です。図面は自分で読み、見積は自分で出し、WhatsApp も自分で返します。コールセンターもチケット番号もありません。",
    "ab.how": "案件の進め方",
    "ab.reach": "長い入力フォームもチケット番号もありません。自分の言葉で、自国の言語で送ってください。返信は私が書きます。",
    "ab.mail": "メール",
  },
  ko: {
    "sol.eyebrow": "솔루션",
    "sol.title": "무엇을 만드는지에서 시작합니다",
    "sol.lead":
      "모듈은 박스 깊이, 글자 되림, 판매 시장, 납기에 맞아야 비로소 해법이 됩니다. 지금 하는 용도를 고르세요. 숫자는 각 페이지에 있습니다.",
    "sol.byApp": "만드는 것 기준",
    "sol.bySeries": "뒷받침하는 시리즈 기준",
    "sol.byMarket": "출하 시장 기준",
    "fac.eyebrow": "공장",
    "fac.title": "9개 동, 하나의 공차",
    "fac.lead":
      "렌즈, 하우징, 기판, 전선, 포장재를 같은 부지에서 같은 단위로 만듭니다. 그래서 두 번째 주문도 색상 논쟁 없이 첫 주문과 맞습니다.",
    "fac.capacity": "전 공정 자체 생산",
    "fac.certs": "시험·인증·특허",
    "ab.eyebrow": "소개",
    "ab.title": "Leon Feng, 답하는 사람",
    "ab.lead":
      "LEDLEON 뒤에는 직접 연락할 수 있는 한 사람이 있습니다. 도면은 제가 읽고, 견적은 제가 계산하고, WhatsApp도 제가 답합니다. 콜센터도 티켓 번호도 없습니다.",
    "ab.how": "프로젝트 진행 방식",
    "ab.reach": "긴 입력 양식도, 티켓 번호도 없습니다. 쓰시는 말로, 쓰시는 언어로 보내주세요. 답장은 제가 직접 씁니다.",
    "ab.mail": "이메일",
  },
  vi: {
    "sol.eyebrow": "Giải pháp",
    "sol.title": "Bắt đầu từ thứ bạn đang làm",
    "sol.lead":
      "Một module chỉ thành giải pháp khi vừa với hộp đèn, với độ sâu chữ, với thị trường và với hạn giao. Chọn trường hợp của bạn; con số nằm ở các trang bên dưới.",
    "sol.byApp": "Theo hạng mục bạn làm",
    "sol.bySeries": "Theo dòng sản phẩm",
    "sol.byMarket": "Theo thị trường xuất hàng",
    "fac.eyebrow": "Nhà máy",
    "fac.title": "Chín nhà xưởng, một dung sai",
    "fac.lead":
      "Thấu kính, vỏ, mạch, dây và thùng đều sản xuất trong cùng một khu, cùng một hệ đơn vị. Vì vậy đơn hàng thứ hai khớp đơn đầu mà không phải tranh luận về màu.",
    "fac.capacity": "Tự sản xuất từ đầu đến cuối",
    "fac.certs": "Đã thử nghiệm, chứng nhận, cấp bằng",
    "ab.eyebrow": "Giới thiệu",
    "ab.title": "Leon Feng, người trả lời",
    "ab.lead":
      "Sau LEDLEON là một người bạn liên hệ trực tiếp được. Tôi tự đọc bản vẽ, tự tính báo giá và tự trả lời WhatsApp — không tổng đài, không số ticket.",
    "ab.how": "Một dự án diễn ra thế nào",
    "ab.reach": "Không biểu mẫu dài dòng, không số ticket. Cứ viết theo cách của bạn, bằng ngôn ngữ của bạn — tôi trả lời trực tiếp.",
    "ab.mail": "Email",
  },
  th: {
    "sol.eyebrow": "โซลูชัน",
    "sol.title": "เริ่มจากสิ่งที่คุณกำลังทำ",
    "sol.lead":
      "โมดูลจะกลายเป็นโซลูชันก็ต่อเมื่อใส่ได้พอดีกับกล่อง ความลึกของตัวอักษร ตลาดปลายทาง และกำหนดส่ง เลือกกรณีของคุณ ตัวเลขอยู่ในหน้าถัดไป",
    "sol.byApp": "ตามงานที่คุณทำ",
    "sol.bySeries": "ตามซีรีส์ที่รองรับ",
    "sol.byMarket": "ตามตลาดที่ส่งไป",
    "fac.eyebrow": "โรงงาน",
    "fac.title": "เก้าอาคาร หนึ่งค่าความคลาดเคลื่อน",
    "fac.lead":
      "เลนส์ ตัวเรือน แผงวงจร สายไฟ และกล่อง ผลิตในพื้นที่เดียวกันด้วยหน่วยเดียวกัน งานออเดอร์ที่สองจึงตรงกับออเดอร์แรกโดยไม่ต้องเถียงเรื่องสี",
    "fac.capacity": "ผลิตเองครบทุกขั้นตอน",
    "fac.certs": "ทดสอบ ได้รับการรับรอง จดสิทธิบัตร",
    "ab.eyebrow": "เกี่ยวกับเรา",
    "ab.title": "Leon Feng คนที่ตอบคุณ",
    "ab.lead":
      "เบื้องหลัง LEDLEON คือคนหนึ่งคนที่คุณติดต่อได้โดยตรง ผมอ่านแบบเอง คิดราคาเอง และตอบ WhatsApp เอง ไม่มีคอลเซ็นเตอร์ ไม่มีเลขตั๋ว",
    "ab.how": "โปรเจกต์เดินอย่างไร",
    "ab.reach": "ไม่มีแบบฟอร์มยาว ๆ ไม่มีเลขตั๋ว เขียนตามที่คุณอยากเขียน ในภาษาของคุณ ผมตอบเอง",
    "ab.mail": "อีเมล",
  },
  pl: {
    "sol.eyebrow": "Rozwiązania",
    "sol.title": "Zacznij od tego, co budujesz",
    "sol.lead":
      "Moduł staje się rozwiązaniem dopiero wtedy, gdy pasuje do kasety, do głębokości litery, do rynku i do terminu. Wybierz swój przypadek — liczby są na kolejnych stronach.",
    "sol.byApp": "Według zastosowania",
    "sol.bySeries": "Według serii, która za tym stoi",
    "sol.byMarket": "Według rynku dostawy",
    "fac.eyebrow": "Zakład",
    "fac.title": "Dziewięć hal, jedna tolerancja",
    "fac.lead":
      "Soczewka, obudowa, płytka, przewód i karton powstają na tym samym terenie i w tych samych jednostkach. Dlatego drugie zamówienie pasuje do pierwszego bez sporu o kolor.",
    "fac.capacity": "Wszystko u siebie, od początku do końca",
    "fac.certs": "Zbadane, certyfikowane, opatentowane",
    "ab.eyebrow": "O nas",
    "ab.title": "Leon Feng — ten, kto odpowiada",
    "ab.lead":
      "Za LEDLEON stoi jedna osoba, do której dodzwonisz się bezpośrednio. Rysunki czytam sam, wycenę liczę sam, na WhatsAppie odpowiadam sam — bez call center i numeru zgłoszenia.",
    "ab.how": "Jak przebiega projekt",
    "ab.reach": "Bez długich formularzy i numerów zgłoszeń. Pisz swoimi słowami, w swoim języku — odpowiadam osobiście.",
    "ab.mail": "E-mail",
  },
  nl: {
    "sol.eyebrow": "Oplossingen",
    "sol.title": "Begin bij wat je bouwt",
    "sol.lead":
      "Een module is pas een oplossing als hij past in de bak, in de terugloop van de letter, in de markt en in de deadline. Kies je geval; de cijfers staan op de volgende pagina’s.",
    "sol.byApp": "Naar wat je bouwt",
    "sol.bySeries": "Naar de serie erachter",
    "sol.byMarket": "Naar de markt van bestemming",
    "fac.eyebrow": "Fabriek",
    "fac.title": "Negen gebouwen, één tolerantie",
    "fac.lead":
      "Lens, behuizing, print, kabel en doos komen van hetzelfde terrein, in dezelfde eenheden. Daarom past de tweede order bij de eerste zonder kleurdebat.",
    "fac.capacity": "Volledig in eigen huis gemaakt",
    "fac.certs": "Getest, gecertificeerd, gepatenteerd",
    "ab.eyebrow": "Over ons",
    "ab.title": "Leon Feng, degene die antwoordt",
    "ab.lead":
      "Achter LEDLEON zit één persoon die je rechtstreeks bereikt. Ik lees de tekeningen, reken de prijs uit en antwoord zelf op WhatsApp — geen callcenter, geen ticketnummer.",
    "ab.how": "Hoe een project loopt",
    "ab.reach": "Geen eindeloos formulier, geen ticketnummer. Schrijf in je eigen woorden, in je eigen taal — ik antwoord zelf.",
    "ab.mail": "E-mail",
  },
  tr: {
    "sol.eyebrow": "Çözümler",
    "sol.title": "Ne inşa ettiğinizden başlayın",
    "sol.lead":
      "Bir modül ancak kutuya, harf dönüşüne, pazara ve teslim tarihine oturduğunda çözüm olur. Kendi durumunuzu seçin; sayılar sonraki sayfalarda.",
    "sol.byApp": "Yaptığınıza göre",
    "sol.bySeries": "Arkasındaki seriye göre",
    "sol.byMarket": "Sevk edilen pazara göre",
    "fac.eyebrow": "Fabrika",
    "fac.title": "Dokuz bina, tek tolerans",
    "fac.lead":
      "Lens, gövde, kart, kablo ve koli aynı yerleşkede, aynı birimlerle üretilir. Bu yüzden ikinci sipariş, renk tartışması olmadan birinciyle eşleşir.",
    "fac.capacity": "Baştan sona kendi üretimimiz",
    "fac.certs": "Test edildi, belgelendi, patentli",
    "ab.eyebrow": "Hakkımızda",
    "ab.title": "Leon Feng, yanıt veren kişi",
    "ab.lead":
      "LEDLEON’un arkasında doğrudan ulaşabileceğiniz bir kişi var. Çizimleri kendim okur, fiyatı kendim hesaplar, WhatsApp’ta kendim yanıtlarım — çağrı merkezi yok, kayıt numarası yok.",
    "ab.how": "Bir proje nasıl yürür",
    "ab.reach": "Uzun form yok, talep numarası yok. Kendi cümlelerinizle, kendi dilinizde yazın — yanıtı ben veriyorum.",
    "ab.mail": "E-posta",
  },
  cs: {
    "sol.eyebrow": "Řešení",
    "sol.title": "Začněte tím, co stavíte",
    "sol.lead":
      "Modul se stane řešením, až když sedne do krabice, do hloubky písmene, na trh a do termínu. Vyberte svůj případ — čísla jsou na následujících stránkách.",
    "sol.byApp": "Podle toho, co stavíte",
    "sol.bySeries": "Podle série, která to nese",
    "sol.byMarket": "Podle trhu dodání",
    "fac.eyebrow": "Výroba",
    "fac.title": "Devět hal, jedna tolerance",
    "fac.lead":
      "Čočka, tělo, deska, kabel i krabice vznikají v jednom areálu a ve stejných jednotkách. Proto druhá objednávka sedí na první bez hádky o barvě.",
    "fac.capacity": "Vše vlastními silami od začátku do konce",
    "fac.certs": "Otestováno, certifikováno, patentováno",
    "ab.eyebrow": "O nás",
    "ab.title": "Leon Feng, ten, kdo odpovídá",
    "ab.lead":
      "Za LEDLEON stojí jeden člověk, kterého zastihnete přímo. Výkresy čtu sám, cenu počítám sám a na WhatsAppu odpovídám sám — žádné call centrum, žádné číslo tiketu.",
    "ab.how": "Jak projekt probíhá",
    "ab.reach": "Žádný dlouhý formulář ani číslo tiketu. Pište svými slovy, ve svém jazyce — odpovídám sám.",
    "ab.mail": "E-mail",
  },
  id: {
    "sol.eyebrow": "Solusi",
    "sol.title": "Mulai dari yang Anda bangun",
    "sol.lead":
      "Modul baru menjadi solusi ketika pas dengan kotak, kedalaman huruf, pasar, dan tenggat. Pilih kasus Anda; angkanya ada di halaman berikut.",
    "sol.byApp": "Menurut yang Anda bangun",
    "sol.bySeries": "Menurut seri yang menopangnya",
    "sol.byMarket": "Menurut pasar tujuan",
    "fac.eyebrow": "Pabrik",
    "fac.title": "Sembilan gedung, satu toleransi",
    "fac.lead":
      "Lensa, rumah, papan, kabel, dan karton dibuat di kawasan yang sama dengan satuan yang sama. Karena itu pesanan kedua cocok dengan yang pertama tanpa debat warna.",
    "fac.capacity": "Dibuat sendiri dari awal sampai akhir",
    "fac.certs": "Diuji, tersertifikasi, berpaten",
    "ab.eyebrow": "Tentang",
    "ab.title": "Leon Feng, yang menjawab",
    "ab.lead":
      "Di balik LEDLEON ada satu orang yang bisa Anda hubungi langsung. Gambar saya baca sendiri, harga saya hitung sendiri, WhatsApp saya jawab sendiri — tanpa call center, tanpa nomor tiket.",
    "ab.how": "Bagaimana proyek berjalan",
    "ab.reach": "Tanpa formulir panjang atau nomor tiket. Tulis dengan kata-kata Anda, dalam bahasa Anda — saya yang menjawab.",
    "ab.mail": "Email",
  },
  hi: {
    "sol.eyebrow": "समाधान",
    "sol.title": "जो आप बना रहे हैं, वहीं से शुरू करें",
    "sol.lead":
      "मॉड्यूल तभी समाधान बनता है जब वह बॉक्स, अक्षर की गहराई, बाज़ार और समय-सीमा में फिट बैठे। अपना केस चुनें; आंकड़े आगे के पेजों पर हैं।",
    "sol.byApp": "आप जो बनाते हैं, उसके अनुसार",
    "sol.bySeries": "पीछे की सीरीज़ के अनुसार",
    "sol.byMarket": "भेजे जाने वाले बाज़ार के अनुसार",
    "fac.eyebrow": "फैक्टरी",
    "fac.title": "नौ भवन, एक ही टॉलरेंस",
    "fac.lead":
      "लेंस, हाउसिंग, पीसीबी, तार और कार्टन एक ही परिसर में, एक ही इकाइयों में बनते हैं। इसलिए दूसरा ऑर्डर रंग की बहस के बिना पहले से मेल खाता है।",
    "fac.capacity": "शुरू से अंत तक अपना निर्माण",
    "fac.certs": "परखा, प्रमाणित, पेटेंट",
    "ab.eyebrow": "हमारे बारे में",
    "ab.title": "Leon Feng, जो जवाब देते हैं",
    "ab.lead":
      "LEDLEON के पीछे एक ही व्यक्ति है, जिससे आप सीधे जुड़ सकते हैं। ड्रॉइंग मैं खुद पढ़ता हूं, कोटेशन खुद निकालता हूं और WhatsApp पर खुद जवाब देता हूं — कोई कॉल सेंटर नहीं, कोई टिकट नंबर नहीं।",
    "ab.how": "प्रोजेक्ट कैसे चलता है",
    "ab.reach": "कोई लंबा फ़ॉर्म नहीं, कोई टिकट नंबर नहीं। अपने शब्दों में, अपनी भाषा में लिखिए — जवाब मैं खुद देता हूँ।",
    "ab.mail": "ईमेल",
  },
  ms: {
    "sol.eyebrow": "Penyelesaian",
    "sol.title": "Mulakan dengan apa yang anda bina",
    "sol.lead":
      "Modul hanya menjadi penyelesaian apabila ia padan dengan kotak, kedalaman huruf, pasaran dan tarikh. Pilih kes anda; angkanya ada di halaman seterusnya.",
    "sol.byApp": "Mengikut apa yang anda bina",
    "sol.bySeries": "Mengikut siri yang menyokongnya",
    "sol.byMarket": "Mengikut pasaran penghantaran",
    "fac.eyebrow": "Kilang",
    "fac.title": "Sembilan bangunan, satu toleransi",
    "fac.lead":
      "Kanta, selongsong, papan, wayar dan kotak dibuat di kawasan yang sama dengan unit yang sama. Sebab itu pesanan kedua sepadan dengan yang pertama tanpa bertikam lidah soal warna.",
    "fac.capacity": "Dibuat sendiri dari awal hingga akhir",
    "fac.certs": "Diuji, diperakui, dipaten",
    "ab.eyebrow": "Tentang kami",
    "ab.title": "Leon Feng, yang menjawab",
    "ab.lead":
      "Di sebalik LEDLEON ada seorang yang boleh anda hubungi terus. Saya baca lukisan sendiri, kira sebut harga sendiri dan jawab WhatsApp sendiri — tiada pusat panggilan, tiada nombor tiket.",
    "ab.how": "Bagaimana projek berjalan",
    "ab.reach": "Tiada borang panjang atau nombor tiket. Tulis dengan kata-kata anda, dalam bahasa anda — saya sendiri yang membalas.",
    "ab.mail": "E-mel",
  },
  ro: {
    "sol.eyebrow": "Soluții",
    "sol.title": "Începe de la ce construiești",
    "sol.lead":
      "Un modul devine soluție doar când se potrivește în casetă, în adâncimea literei, în piață și în termen. Alege-ți cazul; cifrele sunt pe paginile următoare.",
    "sol.byApp": "După ce construiești",
    "sol.bySeries": "După seria care îl susține",
    "sol.byMarket": "După piața de livrare",
    "fac.eyebrow": "Fabrica",
    "fac.title": "Nouă clădiri, o singură toleranță",
    "fac.lead":
      "Lentila, carcasa, placa, cablul și cutia se fac în același perimetru, în aceleași unități. De aceea a doua comandă se potrivește cu prima fără discuții despre culoare.",
    "fac.capacity": "Fabricat integral în casă",
    "fac.certs": "Testat, certificat, patentat",
    "ab.eyebrow": "Despre",
    "ab.title": "Leon Feng, cel care răspunde",
    "ab.lead":
      "În spatele LEDLEON este o persoană pe care o contactezi direct. Citesc desenele, calculez oferta și răspund eu pe WhatsApp — fără call center, fără număr de tichet.",
    "ab.how": "Cum merge un proiect",
    "ab.reach": "Fără formulare lungi, fără număr de tichet. Scrieți în cuvintele dumneavoastră, în limba dumneavoastră — răspund eu.",
    "ab.mail": "E-mail",
  },
  he: {
    "sol.eyebrow": "פתרונות",
    "sol.title": "מתחילים ממה שאתם בונים",
    "sol.lead":
      "מודול הופך לפתרון רק כשהוא מתאים לקופסה, לעומק האות, לשוק ולמועד. בחרו את המקרה שלכם — המספרים בעמודים הבאים.",
    "sol.byApp": "לפי מה שאתם בונים",
    "sol.bySeries": "לפי הסדרה שמאחוריו",
    "sol.byMarket": "לפי שוק היעד",
    "fac.eyebrow": "המפעל",
    "fac.title": "תשעה מבנים, סבילות אחת",
    "fac.lead":
      "עדשה, בית, כרטיס, חוט וקרטון מיוצרים באותו מתחם ובאותן יחידות. לכן ההזמנה השנייה מתאימה לראשונה בלי ויכוח על צבע.",
    "fac.capacity": "מיוצר אצלנו מההתחלה ועד הסוף",
    "fac.certs": "נבדק, מוסמך, רשום בפטנט",
    "ab.eyebrow": "אודות",
    "ab.title": "Leon Feng, זה שעונה",
    "ab.lead":
      "מאחורי LEDLEON עומד אדם אחד שאפשר להגיע אליו ישירות. אני קורא את השרטוטים, מחשב את ההצעה ועונה בעצמי בוואטסאפ — בלי מוקד, בלי מספר קריאה.",
    "ab.how": "איך פרויקט מתנהל",
    "ab.reach": "בלי טופס ארוך ובלי מספר קריאה. כתבו במילים שלכם, בשפה שלכם — אני עונה בעצמי.",
    "ab.mail": "דוא״ל",
  },
  el: {
    "sol.eyebrow": "Λύσεις",
    "sol.title": "Ξεκινήστε από αυτό που κατασκευάζετε",
    "sol.lead":
      "Ένα μοντούλ γίνεται λύση μόνο όταν χωρά στο κουτί, στο βάθος του γράμματος, στην αγορά και στην προθεσμία. Διαλέξτε την περίπτωσή σας — τα νούμερα είναι στις επόμενες σελίδες.",
    "sol.byApp": "Ανά κατασκευή",
    "sol.bySeries": "Ανά σειρά που το στηρίζει",
    "sol.byMarket": "Ανά αγορά αποστολής",
    "fac.eyebrow": "Εργοστάσιο",
    "fac.title": "Εννιά κτίρια, μία ανοχή",
    "fac.lead":
      "Φακός, σώμα, πλακέτα, καλώδιο και κουτί φτιάχνονται στο ίδιο συγκρότημα, με τις ίδιες μονάδες. Γι’ αυτό η δεύτερη παραγγελία ταιριάζει με την πρώτη χωρίς συζήτηση για το χρώμα.",
    "fac.capacity": "Ιδιοκατασκευή από άκρη σε άκρη",
    "fac.certs": "Δοκιμασμένο, πιστοποιημένο, κατοχυρωμένο",
    "ab.eyebrow": "Σχετικά",
    "ab.title": "Leon Feng, αυτός που απαντά",
    "ab.lead":
      "Πίσω από τη LEDLEON υπάρχει ένας άνθρωπος που τον βρίσκετε απευθείας. Διαβάζω τα σχέδια, υπολογίζω την προσφορά και απαντώ ο ίδιος στο WhatsApp — χωρίς τηλεφωνικό κέντρο, χωρίς αριθμό αιτήματος.",
    "ab.how": "Πώς προχωρά ένα έργο",
    "ab.reach": "Χωρίς μακροσκελή φόρμα ή αριθμό αιτήματος. Γράψτε με δικά σας λόγια, στη γλώσσα σας — απαντώ ο ίδιος.",
    "ab.mail": "Email",
  },
};

export function ss(lang: Lang, key: Key): string {
  return COPY[lang]?.[key] ?? COPY.en[key];
}
