import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDict, cleanDictList, cleanDictMap } from './fill';

/** Chrome + copy for /how-to-buy/ and /certifications/. */

const DICT: Record<string, Record<Lang, string>> = {
  'buy.crumb': { en: 'How to buy', zh: '怎么买', ar: 'كيف تشتري', es: 'Cómo comprar', ru: 'Как купить', de: 'So kaufen', fr: 'Comment acheter', ja: '購入の流れ', ko: '구매 방법' },
  'buy.title': { en: 'How to buy LED modules: geometry first, quote in a day', zh: '怎么买 LED 模组——先给尺寸，一天内报价', ar: 'كيف تشتري وحدات LED — الأبعاد أولًا وعرض السعر في يوم', es: 'Comprar módulos LED: geometría primero, cotización en un día', ru: 'Как купить LED-модули: сначала геометрия, цена за день', de: 'LED-Module kaufen: erst Geometrie, Angebot in einem Tag', fr: 'Acheter des modules LED : géométrie d’abord, devis en 1 jour', ja: 'LED モジュールの買い方 — 寸法が先、見積もりは 1 日', ko: 'LED 모듈 구매 방법 — 치수 먼저, 하루 안 견적' },
  'buy.desc': { en: 'Four steps from a section drawing to a packed carton: geometry, model and count, sample, then production with photo reports. Certification and transit per market.', zh: '从一张剖面图到一个装好的纸箱，四步：给尺寸、定型号与数量、打样、生产并附照片报告。认证与运输按市场区分。', ar: 'أربع خطوات من رسم المقطع إلى كرتون مغلق: الأبعاد، ثم الطراز والعدد، ثم عيّنة، ثم الإنتاج مع تقارير مصوّرة.', es: 'Cuatro pasos del dibujo de sección a la caja embalada: geometría, modelo y cantidad, muestra y producción con informes fotográficos.', ru: 'Четыре шага от чертежа сечения до упакованного короба: геометрия, модель и количество, образец, производство с фотоотчётами.', de: 'Vier Schritte vom Schnitt bis zum gepackten Karton: Geometrie, Modell und Stückzahl, Muster, dann Produktion mit Fotoberichten.', fr: 'Quatre étapes du plan de coupe au carton emballé : géométrie, modèle et quantité, échantillon, puis production avec rapports photo.', ja: '断面図から梱包済みカートンまで 4 ステップ。寸法、型番と本数、サンプル、そして写真報告付きの生産です。', ko: '단면도에서 포장된 카톤까지 네 단계: 치수, 모델과 수량, 샘플, 사진 보고가 따르는 생산입니다.' },
  'buy.h1': { en: 'Send a section drawing, get a model and a count', zh: '给我一张剖面图，换回型号和数量', ar: 'أرسل رسم مقطع واحصل على طراز وعدد', es: 'Envíe un dibujo de sección y reciba modelo y cantidad', ru: 'Пришлите чертёж сечения — получите модель и количество', de: 'Schicken Sie einen Schnitt, Sie bekommen Modell und Stückzahl', fr: 'Envoyez un plan de coupe, recevez un modèle et une quantité', ja: '断面図を送れば、型番と本数をお返しします', ko: '단면도를 보내면 모델과 수량을 드립니다' },
  'buy.lead': { en: 'Most first emails ask for a price without a depth, and the answer has to be a guess. The four steps below are the shortest path to a number you can quote to your own client.', zh: '大多数第一封邮件只有「多少钱」，没有深度，回答只能靠猜。下面四步，是拿到一个能直接报给你客户的价格的最短路径。', ar: 'معظم الرسائل الأولى تسأل عن السعر دون عمق، والجواب لا يكون إلا تخمينًا. الخطوات الأربع أدناه أقصر طريق إلى رقم تستطيع تسعير عميلك به.', es: 'Casi todos los primeros correos piden precio sin profundidad, y la respuesta solo puede ser una suposición. Los cuatro pasos de abajo son el camino más corto a una cifra que pueda pasar a su cliente.', ru: 'В большинстве первых писем спрашивают цену без глубины, и ответ может быть только догадкой. Четыре шага ниже — кратчайший путь к цифре, которую можно назвать клиенту.', de: 'Fast jede erste Mail fragt nach dem Preis ohne Tiefe, und die Antwort kann nur geraten sein. Die vier Schritte unten sind der kürzeste Weg zu einer Zahl, die Sie weitergeben können.', fr: 'Presque tous les premiers mails demandent un prix sans profondeur, et la réponse ne peut être qu’une supposition. Les quatre étapes ci-dessous sont le chemin le plus court vers un chiffre transmissible.', ja: '最初のメールの多くは深さを書かずに価格だけを尋ねるため、答えは推測になります。下の 4 ステップが、客先に出せる数字までの最短ルートです。', ko: '첫 메일은 대개 깊이 없이 가격만 묻고, 답은 추측이 될 수밖에 없습니다. 아래 네 단계가 고객에게 제시할 숫자까지의 가장 짧은 길입니다.' },
  'buy.stepsEyebrow': { en: 'Order path', zh: '下单路径', ar: 'مسار الطلب', es: 'Ruta del pedido', ru: 'Путь заказа', de: 'Bestellweg', fr: 'Parcours de commande', ja: '発注の流れ', ko: '주문 경로' },
  'buy.stepsTitle': { en: 'From a drawing to a packed carton', zh: '从一张图纸，到一个装好的纸箱', ar: 'من الرسم إلى كرتون مغلق', es: 'Del dibujo a la caja embalada', ru: 'От чертежа до упакованного короба', de: 'Vom Schnitt zum gepackten Karton', fr: 'Du plan au carton emballé', ja: '図面から梱包済みカートンまで', ko: '도면에서 포장된 카톤까지' },
  'buy.prepEyebrow': { en: 'Have these ready', zh: '准备好这几样', ar: 'جهّز هذه', es: 'Tenga esto a mano', ru: 'Подготовьте это', de: 'Halten Sie das bereit', fr: 'Ayez ceci sous la main', ja: 'ご用意ください', ko: '준비해 주십시오' },
  'buy.docsEyebrow': { en: 'What travels with the goods', zh: '随货文件', ar: 'ما يرافق الشحنة', es: 'Lo que viaja con la mercancía', ru: 'Что идёт с грузом', de: 'Was mit der Ware reist', fr: 'Ce qui voyage avec la marchandise', ja: '貨物に同梱するもの', ko: '화물과 함께 가는 것' },
  'buy.faqEyebrow': { en: 'Before you write', zh: '写信之前', ar: 'قبل أن تكتب', es: 'Antes de escribir', ru: 'Перед письмом', de: 'Vor dem Schreiben', fr: 'Avant d’écrire', ja: '書く前に', ko: '메일 전에' },
  'buy.faqTitle': { en: 'The three questions every first email contains', zh: '第一封邮件里一定会有的三个问题', ar: 'الأسئلة الثلاثة في كل رسالة أولى', es: 'Las tres preguntas de todo primer correo', ru: 'Три вопроса, которые есть в каждом первом письме', de: 'Die drei Fragen jeder ersten Mail', fr: 'Les trois questions de tout premier mail', ja: '最初のメールに必ずある 3 つの質問', ko: '첫 메일에 반드시 있는 세 가지 질문' },
  'buy.cta': { en: 'Send the geometry', zh: '把尺寸发过来', ar: 'أرسل الأبعاد', es: 'Enviar la geometría', ru: 'Отправить геометрию', de: 'Geometrie senden', fr: 'Envoyer la géométrie', ja: '寸法を送る', ko: '치수 보내기' },
  'cert.crumb': { en: 'Certifications', zh: '认证', ar: 'الشهادات', es: 'Certificaciones', ru: 'Сертификаты', de: 'Zertifikate', fr: 'Certifications', ja: '認証', ko: '인증' },
  'cert.title': { en: 'Certifications — what we hold, and what we send with the goods', zh: '认证——我们持有什么，随货发什么', ar: 'الشهادات — ما نحمله وما نرسله مع الشحنة', es: 'Certificaciones: qué tenemos y qué enviamos con la mercancía', ru: 'Сертификаты: что у нас есть и что идёт с грузом', de: 'Zertifikate: was wir haben und was mit der Ware kommt', fr: 'Certifications : ce que nous détenons et ce que nous envoyons', ja: '認証 — 保有しているもの、貨物に添えるもの', ko: '인증 — 보유한 것과 화물에 동봉하는 것' },
  'cert.desc': { en: 'CE, RoHS, UL 8750, FCC Part 15 and ISO 9001 — scope, issuer and what the file actually covers. No badge is published without a document behind it.', zh: 'CE、RoHS、UL 8750、FCC Part 15、ISO 9001——范围、发证方，以及这份文件到底覆盖什么。没有文件支撑的徽章，一个都不挂。', ar: 'CE وRoHS وUL 8750 وFCC Part 15 وISO 9001 — النطاق والجهة المُصدرة وما يغطيه الملف فعلًا. ولا شارة تُنشر بلا وثيقة خلفها.', es: 'CE, RoHS, UL 8750, FCC Part 15 e ISO 9001: alcance, emisor y qué cubre realmente el expediente. Ninguna insignia se publica sin documento detrás.', ru: 'CE, RoHS, UL 8750, FCC Part 15 и ISO 9001: область, орган выдачи и что реально покрывает файл. Ни один знак не публикуется без документа.', de: 'CE, RoHS, UL 8750, FCC Part 15 und ISO 9001 — Geltungsbereich, Aussteller und was die Akte wirklich abdeckt. Kein Zeichen ohne Dokument dahinter.', fr: 'CE, RoHS, UL 8750, FCC Part 15 et ISO 9001 : périmètre, émetteur et ce que couvre réellement le dossier. Aucun logo publié sans document derrière.', ja: 'CE、RoHS、UL 8750、FCC Part 15、ISO 9001。範囲、発行機関、そして書類が実際に何をカバーするか。裏付け書類のないバッジは掲載しません。', ko: 'CE, RoHS, UL 8750, FCC Part 15, ISO 9001. 범위와 발급 기관, 그리고 서류가 실제로 무엇을 포함하는지. 근거 서류 없는 배지는 게시하지 않습니다.' },
  'cert.h1': { en: 'What is certified, by whom, and over which models', zh: '什么被认证了、谁发的、覆盖哪些型号', ar: 'ما المعتمد، ومن أصدره، وعلى أي طرز', es: 'Qué está certificado, por quién y sobre qué modelos', ru: 'Что сертифицировано, кем и на какие модели', de: 'Was zertifiziert ist, von wem und für welche Modelle', fr: 'Ce qui est certifié, par qui et sur quels modèles', ja: '何が、誰によって、どの型番まで認証されているか', ko: '무엇이, 누구에 의해, 어느 모델까지 인증되었는가' },
  'cert.lead': { en: 'A certificate is worth nothing if it does not name your model. Ask for the file for the exact model code you are buying, and check the code on the report against the code on the invoice.', zh: '一份证书如果不写你的型号，就等于没有。要就你正在采购的那个具体型号索要文件，并把报告上的型号和发票上的型号对一遍。', ar: 'الشهادة لا قيمة لها إن لم تذكر طرازك. اطلب الملف للطراز المحدد الذي تشتريه، وقارن الرمز في التقرير بالرمز في الفاتورة.', es: 'Un certificado no vale nada si no nombra su modelo. Pida el archivo del código exacto que compra y compare el código del informe con el de la factura.', ru: 'Сертификат ничего не стоит, если в нём нет вашей модели. Просите файл на конкретный код, который покупаете, и сверяйте код в протоколе с кодом в инвойсе.', de: 'Ein Zertifikat ist wertlos, wenn Ihre Modellnummer nicht darin steht. Fragen Sie die Akte für den genauen Code an und vergleichen Sie Code im Bericht mit Code auf der Rechnung.', fr: 'Un certificat ne vaut rien s’il ne nomme pas votre modèle. Demandez le dossier du code exact acheté et comparez le code du rapport à celui de la facture.', ja: '型番が書かれていない証明書には意味がありません。購入する型番そのものの書類を求め、報告書の型番と送り状の型番を照合してください。', ko: '모델명이 없는 인증서는 의미가 없습니다. 구매하는 정확한 모델 코드의 서류를 요청하고, 성적서의 코드와 송장의 코드를 대조하십시오.' },
  'cert.note': { en: 'Certificate numbers and the covered model list are supplied with the quotation, because the number only means something next to a model code. Nothing on this site is presented as a badge without a document behind it.', zh: '证书编号与覆盖型号清单随报价一起给——编号只有和型号放在一起才有意义。站上不挂任何没有文件支撑的徽章。', ar: 'أرقام الشهادات وقائمة الطرز المغطاة تُسلَّم مع عرض السعر، لأن الرقم لا يعني شيئًا إلا بجانب رمز طراز. ولا شارة على هذا الموقع بلا وثيقة.', es: 'Los números de certificado y la lista de modelos cubiertos se entregan con la cotización, porque el número solo significa algo junto a un código de modelo. Nada en este sitio es una insignia sin documento.', ru: 'Номера сертификатов и список покрытых моделей передаются с предложением: номер значит что-то только рядом с кодом модели. Ни один знак на сайте не стоит без документа.', de: 'Zertifikatsnummern und die Modellliste kommen mit dem Angebot, denn die Nummer bedeutet nur neben einem Modellcode etwas. Nichts auf dieser Seite ist ein Zeichen ohne Dokument.', fr: 'Les numéros de certificat et la liste des modèles couverts sont fournis avec le devis : un numéro ne signifie quelque chose qu’à côté d’un code modèle. Rien ici n’est un logo sans document.', ja: '証明書番号と対象型番リストは見積もりと一緒にお渡しします。番号は型番と並んで初めて意味を持つためです。当サイトに裏付け書類のないバッジはありません。', ko: '인증서 번호와 대상 모델 목록은 견적과 함께 드립니다. 번호는 모델 코드 옆에서만 의미가 있기 때문입니다. 본 사이트에 근거 서류 없는 배지는 없습니다.' },
  'cert.colStd': { en: 'Standard', zh: '标准', ar: 'المعيار', es: 'Norma', ru: 'Стандарт', de: 'Norm', fr: 'Norme', ja: '規格', ko: '규격' },
  'cert.colScope': { en: 'Market', zh: '市场', ar: 'السوق', es: 'Mercado', ru: 'Рынок', de: 'Markt', fr: 'Marché', ja: '市場', ko: '시장' },
  'cert.colIssuer': { en: 'Issued by', zh: '发证方', ar: 'الجهة المُصدرة', es: 'Emitido por', ru: 'Кем выдан', de: 'Ausgestellt von', fr: 'Émis par', ja: '発行機関', ko: '발급 기관' },
  'cert.colUse': { en: 'Where it is asked for', zh: '哪里会要', ar: 'أين يُطلب', es: 'Dónde se exige', ru: 'Где спрашивают', de: 'Wo danach gefragt wird', fr: 'Où on le demande', ja: 'どこで求められるか', ko: '어디서 요구되는가' },
  'cert.faqEyebrow': { en: 'Buyer questions', zh: '买家问题', ar: 'أسئلة المشترين', es: 'Preguntas de compradores', ru: 'Вопросы покупателей', de: 'Fragen von Käufern', fr: 'Questions d’acheteurs', ja: '買い手の質問', ko: '구매자 질문' },
  'cert.faqTitle': { en: 'Two questions that decide the file', zh: '决定这份文件的两个问题', ar: 'سؤالان يحددان الملف', es: 'Dos preguntas que deciden el expediente', ru: 'Два вопроса, которые решают дело', de: 'Zwei Fragen, die die Akte entscheiden', fr: 'Deux questions qui décident le dossier', ja: '書類を決める 2 つの質問', ko: '서류를 결정하는 두 가지 질문' },
};
withTW(DICT);

const RAW_BUY_STEPS: { t: Partial<Record<Lang, string>>; d: Partial<Record<Lang, string>> }[] = [
  {
    t: { en: 'Send the geometry', zh: '把尺寸发过来', ar: 'أرسل الأبعاد', es: 'Envíe la geometría', ru: 'Пришлите геометрию', de: 'Geometrie senden', fr: 'Envoyez la géométrie', ja: '寸法を送る', ko: '치수를 보내세요' },
    d: {
      en: 'Box or letter, width, height and depth, plus the face material. A photo of the section answers more than a paragraph of description.',
      zh: '灯箱还是字壳、宽高深、面板材质。一张剖面照片，比一段文字描述答得更多。',
      ar: 'صندوق أم حرف، والعرض والارتفاع والعمق، ومادة الوجه. صورة للمقطع تجيب أكثر من فقرة وصف.',
      es: 'Caja o letra, ancho, alto y profundidad, más el material de la cara. Una foto de la sección responde más que un párrafo.',
      ru: 'Короб или буква, ширина, высота и глубина, плюс материал лица. Фото сечения отвечает больше, чем абзац описания.',
      de: 'Kasten oder Buchstabe, Breite, Höhe, Tiefe und Frontmaterial. Ein Foto des Schnitts beantwortet mehr als ein Absatz Beschreibung.',
      fr: 'Caisson ou lettre, largeur, hauteur, profondeur et matériau de face. Une photo de la coupe répond mieux qu’un paragraphe.',
      ja: '箱か文字、幅・高さ・奥行き、面板の材質。断面の写真 1 枚の方が文章より多くを答えます。',
      ko: '박스인지 글자인지, 가로·세로·깊이, 전면 재질. 단면 사진 한 장이 문단보다 많은 답을 줍니다.',
    },
  },
  {
    t: { en: 'Get a model, a pitch and a count', zh: '拿到型号、间距和数量', ar: 'احصل على طراز ومسافة وعدد', es: 'Reciba modelo, paso y cantidad', ru: 'Получите модель, шаг и количество', de: 'Modell, Abstand und Stückzahl erhalten', fr: 'Recevez modèle, pas et quantité', ja: '型番・ピッチ・本数を受け取る', ko: '모델, 피치, 수량 받기' },
    d: {
      en: 'One business day, with the series, the pitch from your depth, the module count, the driver size and a landed-cost estimate for your market.',
      zh: '一个工作日内回复：系列、按你的深度算出的间距、模组数量、电源规格，以及到岸成本估算。',
      ar: 'يوم عمل واحد، مع السلسلة والمسافة المحسوبة من عمقك وعدد الوحدات وحجم المصدر وتقدير الكلفة الواصلة لسوقك.',
      es: 'Un día hábil, con la serie, el paso calculado desde su profundidad, la cantidad, el tamaño de la fuente y un costo puesto en destino.',
      ru: 'Один рабочий день: серия, шаг от вашей глубины, количество модулей, размер блока питания и оценка стоимости до двери.',
      de: 'Ein Werktag, mit Serie, aus Ihrer Tiefe berechnetem Abstand, Stückzahl, Netzteigröße und einer Landed-Cost-Schätzung.',
      fr: 'Un jour ouvré, avec la série, le pas calculé depuis votre profondeur, la quantité, la taille d’alimentation et une estimation rendu.',
      ja: '1 営業日で、シリーズ、深さから算出したピッチ、本数、電源容量、現地着コスト概算をお返しします。',
      ko: '영업일 하루 안에 시리즈, 깊이에서 계산한 피치, 모듈 수, 전원 용량, 도착 원가 추정을 드립니다.',
    },
  },
  {
    t: { en: 'Light a face before the run', zh: '量产前先点亮一面', ar: 'أضئ وجهًا قبل الإنتاج', es: 'Ilumine una cara antes de producir', ru: 'Осветите лицо до серии', de: 'Eine Fläche vor der Serie beleuchten', fr: 'Éclairez une face avant la série', ja: '量産前に 1 面を点灯', ko: '양산 전에 한 면을 켜 보기' },
    d: {
      en: 'One carton at cost plus freight, so the spacing and the colour can be judged on real acrylic rather than on a colour chart.',
      zh: '一箱按成本加快递费，让你在真实的亚克力上看间距和颜色，而不是看色卡。',
      ar: 'كرتون واحد بالتكلفة مع الشحن، لتحكم على المسافة واللون على أكريليك حقيقي لا على بطاقة ألوان.',
      es: 'Una caja a costo más flete, para juzgar paso y color sobre acrílico real y no sobre una carta de color.',
      ru: 'Один короб по себестоимости плюс доставка — чтобы оценить шаг и цвет на реальном акриле, а не по вееру.',
      de: 'Ein Karton zum Selbstkostenpreis plus Fracht, damit Abstand und Farbe auf echtem Acryl beurteilt werden, nicht auf einer Farbkarte.',
      fr: 'Un carton au prix coûtant plus fret, pour juger pas et couleur sur de l’acrylique réel, pas sur un nuancier.',
      ja: '実費＋運賃で 1 カートン。色見本ではなく実際のアクリルで、ピッチと色を判断できます。',
      ko: '실비에 운임을 더한 한 카톤. 색견본이 아니라 실제 아크릴에서 간격과 색을 판단할 수 있습니다.',
    },
  },
  {
    t: { en: 'Production with photo reports', zh: '生产并附照片报告', ar: 'الإنتاج مع تقارير مصوّرة', es: 'Producción con informes fotográficos', ru: 'Производство с фотоотчётами', de: 'Produktion mit Fotoberichten', fr: 'Production avec rapports photo', ja: '写真報告付きの生産', ko: '사진 보고가 따르는 생산' },
    d: {
      en: 'Photos at start, at 70% and packed; then booking on the lane your market page describes. Sea transit is quoted per port, not as one global number.',
      zh: '开工、70%、装箱三个节点拍照；然后按你所在市场那条航线订舱。海运时间按港口报，不给一个全球通用数字。',
      ar: 'صور عند البدء وعند 70% وعند التعبئة؛ ثم حجز على الخط الذي تصفه صفحة سوقك. زمن البحر يُسعَّر لكل ميناء لا برقم عالمي واحد.',
      es: 'Fotos al inicio, al 70% y embalado; luego reserva en la ruta que describe su página de mercado. El tránsito se cotiza por puerto, no como una cifra global.',
      ru: 'Фото в начале, на 70% и после упаковки; затем букинг по линии, описанной на странице вашего рынка. Срок даётся по порту, а не одной цифрой для всех.',
      de: 'Fotos zu Beginn, bei 70% und verpackt; dann Buchung auf der Route Ihrer Marktseite. Die Laufzeit gilt je Hafen, nicht als eine globale Zahl.',
      fr: 'Photos au démarrage, à 70% et emballé ; puis réservation sur la ligne décrite par votre page marché. Le transit est chiffré par port, pas en une valeur globale.',
      ja: '着手時・70%・梱包時に写真を送り、その後は市場ページに書かれた航路で手配します。海上日数は港ごとに出し、世界共通の数字は出しません。',
      ko: '착수, 70%, 포장 시점에 사진을 보내고, 이후 시장 페이지에 적힌 항로로 부킹합니다. 해상 기간은 항구별로 제시하며 전 세계 공통 수치는 쓰지 않습니다.',
    },
  },
];
withTW(RAW_BUY_STEPS);

const RAW_BUY_PREP: Partial<Record<Lang, string[]>> = {
  en: ['The application — light box, channel letter or strip run — and the face material.', 'The market, because the certification and the plug decide the model.', 'Quantity per model, and the date the sign has to be up.'],
  zh: ['用途——灯箱、字壳还是灯带——以及面板材质。', '目标市场，因为认证和插头决定型号。', '每个型号的数量，以及招牌必须挂上去的日期。'],
  ar: ['التطبيق — صندوق إضاءة أو حرف بارز أو شريط — ومادة الوجه.', 'السوق، لأن الشهادة والقابس يحددان الطراز.', 'الكمية لكل طراز، والتاريخ الذي يجب أن تُركَّب فيه اللافتة.'],
  es: ['La aplicación —caja de luz, letra de canal o tira— y el material de la cara.', 'El mercado, porque la certificación y el enchufe deciden el modelo.', 'La cantidad por modelo y la fecha en que el rótulo debe estar puesto.'],
  ru: ['Применение — короб, объёмная буква или лента — и материал лица.', 'Рынок: сертификация и вилка определяют модель.', 'Количество по каждой модели и дата, к которой вывеска должна висеть.'],
  de: ['Die Anwendung — Lichtkasten, Volumenbuchstabe oder Band — und das Frontmaterial.', 'Der Markt, weil Zertifizierung und Stecker das Modell bestimmen.', 'Stückzahl je Modell und der Termin, an dem das Schild hängen muss.'],
  fr: ['L’application — caisson, lettre boîte ou ruban — et le matériau de face.', 'Le marché, car la certification et la prise décident du modèle.', 'La quantité par modèle et la date à laquelle l’enseigne doit être posée.'],
  ja: ['用途（ライトボックス、チャンネルレター、テープ）と面板の材質。', '市場。認証とプラグで型番が決まるためです。', '型番ごとの数量と、サインを掲げる期限。'],
  ko: ['용도(라이트박스, 채널레터, 스트립)와 전면 재질.', '시장. 인증과 플러그가 모델을 정하기 때문입니다.', '모델별 수량과 사인이 걸려야 하는 날짜.'],
};
withTW(RAW_BUY_PREP);

const RAW_BUY_DOCS: Partial<Record<Lang, string[]>> = {
  en: ['Datasheet with power, flux, beam, IP and L70 for the exact model code.', 'Test reports for the standards your market asks for — CE, UL, RCM, ECAS.', 'Packing list with modules per carton and the string length.'],
  zh: ['针对具体型号的数据表：功率、光通量、光束角、防护等级、L70。', '你所在市场要的标准的检测报告——CE、UL、RCM、ECAS。', '装箱单：每箱模组数、灯串长度。'],
  ar: ['صحيفة بيانات للطراز المحدد: القدرة والتدفق وزاوية الشعاع وIP وL70.', 'تقارير اختبار للمعايير التي يطلبها سوقك — CE وUL وRCM وECAS.', 'قائمة تعبئة بعدد الوحدات في الكرتون وطول السلسلة.'],
  es: ['Ficha técnica del código exacto: potencia, flujo, haz, IP y L70.', 'Informes de ensayo de las normas que exige su mercado: CE, UL, RCM, ECAS.', 'Lista de empaque con módulos por caja y longitud de la cadena.'],
  ru: ['Техлист на конкретный код: мощность, поток, угол, IP и L70.', 'Протоколы испытаний по стандартам вашего рынка — CE, UL, RCM, ECAS.', 'Упаковочный лист: модулей в коробе и длина цепочки.'],
  de: ['Datenblatt zum genauen Modellcode: Leistung, Lichtstrom, Winkel, IP, L70.', 'Prüfberichte für die Normen Ihres Marktes — CE, UL, RCM, ECAS.', 'Packliste mit Modulen je Karton und Stranglänge.'],
  fr: ['Fiche technique du code exact : puissance, flux, faisceau, IP, L70.', 'Rapports d’essai pour les normes de votre marché — CE, UL, RCM, ECAS.', 'Liste de colisage avec modules par carton et longueur de chaîne.'],
  ja: ['該当型番のデータシート（電力・光束・配光角・IP・L70）。', '市場が求める規格の試験報告書 — CE、UL、RCM、ECAS。', '梱包明細（カートンあたり本数と列の長さ）。'],
  ko: ['해당 모델 코드의 데이터시트(전력, 광속, 빔, IP, L70).', '시장이 요구하는 규격의 시험 성적서 — CE, UL, RCM, ECAS.', '포장 명세(카톤당 모듈 수와 스트링 길이).'],
};
withTW(RAW_BUY_DOCS);

const RAW_CERT_SCOPE: Record<string, Partial<Record<Lang, string>>> = {
  eea: { en: 'European Economic Area', zh: '欧洲经济区', ar: 'المنطقة الاقتصادية الأوروبية', es: 'Espacio Económico Europeo', ru: 'ЕЭЗ', de: 'EWR', fr: 'EEE', ja: '欧州経済領域', ko: '유럽경제지역' },
  usca: { en: 'United States / Canada', zh: '美国 / 加拿大', ar: 'الولايات المتحدة وكندا', es: 'EE. UU. / Canadá', ru: 'США / Канада', de: 'USA / Kanada', fr: 'États-Unis / Canada', ja: '米国・カナダ', ko: '미국·캐나다' },
  us: { en: 'United States', zh: '美国', ar: 'الولايات المتحدة', es: 'EE. UU.', ru: 'США', de: 'USA', fr: 'États-Unis', ja: '米国', ko: '미국' },
  qms: { en: 'Every market — quality system', zh: '全部市场——质量体系', ar: 'كل الأسواق — نظام جودة', es: 'Todos los mercados — sistema de calidad', ru: 'Все рынки — система качества', de: 'Alle Märkte — Qualitätssystem', fr: 'Tous les marchés — système qualité', ja: 'すべての市場 — 品質システム', ko: '모든 시장 — 품질 시스템' },
};
withTW(RAW_CERT_SCOPE);

const RAW_CERT_ISSUER: Record<string, Partial<Record<Lang, string>>> = {
  nb: { en: 'Notified body', zh: '公告机构', ar: 'جهة مُبلغة', es: 'Organismo notificado', ru: 'Нотифицированный орган', de: 'Benannte Stelle', fr: 'Organisme notifié', ja: '適合性評価機関', ko: '공인 인증기관' },
  lab: { en: 'Test laboratory', zh: '检测实验室', ar: 'مختبر اختبار', es: 'Laboratorio de ensayo', ru: 'Испытательная лаборатория', de: 'Prüflabor', fr: 'Laboratoire d’essai', ja: '試験機関', ko: '시험기관' },
  ul: { en: 'UL Solutions', zh: 'UL Solutions', ar: 'UL Solutions', es: 'UL Solutions', ru: 'UL Solutions', de: 'UL Solutions', fr: 'UL Solutions', ja: 'UL Solutions', ko: 'UL Solutions' },
  cb: { en: 'Certification body', zh: '认证机构', ar: 'جهة اعتماد', es: 'Organismo de certificación', ru: 'Орган по сертификации', de: 'Zertifizierungsstelle', fr: 'Organisme de certification', ja: '認証機関', ko: '인증기관' },
};
withTW(RAW_CERT_ISSUER);

const RAW_CERT_USE: Record<string, Partial<Record<Lang, string>>> = {
  ce: { en: 'Germany, and every EU buyer’s compliance file', zh: '德国，以及每个欧盟买家的合规档案', ar: 'ألمانيا وملف المطابقة لكل مشترٍ في الاتحاد الأوروبي', es: 'Alemania y el expediente de cada comprador de la UE', ru: 'Германия и дело каждого покупателя из ЕС', de: 'Deutschland und jede EU-Compliance-Akte', fr: 'Allemagne et tout dossier de conformité UE', ja: 'ドイツ、および EU バイヤーの適合ファイル', ko: '독일과 모든 EU 구매자의 적합성 파일' },
  rohs: { en: 'Any EU import declaration', zh: '任何欧盟进口申报', ar: 'أي بيان استيراد في الاتحاد الأوروبي', es: 'Cualquier declaración de importación en la UE', ru: 'Любая декларация при ввозе в ЕС', de: 'Jede EU-Einfuhranmeldung', fr: 'Toute déclaration d’import UE', ja: 'EU 輸入申告全般', ko: '모든 EU 수입 신고' },
  ul: { en: 'US and Canadian permits; cUL needed in Canada', zh: '美国与加拿大的许可；加拿大要 cUL', ar: 'تصاريح الولايات المتحدة وكندا؛ وكندا تحتاج cUL', es: 'Permisos de EE. UU. y Canadá; Canadá exige cUL', ru: 'Разрешения США и Канады; в Канаде нужен cUL', de: 'US- und kanadische Genehmigungen; Kanada braucht cUL', fr: 'Permis US et canadiens ; le Canada exige cUL', ja: '米国・カナダの許可。カナダは cUL が必要', ko: '미국·캐나다 허가. 캐나다는 cUL 필요' },
  fcc: { en: 'US drivers and controllers', zh: '美国的电源与控制器', ar: 'المصادر ووحدات التحكم في الولايات المتحدة', es: 'Fuentes y controladores en EE. UU.', ru: 'Блоки и контроллеры для США', de: 'Netzteile und Controller in den USA', fr: 'Alimentations et contrôleurs aux États-Unis', ja: '米国の電源・コントローラ', ko: '미국 전원과 컨트롤러' },
  iso9001: { en: 'Supplier audits and tenders', zh: '供应商审核与投标', ar: 'تدقيق الموردين والمناقصات', es: 'Auditorías de proveedor y licitaciones', ru: 'Аудиты поставщиков и тендеры', de: 'Lieferantenaudits und Ausschreibungen', fr: 'Audits fournisseurs et appels d’offres', ja: 'サプライヤー監査・入札', ko: '공급사 심사와 입찰' },
};
withTW(RAW_CERT_USE);
/* RO_WAVE_CERTTBL */
RAW_CERT_SCOPE.eea.ro = "Spațiul Economic European";
RAW_CERT_SCOPE.usca.ro = "Statele Unite / Canada";
RAW_CERT_SCOPE.us.ro = "Statele Unite";
RAW_CERT_SCOPE.qms.ro = "Toate piețele — sistem de calitate";
RAW_CERT_ISSUER.nb.ro = "Organism notificat";
RAW_CERT_ISSUER.lab.ro = "Laborator de încercări";
RAW_CERT_ISSUER.ul.ro = "UL Solutions";
RAW_CERT_ISSUER.cb.ro = "Organism de certificare";
RAW_CERT_USE.ce.ro = "Germania și dosarul de conformitate al fiecărui cumpărător din UE";
RAW_CERT_USE.rohs.ro = "Orice declarație de import în UE";
RAW_CERT_USE.ul.ro = "Autorizații din SUA și Canada; în Canada se cere cUL";
RAW_CERT_USE.fcc.ro = "Surse și controllere pentru SUA";
RAW_CERT_USE.iso9001.ro = "Audituri de furnizor și licitații";

const RAW_BUY_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'What is the minimum order?', zh: '起订量多少？', ar: 'ما الحد الأدنى للطلب؟', es: '¿Cuál es el pedido mínimo?', ru: 'Каков минимальный заказ?', de: 'Wie hoch ist die Mindestbestellmenge?', fr: 'Quel est le minimum de commande ?', ja: '最小ロットは？', ko: '최소 주문량은?' },
    a: { en: 'One carton for a sample. Production quantities are quoted per model and per market, and the number sits in the quotation next to the model code — not on this page, where it would be wrong for half the buyers reading it.', zh: '打样一箱起。量产数量按型号、按市场报，数字写在报价单上、和型号并排——不写在这页，因为写死之后对一半的读者都是错的。', ar: 'كرتون واحد للعيّنة. أما كميات الإنتاج فتُسعَّر لكل طراز وسوق، ويظهر الرقم في عرض السعر بجانب رمز الطراز، لا على هذه الصفحة حيث سيكون خاطئًا لنصف القرّاء.', es: 'Una caja para muestra. Las cantidades de producción se cotizan por modelo y mercado, y la cifra va en la cotización junto al código, no aquí, donde sería errónea para la mitad de los lectores.', ru: 'Один короб на образец. Серийные количества считаются по модели и рынку, и цифра стоит в предложении рядом с кодом, а не здесь, где она была бы неверна для половины читателей.', de: 'Ein Karton als Muster. Serienmengen werden je Modell und Markt kalkuliert, die Zahl steht im Angebot neben dem Modellcode — nicht hier, wo sie für die Hälfte der Leser falsch wäre.', fr: 'Un carton pour un échantillon. Les quantités de série sont chiffrées par modèle et par marché, et le chiffre figure dans le devis à côté du code — pas ici, où il serait faux pour la moitié des lecteurs.', ja: 'サンプルは 1 カートンから。量産数量は型番・市場ごとに見積もり、数字は型番の隣に記載します。このページに書くと読む人の半分には誤った数字になるためです。', ko: '샘플은 한 카톤부터입니다. 양산 수량은 모델과 시장별로 견적하며, 숫자는 모델 코드 옆에 표기합니다. 이 페이지에 적으면 절반의 독자에게 틀린 값이 되기 때문입니다.' },
  },
  {
    q: { en: 'How long from order to shipment?', zh: '下单到出货要多久？', ar: 'كم من الطلب إلى الشحن؟', es: '¿Cuánto del pedido al embarque?', ru: 'Сколько от заказа до отгрузки?', de: 'Wie lange von Bestellung bis Versand?', fr: 'Combien de temps de la commande à l’expédition ?', ja: '受注から出荷までは？', ko: '주문에서 출하까지?' },
    a: { en: 'Stock models leave in seven to ten days; a custom CCT, a private label or a dedicated carton adds fifteen to twenty days to the run. Sea transit is on the market page for your country.', zh: '常备型号 7 到 10 天出货；定制色温、贴牌或专属包装，生产期再加 15 到 20 天。海运时间看你那个国家的市场页。', ar: 'الطرز المتوفرة تُشحن في سبعة إلى عشرة أيام؛ وتخصيص حرارة اللون أو العلامة أو الكرتون يضيف من 15 إلى 20 يومًا للإنتاج. زمن البحر على صفحة سوقك.', es: 'Los modelos en stock salen en siete a diez días; una CCT a medida, marca propia o caja dedicada añaden quince a veinte días. El tránsito marítimo está en la página de su mercado.', ru: 'Складские модели уходят за 7–10 дней; своя CCT, марка или короб добавляют 15–20 дней к производству. Морской срок — на странице вашего рынка.', de: 'Lagerware geht in sieben bis zehn Tagen raus; eigene CCT, Private Label oder eigener Karton kosten 15 bis 20 Tage mehr. Die Seelaufzeit steht auf Ihrer Marktseite.', fr: 'Les modèles en stock partent en sept à dix jours ; une CCT sur mesure, une marque propre ou un carton dédié ajoutent quinze à vingt jours. Le transit maritime est sur votre page marché.', ja: '在庫型番は 7〜10 日で出荷。CCT 特注・PB・専用カートンは生産に 15〜20 日追加されます。海上日数は各国の市場ページに記載しています。', ko: '재고 모델은 7~10일 내 출하하며, CCT 맞춤·자체 브랜드·전용 카톤은 생산에 15~20일이 더해집니다. 해상 기간은 해당 국가 시장 페이지에 있습니다.' },
  },
  {
    q: { en: 'Can I use my own forwarder?', zh: '可以用我自己的货代吗？', ar: 'هل أستطيع استخدام وكيل شحن خاص بي؟', es: '¿Puedo usar mi propio transitario?', ru: 'Можно со своим экспедитором?', de: 'Kann ich meinen eigenen Spediteur nutzen?', fr: 'Puis-je utiliser mon propre transitaire ?', ja: '自分の乙仲は使えますか？', ko: '자체 포워더를 쓸 수 있나요?' },
    a: { en: 'Yes — FOB Shenzhen is the default quote, and DDP is available through a forwarder if you would rather have one number. Tell us before the booking, not after.', zh: '可以。默认报 FOB 深圳；想要一个到岸总价，也可以走货代做 DDP。订舱前说，不要等订完再说。', ar: 'نعم — عرض السعر الافتراضي FOB شنشن، وDDP متاح عبر وكيل شحن إن فضّلت رقمًا واحدًا. أخبرنا قبل الحجز لا بعده.', es: 'Sí: la cotización por defecto es FOB Shenzhen, y hay DDP a través de un transitario si prefiere una sola cifra. Díganoslo antes de reservar, no después.', ru: 'Да — по умолчанию FOB Шэньчжэнь; DDP возможен через экспедитора, если нужна одна цифра. Скажите до букинга, а не после.', de: 'Ja — Standard ist FOB Shenzhen, DDP ist über einen Spediteur möglich, wenn Sie eine Zahl bevorzugen. Sagen Sie es vor der Buchung, nicht danach.', fr: 'Oui : le devis par défaut est FOB Shenzhen, et le DDP est possible via un transitaire si vous préférez un seul chiffre. Dites-le avant la réservation, pas après.', ja: '可能です。標準は FOB 深セン、1 つの数字がよければ乙仲経由で DDP もできます。予約の前にご指示ください。', ko: '가능합니다. 기본은 FOB 선전이며, 하나의 숫자를 원하시면 포워더를 통해 DDP도 가능합니다. 부킹 전에 알려 주십시오.' },
  },
];
withTW(RAW_BUY_FAQ);

const RAW_CERT_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'Can I see the certificate before ordering?', zh: '下单前能看到证书吗？', ar: 'هل أرى الشهادة قبل الطلب؟', es: '¿Puedo ver el certificado antes de pedir?', ru: 'Можно увидеть сертификат до заказа?', de: 'Kann ich das Zertifikat vor der Bestellung sehen?', fr: 'Puis-je voir le certificat avant de commander ?', ja: '発注前に証明書を見られますか？', ko: '주문 전에 인증서를 볼 수 있나요?' },
    a: { en: 'Yes. Ask for the file for the model code you are considering, and check that the code on the report matches the code on the invoice — that check is the whole point of asking.', zh: '可以。就你正在考虑的那个型号索要文件，然后把报告上的型号和发票上的型号对一遍——这一步才是「要看证书」的真正意义。', ar: 'نعم. اطلب الملف لرمز الطراز الذي تفكر فيه، وقارن الرمز في التقرير بالرمز في الفاتورة — فهذا التحقق هو كل الهدف من الطلب.', es: 'Sí. Pida el archivo del código que está considerando y compruebe que el código del informe coincide con el de la factura: esa comprobación es el sentido de pedirlo.', ru: 'Да. Просите файл на рассматриваемый код и сверьте код в протоколе с кодом в инвойсе — в этой сверке весь смысл запроса.', de: 'Ja. Fragen Sie die Akte für den infrage kommenden Code an und prüfen Sie, ob der Code im Bericht mit dem auf der Rechnung übereinstimmt — genau das ist der Sinn der Frage.', fr: 'Oui. Demandez le dossier du code envisagé et vérifiez que le code du rapport correspond à celui de la facture : c’est tout l’intérêt de la demande.', ja: '可能です。検討中の型番の書類を求め、報告書の型番と送り状の型番が一致するか確認してください。そこが「見せてもらう」意味です。', ko: '가능합니다. 검토 중인 모델 코드의 서류를 요청하고, 성적서의 코드가 송장의 코드와 일치하는지 확인하십시오. 그것이 요청의 목적입니다.' },
  },
  {
    q: { en: 'Does a CE declaration cover UL?', zh: 'CE 声明能覆盖 UL 吗？', ar: 'هل يغطي إقرار CE شهادة UL؟', es: '¿Una declaración CE cubre UL?', ru: 'Покрывает ли декларация CE сертификат UL?', de: 'Deckt eine CE-Erklärung UL ab?', fr: 'Une déclaration CE couvre-t-elle l’UL ?', ja: 'CE 宣言は UL をカバーしますか？', ko: 'CE 선언이 UL을 포함하나요?' },
    a: { en: 'No. Each market runs its own scheme: a CE declaration says nothing about UL 8750, and a UL file says nothing about EN 62031. A supplier who answers “yes” to this is telling you which documents they do not have.', zh: '不能。每个市场各有一套：CE 声明对 UL 8750 一个字都不算，UL 文件对 EN 62031 也一样。谁答「能覆盖」，等于告诉你他缺哪份文件。', ar: 'لا. كل سوق له نظامه: إقرار CE لا يقول شيئًا عن UL 8750، وملف UL لا يقول شيئًا عن EN 62031. ومن يجيب بـ«نعم» يخبرك أي وثيقة تنقصه.', es: 'No. Cada mercado tiene su esquema: una declaración CE no dice nada sobre UL 8750, y un expediente UL nada sobre EN 62031. Quien responda «sí» le está diciendo qué documento le falta.', ru: 'Нет. У каждого рынка своя схема: декларация CE ничего не говорит об UL 8750, а файл UL — об EN 62031. Кто ответит «да», скажет вам, какого документа у него нет.', de: 'Nein. Jeder Markt hat sein eigenes System: eine CE-Erklärung sagt nichts über UL 8750, eine UL-Akte nichts über EN 62031. Wer hier „ja“ sagt, verrät, welches Dokument fehlt.', fr: 'Non. Chaque marché a son schéma : une déclaration CE ne dit rien de l’UL 8750, et un dossier UL rien de l’EN 62031. Celui qui répond « oui » vous indique le document qui lui manque.', ja: 'いいえ。市場ごとに制度が別です。CE 宣言は UL 8750 について何も語らず、UL ファイルは EN 62031 について何も語りません。「はい」と答える相手は、持っていない書類を告白しているのです。', ko: '아니요. 시장마다 제도가 다릅니다. CE 선언은 UL 8750에 대해 아무 말도 하지 않고, UL 파일은 EN 62031에 대해 아무 말도 하지 않습니다. "가능하다"고 답하는 공급사는 없는 서류를 말하는 것입니다.' },
  },
];
withTW(RAW_CERT_FAQ);

export function cm(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}


/* Portuguese (pt-BR). */
const PT_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Como comprar',
  'buy.title': 'Comprar módulos LED: geometria primeiro, orçamento em 1 dia',
  'buy.desc': 'Quatro passos de um desenho de seção ao cartão embalado: geometria, modelo e quantidade, amostra e produção com relatório fotográfico. Certificação e trânsito conforme o mercado.',
  'buy.h1': 'Envie um desenho de seção, receba o modelo e a quantidade',
  'buy.lead': 'Quase todo primeiro e-mail pede preço sem profundidade, e a resposta só pode ser um palpite. Os quatro passos abaixo são o caminho mais curto até um número que você possa repassar ao seu cliente.',
  'buy.stepsEyebrow': 'Caminho do pedido',
  'buy.stepsTitle': 'Do desenho ao cartão embalado',
  'buy.prepEyebrow': 'Tenha isto à mão',
  'buy.docsEyebrow': 'O que viaja com a carga',
  'buy.faqEyebrow': 'Antes de escrever',
  'buy.faqTitle': 'As três perguntas de todo primeiro e-mail',
  'buy.cta': 'Enviar a geometria',
  'cert.crumb': 'Certificações',
  'cert.title': 'Certificações — o que temos e o que enviamos com a carga',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 e ISO 9001: escopo, emissor e o que o documento realmente cobre. Nenhum selo é publicado sem documento por trás.',
  'cert.h1': 'O que está certificado, por quem e até quais modelos',
  'cert.lead': 'Um certificado não vale nada se não cita o seu modelo. Peça o documento do código exato que está comprando e confira o código do relatório contra o da fatura.',
  'cert.note': 'Números de certificado e a lista de modelos cobertos vão com o orçamento, porque o número só significa algo ao lado de um código de modelo. Nada neste site é apresentado como selo sem documento por trás.',
  'cert.colStd': 'Norma',
  'cert.colScope': 'Mercado',
  'cert.colIssuer': 'Emitido por',
  'cert.colUse': 'Onde é exigido',
  'cert.faqEyebrow': 'Perguntas de compradores',
  'cert.faqTitle': 'Duas perguntas que decidem o dossiê',
};
withTW(PT_COMMERCE);
for (const key of Object.keys(PT_COMMERCE)) DICT[key].pt = PT_COMMERCE[key];
RAW_BUY_STEPS[0].t.pt = 'Envie a geometria';
RAW_BUY_STEPS[0].d.pt = 'Caixa ou letra, largura, altura e profundidade, mais o material da face. Uma foto da seção responde mais que um parágrafo de descrição.';
RAW_BUY_STEPS[1].t.pt = 'Receba modelo, passo e quantidade';
RAW_BUY_STEPS[1].d.pt = 'Em um dia útil: a série, o passo calculado a partir da sua profundidade, a quantidade de módulos, o porte da fonte e uma estimativa de custo posto para o seu mercado.';
RAW_BUY_STEPS[2].t.pt = 'Acenda uma face antes da série';
RAW_BUY_STEPS[2].d.pt = 'Um cartão pelo custo mais frete, para julgar passo e cor em acrílico real, e não em leque de cores.';
RAW_BUY_STEPS[3].t.pt = 'Produção com relatório fotográfico';
RAW_BUY_STEPS[3].d.pt = 'Fotos no início, em 70% e na embalagem; depois o booking na rota que a página do seu mercado descreve. O trânsito marítimo é cotado por porto, não como um número global.';
RAW_BUY_PREP.pt = ['A aplicação — caixa de luz, letra caixa ou fita — e o material da face.', 'O mercado, porque a certificação e o plugue decidem o modelo.', 'A quantidade por modelo e a data em que o letreiro precisa estar na rua.'];
RAW_BUY_DOCS.pt = ['Ficha técnica com potência, fluxo, feixe, IP e L70 do código exato.', 'Relatórios de ensaio das normas que o seu mercado exige — CE, UL, RCM, ECAS.', 'Packing list com módulos por cartão e comprimento do trecho.'];
RAW_CERT_SCOPE['eea'].pt = 'Espaço Econômico Europeu';
RAW_CERT_SCOPE['usca'].pt = 'Estados Unidos / Canadá';
RAW_CERT_SCOPE['us'].pt = 'Estados Unidos';
RAW_CERT_SCOPE['qms'].pt = 'Todos os mercados — sistema de qualidade';
RAW_CERT_ISSUER['nb'].pt = 'Organismo notificado';
RAW_CERT_ISSUER['lab'].pt = 'Laboratório de ensaio';
RAW_CERT_ISSUER['ul'].pt = 'UL Solutions';
RAW_CERT_ISSUER['cb'].pt = 'Organismo de certificação';
RAW_CERT_USE['ce'].pt = 'Alemanha e o dossiê de conformidade de todo comprador da UE';
RAW_CERT_USE['rohs'].pt = 'Qualquer declaração de importação na UE';
RAW_CERT_USE['ul'].pt = 'Licenças nos EUA e no Canadá; o Canadá exige cUL';
RAW_CERT_USE['fcc'].pt = 'Fontes e controladores nos EUA';
RAW_CERT_USE['iso9001'].pt = 'Auditorias de fornecedor e licitações';
RAW_BUY_FAQ[0].q.pt = 'Qual é o pedido mínimo?';
RAW_BUY_FAQ[0].a.pt = 'Um cartão para amostra. Quantidades de produção são cotadas por modelo e por mercado, e o número fica no orçamento ao lado do código — não nesta página, onde estaria errado para metade de quem lê.';
RAW_BUY_FAQ[1].q.pt = 'Quanto tempo do pedido ao embarque?';
RAW_BUY_FAQ[1].a.pt = 'Modelos de estoque saem em sete a dez dias; CCT personalizada, marca própria ou cartão dedicado acrescentam quinze a vinte dias à produção. O trânsito marítimo está na página do seu mercado.';
RAW_BUY_FAQ[2].q.pt = 'Posso usar o meu próprio despachante?';
RAW_BUY_FAQ[2].a.pt = 'Sim — FOB Shenzhen é a cotação padrão, e DDP é possível via agente de carga se você preferir um número único. Avise antes do booking, não depois.';
RAW_CERT_FAQ[0].q.pt = 'Posso ver o certificado antes de comprar?';
RAW_CERT_FAQ[0].a.pt = 'Sim. Peça o documento do código que está avaliando e confira se o código do relatório é o mesmo da fatura — essa conferência é o motivo de pedir.';
RAW_CERT_FAQ[1].q.pt = 'Uma declaração CE cobre UL?';
RAW_CERT_FAQ[1].a.pt = 'Não. Cada mercado tem o seu regime: uma declaração CE não diz nada sobre UL 8750, e um arquivo UL não diz nada sobre EN 62031. Quem responde “sim” está dizendo qual documento não tem.';

/* Italian. Same shape as the pt block above: the key table first, then the
   structured blocks (steps, lists, certificate rows, FAQ). */
const IT_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Come acquistare',
  'buy.title': 'Acquistare moduli LED: geometria prima, offerta in 24 ore',
  'buy.desc': 'Quattro passi dal disegno di sezione al cartone imballato: geometria, modello e quantità, campione, poi produzione con report fotografico. Certificazione e transito per mercato.',
  'buy.h1': 'Inviate un disegno di sezione, ricevete modello e quantità',
  'buy.lead': 'Quasi ogni prima email chiede un prezzo senza profondità, e la risposta non può che essere una stima. I quattro passi qui sotto sono la via più breve a un numero che potete girare al vostro cliente.',
  'buy.stepsEyebrow': 'Percorso d’ordine',
  'buy.stepsTitle': 'Dal disegno al cartone imballato',
  'buy.prepEyebrow': 'Tenete pronti questi dati',
  'buy.docsEyebrow': 'Cosa viaggia con la merce',
  'buy.faqEyebrow': 'Prima di scrivere',
  'buy.faqTitle': 'Le tre domande di ogni prima email',
  'buy.cta': 'Inviate la geometria',
  'cert.crumb': 'Certificazioni',
  'cert.title': 'Certificazioni — cosa abbiamo e cosa parte con la merce',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 e ISO 9001: ambito, ente emittente e cosa copre davvero il documento. Nessun bollino è pubblicato senza un documento dietro.',
  'cert.h1': 'Cosa è certificato, da chi e su quali modelli',
  'cert.lead': 'Un certificato non vale nulla se non cita il vostro modello. Chiedete il documento del codice esatto che state comprando e confrontate il codice sul rapporto con quello in fattura.',
  'cert.note': 'Numeri di certificato e lista dei modelli coperti arrivano con l’offerta, perché il numero ha senso solo accanto a un codice modello. Nulla su questo sito è presentato come bollino senza un documento dietro.',
  'cert.colStd': 'Norma',
  'cert.colScope': 'Mercato',
  'cert.colIssuer': 'Emesso da',
  'cert.colUse': 'Dove viene richiesto',
  'cert.faqEyebrow': 'Domande dei compratori',
  'cert.faqTitle': 'Due domande che decidono il fascicolo',
};
withTW(IT_COMMERCE);
for (const key of Object.keys(IT_COMMERCE)) DICT[key].it = IT_COMMERCE[key];
RAW_BUY_STEPS[0].t.it = 'Inviate la geometria';
RAW_BUY_STEPS[0].d.it = 'Cassone o lettera, larghezza, altezza e profondità, più il materiale della faccia. Una foto della sezione risponde più di un paragrafo di descrizione.';
RAW_BUY_STEPS[1].t.it = 'Ricevete modello, passo e quantità';
RAW_BUY_STEPS[1].d.it = 'Entro un giorno lavorativo: la serie, il passo calcolato dalla vostra profondità, il numero di moduli, la taglia dell’alimentatore e una stima del costo franco destino per il vostro mercato.';
RAW_BUY_STEPS[2].t.it = 'Accendete una faccia prima della serie';
RAW_BUY_STEPS[2].d.it = 'Una scheda al costo più spedizione, per giudicare passo e colore su acrilico vero, non su un ventaglio colori.';
RAW_BUY_STEPS[3].t.it = 'Produzione con report fotografico';
RAW_BUY_STEPS[3].d.it = 'Foto all’avvio, al 70% e all’imballo; poi la prenotazione sulla rotta che descrive la pagina del vostro mercato. Il transito marittimo si quota per porto, non con un numero unico.';
RAW_BUY_PREP.it = ['L’applicazione — cassone luminoso, lettera scatolata o striscia — e il materiale della faccia.', 'Il mercato, perché certificazione e spina decidono il modello.', 'La quantità per modello e la data in cui l’insegna deve essere su.'];
RAW_BUY_DOCS.it = ['Scheda tecnica con potenza, flusso, fascio, IP e L70 del codice esatto.', 'Rapporti di prova per le norme che chiede il vostro mercato — CE, UL, RCM, ECAS.', 'Packing list con moduli per cartone e lunghezza del tratto.'];
RAW_CERT_SCOPE['eea'].it = 'Spazio Economico Europeo';
RAW_CERT_SCOPE['usca'].it = 'Stati Uniti / Canada';
RAW_CERT_SCOPE['us'].it = 'Stati Uniti';
RAW_CERT_SCOPE['qms'].it = 'Tutti i mercati — sistema qualità';
RAW_CERT_ISSUER['nb'].it = 'Organismo notificato';
RAW_CERT_ISSUER['lab'].it = 'Laboratorio di prova';
RAW_CERT_ISSUER['ul'].it = 'UL Solutions';
RAW_CERT_ISSUER['cb'].it = 'Organismo di certificazione';
RAW_CERT_USE['ce'].it = 'Germania e fascicolo di conformità di ogni compratore UE';
RAW_CERT_USE['rohs'].it = 'Qualsiasi dichiarazione di importazione nell’UE';
RAW_CERT_USE['ul'].it = 'Licenze negli Stati Uniti e in Canada; il Canada richiede cUL';
RAW_CERT_USE['fcc'].it = 'Alimentatori e controller negli Stati Uniti';
RAW_CERT_USE['iso9001'].it = 'Audit fornitori e gare';
RAW_BUY_FAQ[0].q.it = 'Qual è l’ordine minimo?';
RAW_BUY_FAQ[0].a.it = 'Una scheda per il campione. Le quantità di produzione si quotano per modello e per mercato, e il numero sta nell’offerta accanto al codice — non in questa pagina, dove sarebbe sbagliato per metà di chi legge.';
RAW_BUY_FAQ[1].q.it = 'Quanto tempo dall’ordine alla spedizione?';
RAW_BUY_FAQ[1].a.it = 'I modelli a magazzino partono in sette-dieci giorni; CCT personalizzata, private label o cartone dedicato aggiungono quindici-venti giorni di produzione. Il transito marittimo è nella pagina del vostro mercato.';
RAW_BUY_FAQ[2].q.it = 'Posso usare il mio spedizioniere?';
RAW_BUY_FAQ[2].a.it = 'Sì — FOB Shenzhen è la quotazione standard, e il DDP è possibile tramite agente se preferite un numero unico. Ditelo prima della prenotazione, non dopo.';
RAW_CERT_FAQ[0].q.it = 'Posso vedere il certificato prima di comprare?';
RAW_CERT_FAQ[0].a.it = 'Sì. Chiedete il documento del codice che state valutando e verificate che il codice sul rapporto sia lo stesso della fattura — quel controllo è il motivo per cui lo chiedete.';
RAW_CERT_FAQ[1].q.it = 'Una dichiarazione CE copre la UL?';
RAW_CERT_FAQ[1].a.it = 'No. Ogni mercato ha il suo regime: una dichiarazione CE non dice nulla sulla UL 8750, e un file UL non dice nulla sulla EN 62031. Chi risponde «sì» vi sta dicendo quale documento non ha.';

/* Vietnamese. Same shape as the pt and it blocks: key table first, then the
   structured blocks (steps, lists, certificate rows, FAQ). */
const VI_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Cách mua hàng',
  'buy.title': 'Mua mô-đun LED: có kích thước trước, báo giá trong một ngày',
  'buy.desc': 'Bốn bước từ bản vẽ mặt cắt đến thùng hàng đã đóng gói: kích thước, mã hàng và số lượng, mẫu thử, rồi sản xuất kèm báo cáo ảnh. Chứng nhận và vận chuyển tùy theo thị trường.',
  'buy.h1': 'Gửi bản vẽ mặt cắt, nhận lại mã hàng và số lượng',
  'buy.lead': 'Phần lớn email đầu tiên chỉ hỏi giá mà không nói độ sâu, nên câu trả lời chỉ có thể là phỏng đoán. Bốn bước dưới đây là đường ngắn nhất để có một con số báo lại cho khách của bạn.',
  'buy.stepsEyebrow': 'Quy trình đặt hàng',
  'buy.stepsTitle': 'Từ bản vẽ đến thùng hàng đã đóng gói',
  'buy.prepEyebrow': 'Chuẩn bị sẵn những thông tin này',
  'buy.docsEyebrow': 'Hồ sơ đi kèm hàng',
  'buy.faqEyebrow': 'Trước khi viết email',
  'buy.faqTitle': 'Ba câu hỏi luôn có trong email đầu tiên',
  'buy.cta': 'Gửi kích thước',
  'cert.crumb': 'Chứng nhận',
  'cert.title': 'Chứng nhận — chúng tôi có gì và gửi gì kèm hàng',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 và ISO 9001 — phạm vi, đơn vị cấp và hồ sơ thực sự bao phủ những gì. Không có huy hiệu nào được đăng khi thiếu hồ sơ phía sau.',
  'cert.h1': 'Được chứng nhận những gì, do ai cấp và cho những mã hàng nào',
  'cert.lead': 'Một chứng nhận không nêu đúng mã hàng của bạn thì không có giá trị. Hãy yêu cầu hồ sơ của đúng mã hàng đang mua, rồi đối chiếu mã trên biên bản với mã trên hóa đơn.',
  'cert.note': 'Số chứng nhận và danh sách mã hàng được bao phủ đi kèm báo giá, vì con số chỉ có nghĩa khi đặt cạnh một mã hàng. Trên trang này không có huy hiệu nào thiếu hồ sơ phía sau.',
  'cert.colStd': 'Tiêu chuẩn',
  'cert.colScope': 'Thị trường',
  'cert.colIssuer': 'Đơn vị cấp',
  'cert.colUse': 'Nơi được yêu cầu',
  'cert.faqEyebrow': 'Câu hỏi của người mua',
  'cert.faqTitle': 'Hai câu hỏi quyết định bộ hồ sơ',
};
withTW(VI_COMMERCE);
for (const key of Object.keys(VI_COMMERCE)) DICT[key].vi = VI_COMMERCE[key];
RAW_BUY_STEPS[0].t.vi = 'Gửi kích thước';
RAW_BUY_STEPS[0].d.vi = 'Hộp đèn hay chữ nổi, chiều rộng, chiều cao, độ sâu, kèm vật liệu mặt trước. Một tấm ảnh mặt cắt trả lời được nhiều hơn một đoạn mô tả.';
RAW_BUY_STEPS[1].t.vi = 'Nhận mã hàng, bước và số lượng';
RAW_BUY_STEPS[1].d.vi = 'Trong một ngày làm việc: dòng sản phẩm, bước tính từ độ sâu của bạn, số mô-đun, công suất nguồn và ước tính chi phí về tận nơi cho thị trường của bạn.';
RAW_BUY_STEPS[2].t.vi = 'Thắp sáng một mặt trước khi sản xuất';
RAW_BUY_STEPS[2].d.vi = 'Một thùng theo giá gốc cộng cước, để đánh giá bước và màu trên acrylic thật chứ không phải trên bảng màu.';
RAW_BUY_STEPS[3].t.vi = 'Sản xuất kèm báo cáo ảnh';
RAW_BUY_STEPS[3].d.vi = 'Ảnh khi bắt đầu, khi đạt 70% và khi đóng gói; sau đó đặt chỗ trên tuyến mà trang thị trường của bạn mô tả. Thời gian đi biển báo theo từng cảng, không dùng một con số chung.';
RAW_BUY_PREP.vi = ['Ứng dụng — hộp đèn, chữ nổi hay dải đèn — và vật liệu mặt trước.', 'Thị trường, vì chứng nhận và phích cắm quyết định mã hàng.', 'Số lượng theo từng mã hàng và ngày tấm biển phải treo lên.'];
RAW_BUY_DOCS.vi = ['Bản thông số của đúng mã hàng: công suất, quang thông, góc chiếu, cấp bảo vệ, L70.', 'Biên bản kiểm tra theo các tiêu chuẩn thị trường của bạn yêu cầu — CE, UL, RCM, ECAS.', 'Phiếu đóng gói: số mô-đun mỗi thùng và chiều dài dây.'];
RAW_CERT_SCOPE['eea'].vi = 'Khu vực Kinh tế châu Âu';
RAW_CERT_SCOPE['usca'].vi = 'Hoa Kỳ / Canada';
RAW_CERT_SCOPE['us'].vi = 'Hoa Kỳ';
RAW_CERT_SCOPE['qms'].vi = 'Mọi thị trường — hệ thống chất lượng';
RAW_CERT_ISSUER['nb'].vi = 'Tổ chức được chỉ định';
RAW_CERT_ISSUER['lab'].vi = 'Phòng thử nghiệm';
RAW_CERT_ISSUER['ul'].vi = 'UL Solutions';
RAW_CERT_ISSUER['cb'].vi = 'Tổ chức chứng nhận';
RAW_CERT_USE['ce'].vi = 'Đức và hồ sơ tuân thủ của mọi khách mua trong EU';
RAW_CERT_USE['rohs'].vi = 'Mọi tờ khai nhập khẩu vào EU';
RAW_CERT_USE['ul'].vi = 'Giấy phép tại Hoa Kỳ và Canada; Canada cần cUL';
RAW_CERT_USE['fcc'].vi = 'Nguồn và bộ điều khiển tại Hoa Kỳ';
RAW_CERT_USE['iso9001'].vi = 'Đánh giá nhà cung cấp và đấu thầu';
RAW_BUY_FAQ[0].q.vi = 'Đơn hàng tối thiểu là bao nhiêu?';
RAW_BUY_FAQ[0].a.vi = 'Một thùng cho mẫu. Số lượng sản xuất được báo theo từng mã hàng và từng thị trường; con số nằm trong báo giá, cạnh mã hàng — không đặt ở trang này, vì như vậy sẽ sai với một nửa số người đọc.';
RAW_BUY_FAQ[1].q.vi = 'Từ lúc đặt hàng đến khi giao hàng mất bao lâu?';
RAW_BUY_FAQ[1].a.vi = 'Mã hàng có sẵn xuất trong bảy đến mười ngày; nhiệt độ màu theo yêu cầu, nhãn riêng hoặc thùng riêng cộng thêm mười lăm đến hai mươi ngày sản xuất. Thời gian đi biển nằm ở trang thị trường của bạn.';
RAW_BUY_FAQ[2].q.vi = 'Tôi có thể dùng đơn vị vận tải của mình không?';
RAW_BUY_FAQ[2].a.vi = 'Được — báo giá mặc định là FOB Thâm Quyến, và DDP có thể đi qua đơn vị vận tải nếu bạn muốn một con số duy nhất. Hãy nói trước khi đặt chỗ, đừng nói sau.';
RAW_CERT_FAQ[0].q.vi = 'Tôi có thể xem chứng nhận trước khi đặt hàng không?';
RAW_CERT_FAQ[0].a.vi = 'Được. Hãy yêu cầu hồ sơ của đúng mã hàng bạn đang cân nhắc, rồi đối chiếu mã trên biên bản với mã trên hóa đơn — chính bước đối chiếu đó mới là lý do phải xem.';
RAW_CERT_FAQ[1].q.vi = 'Tờ khai CE có thay được UL không?';
RAW_CERT_FAQ[1].a.vi = 'Không. Mỗi thị trường có một hệ thống riêng: tờ khai CE không nói gì về UL 8750, và hồ sơ UL cũng không nói gì về EN 62031. Ai trả lời “thay được” là đang cho bạn biết họ thiếu hồ sơ nào.';

/* Indonesian. Same shape as the pt, it and vi blocks: key table first, then the
   structured blocks (steps, lists, certificate rows, FAQ). */
const ID_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Cara membeli',
  'buy.title': 'Membeli modul LED: ukuran dulu, penawaran dalam sehari',
  'buy.desc': 'Empat langkah dari gambar potongan sampai karton tersegel: ukuran, model dan jumlah, sampel uji, lalu produksi dengan laporan foto. Sertifikasi dan pengiriman mengikuti pasar tujuan.',
  'buy.h1': 'Kirim gambar potongan, terima model dan jumlahnya',
  'buy.lead': 'Sebagian besar email pertama hanya menanyakan harga tanpa menyebut kedalaman, jadi jawabannya hanya bisa berupa dugaan. Empat langkah di bawah ini jalur terpendek menuju angka yang bisa Anda teruskan ke klien.',
  'buy.stepsEyebrow': 'Alur pesanan',
  'buy.stepsTitle': 'Dari gambar ke karton tersegel',
  'buy.prepEyebrow': 'Siapkan ini lebih dulu',
  'buy.docsEyebrow': 'Dokumen yang menyertai kiriman',
  'buy.faqEyebrow': 'Sebelum menulis email',
  'buy.faqTitle': 'Tiga pertanyaan yang selalu ada di email pertama',
  'buy.cta': 'Kirim ukuran',
  'cert.crumb': 'Sertifikasi',
  'cert.title': 'Sertifikasi — apa yang kami punya dan apa yang ikut terkirim',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15, dan ISO 9001 — cakupan, lembaga penerbit, dan dokumen apa yang benar-benar menaunginya. Tidak ada lencana dipasang tanpa dokumen di belakangnya.',
  'cert.h1': 'Apa yang tersertifikasi, oleh siapa, untuk model mana',
  'cert.lead': 'Sertifikat yang tidak menyebut model Anda tidak ada gunanya. Mintalah dokumen untuk model yang benar-benar Anda beli, lalu cocokkan nomor model di sertifikat dengan yang ada di faktur.',
  'cert.note': 'Nomor sertifikat dan daftar model yang dicakup menyertai penawaran, karena angka itu baru berarti bila berdampingan dengan nomor model. Di halaman ini tidak ada lencana yang dokumennya tidak ada.',
  'cert.colStd': 'Standar',
  'cert.colScope': 'Pasar',
  'cert.colIssuer': 'Lembaga penerbit',
  'cert.colUse': 'Diperlukan di',
  'cert.faqEyebrow': 'Pertanyaan pembeli',
  'cert.faqTitle': 'Dua pertanyaan yang menentukan berkas',
};
withTW(ID_COMMERCE);
for (const key of Object.keys(ID_COMMERCE)) DICT[key].id = ID_COMMERCE[key];
RAW_BUY_STEPS[0].t.id = 'Kirim ukuran';
RAW_BUY_STEPS[0].d.id = 'Light box atau huruf timbul, lebar, tinggi, kedalaman, plus bahan muka. Satu foto potongan menjawab lebih banyak daripada satu paragraf deskripsi.';
RAW_BUY_STEPS[1].t.id = 'Terima model, pitch, dan jumlah';
RAW_BUY_STEPS[1].d.id = 'Dalam satu hari kerja: seri, pitch yang dihitung dari kedalaman Anda, jumlah modul, daya catu daya, dan perkiraan biaya sampai tujuan untuk pasar Anda.';
RAW_BUY_STEPS[2].t.id = 'Nyalakan satu muka sebelum produksi';
RAW_BUY_STEPS[2].d.id = 'Satu karton dengan harga dasar plus ongkos kirim, untuk menilai pitch dan warna pada akrilik sungguhan, bukan pada buku warna.';
RAW_BUY_STEPS[3].t.id = 'Produksi dengan laporan foto';
RAW_BUY_STEPS[3].d.id = 'Foto saat mulai, saat 70 %, dan saat pengemasan; lalu pemesanan slot pada rute yang dijelaskan halaman pasar Anda. Waktu laut dilaporkan per pelabuhan, bukan satu angka umum.';
RAW_BUY_PREP.id = ['Aplikasi — light box, huruf timbul, atau bar lampu — dan bahan muka.', 'Pasar tujuan, karena sertifikasi dan colokan menentukan model.', 'Jumlah per model dan tanggal papan harus terpasang.'];
RAW_BUY_DOCS.id = ['Lembar data model yang tepat: daya, fluks, sudut sinar, kelas IP, L70.', 'Berita acara pemeriksaan sesuai standar pasar Anda — CE, UL, RCM, ECAS.', 'Packing list: jumlah modul per karton dan panjang kabel.'];
RAW_CERT_SCOPE['eea'].id = 'Kawasan Ekonomi Eropa';
RAW_CERT_SCOPE['usca'].id = 'Amerika Serikat / Kanada';
RAW_CERT_SCOPE['us'].id = 'Amerika Serikat';
RAW_CERT_SCOPE['qms'].id = 'Semua pasar — sistem mutu';
RAW_CERT_ISSUER['nb'].id = 'Badan pemberitahuan';
RAW_CERT_ISSUER['lab'].id = 'Laboratorium uji';
RAW_CERT_ISSUER['ul'].id = 'UL Solutions';
RAW_CERT_ISSUER['cb'].id = 'Badan sertifikasi';
RAW_CERT_USE['ce'].id = 'Jerman dan berkas kepatuhan setiap pembeli di UE';
RAW_CERT_USE['rohs'].id = 'Setiap deklarasi impor ke UE';
RAW_CERT_USE['ul'].id = 'Izin di Amerika Serikat dan Kanada; Kanada memerlukan cUL';
RAW_CERT_USE['fcc'].id = 'Catu daya dan pengendali di Amerika Serikat';
RAW_CERT_USE['iso9001'].id = 'Audit pemasok dan tender';
RAW_BUY_FAQ[0].q.id = 'Berapa minimum ordernya?';
RAW_BUY_FAQ[0].a.id = 'Satu karton untuk sampel. Jumlah produksi dilaporkan per model dan per pasar; angkanya ada di penawaran, di samping nomor model — bukan di halaman ini, karena itu akan salah bagi separuh pembaca.';
RAW_BUY_FAQ[1].q.id = 'Berapa lama dari pesanan sampai kirim?';
RAW_BUY_FAQ[1].a.id = 'Model yang tersedia keluar dalam tujuh sampai sepuluh hari; suhu warna khusus, label sendiri, atau karton sendiri menambah lima belas sampai dua puluh hari produksi. Waktu laut ada di halaman pasar Anda.';
RAW_BUY_FAQ[2].q.id = 'Bisa pakai forwarder saya sendiri?';
RAW_BUY_FAQ[2].a.id = 'Bisa — penawaran standar FOB Shenzhen, dan DDP bisa lewat forwarder Anda bila Anda ingin satu angka. Katakan sebelum pemesanan slot, bukan sesudahnya.';
RAW_CERT_FAQ[0].q.id = 'Bisa lihat sertifikat sebelum memesan?';
RAW_CERT_FAQ[0].a.id = 'Bisa. Minta dokumen untuk model yang sedang Anda pertimbangkan, lalu cocokkan nomor model di sertifikat dengan yang di faktur — langkah pencocokan itulah alasan melihatnya.';
RAW_CERT_FAQ[1].q.id = 'Apakah deklarasi CE bisa menggantikan UL?';
RAW_CERT_FAQ[1].a.id = 'Tidak. Setiap pasar punya sistem sendiri: deklarasi CE tidak menyebut apa pun soal UL 8750, dan berkas UL juga tidak menyebut EN 62031. Siapa pun yang menjawab “bisa menggantikan” sedang memberi tahu Anda dokumen mana yang tidak mereka punya.';

/* Thai chrome and copy for /how-to-buy/ and /certifications/. */
const TH_DICT: Record<string, string> = {
  'buy.crumb': 'วิธีสั่งซื้อ',
  'buy.title': 'วิธีซื้อโมดูล LED: ให้ขนาดก่อน รับใบเสนอราคาภายในหนึ่งวัน',
  'buy.desc': 'สี่ขั้นจากแบบตัดขวางถึงกล่องที่แพ็กเสร็จ: ให้ขนาด กำหนดรุ่นและจำนวน ขอตัวอย่าง แล้วผลิตพร้อมรายงานภาพถ่าย ใบรับรองและเวลาขนส่งแยกตามตลาด',
  'buy.h1': 'ส่งแบบตัดขวางมา รับรุ่นและจำนวนกลับไป',
  'buy.lead': 'อีเมลฉบับแรกส่วนใหญ่ถามราคาโดยไม่บอกความลึก คำตอบจึงได้แต่เดา สี่ขั้นด้านล่างคือทางที่สั้นที่สุดสู่ตัวเลขที่คุณเอาไปเสนอลูกค้าต่อได้',
  'buy.stepsEyebrow': 'ขั้นตอนสั่งซื้อ',
  'buy.stepsTitle': 'จากแบบก่อสร้างถึงกล่องที่แพ็กเสร็จ',
  'buy.prepEyebrow': 'เตรียมสิ่งเหล่านี้',
  'buy.docsEyebrow': 'เอกสารที่ไปกับสินค้า',
  'buy.faqEyebrow': 'ก่อนเขียนอีเมล',
  'buy.faqTitle': 'สามคำถามที่อยู่ในอีเมลฉบับแรกทุกฉบับ',
  'buy.cta': 'ส่งขนาดมา',
  'cert.crumb': 'ใบรับรอง',
  'cert.title': 'ใบรับรอง — เราถืออะไร และส่งอะไรไปกับสินค้า',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 และ ISO 9001 — ขอบเขต ผู้ออก และเอกสารครอบคลุมอะไรจริง ๆ ไม่มีตราใดถูกแสดงโดยไม่มีเอกสารรองรับ',
  'cert.h1': 'อะไรได้รับการรับรอง โดยใคร และครอบถึงรุ่นไหน',
  'cert.lead': 'ใบรับรองไม่มีความหมายถ้าไม่ระบุรุ่นของคุณ ขอเอกสารของรหัสรุ่นที่คุณซื้อจริง และเทียบรหัสบนรายงานกับรหัสบนใบกำกับสินค้า',
  'cert.note': 'หมายเลขใบรับรองและรายการรุ่นที่ครอบจะให้มาพร้อมใบเสนอราคา เพราะหมายเลขจะมีความหมายก็ต่อเมื่ออยู่ข้างรหัสรุ่น ไม่มีสิ่งใดบนเว็บนี้ถูกแสดงเป็นตราโดยไม่มีเอกสารรองรับ',
  'cert.colStd': 'มาตรฐาน',
  'cert.colScope': 'ตลาด',
  'cert.colIssuer': 'ออกโดย',
  'cert.colUse': 'ที่ต้องใช้',
  'cert.faqEyebrow': 'คำถามจากผู้ซื้อ',
  'cert.faqTitle': 'สองคำถามที่ตัดสินเอกสารชุดนี้',
};
withTW(TH_DICT);
for (const key of Object.keys(TH_DICT)) DICT[key].th = TH_DICT[key];

RAW_BUY_STEPS[0].t.th = 'ส่งขนาดมา';
RAW_BUY_STEPS[0].d.th = 'กล่องหรือตัวอักษร กว้าง สูง ลึก พร้อมวัสดุหน้า ภาพถ่ายหน้าตัดตอบได้มากกว่าคำบรรยายหนึ่งย่อหน้า';
RAW_BUY_STEPS[1].t.th = 'รับรุ่น pitch และจำนวน';
RAW_BUY_STEPS[1].d.th = 'ภายในหนึ่งวันทำการ พร้อมซีรีส์ pitch ที่คำนวณจากความลึกของคุณ จำนวนโมดูล ขนาดดราฟเวอร์ และประมาณการต้นทุนถึงปลายทางสำหรับตลาดของคุณ';
RAW_BUY_STEPS[2].t.th = 'จุดไฟหนึ่งหน้าก่อนผลิตจริง';
RAW_BUY_STEPS[2].d.th = 'หนึ่งกล่องในราคาทุนบวกค่าขนส่ง เพื่อตัดสินระยะห่างและสีบนอะคริลิกจริง ไม่ใช่บนแถบสี';
RAW_BUY_STEPS[3].t.th = 'ผลิตพร้อมรายงานภาพถ่าย';
RAW_BUY_STEPS[3].d.th = 'ภาพตอนเริ่ม ตอน 70% และตอนแพ็ก แล้วจองระวางตามเส้นทางที่หน้า market ของคุณระบุ เวลาทางเรือรายงานแยกตามท่าเรือ ไม่ใช่ตัวเลขกลางค่าเดียว';
RAW_BUY_PREP.th = ['การใช้งาน — ไลต์บ็อกซ์ ตัวอักษรนูน หรือบาร์ไฟ — และวัสดุหน้า', 'ตลาดปลายทาง เพราะใบรับรองและปลั๊กเป็นตัวกำหนดรุ่น', 'จำนวนต่อรุ่น และวันที่ป้ายต้องติดตั้งเสร็จ'];
RAW_BUY_DOCS.th = ['เอกสารข้อมูลของรุ่นที่ตรง: กำลังไฟ ฟลักซ์ มุมแสง ระดับ IP, L70', 'รายงานทดสอบตามมาตรฐานตลาดของคุณ — CE, UL, RCM, ECAS', 'ใบแพ็กกิ้งลิสต์: จำนวนโมดูลต่อกล่องและความยาวสาย'];
RAW_CERT_SCOPE['eea'].th = 'เขตเศรษฐกิจยุโรป';
RAW_CERT_SCOPE['usca'].th = 'สหรัฐฯ / แคนาดา';
RAW_CERT_SCOPE['us'].th = 'สหรัฐฯ';
RAW_CERT_SCOPE['qms'].th = 'ทุกตลาด — ระบบคุณภาพ';
RAW_CERT_ISSUER['nb'].th = 'หน่วยแจ้ง (Notified body)';
RAW_CERT_ISSUER['lab'].th = 'ห้องปฏิบัติการทดสอบ';
RAW_CERT_ISSUER['ul'].th = 'UL Solutions';
RAW_CERT_ISSUER['cb'].th = 'หน่วยรับรอง';
RAW_CERT_USE['ce'].th = 'เยอรมนี และแฟ้มการปฏิบัติตามข้อกำหนดของผู้ซื้อ EU ทุกราย';
RAW_CERT_USE['rohs'].th = 'ใบสำแดงนำเข้า EU ทุกฉบับ';
RAW_CERT_USE['ul'].th = 'ใบอนุญาตสหรัฐฯ และแคนาดา แคนาดาต้องใช้ cUL';
RAW_CERT_USE['fcc'].th = 'ดราฟเวอร์และคอนโทรลเลอร์ในสหรัฐฯ';
RAW_CERT_USE['iso9001'].th = 'การตรวจประเมินผู้ขายและการประกวดราคา';
RAW_BUY_FAQ[0].q.th = 'จำนวนสั่งซื้อขั้นต่ำเท่าไร';
RAW_BUY_FAQ[0].a.th = 'ตัวอย่างหนึ่งกล่อง ส่วนจำนวนผลิตเสนอเป็นรายรุ่นและรายตลาด ตัวเลขจะอยู่ในใบเสนอราคาข้างรหัสรุ่น ไม่ใช่บนหน้านี้ เพราะถ้าใส่ไว้จะผิดสำหรับผู้อ่านครึ่งหนึ่ง';
RAW_BUY_FAQ[1].q.th = 'จากสั่งซื้อถึงส่งของใช้เวลากี่วัน';
RAW_BUY_FAQ[1].a.th = 'รุ่นที่มีสต็อกออกภายในเจ็ดถึงสิบวัน CCT พิเศษ ฉลากของตัวเอง หรือกล่องเฉพาะ เพิ่มอีกสิบห้าถึงยี่สิบวันในการผลิต เวลาทางเรืออยู่ในหน้า market ของประเทศคุณ';
RAW_BUY_FAQ[2].q.th = 'ใช้ forwarder ของเราเองได้ไหม';
RAW_BUY_FAQ[2].a.th = 'ได้ — ราคามาตรฐานคือ FOB Shenzhen และมี DDP ผ่าน forwarder ของคุณถ้าอยากได้ตัวเลขเดียว บอกก่อนจองระวาง ไม่ใช่หลัง';
RAW_CERT_FAQ[0].q.th = 'ขอดูใบรับรองก่อนสั่งได้ไหม';
RAW_CERT_FAQ[0].a.th = 'ได้ ขอเอกสารของรหัสรุ่นที่คุณกำลังพิจารณา และตรวจว่ารหัสบนรายงานตรงกับรหัสบนใบกำกับ — การตรวจนั้นคือเหตุผลทั้งหมดของการขอ';
RAW_CERT_FAQ[1].q.th = 'ใบประกาศ CE ครอบ UL ได้ไหม';
RAW_CERT_FAQ[1].a.th = 'ไม่ได้ แต่ละตลาดมีระบบของตัวเอง ใบประกาศ CE ไม่ได้พูดถึง UL 8750 และแฟ้ม UL ก็ไม่ได้พูดถึง EN 62031 ผู้ขายที่ตอบว่าได้ กำลังบอกคุณว่าเขาไม่มีเอกสารฉบับไหน';

/* Preview languages read the English copy until their wave lands. */

/* Hindi — how to buy and certifications. */
const HI_COMMERCE: Record<string, string> = {
  'buy.crumb': 'कैसे ख़रीदें',
  'buy.title': 'LED मॉड्यूल कैसे ख़रीदें: पहले ज्यामिति, कोटेशन एक दिन में',
  'buy.desc': 'सेक्शन ड्रॉइंग से पैक कार्टन तक चार क़दम: ज्यामिति, मॉडल और संख्या, सैंपल, फिर फ़ोटो रिपोर्ट के साथ उत्पादन। हर बाज़ार के लिए सर्टिफ़िकेशन और ट्रांज़िट।',
  'buy.h1': 'सेक्शन ड्रॉइंग भेजें, मॉडल और संख्या पाएँ',
  'buy.lead': 'पहला ईमेल ज़्यादातर गहराई बताए बिना दाम पूछता है, और जवाब अंदाज़ा ही हो सकता है। नीचे के चार क़दम उस संख्या तक सबसे छोटा रास्ता हैं जो आप अपने क्लाइंट को दे सकें।',
  'buy.stepsEyebrow': 'ऑर्डर का रास्ता',
  'buy.stepsTitle': 'ड्रॉइंग से पैक कार्टन तक',
  'buy.prepEyebrow': 'ये तैयार रखें',
  'buy.docsEyebrow': 'माल के साथ क्या जाता है',
  'buy.faqEyebrow': 'लिखने से पहले',
  'buy.faqTitle': 'वे तीन सवाल जो हर पहले ईमेल में होते हैं',
  'buy.cta': 'ज्यामिति भेजें',
  'cert.crumb': 'सर्टिफ़िकेशन',
  'cert.title': 'सर्टिफ़िकेशन — हमारे पास क्या है, और माल के साथ क्या जाता है',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 और ISO 9001 — दायरा, जारी करने वाला और फ़ाइल असल में क्या कवर करती है। बिना दस्तावेज़ के कोई बैज नहीं दिखाया जाता।',
  'cert.h1': 'क्या प्रमाणित है, किसने किया, और किन मॉडलों पर',
  'cert.lead': 'सर्टिफ़िकेट का कोई मतलब नहीं अगर उसमें आपका मॉडल नाम न हो। जिस मॉडल कोड को आप ख़रीद रहे हैं उसी की फ़ाइल मांगें, और रिपोर्ट का कोड इनवॉइस के कोड से मिलाएँ।',
  'cert.note': 'सर्टिफ़िकेट नंबर और कवर किए मॉडलों की सूची कोटेशन के साथ दी जाती है, क्योंकि नंबर का मतलब मॉडल कोड के बग़ल में ही बनता है। इस साइट पर बिना दस्तावेज़ के कुछ भी बैज की तरह नहीं दिखाया गया।',
  'cert.colStd': 'मानक',
  'cert.colScope': 'बाज़ार',
  'cert.colIssuer': 'जारीकर्ता',
  'cert.colUse': 'कहाँ मांगा जाता है',
  'cert.faqEyebrow': 'ख़रीदार के सवाल',
  'cert.faqTitle': 'दो सवाल जो फ़ाइल तय करते हैं',
};
for (const key of Object.keys(HI_COMMERCE)) DICT[key].hi = HI_COMMERCE[key];
RAW_BUY_STEPS[0].t.hi = 'ज्यामिति भेजें';
RAW_BUY_STEPS[0].d.hi = 'बॉक्स या अक्षर, चौड़ाई, ऊँचाई और गहराई, साथ में फेस की सामग्री। सेक्शन की एक फ़ोटो कई पैराग्राफ़ से ज़्यादा बता देती है।';
RAW_BUY_STEPS[1].t.hi = 'मॉडल, पिच और संख्या पाएँ';
RAW_BUY_STEPS[1].d.hi = 'एक कारोबारी दिन में: सीरीज़, आपकी गहराई से निकला पिच, मॉड्यूल संख्या, ड्राइवर का साइज़ और आपके बाज़ार का लैंडेड-कॉस्ट अनुमान।';
RAW_BUY_STEPS[2].t.hi = 'उत्पादन से पहले एक फेस जलाएँ';
RAW_BUY_STEPS[2].d.hi = 'लागत भर पर एक कार्टन और माल भाड़ा, ताकि पिच और रंग असली ऐक्रेलिक पर परख सकें, कलर चार्ट पर नहीं।';
RAW_BUY_STEPS[3].t.hi = 'फ़ोटो रिपोर्ट के साथ उत्पादन';
RAW_BUY_STEPS[3].d.hi = 'शुरुआत, 70% और पैकिंग पर फ़ोटो; फिर उसी लाइन पर बुकिंग जो आपके बाज़ार का पेज बताता है। समुद्री ट्रांज़िट हर पोर्ट के हिसाब से बताया जाता है, एक वैश्विक संख्या नहीं।';
RAW_BUY_PREP.hi = ['उपयोग — लाइट बॉक्स, चैनल लेटर या स्ट्रिप रन — और फेस की सामग्री।', 'बाज़ार, क्योंकि सर्टिफ़िकेशन और प्लग ही मॉडल तय करते हैं।', 'हर मॉडल की संख्या, और वह तारीख़ जब साइन लगना है।'];
RAW_BUY_DOCS.hi = ['ठीक उसी मॉडल कोड का डेटाशीट: वाट, ल्यूमेन, बीम एंगल, IP और L70।', 'आपके बाज़ार जो मानक मांगता है उनकी टेस्ट रिपोर्ट — CE, UL, RCM, ECAS।', 'पैकिंग लिस्ट: प्रति कार्टन मॉड्यूल और स्ट्रिंग की लंबाई।'];
RAW_CERT_SCOPE['eea'].hi = 'यूरोपीय आर्थिक क्षेत्र';
RAW_CERT_SCOPE['usca'].hi = 'अमेरिका / कनाडा';
RAW_CERT_SCOPE['us'].hi = 'अमेरिका';
RAW_CERT_SCOPE['qms'].hi = 'हर बाज़ार — गुणवत्ता प्रणाली';
RAW_CERT_ISSUER['nb'].hi = 'नोटिफ़ाइड बॉडी';
RAW_CERT_ISSUER['lab'].hi = 'टेस्ट लैब';
RAW_CERT_ISSUER['ul'].hi = 'UL Solutions';
RAW_CERT_ISSUER['cb'].hi = 'सर्टिफ़िकेशन बॉडी';
RAW_CERT_USE['ce'].hi = 'जर्मनी, और हर EU ख़रीदार की अनुपालन फ़ाइल';
RAW_CERT_USE['rohs'].hi = 'हर EU आयात घोषणा';
RAW_CERT_USE['ul'].hi = 'अमेरिका और कनाडा के परमिट; कनाडा में cUL चाहिए';
RAW_CERT_USE['fcc'].hi = 'अमेरिका के ड्राइवर और कंट्रोलर';
RAW_CERT_USE['iso9001'].hi = 'सप्लायर ऑडिट और टेंडर';
RAW_BUY_FAQ[0].q.hi = 'न्यूनतम ऑर्डर कितना है?';
RAW_BUY_FAQ[0].a.hi = 'सैंपल के लिए एक कार्टन। उत्पादन की मात्रा हर मॉडल और हर बाज़ार के हिसाब से कोट होती है, और वह संख्या कोटेशन में मॉडल कोड के बग़ल में होती है — इस पेज पर नहीं, जहाँ वह आधे पाठकों के लिए ग़लत होती।';
RAW_BUY_FAQ[1].q.hi = 'ऑर्डर से शिपमेंट तक कितना समय?';
RAW_BUY_FAQ[1].a.hi = 'स्टॉक मॉडल सात से दस दिन में निकलते हैं; कस्टम CCT, अपना ब्रांड या ख़ास कार्टन रन में पंद्रह से बीस दिन जोड़ देता है। समुद्री ट्रांज़िट आपके देश के मार्केट पेज पर है।';
RAW_BUY_FAQ[2].q.hi = 'क्या अपना फ़ॉरवर्डर इस्तेमाल कर सकता हूँ?';
RAW_BUY_FAQ[2].a.hi = 'हाँ — डिफ़ॉल्ट कोट FOB शेनझेन है, और अगर एक ही संख्या चाहिए तो फ़ॉरवर्डर के ज़रिए DDP भी मिलता है। बुकिंग से पहले बताएँ, बाद में नहीं।';
RAW_CERT_FAQ[0].q.hi = 'ऑर्डर से पहले सर्टिफ़िकेट देख सकता हूँ?';
RAW_CERT_FAQ[0].a.hi = 'हाँ। जिस मॉडल कोड पर विचार कर रहे हैं उसकी फ़ाइल मांगें, और देखें कि रिपोर्ट का कोड इनवॉइस के कोड से मेल खाता है — मांगने का पूरा मक़सद यही जाँच है।';
RAW_CERT_FAQ[1].q.hi = 'क्या CE घोषणा UL को कवर करती है?';
RAW_CERT_FAQ[1].a.hi = 'नहीं। हर बाज़ार की अपनी व्यवस्था है: CE घोषणा UL 8750 के बारे में कुछ नहीं कहती, और UL फ़ाइल EN 62031 के बारे में कुछ नहीं। जो इसका जवाब «हाँ» दे, वह बता रहा है कि उसके पास कौन-सा दस्तावेज़ नहीं है।';

/* Turkish wave — same convention as the other overlays. */
const TR_DICT: Record<string, string> = {
  'buy.crumb': 'Nasıl satın alınır',
  'buy.title': 'LED modül nasıl alınır: önce geometri, bir günde teklif',
  'buy.desc': 'Kesit çiziminden paketlenmiş koliye dört adım: geometri, model ve adet, numune, sonra foto raporlu üretim. Sertifika ve transit pazara göre.',
  'buy.h1': 'Kesit çizimini gönderin, model ve adet alın',
  'buy.lead': 'İlk e-postaların çoğu derinlik vermeden fiyat sorar ve cevap tahmin olmak zorunda kalır. Aşağıdaki dört adım, kendi müşterinize verebileceğiniz bir sayıya en kısa yoldur.',
  'buy.cta': 'Geometriyi gönderin',
  'cert.crumb': 'Sertifikalar',
  'cert.title': 'Sertifikalar — elimizde olan ve mallarla birlikte gönderdiğimiz',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 ve ISO 9001 — kapsam, düzenleyen kurum ve dosyanın gerçekte neyi kapsadığı. Arkasında belge olmayan hiçbir rozet yayımlanmaz.',
  'cert.h1': 'Neyin sertifikalı olduğu, kimin verdiği ve hangi modelleri kapsadığı',
  'cert.lead': 'Sertifika, sizin modelinizi adlandırmıyorsa hiçbir şey ifade etmez. Satın aldığınız tam model kodu için dosyayı isteyin ve rapordaki kodu faturadaki kodla karşılaştırın.',
  'cert.note': 'Sertifika numaraları ve kapsanan model listesi teklifle birlikte verilir; çünkü numara ancak bir model kodunun yanında anlam taşır. Bu sitede hiçbir şey, arkasında belge olmadan rozet olarak sunulmaz.',
};
for (const key of Object.keys(TR_DICT)) DICT[key].tr = TR_DICT[key];

const TR_DICT2: Record<string, string> = {
  'buy.stepsEyebrow': 'Sipariş akışı',
  'buy.stepsTitle': 'Çizimden paketlenmiş koliye',
  'buy.prepEyebrow': 'Bunları hazır edin',
  'buy.docsEyebrow': 'Mallarla birlikte giden belgeler',
  'buy.faqEyebrow': 'Yazmadan önce',
  'buy.faqTitle': 'Her ilk e-postanın içerdiği üç soru',
  'cert.colStd': 'Standart',
  'cert.colScope': 'Pazar',
  'cert.colIssuer': 'Veren kurum',
  'cert.colUse': 'Nerede istenir',
  'cert.faqEyebrow': 'Alıcı soruları',
  'cert.faqTitle': 'Dosyayı belirleyen iki soru',
};
for (const key of Object.keys(TR_DICT2)) DICT[key].tr = TR_DICT2[key];
const TR_STEPS: { t: string; d: string }[] = [
  { t: 'Geometriyi gönderin', d: 'Kutu mu harf mi, genişlik, yükseklik ve derinlik, bir de yüzey malzemesi. Kesidin fotoğrafı, bir paragraf tariften çok daha fazlasını yanıtlar.' },
  { t: 'Model, aralık ve adet alın', d: 'Bir iş günü içinde seri, derinliğinizden çıkan aralık, modül adedi, sürücü boyu ve pazarınız için teslim maliyeti tahmini.' },
  { t: 'Seriden önce bir yüzü yakın', d: 'Maliyet artı navlunla bir koli; böylece aralık ve renk, renk kartelasında değil gerçek akrilik üzerinde değerlendirilir.' },
  { t: 'Foto raporlu üretim', d: 'Başlangıçta, %70’te ve paketlenmiş hâlde fotoğraf; sonra pazar sayfanızda anlatılan hatta rezervasyon. Deniz transit süresi tek bir global sayı değil, liman başına verilir.' },
];
TR_STEPS.forEach((x, i) => { if (RAW_BUY_STEPS[i]) { RAW_BUY_STEPS[i].t.tr = x.t; RAW_BUY_STEPS[i].d.tr = x.d; } });
RAW_BUY_PREP.tr = ['Uygulama — ışıklı kutu, kanal harf ya da şerit hattı — ve yüzey malzemesi.', 'Pazar; çünkü sertifika ve fiş modeli belirler.', 'Model başına miktar ve tabelanın ayakta olması gereken tarih.'];
RAW_BUY_DOCS.tr = ['Tam model kodu için güç, akı, hüzme, IP ve L70 içeren veri sayfası.', 'Pazarınızın istediği standartlar için test raporları — CE, UL, RCM, ECAS.', 'Koli başına modül ve string uzunluğunu gösteren çeki listesi.'];
const TR_SCOPE: Record<string, string> = {'eea': 'Avrupa Ekonomik Alanı', 'usca': 'Amerika Birleşik Devletleri / Kanada', 'us': 'Amerika Birleşik Devletleri', 'qms': 'Her pazar — kalite sistemi'};
for (const k of Object.keys(TR_SCOPE)) RAW_CERT_SCOPE[k].tr = TR_SCOPE[k];
const TR_ISSUER: Record<string, string> = {'nb': 'Onaylanmış kuruluş', 'lab': 'Test laboratuvarı', 'ul': 'UL Solutions', 'cb': 'Belgelendirme kuruluşu'};
for (const k of Object.keys(TR_ISSUER)) RAW_CERT_ISSUER[k].tr = TR_ISSUER[k];
const TR_USE: Record<string, string> = {'ce': 'Almanya ve her AB alıcısının uygunluk dosyası', 'rohs': 'Her AB ithalat beyanı', 'ul': 'ABD ve Kanada izinleri; Kanada’da cUL gerekir', 'fcc': 'ABD sürücüleri ve kontrol üniteleri', 'iso9001': 'Tedarikçi denetimleri ve ihaleler'};
for (const k of Object.keys(TR_USE)) RAW_CERT_USE[k].tr = TR_USE[k];
const TR_BUY_FAQ: { q: string; a: string }[] = [
  { q: 'Minimum sipariş nedir?', a: 'Numune için bir koli. Üretim miktarları model ve pazar başına fiyatlanır ve sayı, model kodunun yanında teklifte yer alır — bu sayfada değil; çünkü burada okurların yarısı için yanlış olurdu.' },
  { q: 'Siparişten sevkiyata ne kadar sürer?', a: 'Stok modeller yedi–on günde çıkar; özel CCT, özel marka ya da özel koli üretime on beş–yirmi gün ekler. Deniz transit süresi ülkenizin pazar sayfasındadır.' },
  { q: 'Kendi forwarder’ımı kullanabilir miyim?', a: 'Evet — varsayılan teklif FOB Shenzhen’dir; tek bir sayı tercih ediyorsanız forwarder üzerinden DDP de mümkün. Rezervasyondan sonra değil, önce söyleyin.' },
];
TR_BUY_FAQ.forEach((x, i) => { if (RAW_BUY_FAQ[i]) { RAW_BUY_FAQ[i].q.tr = x.q; RAW_BUY_FAQ[i].a.tr = x.a; } });
const TR_CERT_FAQ: { q: string; a: string }[] = [
  { q: 'Sertifikayı sipariş öncesi görebilir miyim?', a: 'Evet. Düşündüğünüz model kodunun dosyasını isteyin ve rapordaki kodun faturadaki kodla eşleştiğini kontrol edin — sormanın bütün amacı bu kontroldür.' },
  { q: 'CE beyanı UL’yi kapsar mı?', a: 'Hayır. Her pazar kendi düzenini yürütür: CE beyanı UL 8750 hakkında bir şey söylemez, UL dosyası da EN 62031 hakkında. Bu soruya “evet” diyen tedarikçi, hangi belgelere sahip olmadığını söylüyordur.' },
];
TR_CERT_FAQ.forEach((x, i) => { if (RAW_CERT_FAQ[i]) { RAW_CERT_FAQ[i].q.tr = x.q; RAW_CERT_FAQ[i].a.tr = x.a; } });

/* Malay (ms) — /how-to-buy/ and /certifications/.
   Written as Malay trade correspondence, not a gloss of the English: the order path
   keeps its four beats, and certificate text keeps the exact standard numbers. */
const MS_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Cara beli',
  'buy.title': 'Cara beli modul LED: geometri dahulu, sebut harga dalam sehari',
  'buy.desc':
    'Empat langkah dari lukisan keratan ke karton terbungkus: geometri, model dan kuantiti, sampel, kemudian pengeluaran dengan laporan bergambar. Perakuan dan transit mengikut pasaran.',
  'buy.h1': 'Hantar lukisan keratan, terima model dan kuantiti',
  'buy.lead':
    'Kebanyakan e-mel pertama bertanya harga tanpa kedalaman, dan jawapannya hanya boleh menjadi agakan. Empat langkah di bawah ialah jalan terpendek ke angka yang boleh anda sebut kepada pelanggan anda sendiri.',
  'buy.stepsEyebrow': 'Laluan pesanan',
  'buy.stepsTitle': 'Dari lukisan ke karton terbungkus',
  'buy.prepEyebrow': 'Sediakan ini',
  'buy.docsEyebrow': 'Apa yang bergerak bersama barang',
  'buy.faqEyebrow': 'Sebelum anda menulis',
  'buy.faqTitle': 'Tiga soalan yang ada dalam setiap e-mel pertama',
  'buy.cta': 'Hantar geometri',
  'cert.crumb': 'Perakuan',
  'cert.title': 'Perakuan — apa yang kami pegang, dan apa yang kami hantar bersama barang',
  'cert.desc':
    'CE, RoHS, UL 8750, FCC Part 15 dan ISO 9001 — skop, pengeluar sijil dan apa yang sebenarnya diliputi fail itu. Tiada lencana disiarkan tanpa dokumen di belakangnya.',
  'cert.h1': 'Apa yang diperakui, oleh siapa, dan merangkumi model mana',
  'cert.lead':
    'Sijil tidak bernilai jika ia tidak menamakan model anda. Minta fail untuk kod model tepat yang anda beli, dan bandingkan kod pada laporan dengan kod pada invois.',
  'cert.note':
    'Nombor sijil dan senarai model yang diliputi diberi bersama sebut harga, kerana nombor hanya bermakna di sebelah kod model. Tiada apa di laman ini dipaparkan sebagai lencana tanpa dokumen di belakangnya.',
  'cert.colStd': 'Piawaian',
  'cert.colScope': 'Pasaran',
  'cert.colIssuer': 'Dikeluarkan oleh',
  'cert.colUse': 'Di mana ia diminta',
  'cert.faqEyebrow': 'Soalan pembeli',
  'cert.faqTitle': 'Dua soalan yang menentukan fail itu',
};
for (const key of Object.keys(MS_COMMERCE)) DICT[key].ms = MS_COMMERCE[key];

RAW_BUY_STEPS[0].t.ms = 'Hantar geometri';
RAW_BUY_STEPS[0].d.ms =
  'Kotak atau huruf, lebar, tinggi dan kedalaman, serta bahan muka. Satu foto keratan menjawab lebih banyak daripada satu perenggan huraian.';
RAW_BUY_STEPS[1].t.ms = 'Terima model, jarak dan kuantiti';
RAW_BUY_STEPS[1].d.ms =
  'Satu hari bekerja, dengan siri, jarak yang dikira dari kedalaman anda, bilangan modul, saiz pemacu dan anggaran kos mendarat untuk pasaran anda.';
RAW_BUY_STEPS[2].t.ms = 'Cahayakan satu muka sebelum kelompok';
RAW_BUY_STEPS[2].d.ms =
  'Satu karton pada kos tambah tambang, supaya jarak dan warna boleh dinilai pada akrilik sebenar, bukan pada carta warna.';
RAW_BUY_STEPS[3].t.ms = 'Pengeluaran dengan laporan bergambar';
RAW_BUY_STEPS[3].d.ms =
  'Foto pada permulaan, pada 70% dan selepas dibungkus; kemudian tempahan pada laluan yang diterangkan halaman pasaran anda. Transit laut disebut mengikut pelabuhan, bukan satu angka sejagat.';

RAW_BUY_PREP.ms = [
  'Aplikasi — kotak cahaya, huruf kanal atau jalur — dan bahan muka.',
  'Pasaran, kerana perakuan dan palam menentukan model.',
  'Kuantiti setiap model, dan tarikh papan tanda itu mesti terpasang.',
];
RAW_BUY_DOCS.ms = [
  'Helaian data dengan kuasa, fluks, pancaran, IP dan L70 untuk kod model tepat.',
  'Laporan ujian bagi piawaian yang diminta pasaran anda — CE, UL, RCM, ECAS.',
  'Senarai pembungkusan dengan bilangan modul setiap karton dan panjang untaian.',
];

RAW_CERT_SCOPE['eea'].ms = 'Kawasan Ekonomi Eropah';
RAW_CERT_SCOPE['usca'].ms = 'Amerika Syarikat / Kanada';
RAW_CERT_SCOPE['us'].ms = 'Amerika Syarikat';
RAW_CERT_SCOPE['qms'].ms = 'Semua pasaran — sistem kualiti';

RAW_CERT_ISSUER['nb'].ms = 'Badan notifikasi';
RAW_CERT_ISSUER['lab'].ms = 'Makmal ujian';
RAW_CERT_ISSUER['ul'].ms = 'UL Solutions';
RAW_CERT_ISSUER['cb'].ms = 'Badan pensijilan';

RAW_CERT_USE['ce'].ms = 'Jerman, dan fail pematuhan setiap pembeli EU';
RAW_CERT_USE['rohs'].ms = 'Mana-mana perisytiharan import EU';
RAW_CERT_USE['ul'].ms = 'Permit AS dan Kanada; Kanada perlukan cUL';
RAW_CERT_USE['fcc'].ms = 'Pemacu dan pengawal AS';
RAW_CERT_USE['iso9001'].ms = 'Audit pembekal dan tender';

RAW_BUY_FAQ[0].q.ms = 'Apakah kuantiti pesanan minimum?';
RAW_BUY_FAQ[0].a.ms =
  'Satu karton untuk sampel. Kuantiti pengeluaran disebut mengikut model dan pasaran, dan angkanya terletak pada sebut harga di sebelah kod model — bukan di halaman ini, kerana di sini ia akan salah bagi separuh pembaca.';
RAW_BUY_FAQ[1].q.ms = 'Berapa lama dari pesanan ke penghantaran?';
RAW_BUY_FAQ[1].a.ms =
  'Model stok keluar dalam tujuh hingga sepuluh hari; CCT tersuai, label sendiri atau karton khusus menambah lima belas hingga dua puluh hari pada pengeluaran. Transit laut ada di halaman pasaran negara anda.';
RAW_BUY_FAQ[2].q.ms = 'Bolehkah saya guna ejen pengangkutan saya sendiri?';
RAW_BUY_FAQ[2].a.ms =
  'Boleh — sebut harga lalai ialah FOB Shenzhen, dan DDP tersedia melalui ejen pengangkutan jika anda lebih suka satu angka. Beritahu kami sebelum tempahan, bukan selepasnya.';

RAW_CERT_FAQ[0].q.ms = 'Bolehkah saya lihat sijil sebelum membuat pesanan?';
RAW_CERT_FAQ[0].a.ms =
  'Boleh. Minta fail untuk kod model yang anda pertimbangkan, dan pastikan kod pada laporan sepadan dengan kod pada invois — semakan itu ialah seluruh tujuan bertanya.';
RAW_CERT_FAQ[1].q.ms = 'Adakah perisytiharan CE meliputi UL?';
RAW_CERT_FAQ[1].a.ms =
  'Tidak. Setiap pasaran menjalankan skemanya sendiri: perisytiharan CE tidak berkata apa-apa tentang UL 8750, dan fail UL tidak berkata apa-apa tentang EN 62031. Pembekal yang menjawab “boleh” sedang memberitahu anda dokumen mana yang dia tiada.';

/* PL_WAVE */
DICT['buy.crumb'].pl = 'Jak kupować';
DICT['buy.title'].pl = 'Jak kupić moduły LED: najpierw geometria, wycena w jeden dzień';
DICT['buy.desc'].pl = 'Cztery kroki od rysunku przekroju do zapakowanego kartonu: geometria, model i ilość, próbka, potem produkcja z raportami zdjęciowymi. Certyfikacja i transport według rynku.';
DICT['buy.h1'].pl = 'Wyślij rysunek przekroju, dostaniesz model i liczbę sztuk';
DICT['buy.lead'].pl = 'Większość pierwszych maili prosi o cenę bez głębokości, a odpowiedź może być wtedy tylko zgadywaniem. Cztery kroki poniżej to najkrótsza droga do liczby, którą podasz własnemu klientowi.';
DICT['buy.stepsEyebrow'].pl = 'Ścieżka zamówienia';
DICT['buy.stepsTitle'].pl = 'Od rysunku do zapakowanego kartonu';
DICT['buy.prepEyebrow'].pl = 'Przygotuj to';
DICT['buy.docsEyebrow'].pl = 'Co jedzie z towarem';
DICT['buy.faqEyebrow'].pl = 'Zanim napiszesz';
DICT['buy.faqTitle'].pl = 'Trzy pytania, które są w każdym pierwszym mailu';
DICT['buy.cta'].pl = 'Wyślij geometrię';
DICT['cert.crumb'].pl = 'Certyfikaty';
DICT['cert.title'].pl = 'Certyfikaty — co mamy i co wysyłamy z towarem';
DICT['cert.desc'].pl = 'CE, RoHS, UL 8750, FCC Part 15 i ISO 9001 — zakres, wystawca i co dokument faktycznie obejmuje. Żadnego znaku bez dokumentu pod nim.';
DICT['cert.h1'].pl = 'Co jest certyfikowane, przez kogo i na jakie modele';
DICT['cert.lead'].pl = 'Certyfikat nic nie znaczy, jeśli nie wskazuje Twojego modelu. Poproś o dokument dla dokładnie tego kodu modelu, który kupujesz, i sprawdź kod na raporcie z kodem na fakturze.';
DICT['cert.note'].pl = 'Numery certyfikatów i lista objętych modeli są podawane razem z wyceną, bo numer znaczy coś tylko obok kodu modelu. Na tej stronie nic nie jest prezentowane jako znak bez dokumentu.';
DICT['cert.colStd'].pl = 'Norma';
DICT['cert.colScope'].pl = 'Rynek';
DICT['cert.colIssuer'].pl = 'Wystawca';
DICT['cert.colUse'].pl = 'Gdzie się go wymaga';
DICT['cert.faqEyebrow'].pl = 'Pytania kupujących';
DICT['cert.faqTitle'].pl = 'Dwa pytania, które rozstrzygają dokument';
RAW_BUY_STEPS[0].t.pl = 'Wyślij geometrię';
RAW_BUY_STEPS[0].d.pl = 'Kaseton lub litera, szerokość, wysokość i głębokość oraz materiał lica. Zdjęcie przekroju odpowiada więcej niż akapit opisu.';
RAW_BUY_STEPS[1].t.pl = 'Odbierz model, rozstaw i liczbę sztuk';
RAW_BUY_STEPS[1].d.pl = 'Jeden dzień roboczy: seria, rozstaw wyliczony z Twojej głębokości, liczba modułów, moc zasilacza i szacunek kosztu z dostawą na Twój rynek.';
RAW_BUY_STEPS[2].t.pl = 'Zapal jedno lico przed serią';
RAW_BUY_STEPS[2].d.pl = 'Jeden karton po koszcie plus fracht, żeby rozstaw i barwę ocenić na prawdziwym akrylu, a nie na wzorniku.';
RAW_BUY_STEPS[3].t.pl = 'Produkcja z raportami zdjęciowymi';
RAW_BUY_STEPS[3].d.pl = 'Zdjęcia na starcie, przy 70 % i po zapakowaniu; potem booking na trasie opisanej na stronie Twojego rynku. Fracht morski wyceniamy per port, nie jedną globalną liczbą.';
RAW_BUY_PREP.pl = ['Zastosowanie — kaseton, litera czy odcinek taśmy — oraz materiał lica.', 'Rynek, bo certyfikacja i wtyczka decydują o modelu.', 'Ilość na model i data, do której szyld musi wisieć.'];
RAW_BUY_DOCS.pl = ['Karta katalogowa z mocą, strumieniem, wiązką, IP i L70 dla dokładnego kodu modelu.', 'Raporty badań pod normy wymagane na Twoim rynku — CE, UL, RCM, ECAS.', 'Lista pakowa z liczbą modułów w kartonie i długością łańcucha.'];
RAW_CERT_SCOPE['eea'].pl = 'Europejski Obszar Gospodarczy';
RAW_CERT_SCOPE['us'].pl = 'Stany Zjednoczone';
RAW_CERT_SCOPE['usca'].pl = 'Stany Zjednoczone / Kanada';
RAW_CERT_SCOPE['qms'].pl = 'Każdy rynek — system jakości';
RAW_CERT_ISSUER['nb'].pl = 'Jednostka notyfikowana';
RAW_CERT_ISSUER['lab'].pl = 'Laboratorium badawcze';
RAW_CERT_ISSUER['ul'].pl = 'UL Solutions';
RAW_CERT_ISSUER['cb'].pl = 'Jednostka certyfikująca';
RAW_CERT_USE['ce'].pl = 'Niemcy i plik zgodności każdego odbiorcy w UE';
RAW_CERT_USE['rohs'].pl = 'Każda deklaracja importowa do UE';
RAW_CERT_USE['ul'].pl = 'Pozwolenia w USA i Kanadzie; w Kanadzie potrzebny cUL';
RAW_CERT_USE['fcc'].pl = 'Zasilacze i sterowniki w USA';
RAW_CERT_USE['iso9001'].pl = 'Audyty dostawców i przetargi';
RAW_BUY_FAQ[0].q.pl = 'Jakie jest minimum zamówienia?';
RAW_BUY_FAQ[0].a.pl = 'Jeden karton na próbkę. Ilości produkcyjne wyceniamy per model i per rynek, a liczba stoi w ofercie obok kodu modelu — nie na tej stronie, gdzie dla połowy czytających byłaby błędna.';
RAW_BUY_FAQ[1].q.pl = 'Ile trwa od zamówienia do wysyłki?';
RAW_BUY_FAQ[1].a.pl = 'Modele magazynowe wychodzą w siedem–dziesięć dni; nietypowa barwa, private label albo dedykowany karton dodają piętnaście–dwadzieścia dni do serii. Fracht morski jest na stronie rynku dla Twojego kraju.';
RAW_BUY_FAQ[2].q.pl = 'Czy mogę użyć własnego spedytora?';
RAW_BUY_FAQ[2].a.pl = 'Tak — domyślna wycena to FOB Shenzhen, a DDP jest dostępne przez spedytora, jeśli wolisz jedną liczbę. Powiedz przed bookingiem, nie po.';
RAW_CERT_FAQ[0].q.pl = 'Czy mogę zobaczyć certyfikat przed zamówieniem?';
RAW_CERT_FAQ[0].a.pl = 'Tak. Poproś o dokument dla kodu modelu, który rozważasz, i sprawdź, czy kod na raporcie zgadza się z kodem na fakturze — ten test jest całym sensem pytania.';
RAW_CERT_FAQ[1].q.pl = 'Czy deklaracja CE obejmuje UL?';
RAW_CERT_FAQ[1].a.pl = 'Nie. Każdy rynek ma własny system: deklaracja CE nic nie mówi o UL 8750, a dokument UL nic nie mówi o EN 62031. Dostawca, który odpowiada „tak”, zdradza, jakich dokumentów nie ma.';

/* RO_WAVE_BUY_STEPS */
RAW_BUY_STEPS[0].t.ro = "Trimite geometria";
RAW_BUY_STEPS[0].d.ro = "Casetă sau literă, lățime, înălțime și adâncime, plus materialul feței. O fotografie a secțiunii răspunde mai mult decât un paragraf de descriere.";
RAW_BUY_STEPS[1].t.ro = "Primește model, pas și număr";
RAW_BUY_STEPS[1].d.ro = "Într-o zi lucrătoare, cu seria, pasul calculat din adâncimea ta, numărul de module, mărimea sursei și o estimare de cost la destinație pentru piața ta.";
RAW_BUY_STEPS[2].t.ro = "Aprinde o față înainte de serie";
RAW_BUY_STEPS[2].d.ro = "Un carton la cost plus transport, ca pasul și culoarea să fie judecate pe acrilat real, nu pe o carte de culori.";
RAW_BUY_STEPS[3].t.ro = "Producție cu rapoarte foto";
RAW_BUY_STEPS[3].d.ro = "Fotografii la început, la 70 % și la ambalare; apoi rezervare pe ruta pe care o descrie pagina pieței tale. Tranzitul maritim se cotează pe port, nu ca o singură cifră globală.";
RAW_BUY_PREP.ro = ["Un desen de secțiune sau o schiță cotată: formă, lățime, înălțime, adâncime.", "Materialul și grosimea feței, plus dacă este clar, opal sau colorat.", "Tensiunea de alimentare disponibilă la fața locului: 12 V, 24 V sau rețea.", "Cantitatea pe model și termenul în care reclama trebuie să fie sus.", "Țara de destinație și portul, ca tranzitul și actele să fie cotate corect."];
RAW_BUY_DOCS.ro = ["Factura comercială și lista de ambalare, cu codul de model și codul de lot.", "Declarația de conformitate și rapoartele de încercare pentru modelul facturat.", "Eticheta de produs și eticheta de carton, în limba pieței tale.", "Instrucțiuni de montaj și de întreținere, în limba pieței tale.", "Fișa de lot cu binul de culoare, pentru comenzile repetate."];
RAW_BUY_FAQ[0].q.ro = "Cât durează până am o ofertă?";
RAW_BUY_FAQ[0].a.ro = "O zi lucrătoare de la un desen de secțiune lizibil. Fără adâncime și fără materialul feței, orice cifră ar fi o presupunere, iar noi preferăm să cerem o fotografie decât să ghicim.";
RAW_BUY_FAQ[1].q.ro = "Pot comanda o mostră înainte de serie?";
RAW_BUY_FAQ[1].a.ro = "Da. Un carton la cost plus transport, ca pasul și culoarea să fie judecate pe acrilatul tău, la adâncimea ta, într-o cameră întunecată.";
RAW_BUY_FAQ[2].q.ro = "Cât este comanda minimă?";
RAW_BUY_FAQ[2].a.ro = "Modulele standard pornesc de la 1 000 de bucăți pe model, iar comenzile cu mai multe modele se numără împreună. Seriile personalizate se cotează separat, cu scula pe o linie proprie.";
RAW_CERT_FAQ[0].q.ro = "Pot vedea certificatul înainte de comandă?";
RAW_CERT_FAQ[0].a.ro = "Da. Cere documentul pentru codul de model pe care îl ai în vedere și verifică dacă codul din raport se potrivește cu codul din factură — exact această verificare este rostul cererii.";
RAW_CERT_FAQ[1].q.ro = "O declarație CE acoperă UL?";
RAW_CERT_FAQ[1].a.ro = "Nu. Fiecare piață are propria schemă: o declarație CE nu spune nimic despre UL 8750, iar un dosar UL nu spune nimic despre EN 62031. Cine răspunde „da” la această întrebare îți arată ce document îi lipsește.";

/* HE_COMMERCE */
const CM_SCOPE: Record<string, string> = {
  "eea": "האזור הכלכלי האירופי",
  "usca": "ארצות הברית / קנדה",
  "us": "ארצות הברית",
  "qms": "כל שוק — מערכת איכות",
};
const CM_ISSUER: Record<string, string> = {
  "nb": "גוף ממונה (Notified Body)",
  "lab": "מעבדת בדיקות",
  "ul": "UL Solutions",
  "cb": "גוף הסמכה",
};
const CM_USE: Record<string, string> = {
  "ce": "גרמניה, וכל תיק תאימות של קונה באיחוד האירופי",
  "rohs": "כל הצהרת יבוא לאיחוד האירופי",
  "ul": "היתרים בארה״ב ובקנדה; בקנדה נדרש cUL",
  "fcc": "ספקים ובקרים בארה״ב",
  "iso9001": "ביקורות ספקים ומכרזים",
};
const HE_CM: Record<string, string> = {
  "buy.crumb": "איך קונים",
  "buy.title": "איך קונים מודולי LED: קודם גאומטריה, הצעה בתוך יום",
  "buy.desc": "ארבעה צעדים משרטוט חתך לקרטון ארוז: גאומטריה, דגם וכמות, דוגמה, ואז ייצור עם דוחות תמונות. תקינה וזמני שילוח לפי שוק.",
  "buy.h1": "שלחו שרטוט חתך, קבלו דגם וכמות",
  "buy.lead": "רוב המיילים הראשונים מבקשים מחיר בלי עומק, והתשובה חייבת להיות ניחוש. ארבעת הצעדים שלמטה הם הדרך הקצרה למספר שתוכלו להעביר ללקוח שלכם.",
  "buy.stepsEyebrow": "מסלול ההזמנה",
  "buy.stepsTitle": "משרטוט לקרטון ארוז",
  "buy.prepEyebrow": "הכינו את אלה",
  "buy.docsEyebrow": "מה נוסע עם הסחורה",
  "buy.faqEyebrow": "לפני שכותבים",
  "buy.faqTitle": "שלוש השאלות שבכל מייל ראשון",
  "buy.cta": "שלחו את הגאומטריה",
  "cert.crumb": "תקינה",
  "cert.title": "תקינה — מה יש לנו, ומה נשלח עם הסחורה",
  "cert.desc": "CE, RoHS, UL 8750, FCC Part 15 ו־ISO 9001 — היקף, מנפיק ומה התיק באמת מכסה. שום תג לא מפורסם בלי מסמך מאחוריו.",
  "cert.h1": "מה מוסמך, בידי מי, ועל אילו דגמים",
  "cert.lead": "תעודה לא שווה דבר אם היא לא מציינת את הדגם שלכם. בקשו את התיק עבור קוד הדגם המדויק שאתם קונים, והשוו את הקוד בדוח לקוד בחשבונית.",
  "cert.note": "מספרי התעודות ורשימת הדגמים המכוסים נמסרים עם הצעת המחיר, כי המספר אומר משהו רק לצד קוד דגם. שום דבר באתר הזה אינו מוצג כתג בלי מסמך מאחוריו.",
  "cert.colStd": "תקן",
  "cert.colScope": "שוק",
  "cert.colIssuer": "הונפק בידי",
  "cert.colUse": "איפה מבקשים אותו",
  "cert.faqEyebrow": "שאלות קונים",
  "cert.faqTitle": "שתי שאלות שמכריעות את התיק",
  "t0": "שלחו את הגאומטריה",
  "d0": "תיבה או אות, רוחב, גובה ועומק, ומה חומר הפנים. תמונה של החתך עונה יותר מפסקה של תיאור.",
  "t1": "קבלו דגם, מרווח וכמות",
  "d1": "יום עסקים אחד, עם הסדרה, המרווח שנגזר מהעומק שלכם, מספר המודולים, גודל הספק והערכת מחיר עד ליעד עבור השוק שלכם.",
  "t2": "הדליקו פנים לפני הייצור",
  "d2": "קרטון אחד לפי עלות ועוד משלוח, כדי שאפשר לשפוט את המרווח והצבע על אקריליק אמיתי ולא על מניפת צבעים.",
  "t3": "ייצור עם דוחות תמונות",
  "d3": "תמונות בהתחלה, ב־70% ובאריזה; אחר כך הזמנת מקום בקו שהעמוד של השוק שלכם מתאר. זמן שילוח ימי נמסר לפי נמל, ולא כמספר עולמי אחד.",
  "prep0": "שרטוט חתך או סקיצה עם מידות: צורה, רוחב, גובה, עומק.",
  "prep1": "חומר הפנים והעובי שלו, ואם הוא שקוף, אופליין או צבעוני.",
  "prep2": "מתח האספקה הזמין באתר: 12V, 24V או רשת.",
  "prep3": "הכמות לפי דגם והמועד שבו השלט צריך להיות תלוי.",
  "prep4": "מדינת היעד והנמל, כדי שזמן השילוח והמסמכים יתומחרו נכון.",
  "docs0": "חשבונית מסחרית ורשימת אריזה, עם קוד הדגם וקוד האצווה.",
  "docs1": "הצהרת התאמה ודוחות בדיקה לדגם שבחשבונית.",
  "docs2": "תווית המוצר ותווית הקרטון, בשפת השוק שלכם.",
  "docs3": "הוראות התקנה ותחזוקה, בשפת השוק שלכם.",
  "docs4": "גיליון אצווה עם דירוג הצבע, להזמנות חוזרות.",
  "scope.eea": "האזור הכלכלי האירופי",
  "scope.usca": "ארצות הברית / קנדה",
  "scope.us": "ארצות הברית",
  "scope.qms": "כל שוק — מערכת איכות",
  "issuer.nb": "גוף ממונה (Notified Body)",
  "issuer.lab": "מעבדת בדיקות",
  "issuer.ul": "UL Solutions",
  "issuer.cb": "גוף הסמכה",
  "use.ce": "גרמניה, וכל תיק תאימות של קונה באיחוד האירופי",
  "use.rohs": "כל הצהרת יבוא לאיחוד האירופי",
  "use.ul": "היתרים בארה״ב ובקנדה; בקנדה נדרש cUL",
  "use.fcc": "ספקים ובקרים בארה״ב",
  "use.iso9001": "ביקורות ספקים ומכרזים",
  "bfaq0q": "מהי כמות ההזמנה המינימלית?",
  "bfaq0a": "קרטון אחד לדוגמה. כמויות ייצור מתומחרות לפי דגם ולפי שוק, והמספר מופיע בהצעת המחיר לצד קוד הדגם — לא בעמוד הזה, שבו הוא יהיה שגוי לחצי מהקוראים.",
  "bfaq1q": "כמה זמן מההזמנה ועד המשלוח?",
  "bfaq1a": "דגמים מהמלאי יוצאים בשבעה עד עשרה ימים; טמפרטורת צבע מיוחדת, מיתוג פרטי או קרטון ייעודי מוסיפים חמישה־עשר עד עשרים יום לייצור. זמן השילוח הימי מופיע בעמוד השוק של המדינה שלכם.",
  "bfaq2q": "אפשר להשתמש בעמלן שלי?",
  "bfaq2a": "כן — ברירת המחדל היא FOB שנג'ן, ואפשר DDP דרך עמלן אם תעדיפו מספר אחד. ספרו לנו לפני ההזמנה, לא אחריה.",
  "cfaq0q": "אפשר לראות את התעודה לפני הזמנה?",
  "cfaq0a": "כן. בקשו את התיק עבור קוד הדגם שאתם שוקלים, ובדקו שהקוד בדוח תואם לקוד בחשבונית — הבדיקה הזאת היא כל מטרת הבקשה.",
  "cfaq1q": "האם הצהרת CE מכסה UL?",
  "cfaq1a": "לא. לכל שוק מערכת משלו: הצהרת CE לא אומרת דבר על UL 8750, ותיק UL לא אומר דבר על EN 62031. ספק שעונה „כן” על השאלה הזאת מספר לכם איזה מסמך אין לו.",
};
Object.keys(HE_CM).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_CM[k]; });
RAW_BUY_STEPS[0].t.he = "שלחו את הגאומטריה"; RAW_BUY_STEPS[0].d.he = "תיבה או אות, רוחב, גובה ועומק, ומה חומר הפנים. תמונה של החתך עונה יותר מפסקה של תיאור.";
RAW_BUY_STEPS[1].t.he = "קבלו דגם, מרווח וכמות"; RAW_BUY_STEPS[1].d.he = "יום עסקים אחד, עם הסדרה, המרווח שנגזר מהעומק שלכם, מספר המודולים, גודל הספק והערכת מחיר עד ליעד עבור השוק שלכם.";
RAW_BUY_STEPS[2].t.he = "הדליקו פנים לפני הייצור"; RAW_BUY_STEPS[2].d.he = "קרטון אחד לפי עלות ועוד משלוח, כדי שאפשר לשפוט את המרווח והצבע על אקריליק אמיתי ולא על מניפת צבעים.";
RAW_BUY_STEPS[3].t.he = "ייצור עם דוחות תמונות"; RAW_BUY_STEPS[3].d.he = "תמונות בהתחלה, ב־70% ובאריזה; אחר כך הזמנת מקום בקו שהעמוד של השוק שלכם מתאר. זמן שילוח ימי נמסר לפי נמל, ולא כמספר עולמי אחד.";
RAW_BUY_PREP.he = ["שרטוט חתך או סקיצה עם מידות: צורה, רוחב, גובה, עומק.", "חומר הפנים והעובי שלו, ואם הוא שקוף, אופליין או צבעוני.", "מתח האספקה הזמין באתר: 12V, 24V או רשת.", "הכמות לפי דגם והמועד שבו השלט צריך להיות תלוי.", "מדינת היעד והנמל, כדי שזמן השילוח והמסמכים יתומחרו נכון."];
RAW_BUY_DOCS.he = ["חשבונית מסחרית ורשימת אריזה, עם קוד הדגם וקוד האצווה.", "הצהרת התאמה ודוחות בדיקה לדגם שבחשבונית.", "תווית המוצר ותווית הקרטון, בשפת השוק שלכם.", "הוראות התקנה ותחזוקה, בשפת השוק שלכם.", "גיליון אצווה עם דירוג הצבע, להזמנות חוזרות."];
(["eea","usca","us","qms"] as const).forEach((k) => { ((RAW_CERT_SCOPE[k] ?? {}) as Record<string, string>).he = CM_SCOPE[k]; });
(["nb","lab","ul","cb"] as const).forEach((k) => { ((RAW_CERT_ISSUER[k] ?? {}) as Record<string, string>).he = CM_ISSUER[k]; });
(["ce","rohs","ul","fcc","iso9001"] as const).forEach((k) => { ((RAW_CERT_USE[k] ?? {}) as Record<string, string>).he = CM_USE[k]; });
RAW_BUY_FAQ[0].q.he = "מהי כמות ההזמנה המינימלית?"; RAW_BUY_FAQ[0].a.he = "קרטון אחד לדוגמה. כמויות ייצור מתומחרות לפי דגם ולפי שוק, והמספר מופיע בהצעת המחיר לצד קוד הדגם — לא בעמוד הזה, שבו הוא יהיה שגוי לחצי מהקוראים.";
RAW_BUY_FAQ[1].q.he = "כמה זמן מההזמנה ועד המשלוח?"; RAW_BUY_FAQ[1].a.he = "דגמים מהמלאי יוצאים בשבעה עד עשרה ימים; טמפרטורת צבע מיוחדת, מיתוג פרטי או קרטון ייעודי מוסיפים חמישה־עשר עד עשרים יום לייצור. זמן השילוח הימי מופיע בעמוד השוק של המדינה שלכם.";
RAW_BUY_FAQ[2].q.he = "אפשר להשתמש בעמלן שלי?"; RAW_BUY_FAQ[2].a.he = "כן — ברירת המחדל היא FOB שנג'ן, ואפשר DDP דרך עמלן אם תעדיפו מספר אחד. ספרו לנו לפני ההזמנה, לא אחריה.";
RAW_CERT_FAQ[0].q.he = "אפשר לראות את התעודה לפני הזמנה?"; RAW_CERT_FAQ[0].a.he = "כן. בקשו את התיק עבור קוד הדגם שאתם שוקלים, ובדקו שהקוד בדוח תואם לקוד בחשבונית — הבדיקה הזאת היא כל מטרת הבקשה.";
RAW_CERT_FAQ[1].q.he = "האם הצהרת CE מכסה UL?"; RAW_CERT_FAQ[1].a.he = "לא. לכל שוק מערכת משלו: הצהרת CE לא אומרת דבר על UL 8750, ותיק UL לא אומר דבר על EN 62031. ספק שעונה „כן” על השאלה הזאת מספר לכם איזה מסמך אין לו.";


/* EL_COMMERCE */
const EL_CM_SCOPE: Record<string, string> = {
  "eea": "Ευρωπαϊκός Οικονομικός Χώρος",
  "usca": "ΗΠΑ / Καναδάς",
  "us": "ΗΠΑ",
  "qms": "Κάθε αγορά — σύστημα ποιότητας",
};
const EL_CM_ISSUER: Record<string, string> = {
  "nb": "Κοινοποιημένος φορέας",
  "lab": "Εργαστήριο δοκιμών",
  "ul": "UL Solutions",
  "cb": "Φορέας πιστοποίησης",
};
const EL_CM_USE: Record<string, string> = {
  "ce": "Γερμανία, και κάθε φάκελος συμμόρφωσης αγοραστή στην ΕΕ",
  "rohs": "Κάθε δήλωση εισαγωγής στην ΕΕ",
  "ul": "Άδειες σε ΗΠΑ και Καναδά· στον Καναδά απαιτείται cUL",
  "fcc": "Τροφοδοτικά και ελεγκτές στις ΗΠΑ",
  "iso9001": "Έλεγχοι προμηθευτών και διαγωνισμοί",
};
const EL_CM: Record<string, string> = {
  "buy.crumb": "Πώς αγοράζετε",
  "buy.title": "Πώς αγοράζετε μοντούλ LED: πρώτα γεωμετρία, προσφορά σε μία ημέρα",
  "buy.desc": "Τέσσερα βήματα από σχέδιο τομής έως πακεταρισμένο κιβώτιο: γεωμετρία, μοντέλο και πλήθος, δείγμα, και μετά παραγωγή με φωτογραφικές αναφορές. Πιστοποίηση και χρόνος ανά αγορά.",
  "buy.h1": "Στείλτε σχέδιο τομής, πάρτε μοντέλο και πλήθος",
  "buy.lead": "Τα περισσότερα πρώτα email ζητούν τιμή χωρίς βάθος, και η απάντηση αναγκαστικά είναι εικασία. Τα τέσσερα βήματα παρακάτω είναι η συντομότερη διαδρομή σε ένα νούμερο που μπορείτε να δώσετε στον πελάτη σας.",
  "buy.stepsEyebrow": "Διαδρομή παραγγελίας",
  "buy.stepsTitle": "Από το σχέδιο στο πακεταρισμένο κιβώτιο",
  "buy.prepEyebrow": "Έχετε έτοιμα",
  "buy.docsEyebrow": "Τι ταξιδεύει με το εμπόρευμα",
  "buy.faqEyebrow": "Πριν γράψετε",
  "buy.faqTitle": "Οι τρεις ερωτήσεις σε κάθε πρώτο email",
  "buy.cta": "Στείλτε τη γεωμετρία",
  "cert.crumb": "Πιστοποιήσεις",
  "cert.title": "Πιστοποιήσεις — τι διαθέτουμε και τι στέλνουμε με το εμπόρευμα",
  "cert.desc": "CE, RoHS, UL 8750, FCC Part 15 και ISO 9001 — πεδίο, εκδότης και τι καλύπτει πραγματικά ο φάκελος. Κανένα σήμα δεν δημοσιεύεται χωρίς έγγραφο πίσω του.",
  "cert.h1": "Τι είναι πιστοποιημένο, από ποιον και για ποια μοντέλα",
  "cert.lead": "Ένα πιστοποιητικό δεν αξίζει τίποτα αν δεν αναφέρει το μοντέλο σας. Ζητήστε τον φάκελο για τον ακριβή κωδικό που αγοράζετε και ελέγξτε ότι ο κωδικός στην έκθεση ταιριάζει με τον κωδικό στο τιμολόγιο.",
  "cert.note": "Οι αριθμοί πιστοποιητικών και η λίστα καλυπτόμενων μοντέλων δίνονται με την προσφορά, γιατί ο αριθμός σημαίνει κάτι μόνο δίπλα σε κωδικό μοντέλου. Τίποτα σε αυτόν τον ιστότοπο δεν παρουσιάζεται ως σήμα χωρίς έγγραφο πίσω του.",
  "cert.colStd": "Πρότυπο",
  "cert.colScope": "Αγορά",
  "cert.colIssuer": "Εκδίδεται από",
  "cert.colUse": "Πού ζητείται",
  "cert.faqEyebrow": "Ερωτήσεις αγοραστών",
  "cert.faqTitle": "Δύο ερωτήσεις που κρίνουν τον φάκελο",
  "t0": "Στείλτε τη γεωμετρία",
  "d0": "Κουτί ή γράμμα, πλάτος, ύψος και βάθος, και το υλικό της επιφάνειας. Μια φωτογραφία της τομής απαντά περισσότερα από μια παράγραφο περιγραφής.",
  "t1": "Πάρτε μοντέλο, βήμα και πλήθος",
  "d1": "Μία εργάσιμη ημέρα, με τη σειρά, το βήμα που βγαίνει από το βάθος σας, τον αριθμό μοντούλ, το μέγεθος τροφοδοτικού και εκτίμηση κόστους μέχρι τον προορισμό για την αγορά σας.",
  "t2": "Ανάψτε μια επιφάνεια πριν την παραγωγή",
  "d2": "Ένα χαρτοκιβώτιο στο κόστος συν μεταφορικά, ώστε απόσταση και χρώμα να κριθούν σε πραγματικό ακρυλικό και όχι σε καρτέλα χρωμάτων.",
  "t3": "Παραγωγή με φωτογραφικές αναφορές",
  "d3": "Φωτογραφίες στην αρχή, στο 70% και στο πακετάρισμα· μετά κράτηση στη γραμμή που περιγράφει η σελίδα της αγοράς σας. Ο θαλάσσιος χρόνος δίνεται ανά λιμάνι, όχι ως ένας παγκόσμιος αριθμός.",
  "prep0": "Σχέδιο τομής ή σκίτσο με διαστάσεις: σχήμα, πλάτος, ύψος, βάθος.",
  "prep1": "Το υλικό της επιφάνειας και το πάχος του, και αν είναι διαφανές, όπαλ ή χρωματιστό.",
  "prep2": "Η τάση τροφοδοσίας που υπάρχει στο έργο: 12V, 24V ή δίκτυο.",
  "prep3": "Η ποσότητα ανά μοντέλο και η ημερομηνία που πρέπει να κρεμαστεί η πινακίδα.",
  "prep4": "Η χώρα προορισμού και το λιμάνι, ώστε χρόνος και έγγραφα να κοστολογηθούν σωστά.",
  "docs0": "Τιμολόγιο και λίστα συσκευασίας, με κωδικό μοντέλου και κωδικό παρτίδας.",
  "docs1": "Δήλωση συμμόρφωσης και εκθέσεις δοκιμών για το μοντέλο του τιμολογίου.",
  "docs2": "Ετικέτα προϊόντος και ετικέτα κιβωτίου, στη γλώσσα της αγοράς σας.",
  "docs3": "Οδηγίες εγκατάστασης και συντήρησης, στη γλώσσα της αγοράς σας.",
  "docs4": "Φύλλο παρτίδας με την κατηγορία χρώματος, για επαναλαμβανόμενες παραγγελίες.",
  "scope.eea": "Ευρωπαϊκός Οικονομικός Χώρος",
  "scope.usca": "ΗΠΑ / Καναδάς",
  "scope.us": "ΗΠΑ",
  "scope.qms": "Κάθε αγορά — σύστημα ποιότητας",
  "issuer.nb": "Κοινοποιημένος φορέας",
  "issuer.lab": "Εργαστήριο δοκιμών",
  "issuer.ul": "UL Solutions",
  "issuer.cb": "Φορέας πιστοποίησης",
  "use.ce": "Γερμανία, και κάθε φάκελος συμμόρφωσης αγοραστή στην ΕΕ",
  "use.rohs": "Κάθε δήλωση εισαγωγής στην ΕΕ",
  "use.ul": "Άδειες σε ΗΠΑ και Καναδά· στον Καναδά απαιτείται cUL",
  "use.fcc": "Τροφοδοτικά και ελεγκτές στις ΗΠΑ",
  "use.iso9001": "Έλεγχοι προμηθευτών και διαγωνισμοί",
  "bfaq0q": "Ποια είναι η ελάχιστη ποσότητα παραγγελίας;",
  "bfaq0a": "Ένα χαρτοκιβώτιο για δείγμα. Οι ποσότητες παραγωγής κοστολογούνται ανά μοντέλο και ανά αγορά, και ο αριθμός βρίσκεται στην προσφορά δίπλα στον κωδικό μοντέλου — όχι σε αυτή τη σελίδα, όπου θα ήταν λάθος για τους μισούς αναγνώστες.",
  "bfaq1q": "Πόσος χρόνος από την παραγγελία έως την αποστολή;",
  "bfaq1a": "Τα μοντέλα στοκ φεύγουν σε επτά έως δέκα ημέρες· μια προσαρμοσμένη CCT, ιδιωτική ετικέτα ή ειδικό κιβώτιο προσθέτουν δεκαπέντε έως είκοσι ημέρες στην παραγωγή. Ο θαλάσσιος χρόνος βρίσκεται στη σελίδα αγοράς της χώρας σας.",
  "bfaq2q": "Μπορώ να χρησιμοποιήσω τον δικό μου μεταφορέα;",
  "bfaq2a": "Ναι — η προεπιλεγμένη προσφορά είναι FOB Shenzhen, και DDP είναι διαθέσιμο μέσω μεταφορέα αν προτιμάτε ένα νούμερο. Πείτε μας πριν την κράτηση, όχι μετά.",
  "cfaq0q": "Μπορώ να δω το πιστοποιητικό πριν παραγγείλω;",
  "cfaq0a": "Ναι. Ζητήστε τον φάκελο για τον κωδικό μοντέλου που εξετάζετε, και ελέγξτε ότι ο κωδικός στην έκθεση ταιριάζει με τον κωδικό στο τιμολόγιο — αυτός ο έλεγχος είναι όλο το νόημα της ερώτησης.",
  "cfaq1q": "Καλύπτει η δήλωση CE το UL;",
  "cfaq1a": "Όχι. Κάθε αγορά έχει δικό της σύστημα: μια δήλωση CE δεν λέει τίποτα για το UL 8750, και ένας φάκελος UL δεν λέει τίποτα για το EN 62031. Προμηθευτής που απαντά «ναι» σε αυτή την ερώτηση σας λέει ποιο έγγραφο δεν έχει.",
};
Object.keys(EL_CM).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_CM[k]; });
RAW_BUY_STEPS[0].t.el = "Στείλτε τη γεωμετρία"; RAW_BUY_STEPS[0].d.el = "Κουτί ή γράμμα, πλάτος, ύψος και βάθος, και το υλικό της επιφάνειας. Μια φωτογραφία της τομής απαντά περισσότερα από μια παράγραφο περιγραφής.";
RAW_BUY_STEPS[1].t.el = "Πάρτε μοντέλο, βήμα και πλήθος"; RAW_BUY_STEPS[1].d.el = "Μία εργάσιμη ημέρα, με τη σειρά, το βήμα που βγαίνει από το βάθος σας, τον αριθμό μοντούλ, το μέγεθος τροφοδοτικού και εκτίμηση κόστους μέχρι τον προορισμό για την αγορά σας.";
RAW_BUY_STEPS[2].t.el = "Ανάψτε μια επιφάνεια πριν την παραγωγή"; RAW_BUY_STEPS[2].d.el = "Ένα χαρτοκιβώτιο στο κόστος συν μεταφορικά, ώστε απόσταση και χρώμα να κριθούν σε πραγματικό ακρυλικό και όχι σε καρτέλα χρωμάτων.";
RAW_BUY_STEPS[3].t.el = "Παραγωγή με φωτογραφικές αναφορές"; RAW_BUY_STEPS[3].d.el = "Φωτογραφίες στην αρχή, στο 70% και στο πακετάρισμα· μετά κράτηση στη γραμμή που περιγράφει η σελίδα της αγοράς σας. Ο θαλάσσιος χρόνος δίνεται ανά λιμάνι, όχι ως ένας παγκόσμιος αριθμός.";
RAW_BUY_PREP.el = ["Σχέδιο τομής ή σκίτσο με διαστάσεις: σχήμα, πλάτος, ύψος, βάθος.", "Το υλικό της επιφάνειας και το πάχος του, και αν είναι διαφανές, όπαλ ή χρωματιστό.", "Η τάση τροφοδοσίας που υπάρχει στο έργο: 12V, 24V ή δίκτυο.", "Η ποσότητα ανά μοντέλο και η ημερομηνία που πρέπει να κρεμαστεί η πινακίδα.", "Η χώρα προορισμού και το λιμάνι, ώστε χρόνος και έγγραφα να κοστολογηθούν σωστά."];
RAW_BUY_DOCS.el = ["Τιμολόγιο και λίστα συσκευασίας, με κωδικό μοντέλου και κωδικό παρτίδας.", "Δήλωση συμμόρφωσης και εκθέσεις δοκιμών για το μοντέλο του τιμολογίου.", "Ετικέτα προϊόντος και ετικέτα κιβωτίου, στη γλώσσα της αγοράς σας.", "Οδηγίες εγκατάστασης και συντήρησης, στη γλώσσα της αγοράς σας.", "Φύλλο παρτίδας με την κατηγορία χρώματος, για επαναλαμβανόμενες παραγγελίες."];
(["eea","usca","us","qms"] as const).forEach((k) => { ((RAW_CERT_SCOPE[k] ?? {}) as Record<string, string>).el = EL_CM_SCOPE[k]; });
(["nb","lab","ul","cb"] as const).forEach((k) => { ((RAW_CERT_ISSUER[k] ?? {}) as Record<string, string>).el = EL_CM_ISSUER[k]; });
(["ce","rohs","ul","fcc","iso9001"] as const).forEach((k) => { ((RAW_CERT_USE[k] ?? {}) as Record<string, string>).el = EL_CM_USE[k]; });
RAW_BUY_FAQ[0].q.el = "Ποια είναι η ελάχιστη ποσότητα παραγγελίας;"; RAW_BUY_FAQ[0].a.el = "Ένα χαρτοκιβώτιο για δείγμα. Οι ποσότητες παραγωγής κοστολογούνται ανά μοντέλο και ανά αγορά, και ο αριθμός βρίσκεται στην προσφορά δίπλα στον κωδικό μοντέλου — όχι σε αυτή τη σελίδα.";
RAW_BUY_FAQ[1].q.el = "Πόσος χρόνος από την παραγγελία έως την αποστολή;"; RAW_BUY_FAQ[1].a.el = "Τα μοντέλα στοκ φεύγουν σε επτά έως δέκα ημέρες· μια προσαρμοσμένη CCT, ιδιωτική ετικέτα ή ειδικό κιβώτιο προσθέτουν δεκαπέντε έως είκοσι ημέρες. Ο θαλάσσιος χρόνος βρίσκεται στη σελίδα αγοράς της χώρας σας.";
RAW_BUY_FAQ[2].q.el = "Μπορώ να χρησιμοποιήσω τον δικό μου μεταφορέα;"; RAW_BUY_FAQ[2].a.el = "Ναι — η προεπιλεγμένη προσφορά είναι FOB Shenzhen, και DDP είναι διαθέσιμο μέσω μεταφορέα αν προτιμάτε ένα νούμερο. Πείτε μας πριν την κράτηση, όχι μετά.";
RAW_CERT_FAQ[0].q.el = "Μπορώ να δω το πιστοποιητικό πριν παραγγείλω;"; RAW_CERT_FAQ[0].a.el = "Ναι. Ζητήστε τον φάκελο για τον κωδικό που εξετάζετε, και ελέγξτε ότι ο κωδικός στην έκθεση ταιριάζει με τον κωδικό στο τιμολόγιο — αυτός ο έλεγχος είναι όλο το νόημα.";
RAW_CERT_FAQ[1].q.el = "Καλύπτει η δήλωση CE το UL;"; RAW_CERT_FAQ[1].a.el = "Όχι. Κάθε αγορά έχει δικό της σύστημα: μια δήλωση CE δεν λέει τίποτα για το UL 8750, και ένας φάκελος UL δεν λέει τίποτα για το EN 62031. Προμηθευτής που απαντά «ναι» σας λέει ποιο έγγραφο δεν έχει.";

export const BUY_STEPS = cleanDictList(RAW_BUY_STEPS) as { t: Record<Lang, string>; d: Record<Lang, string> }[];
export const BUY_PREP = cleanDict(RAW_BUY_PREP) as Record<Lang, string[]>;
export const BUY_DOCS = cleanDict(RAW_BUY_DOCS) as Record<Lang, string[]>;
export const CERT_SCOPE = cleanDictMap(RAW_CERT_SCOPE) as Record<string, Record<Lang, string>>;
export const CERT_ISSUER = cleanDictMap(RAW_CERT_ISSUER) as Record<string, Record<Lang, string>>;
export const CERT_USE = cleanDictMap(RAW_CERT_USE) as Record<string, Record<Lang, string>>;
export const BUY_FAQ = cleanDictList(RAW_BUY_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];
export const CERT_FAQ = cleanDictList(RAW_CERT_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];

/* Dutch (Nederlands) — /how-to-buy/ and /certifications/. */
const NL_COMMERCE: Record<string, string> = {
  'buy.crumb': 'Hoe te kopen',
  'buy.title': 'LED-modules kopen: eerst de geometrie, binnen een dag een offerte',
  'buy.desc': 'Vier stappen van een doorsnedetekening naar een gepakt karton: geometrie, model en aantal, sample, daarna productie met fotoverslagen. Certificering en transport per markt.',
  'buy.h1': 'Stuur een doorsnede, krijg een model en een aantal',
  'buy.lead': 'Bijna elke eerste mail vraagt om een prijs zonder diepte, en dan kan het antwoord alleen een gok zijn. De vier stappen hieronder zijn de kortste weg naar een getal dat u aan uw eigen klant kunt doorgeven.',
  'buy.stepsEyebrow': 'Bestelroute',
  'buy.stepsTitle': 'Van tekening naar gepakt karton',
  'buy.prepEyebrow': 'Houd dit bij de hand',
  'buy.docsEyebrow': 'Wat er met de zending meegaat',
  'buy.faqEyebrow': 'Voor u schrijft',
  'buy.faqTitle': 'De drie vragen in elke eerste mail',
  'buy.cta': 'Stuur de geometrie',
  'cert.crumb': 'Certificeringen',
  'cert.title': 'Certificeringen — wat wij hebben en wat met de goederen meegaat',
  'cert.desc': 'CE, RoHS, UL 8750, FCC Part 15 en ISO 9001 — bereik, uitgever en wat het dossier werkelijk dekt. Geen keurmerk zonder document erachter.',
  'cert.h1': 'Wat gecertificeerd is, door wie, en voor welke modellen',
  'cert.lead': 'Een certificaat is niets waard als uw model er niet in staat. Vraag het dossier op van precies de code die u koopt, en vergelijk de code op het rapport met de code op de factuur.',
  'cert.note': 'Certificaatnummers en de lijst met gedekte modellen gaan mee met de offerte, want een nummer zegt alleen iets naast een modelcode. Niets op deze site is een keurmerk zonder document erachter.',
  'cert.colStd': 'Norm',
  'cert.colScope': 'Markt',
  'cert.colIssuer': 'Uitgegeven door',
  'cert.colUse': 'Waar erom gevraagd wordt',
  'cert.faqEyebrow': 'Vragen van inkopers',
  'cert.faqTitle': 'Twee vragen die het dossier bepalen',
};
for (const key of Object.keys(NL_COMMERCE)) {
  const row = DICT[key];
  if (row) row.nl = NL_COMMERCE[key];
}

RAW_BUY_STEPS[0].t.nl = 'Stuur de geometrie';
RAW_BUY_STEPS[0].d.nl =
  'Bak of letter, breedte, hoogte en diepte, plus het vlakmateriaal. Een foto van de doorsnede beantwoordt meer dan een alinea beschrijving.';
RAW_BUY_STEPS[1].t.nl = 'Krijg model, steek en aantal';
RAW_BUY_STEPS[1].d.nl =
  'Eén werkdag, met de serie, de steek berekend uit uw diepte, het aantal modules, de voeding en een schatting van de landed cost voor uw markt.';
RAW_BUY_STEPS[2].t.nl = 'Laat een vlak oplichten vóór de serie';
RAW_BUY_STEPS[2].d.nl =
  'Eén karton tegen kostprijs plus vracht, zodat u steek en kleur beoordeelt op echt acryl in plaats van op een kleurenwaaier.';
RAW_BUY_STEPS[3].t.nl = 'Productie met fotoverslagen';
RAW_BUY_STEPS[3].d.nl =
  'Foto’s bij de start, bij 70 % en bij het pakken; daarna boeking op de route die uw marktpagina beschrijft. Zeetransit wordt per haven geoffreerd, niet als één wereldwijd getal.';

RAW_BUY_PREP.nl = [
  'De toepassing — lichtbak, doosletter of striplijn — en het vlakmateriaal.',
  'De markt, want certificering en stekker bepalen het model.',
  'Aantal per model, en de datum waarop de reclame moet hangen.',
];
RAW_BUY_DOCS.nl = [
  'Datasheet met vermogen, flux, bundel, IP en L70 van de exacte modelcode.',
  'Testrapporten voor de normen die uw markt vraagt — CE, UL, RCM, ECAS.',
  'Paklijst met modules per karton en de stringlengte.',
];

RAW_CERT_SCOPE.eea.nl = 'Europese Economische Ruimte';
RAW_CERT_SCOPE.usca.nl = 'Verenigde Staten / Canada';
RAW_CERT_SCOPE.us.nl = 'Verenigde Staten';
RAW_CERT_SCOPE.qms.nl = 'Elke markt — kwaliteitssysteem';

RAW_CERT_ISSUER.nb.nl = 'Aangemelde instantie';
RAW_CERT_ISSUER.lab.nl = 'Testlaboratorium';
RAW_CERT_ISSUER.ul.nl = 'UL Solutions';
RAW_CERT_ISSUER.cb.nl = 'Certificeringsinstelling';

RAW_CERT_USE.ce.nl = 'Duitsland, en elk compliance-dossier van een EU-koper';
RAW_CERT_USE.rohs.nl = 'Elke EU-importaangifte';
RAW_CERT_USE.ul.nl = 'Vergunningen in de VS en Canada; in Canada is cUL nodig';
RAW_CERT_USE.fcc.nl = 'Voedingen en controllers voor de VS';
RAW_CERT_USE.iso9001.nl = 'Leveranciersaudits en aanbestedingen';

RAW_BUY_FAQ[0].q.nl = 'Wat is de minimale bestelhoeveelheid?';
RAW_BUY_FAQ[0].a.nl =
  'Eén karton voor een sample. Seriële aantallen worden per model en per markt geoffreerd, en het getal staat in de offerte naast de modelcode — niet op deze pagina, waar het voor de helft van de lezers verkeerd zou zijn.';
RAW_BUY_FAQ[1].q.nl = 'Hoe lang van bestelling tot verzending?';
RAW_BUY_FAQ[1].a.nl =
  'Voorraadmodellen gaan in zeven tot tien dagen weg; een eigen CCT, private label of eigen karton voegt vijftien tot twintig dagen aan de productie toe. De zeetijd staat op de marktpagina van uw land.';
RAW_BUY_FAQ[2].q.nl = 'Kan ik mijn eigen expediteur gebruiken?';
RAW_BUY_FAQ[2].a.nl =
  'Ja — FOB Shenzhen is de standaardofferte, en DDP is mogelijk via een expediteur als u liever één getal ziet. Zeg het vóór de boeking, niet erna.';

RAW_CERT_FAQ[0].q.nl = 'Kan ik het certificaat zien voordat ik bestel?';
RAW_CERT_FAQ[0].a.nl =
  'Ja. Vraag het dossier op van de code die u overweegt en controleer of de code op het rapport overeenkomt met de code op de factuur — die controle is het hele punt van de vraag.';
RAW_CERT_FAQ[1].q.nl = 'Dekt een CE-verklaring ook UL?';
RAW_CERT_FAQ[1].a.nl =
  'Nee. Elke markt heeft zijn eigen regeling: een CE-verklaring zegt niets over UL 8750, en een UL-dossier zegt niets over EN 62031. Wie hier “ja” op antwoordt, vertelt u welk document hij niet heeft.';

/* NL_SYNC — the exports above are clean copies taken before the Dutch block ran,
   so the Dutch values are copied onto the exported bindings here. */
BUY_STEPS.forEach((x, i) => {
  x.t.nl = RAW_BUY_STEPS[i].t.nl ?? x.t.en;
  x.d.nl = RAW_BUY_STEPS[i].d.nl ?? x.d.en;
});
BUY_PREP.nl = RAW_BUY_PREP.nl ?? RAW_BUY_PREP.en;
BUY_DOCS.nl = RAW_BUY_DOCS.nl ?? RAW_BUY_DOCS.en;
for (const key of Object.keys(RAW_CERT_SCOPE)) {
  if (RAW_CERT_SCOPE[key].nl) CERT_SCOPE[key].nl = RAW_CERT_SCOPE[key].nl as string;
}
for (const key of Object.keys(RAW_CERT_ISSUER)) {
  if (RAW_CERT_ISSUER[key].nl) CERT_ISSUER[key].nl = RAW_CERT_ISSUER[key].nl as string;
}
for (const key of Object.keys(RAW_CERT_USE)) {
  if (RAW_CERT_USE[key].nl) CERT_USE[key].nl = RAW_CERT_USE[key].nl as string;
}
BUY_FAQ.forEach((x, i) => {
  x.q.nl = RAW_BUY_FAQ[i].q.nl ?? x.q.en;
  x.a.nl = RAW_BUY_FAQ[i].a.nl ?? x.a.en;
});
CERT_FAQ.forEach((x, i) => {
  x.q.nl = RAW_CERT_FAQ[i].q.nl ?? x.q.en;
  x.a.nl = RAW_CERT_FAQ[i].a.nl ?? x.a.en;
});

/* CS_WAVE */
((DICT['buy.crumb'] ?? {}) as Record<string, string>).cs = 'Jak nakupovat';
((DICT['buy.title'] ?? {}) as Record<string, string>).cs = 'Jak nakoupit LED moduly: nejdřív geometrie, nabídka do dne';
((DICT['buy.desc'] ?? {}) as Record<string, string>).cs = 'Čtyři kroky od řezu výkresem k zabalenému kartonu: geometrie, model a počet, vzorek, pak výroba s fotoreporty. Certifikace a přeprava podle trhu.';
((DICT['buy.h1'] ?? {}) as Record<string, string>).cs = 'Pošlete řez, dostanete model a počet';
((DICT['buy.lead'] ?? {}) as Record<string, string>).cs = 'Většina prvních e-mailů žádá cenu bez hloubky, a odpovědí pak může být jen odhad. Čtyři kroky níže jsou nejkratší cesta k číslu, které můžete nabídnout vlastnímu klientovi.';
((DICT['buy.stepsEyebrow'] ?? {}) as Record<string, string>).cs = 'Cesta objednávky';
((DICT['buy.stepsTitle'] ?? {}) as Record<string, string>).cs = 'Od výkresu k zabalenému kartonu';
((DICT['buy.prepEyebrow'] ?? {}) as Record<string, string>).cs = 'Připravte si';
((DICT['buy.docsEyebrow'] ?? {}) as Record<string, string>).cs = 'Co jde se zbožím';
((DICT['buy.faqEyebrow'] ?? {}) as Record<string, string>).cs = 'Než napíšete';
((DICT['buy.faqTitle'] ?? {}) as Record<string, string>).cs = 'Tři otázky, které obsahuje každý první e-mail';
((DICT['buy.cta'] ?? {}) as Record<string, string>).cs = 'Pošlete geometrii';
((DICT['cert.crumb'] ?? {}) as Record<string, string>).cs = 'Certifikace';
((DICT['cert.title'] ?? {}) as Record<string, string>).cs = 'Certifikace — co máme a co posíláme se zbožím';
((DICT['cert.desc'] ?? {}) as Record<string, string>).cs = 'CE, RoHS, UL 8750, FCC Part 15 a ISO 9001 — rozsah, vydavatel a co dokument skutečně pokrývá. Žádná značka tu není bez podkladu.';
((DICT['cert.h1'] ?? {}) as Record<string, string>).cs = 'Co je certifikované, kým a na které modely';
((DICT['cert.lead'] ?? {}) as Record<string, string>).cs = 'Certifikát nemá cenu, pokud v něm není váš model. Vyžádejte dokument pro přesný kód, který kupujete, a porovnejte kód na protokolu s kódem na faktuře.';
((DICT['cert.note'] ?? {}) as Record<string, string>).cs = 'Čísla certifikátů a seznam pokrytých modelů dodáváme s nabídkou, protože číslo znamená něco jen vedle kódu modelu. Nic na tomto webu není vydáváno za značku bez dokumentu.';
((DICT['cert.colStd'] ?? {}) as Record<string, string>).cs = 'Norma';
((DICT['cert.colScope'] ?? {}) as Record<string, string>).cs = 'Trh';
((DICT['cert.colIssuer'] ?? {}) as Record<string, string>).cs = 'Vydal';
((DICT['cert.colUse'] ?? {}) as Record<string, string>).cs = 'Kde se vyžaduje';
((DICT['cert.faqEyebrow'] ?? {}) as Record<string, string>).cs = 'Dotazy odběratelů';
((DICT['cert.faqTitle'] ?? {}) as Record<string, string>).cs = 'Dvě otázky, které rozhodnou dokument';
BUY_STEPS[0].t.cs = 'Pošlete geometrii';
BUY_STEPS[0].d.cs = 'Skříň nebo písmeno, šířka, výška a hloubka, plus materiál čela. Fotka řezu řekne víc než odstavec popisu.';
BUY_STEPS[1].t.cs = 'Dostanete model, rozteč a počet';
BUY_STEPS[1].d.cs = 'Jeden pracovní den, s řadou, roztečí z vaší hloubky, počtem modulů, velikostí zdroje a odhadem ceny včetně dopravy pro váš trh.';
BUY_STEPS[2].t.cs = 'Rozsviťte čelo před sérií';
BUY_STEPS[2].d.cs = 'Jeden karton za cenu plus doprava, aby se rozteč i barva daly posoudit na skutečném akrylátu, ne na barevnici.';
BUY_STEPS[3].t.cs = 'Výroba s fotoreporty';
BUY_STEPS[3].d.cs = 'Fotky na začátku, v 70 % a po zabalení; pak booking na lince, kterou popisuje stránka vašeho trhu. Námořní přeprava se cení podle přístavu, ne jedním globálním číslem.';
BUY_PREP.cs = ['Aplikace — světelná skříň, prostorové písmeno nebo pás — a materiál čela.', 'Trh, protože certifikace a zástrčka rozhodují o modelu.', 'Množství na model a datum, kdy musí být reklama na místě.'];
BUY_DOCS.cs = ['Datový list s příkonem, tokem, úhlem, IP a L70 pro přesný kód.', 'Protokoly o zkouškách podle norem, které vyžaduje váš trh — CE, UL, RCM, ECAS.', 'Packing list s počtem modulů v kartonu a délkou větve.'];
CERT_SCOPE['eea'].cs = 'Evropský hospodářský prostor';
CERT_SCOPE['usca'].cs = 'Spojené státy / Kanada';
CERT_SCOPE['us'].cs = 'Spojené státy';
CERT_SCOPE['qms'].cs = 'Každý trh — systém kvality';
CERT_ISSUER['nb'].cs = 'Notifikovaná osoba';
CERT_ISSUER['lab'].cs = 'Zkušební laboratoř';
CERT_ISSUER['ul'].cs = 'UL Solutions';
CERT_ISSUER['cb'].cs = 'Certifikační orgán';
CERT_USE['ce'].cs = 'Německo a složka shody každého odběratele v EU';
CERT_USE['rohs'].cs = 'Každé dovozní prohlášení do EU';
CERT_USE['ul'].cs = 'Povolení v USA a Kanadě; Kanada vyžaduje cUL';
CERT_USE['fcc'].cs = 'Zdroje a ovladače v USA';
CERT_USE['iso9001'].cs = 'Audity dodavatelů a výběrová řízení';
BUY_FAQ[0].q.cs = 'Jaké je minimální množství?';
BUY_FAQ[0].a.cs = 'Jeden karton na vzorek. Produkční množství se cení podle modelu a podle trhu a číslo stojí v nabídce vedle kódu modelu — ne na této stránce, kde by bylo pro polovinu čtenářů špatné.';
BUY_FAQ[1].q.cs = 'Jak dlouho trvá od objednávky k odeslání?';
BUY_FAQ[1].a.cs = 'Skladové modely odcházejí za sedm až deset dní; vlastní CCT, privátní etiketa nebo vlastní karton přidávají k sérii patnáct až dvacet dní. Námořní přeprava je na stránce trhu pro vaši zemi.';
BUY_FAQ[2].q.cs = 'Mohu použít vlastního speditéra?';
BUY_FAQ[2].a.cs = 'Ano — výchozí nabídka je FOB Šen-čen a přes speditéra je možné i DDP, pokud chcete jedno číslo. Řekněte to před bookingem, ne po něm.';
CERT_FAQ[0].q.cs = 'Mohu certifikát vidět před objednávkou?';
CERT_FAQ[0].a.cs = 'Ano. Vyžádejte dokument ke kódu, o kterém uvažujete, a zkontrolujte, že kód na protokolu odpovídá kódu na faktuře — ta kontrola je celý smysl dotazu.';
CERT_FAQ[1].q.cs = 'Kryje prohlášení CE i UL?';
CERT_FAQ[1].a.cs = 'Ne. Každý trh má vlastní režim: prohlášení CE neříká nic o UL 8750 a dokument UL nic o EN 62031. Dodavatel, který na to odpoví „ano“, vám říká, které dokumenty nemá.';
/* CS_SAFE */

/* RO_WAVE_COMMERCE */
((DICT['buy.crumb'] ?? {}) as Record<string, string>).ro = "Cum se cumpără";
((DICT['buy.title'] ?? {}) as Record<string, string>).ro = "Cum cumperi module LED: întâi geometria, oferta într-o zi";
((DICT['buy.desc'] ?? {}) as Record<string, string>).ro = "Patru pași de la un desen de secțiune la un carton ambalat: geometrie, model și număr, mostră, apoi producție cu rapoarte foto. Certificare și tranzit pe piață.";
((DICT['buy.h1'] ?? {}) as Record<string, string>).ro = "Trimite un desen de secțiune, primești model și număr";
((DICT['buy.lead'] ?? {}) as Record<string, string>).ro = "Majoritatea primelor e-mailuri cer un preț fără adâncime, iar răspunsul ar trebui ghicit. Cei patru pași de mai jos sunt calea cea mai scurtă spre o cifră pe care o poți da mai departe clientului tău.";
((DICT['buy.stepsEyebrow'] ?? {}) as Record<string, string>).ro = "Traseul comenzii";
((DICT['buy.stepsTitle'] ?? {}) as Record<string, string>).ro = "De la desen la carton ambalat";
((DICT['buy.prepEyebrow'] ?? {}) as Record<string, string>).ro = "Pregătește acestea";
((DICT['buy.docsEyebrow'] ?? {}) as Record<string, string>).ro = "Ce călătorește cu marfa";
((DICT['buy.faqEyebrow'] ?? {}) as Record<string, string>).ro = "Înainte să scrii";
((DICT['buy.faqTitle'] ?? {}) as Record<string, string>).ro = "Cele trei întrebări din fiecare prim e-mail";
((DICT['buy.cta'] ?? {}) as Record<string, string>).ro = "Trimite geometria";
((DICT['cert.crumb'] ?? {}) as Record<string, string>).ro = "Certificări";
((DICT['cert.title'] ?? {}) as Record<string, string>).ro = "Certificări — ce deținem și ce trimitem cu marfa";
((DICT['cert.desc'] ?? {}) as Record<string, string>).ro = "CE, RoHS, UL 8750, FCC Part 15 și ISO 9001 — domeniu, emitent și ce acoperă de fapt dosarul. Nicio insignă nu este publicată fără un document în spate.";
((DICT['cert.h1'] ?? {}) as Record<string, string>).ro = "Ce este certificat, de cine și pentru ce modele";
((DICT['cert.lead'] ?? {}) as Record<string, string>).ro = "Un certificat nu valorează nimic dacă nu-ți numește modelul. Cere dosarul pentru exact codul de model pe care îl cumperi și compară codul din raport cu codul din factură.";
((DICT['cert.note'] ?? {}) as Record<string, string>).ro = "Numerele certificatelor și lista modelelor acoperite se dau împreună cu oferta, pentru că numărul înseamnă ceva doar lângă un cod de model. Nimic pe acest site nu este prezentat ca insignă fără un document în spate.";
((DICT['cert.colStd'] ?? {}) as Record<string, string>).ro = "Standard";
((DICT['cert.colScope'] ?? {}) as Record<string, string>).ro = "Piață";
((DICT['cert.colIssuer'] ?? {}) as Record<string, string>).ro = "Emis de";
((DICT['cert.colUse'] ?? {}) as Record<string, string>).ro = "Unde se cere";
((DICT['cert.faqEyebrow'] ?? {}) as Record<string, string>).ro = "Întrebările cumpărătorilor";
((DICT['cert.faqTitle'] ?? {}) as Record<string, string>).ro = "Două întrebări care decid dosarul";
RAW_BUY_STEPS[0].t.ro = "Trimite geometria";
RAW_BUY_STEPS[0].d.ro = "Casetă sau literă, lățime, înălțime și adâncime, plus materialul feței. O fotografie a secțiunii spune mai mult decât un paragraf de descriere.";
RAW_BUY_STEPS[1].t.ro = "Primești model, pas și număr";
RAW_BUY_STEPS[1].d.ro = "O zi lucrătoare, cu seria, pasul dedus din adâncimea ta, numărul de module, mărimea sursei și o estimare a costului livrat pentru piața ta.";
RAW_BUY_STEPS[2].t.ro = "Aprinde o față înainte de serie";
RAW_BUY_STEPS[2].d.ro = "Un carton la cost plus transport, ca spațierea și culoarea să fie judecate pe acrilat real, nu pe o mostră de culoare.";
RAW_BUY_STEPS[3].t.ro = "Producție cu rapoarte foto";
RAW_BUY_STEPS[3].d.ro = "Fotografii la start, la 70 % și la ambalare; apoi rezervare pe ruta pe care o descrie pagina pieței tale. Tranzitul maritim se cotizează pe port, nu ca o cifră globală.";
RAW_BUY_PREP.ro = ["Aplicația — casetă luminoasă, literă volumetrică sau traseu de bandă — și materialul feței.", "Piața, pentru că certificarea și ștecherul decid modelul.", "Cantitatea pe model și data la care reclama trebuie să fie sus."];
RAW_BUY_DOCS.ro = ["Fișa tehnică pentru exact codul de model: putere, flux, unghi, IP și L70.", "Rapoartele de încercare pentru standardele cerute de piața ta — CE, UL, RCM, ECAS.", "Lista de ambalare cu module pe carton și lungimea ramurii."];
RAW_CERT_SCOPE['eea'].ro = "Spațiul Economic European";
RAW_CERT_SCOPE['usca'].ro = "Statele Unite / Canada";
RAW_CERT_SCOPE['us'].ro = "Statele Unite";
RAW_CERT_SCOPE['qms'].ro = "Toate piețele — sistem de calitate";
RAW_CERT_ISSUER['nb'].ro = "Organism notificat";
RAW_CERT_ISSUER['lab'].ro = "Laborator de încercări";
RAW_CERT_ISSUER['ul'].ro = "UL Solutions";
RAW_CERT_ISSUER['cb'].ro = "Organism de certificare";
RAW_CERT_USE['ce'].ro = "Germania și dosarul de conformitate al oricărui cumpărător din UE";
RAW_CERT_USE['rohs'].ro = "Orice declarație de import în UE";
RAW_CERT_USE['ul'].ro = "Autorizații în SUA și Canada; în Canada se cere cUL";
RAW_CERT_USE['fcc'].ro = "Surse și controlere pentru SUA";
RAW_CERT_USE['iso9001'].ro = "Audituri de furnizor și licitații";
RAW_BUY_FAQ[0].q.ro = "Care este comanda minimă?";
RAW_BUY_FAQ[0].a.ro = "Un carton pentru mostră. Cantitățile de producție se cotizează pe model și pe piață, iar numărul stă în ofertă lângă codul modelului — nu pe această pagină, unde ar fi greșit pentru jumătate dintre cumpărătorii care o citesc.";
RAW_BUY_FAQ[1].q.ro = "Cât durează de la comandă la expediere?";
RAW_BUY_FAQ[1].a.ro = "Modelele din stoc pleacă în șapte până la zece zile; o CCT personalizată, o etichetă proprie sau un carton dedicat adaugă cincisprezece până la douăzeci de zile la serie. Tranzitul maritim este pe pagina pieței țării tale.";
RAW_BUY_FAQ[2].q.ro = "Pot folosi casa mea de expediții?";
RAW_BUY_FAQ[2].a.ro = "Da — FOB Shenzhen este oferta implicită, iar DDP este disponibil printr-un expeditor dacă preferi o singură cifră. Spune-ne înainte de rezervare, nu după.";
RAW_CERT_FAQ[0].q.ro = "Pot vedea certificatul înainte de comandă?";
RAW_CERT_FAQ[0].a.ro = "Da. Cere dosarul pentru codul de model pe care îl ai în vedere și verifică dacă codul din raport corespunde celui din factură — această verificare este tot rostul întrebării.";
RAW_CERT_FAQ[1].q.ro = "Acoperă o declarație CE și UL?";
RAW_CERT_FAQ[1].a.ro = "Nu. Fiecare piață are propria schemă: o declarație CE nu spune nimic despre UL 8750, iar un dosar UL nu spune nimic despre EN 62031. Un furnizor care răspunde „da” la asta îți spune ce documente nu are.";
