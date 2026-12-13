import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDictList } from './fill';

/** Chrome + copy for the module-count calculator (/tools/module-count/). */

const DICT: Record<string, Record<Lang, string>> = {
  'calc.crumb': { en: 'Tools', zh: '工具', ar: 'أدوات', es: 'Herramientas', ru: 'Инструменты', de: 'Werkzeuge', fr: 'Outils', ja: 'ツール', ko: '도구', pt: 'Ferramentas', vi: 'Công cụ' },
  'calc.title': { en: 'How many LED modules do I need? — pitch and count calculator', zh: '一个灯箱要几颗 LED 模组？——间距与数量计算器', ar: 'كم وحدة LED أحتاج؟ — حاسبة المسافة والعدد', es: '¿Cuántos módulos LED necesito? Calculadora de paso y cantidad', ru: 'Сколько нужно LED-модулей? Калькулятор шага и количества', de: 'Wie viele LED-Module brauche ich? Rechner für Abstand und Stückzahl', fr: 'Combien de modules LED me faut-il ? Calculateur de pas et de quantité', ja: 'LED モジュールは何本必要？ — ピッチと本数の計算', ko: 'LED 모듈이 몇 개 필요할까? — 피치·수량 계산기', pt: 'Quantos módulos LED eu preciso? — calculadora de passo e quantidade', vi: 'Một hộp đèn cần bao nhiêu mô-đun LED? — máy tính bước và số lượng' },
  'calc.desc': { en: 'Enter the box width, height and depth: get the pitch, the module count, the string count, the load in watts and the driver size. Starting point for 160° optics, editable pitch.', zh: '输入灯箱的宽、高、深，得到间距、模组数、灯串数、总瓦数和电源规格。160° 光学下的起点值，间距可手改。', ar: 'أدخل عرض الصندوق وارتفاعه وعمقه لتحصل على المسافة وعدد الوحدات وعدد السلاسل والحمل بالواط وحجم المصدر. نقطة بداية لعدسة 160 درجة والمسافة قابلة للتعديل.', es: 'Introduzca ancho, alto y profundidad: obtiene paso, cantidad de módulos, cadenas, carga en vatios y tamaño de fuente. Punto de partida para óptica de 160°, paso editable.', ru: 'Введите ширину, высоту и глубину: получите шаг, количество модулей, число цепочек, нагрузку в ваттах и размер блока. Отправная точка для оптики 160°, шаг можно править.', de: 'Breite, Höhe und Tiefe eingeben: Sie erhalten Abstand, Modulzahl, Stranganzahl, Last in Watt und Netzteigröße. Startwert für 160°-Optik, Abstand änderbar.', fr: 'Saisissez largeur, hauteur et profondeur : vous obtenez le pas, le nombre de modules, de chaînes, la charge en watts et la taille d’alimentation. Point de départ pour optique 160°, pas modifiable.', ja: '箱の幅・高さ・奥行きを入れると、ピッチ・本数・列数・総ワット・電源容量が出ます。160° 光学系の出発値で、ピッチは変更できます。', ko: '박스의 가로·세로·깊이를 입력하면 피치, 모듈 수, 스트링 수, 총 와트, 전원 용량이 나옵니다. 160° 광학계 기준 출발값이며 피치는 수정할 수 있습니다.', pt: 'Informe largura, altura e profundidade da caixa: saem o passo, o número de módulos, o número de séries, a carga em watts e o porte do driver. Ponto de partida para óptica de 160°, passo editável.', vi: 'Nhập chiều rộng, chiều cao và độ sâu của hộp: ra bước, số mô-đun, số chuỗi, tổng tải watt và công suất nguồn. Điểm khởi đầu cho quang học 160°, bước sửa được.' },
  'calc.h1': { en: 'Pitch, count and load — from three numbers', zh: '三个数字，算出间距、数量和负载', ar: 'المسافة والعدد والحمل من ثلاثة أرقام', es: 'Paso, cantidad y carga a partir de tres cifras', ru: 'Шаг, количество и нагрузка — из трёх чисел', de: 'Abstand, Stückzahl und Last aus drei Zahlen', fr: 'Pas, quantité et charge à partir de trois chiffres', ja: '3 つの数字から、ピッチ・本数・負荷', ko: '세 숫자로 피치·수량·부하', pt: 'Passo, quantidade e carga — a partir de três números', vi: 'Bước, số lượng và tải — từ ba con số' },
  'calc.lead': { en: 'The pitch rule below holds for 160° lenses: start with the pitch in millimetres equal to the box depth in millimetres. Narrower optics allow wider spacing — edit the pitch and the count follows.', zh: '下面的间距规则适用于 160° 透镜：间距毫米数先取等于箱体深度毫米数。角度更窄的透镜可以放得更开——改间距，数量会跟着变。', ar: 'قاعدة المسافة أدناه تنطبق على عدسات 160 درجة: ابدأ بمسافة بالمليمترات تساوي عمق الصندوق. العدسات الأضيق تسمح بمسافة أوسع — عدّل المسافة ويتبعها العدد.', es: 'La regla de abajo vale para lentes de 160°: empiece con el paso en milímetros igual a la profundidad. Ópticas más cerradas permiten más separación: cambie el paso y la cantidad le sigue.', ru: 'Правило ниже — для линз 160°: шаг в миллиметрах равен глубине короба. Более узкая оптика допускает больший шаг — измените шаг, и количество пересчитается.', de: 'Die Regel unten gilt für 160°-Linsen: Abstand in mm gleich Kastentiefe in mm. Engere Optik erlaubt größeren Abstand — ändern Sie den Abstand, die Zahl folgt.', fr: 'La règle ci-dessous vaut pour des lentilles 160° : pas en millimètres égal à la profondeur. Une optique plus fermée autorise plus d’espacement : changez le pas, la quantité suit.', ja: '下の規則は 160° レンズ用です。間隔 mm ＝ 箱の深さ mm から始めます。より狭い光学系なら広げられます。ピッチを変えると本数も変わります。', ko: '아래 규칙은 160° 렌즈 기준입니다. 간격 mm를 박스 깊이 mm와 같게 시작합니다. 더 좁은 광학계는 간격을 넓힐 수 있으며, 피치를 바꾸면 수량이 따라옵니다.', pt: 'A regra abaixo vale para lentes de 160°: comece com o passo em milímetros igual à profundidade da caixa em milímetros. Óptica mais fechada aceita passo maior — edite o passo e a contagem acompanha.', vi: 'Quy tắc bước dưới đây dành cho thấu kính 160°: bắt đầu với bước tính bằng milimét đúng bằng độ sâu của hộp. Quang học hẹp hơn cho phép giãn rộng hơn — sửa bước, số lượng chạy theo.' },
  'calc.w': { en: 'Box width (mm)', zh: '灯箱宽度（mm）', ar: 'عرض الصندوق (مم)', es: 'Ancho (mm)', ru: 'Ширина (мм)', de: 'Breite (mm)', fr: 'Largeur (mm)', ja: '幅（mm）', ko: '가로(mm)', pt: 'Largura da caixa (mm)', vi: 'Chiều rộng hộp (mm)' },
  'calc.h': { en: 'Box height (mm)', zh: '灯箱高度（mm）', ar: 'ارتفاع الصندوق (مم)', es: 'Alto (mm)', ru: 'Высота (мм)', de: 'Höhe (mm)', fr: 'Hauteur (mm)', ja: '高さ（mm）', ko: '세로(mm)', pt: 'Altura da caixa (mm)', vi: 'Chiều cao hộp (mm)' },
  'calc.depth': { en: 'Depth (mm)', zh: '深度（mm）', ar: 'العمق (مم)', es: 'Profundidad (mm)', ru: 'Глубина (мм)', de: 'Tiefe (mm)', fr: 'Profondeur (mm)', ja: '奥行き（mm）', ko: '깊이(mm)', pt: 'Profundidade (mm)', vi: 'Độ sâu (mm)' },
  'calc.watt': { en: 'Watts per module', zh: '单颗瓦数', ar: 'واط لكل وحدة', es: 'Vatios por módulo', ru: 'Ватт на модуль', de: 'Watt je Modul', fr: 'Watts par module', ja: '1 本あたり W', ko: '모듈당 W', pt: 'Watts por módulo', vi: 'W mỗi mô-đun' },
  'calc.pitch': { en: 'Pitch (mm)', zh: '间距（mm）', ar: 'المسافة (مم)', es: 'Paso (mm)', ru: 'Шаг (мм)', de: 'Abstand (mm)', fr: 'Pas (mm)', ja: 'ピッチ（mm）', ko: '피치(mm)', pt: 'Passo (mm)', vi: 'Bước (mm)' },
  'calc.results': { en: 'Result', zh: '结果', ar: 'النتيجة', es: 'Resultado', ru: 'Результат', de: 'Ergebnis', fr: 'Résultat', ja: '計算結果', ko: '결과', pt: 'Resultado', vi: 'Kết quả' },
  'calc.rPitch': { en: 'Pitch in use', zh: '采用间距', ar: 'المسافة المستخدمة', es: 'Paso aplicado', ru: 'Принятый шаг', de: 'Verwendeter Abstand', fr: 'Pas retenu', ja: '採用ピッチ', ko: '적용 피치', pt: 'Passo em uso', vi: 'Bước đang dùng' },
  'calc.rModules': { en: 'Modules', zh: '模组数', ar: 'الوحدات', es: 'Módulos', ru: 'Модулей', de: 'Module', fr: 'Modules', ja: '本数', ko: '모듈 수', pt: 'Módulos', vi: 'Số mô-đun' },
  'calc.rStrings': { en: 'Strings of 30', zh: '30 颗一串，共', ar: 'سلاسل من 30', es: 'Cadenas de 30', ru: 'Цепочек по 30', de: 'Stränge à 30', fr: 'Chaînes de 30', ja: '30 本列', ko: '30개 스트링', pt: 'Séries de 30', vi: 'Chuỗi 30 mô-đun' },
  'calc.rWatts': { en: 'Load', zh: '总负载', ar: 'الحمل', es: 'Carga', ru: 'Нагрузка', de: 'Last', fr: 'Charge', ja: '負荷', ko: '부하', pt: 'Carga', vi: 'Tổng tải' },
  'calc.rPsu': { en: 'Driver at 80% headroom', zh: '电源（留 20% 余量）', ar: 'المصدر بهامش 20%', es: 'Fuente con 20% de margen', ru: 'Блок с запасом 20%', de: 'Netzteil mit 20% Reserve', fr: 'Alimentation avec 20% de marge', ja: '電源（20% 余裕）', ko: '전원(20% 여유)', pt: 'Driver com 80% de folga', vi: 'Nguồn, dư 20 %' },
  'calc.note': { en: 'A count, not a lighting design. Lux on the acrylic depends on the diffuser and the face material; if the face must hit a client’s lux figure, send the geometry and we will check it against the datasheet.', zh: '这是数量估算，不是照明设计。亚克力上的照度还取决于扩散板和面板材质；如果客户给了具体照度要求，把尺寸发过来，我们对着数据表核。', ar: 'هذا عدد لا تصميم إضاءة. اللوكس على الأكريليك يعتمد على الناشر ومادة الوجه؛ وإن كان على الوجه بلوغ رقم لوكس لعميل، أرسل الأبعاد ونراجعها على صحيفة البيانات.', es: 'Es un conteo, no un diseño de iluminación. El lux sobre el acrílico depende del difusor y del material de cara; si la cara debe alcanzar un lux del cliente, envíe la geometría y lo contrastamos con la ficha.', ru: 'Это расчёт количества, а не светотехнический проект. Люксы на акриле зависят от рассеивателя и материала лица; если нужно попасть в люксы клиента, пришлите геометрию — сверим по техлисту.', de: 'Eine Stückzahl, keine Lichtplanung. Die Lux auf dem Acryl hängen von Diffusor und Frontmaterial ab; muss die Fläche einen Lux-Wert des Kunden treffen, schicken Sie die Geometrie — wir prüfen gegen das Datenblatt.', fr: 'Un décompte, pas une étude d’éclairage. Les lux sur l’acrylique dépendent du diffuseur et du matériau de face ; si la face doit atteindre un lux client, envoyez la géométrie, nous vérifierons sur la fiche.', ja: '本数の目安であり、照明設計ではありません。アクリル上の照度は拡散板と面板素材で変わります。客先の照度目標がある場合は寸法をお送りください。データシートで確認します。', ko: '수량 추정이지 조명 설계가 아닙니다. 아크릴 위 조도는 확산판과 전면 재질에 따라 달라집니다. 고객이 조도 목표를 제시하면 치수를 보내 주십시오. 데이터시트로 확인합니다.', pt: 'É uma contagem, não um projeto luminotécnico. O lux no acrílico depende do difusor e do material da face; se a face precisa bater um número de lux do cliente, envie a geometria e conferimos contra a ficha técnica.', vi: 'Đây là phép đếm, không phải thiết kế chiếu sáng. Độ rọi trên mica còn phụ thuộc tấm khuếch tán và vật liệu mặt; nếu mặt phải đạt một mức lux khách đặt ra, hãy gửi hình học để chúng tôi đối chiếu với bảng thông số.' },
  'calc.cta': { en: 'Check it with us', zh: '让我们核一遍', ar: 'راجعها معنا', es: 'Verifíquelo con nosotros', ru: 'Сверить с нами', de: 'Mit uns prüfen', fr: 'Vérifier avec nous', ja: '当社で確認する', ko: '함께 검토하기', pt: 'Conferir com a gente', vi: 'Cùng kiểm tra lại' },
  'calc.faqTitle': { en: 'Two things the calculator cannot know', zh: '计算器不知道的两件事', ar: 'أمران لا تعرفهما الحاسبة', es: 'Dos cosas que la calculadora no sabe', ru: 'Две вещи, которых калькулятор не знает', de: 'Zwei Dinge, die der Rechner nicht weiß', fr: 'Deux choses que le calculateur ignore', ja: '計算機が知らない 2 つのこと', ko: '계산기가 모르는 두 가지', pt: 'Duas coisas que a calculadora não sabe', vi: 'Hai điều máy tính không thể biết' },
  'calc.related': { en: 'The arithmetic behind the rule: depth sets the pitch', zh: '规则背后的算术：深度决定间距', ar: 'الحساب خلف القاعدة: العمق يحدد المسافة', es: 'La aritmética de la regla: la profundidad fija el paso', ru: 'Арифметика правила: глубина задаёт шаг', de: 'Die Rechnung hinter der Regel: Die Tiefe setzt den Abstand', fr: 'L’arithmétique derrière la règle : la profondeur fixe le pas', ja: '規則の計算：深さがピッチを決める', ko: '규칙의 산수: 깊이가 피치를 정한다', pt: 'A aritmética por trás da regra: a profundidade define o passo', vi: 'Phép tính đứng sau quy tắc: độ sâu quyết định bước' },
};
withTW(DICT);

const RAW_CALC_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'Why does the count jump when I change the depth?', zh: '为什么一改深度，数量就跳？', ar: 'لماذا يقفز العدد عندما أغير العمق؟', es: '¿Por qué salta la cantidad al cambiar la profundidad?', ru: 'Почему количество скачет при смене глубины?', de: 'Warum springt die Zahl, wenn ich die Tiefe ändere?', fr: 'Pourquoi le compte saute-t-il quand je change la profondeur ?', ja: '深さを変えると本数が大きく変わるのはなぜ？', ko: '깊이를 바꾸면 수량이 왜 크게 변하나요?', pt: 'Por que a profundidade define o passo' },
    a: { en: 'The pitch follows the depth, and the count follows the square of the pitch: halving the depth roughly quadruples the modules for the same face. That is the arithmetic a thin box punishes.', zh: '间距跟着深度走，数量跟间距的平方走：深度减半，同一块面大致要多四倍的模组。薄箱的成本压力就在这条式子里。', ar: 'المسافة تتبع العمق، والعدد يتبع مربع المسافة: خفض العمق إلى النصف يضاعف الوحدات نحو أربع مرات لنفس الوجه. هذا هو حساب الصندوق الرقيق.', es: 'El paso sigue a la profundidad y la cantidad al cuadrado del paso: reducir la profundidad a la mitad casi cuadruplica los módulos de una misma cara.', ru: 'Шаг следует за глубиной, количество — за квадратом шага: уменьшение глубины вдвое почти вчетверо увеличивает число модулей на том же лице.', de: 'Der Abstand folgt der Tiefe, die Zahl dem Quadrat des Abstands: halbe Tiefe bedeutet fast vierfache Modulzahl auf derselben Fläche.', fr: 'Le pas suit la profondeur, la quantité suit le carré du pas : diviser la profondeur par deux quadruple presque les modules sur une même face.', ja: 'ピッチは深さに従い、本数はピッチの二乗に従います。深さを半分にすると同じ面でモジュールはほぼ 4 倍。薄い箱のコストはこの式に出ます。', ko: '피치는 깊이를 따르고 수량은 피치의 제곱을 따릅니다. 깊이를 절반으로 줄이면 같은 면에 모듈이 거의 네 배 필요합니다.', pt: 'Com óptica de 160° o feixe só abre o suficiente para se cruzar com o vizinho quando a distância até a face é da ordem do passo. Aproximar um do outro sem mudar a lente deixa listras; abrir demais deixa faixas escuras.' },
  },
  {
    q: { en: 'Does the result include drivers and cable?', zh: '结果含电源和线材吗？', ar: 'هل تشمل النتيجة المصادر والكابل؟', es: '¿El resultado incluye fuentes y cable?', ru: 'Входят ли блоки и кабель?', de: 'Sind Netzteile und Kabel enthalten?', fr: 'Le résultat inclut-il alimentations et câble ?', ja: '電源とケーブルは含まれますか？', ko: '결과에 전원과 케이블도 포함되나요?', pt: 'A calculadora considera o difusor' },
    a: { en: 'The load line gives you the driver size with 20% headroom; cable, connectors and the number of drivers per box are quoted per project, because run length decides the cable section.', zh: '负载那一行已经按 20% 余量给了电源规格；线材、接头以及一箱配几个电源按项目报，因为走线长度决定线径。', ar: 'سطر الحمل يعطيك حجم المصدر بهامش 20%؛ أما الكبل والموصلات وعدد المصادر لكل صندوق فتُسعَّر لكل مشروع، لأن طول الخط يحدد مقطع الكبل.', es: 'La línea de carga le da el tamaño de fuente con 20% de margen; cable, conectores y número de fuentes por caja se cotizan por proyecto, porque la longitud decide la sección.', ru: 'Строка нагрузки даёт размер блока с запасом 20%; кабель, разъёмы и число блоков на короб считаются по проекту — длина линии определяет сечение.', de: 'Die Lastzeile liefert die Netzteilgröße mit 20% Reserve; Kabel, Stecker und Netzteile je Kasten werden pro Projekt kalkuliert, weil die Länge den Querschnitt bestimmt.', fr: 'La ligne de charge donne la taille d’alimentation avec 20% de marge ; câble, connecteurs et nombre d’alimentations par caisson sont chiffrés par projet, la longueur décidant la section.', ja: '負荷の行が 20% 余裕込みの電源容量です。ケーブル・コネクタ・1 箱あたりの電源台数は案件ごとにお見積もりします。線長で断面が決まるためです。', ko: '부하 행이 20% 여유를 포함한 전원 용량입니다. 케이블, 커넥터, 박스당 전원 수는 프로젝트별로 견적합니다. 배선 길이가 단면을 정하기 때문입니다.', pt: 'Não. Ela conta módulos, não lux. A transmissão do acrílico leitoso fica na faixa de 40–55% segundo o fabricante, e o número final de lux depende disso e da cor da face — por isso a conferência é por desenho.' },
  },
];
withTW(RAW_CALC_FAQ);

/* Thai tool copy. */
const TH_CALC: Record<string, string> = {
  'calc.crumb': 'เครื่องมือ',
  'calc.title': 'ป้ายหนึ่งป้ายต้องใช้โมดูล LED กี่โมดูล — เครื่องคำนวณ pitch และจำนวน',
  'calc.desc': 'ใส่ความกว้าง ความสูง และความลึกของกล่อง แล้วได้ pitch จำนวนโมดูล จำนวนสาย โหลดเป็นวัตต์ และขนาดดราฟเวอร์ เป็นค่าตั้งต้นสำหรับเลนส์ 160° และแก้ pitch ได้',
  'calc.h1': 'pitch จำนวน และโหลด — จากสามตัวเลข',
  'calc.lead': 'กฎ pitch ด้านล่างใช้กับเลนส์ 160°: เริ่มจาก pitch หน่วยมิลลิเมตรเท่ากับความลึกของกล่องเป็นมิลลิเมตร เลนส์ที่แคบกว่าจะเว้นระยะได้กว้างกว่า — แก้ pitch แล้วจำนวนจะตามมา',
  'calc.w': 'ความกว้างกล่อง (มม.)',
  'calc.h': 'ความสูงกล่อง (มม.)',
  'calc.depth': 'ความลึก (มม.)',
  'calc.watt': 'วัตต์ต่อโมดูล',
  'calc.pitch': 'pitch (มม.)',
  'calc.results': 'ผลลัพธ์',
  'calc.rPitch': 'pitch ที่ใช้',
  'calc.rModules': 'จำนวนโมดูล',
  'calc.rStrings': 'สายละ 30 โมดูล',
  'calc.rWatts': 'โหลด',
  'calc.rPsu': 'ดราฟเวอร์เมื่อใช้ที่ 80 % ของพิกัด',
  'calc.note': 'นี่คือการนับจำนวน ไม่ใช่งานออกแบบแสง ค่า lux บนอะคริลิกยังขึ้นกับแผ่นกระจายแสงและวัสดุหน้า ถ้าหน้าป้ายต้องได้ lux ตามที่ลูกค้ากำหนด ส่งขนาดมา เราจะเทียบกับเอกสารข้อมูลให้',
  'calc.cta': 'ให้เราช่วยตรวจ',
  'calc.faqTitle': 'สองเรื่องที่เครื่องคำนวณไม่รู้',
  'calc.related': 'คณิตศาสตร์เบื้องหลังกฎ: ความลึกกำหนด pitch',
};
withTW(TH_CALC);
for (const key of Object.keys(TH_CALC)) DICT[key].th = TH_CALC[key];

RAW_CALC_FAQ[0].q.th = 'ทำไมจำนวนกระโดดเมื่อเปลี่ยนความลึก';
RAW_CALC_FAQ[0].a.th = 'pitch ตามความลึก และจำนวนตามกำลังสองของ pitch: ลดความลึกครึ่งหนึ่ง จำนวนโมดูลบนหน้าเดิมจะราวสี่เท่า นั่นคือคณิตศาสตร์ที่กล่องตื้นต้องจ่าย';
RAW_CALC_FAQ[1].q.th = 'ผลลัพธ์รวมดราฟเวอร์และสายไฟไหม';
RAW_CALC_FAQ[1].a.th = 'บรรทัดโหลดให้ขนาดดราฟเวอร์ที่เผื่อ 20 % แล้ว ส่วนสายไฟ หัวต่อ และจำนวนดราฟเวอร์ต่อกล่องคิดเป็นรายโปรเจกต์ เพราะความยาวสายเป็นตัวกำหนดขนาดสาย';

/* Italian tool copy. */
const IT_CALC: Record<string, string> = {
  'calc.crumb': 'Strumenti',
  'calc.title': 'Quanti moduli LED mi servono? — calcolatore di passo e quantità',
  'calc.desc': 'Inserite larghezza, altezza e profondità della cassa: ottenete il passo, il numero di moduli, il numero di serie, il carico in watt e la taglia dell’alimentatore. Punto di partenza per ottiche a 160°, passo modificabile.',
  'calc.h1': 'Passo, quantità e carico — da tre numeri',
  'calc.lead': 'La regola del passo qui sotto vale per le lenti a 160°: si parte con il passo in millimetri pari alla profondità del cassone in millimetri. Ottiche più strette permettono passo più largo: modificate il passo e il numero segue.',
  'calc.note': 'Un conteggio, non un progetto illuminotecnico. I lux sull’acrilico dipendono dal diffusore e dal materiale della faccia; se la faccia deve raggiungere i lux chiesti dal cliente, mandate la geometria e la verifichiamo sul datasheet.',
  'calc.cta': 'Verifichiamolo insieme',
  'calc.faqTitle': 'Due cose che il calcolatore non può sapere',
  'calc.w': 'Larghezza cassone (mm)',
  'calc.h': 'Altezza cassone (mm)',
  'calc.depth': 'Profondità (mm)',
  'calc.watt': 'Watt per modulo',
  'calc.pitch': 'Passo (mm)',
  'calc.results': 'Risultato',
  'calc.rPitch': 'Passo in uso',
  'calc.rModules': 'Moduli',
  'calc.rStrings': 'Stringhe da 30',
  'calc.rWatts': 'Carico',
  'calc.rPsu': 'Alimentatore con 80% di margine',
  'calc.related': 'L’aritmetica dietro la regola: la profondità decide il passo',
};
withTW(IT_CALC);
for (const k of Object.keys(IT_CALC)) if (DICT[k]) DICT[k].it = IT_CALC[k];

/* Indonesian overlay. */
const ID_CALC: Record<string, string> = {
  'calc.crumb': 'Alat',
  'calc.title': 'Berapa modul LED yang saya butuhkan? — kalkulator pitch dan jumlah',
  'calc.desc': 'Masukkan lebar, tinggi, dan kedalaman kotak: keluar pitch, jumlah modul, jumlah rangkaian, beban dalam watt, dan ukuran catu daya. Titik awal untuk optik 160°, pitch bisa diubah.',
  'calc.h1': 'Pitch, jumlah, dan beban — dari tiga angka',
  'calc.lead': 'Aturan pitch di bawah berlaku untuk lensa 160°: mulai dari pitch dalam milimeter yang sama dengan kedalaman kotak dalam milimeter. Optik lebih sempit memungkinkan jarak lebih lebar — ubah pitch dan jumlahnya mengikuti.',
  'calc.w': 'Lebar kotak (mm)',
  'calc.h': 'Tinggi kotak (mm)',
  'calc.depth': 'Kedalaman (mm)',
  'calc.watt': 'Watt per modul',
  'calc.pitch': 'Pitch (mm)',
  'calc.results': 'Hasil',
  'calc.rPitch': 'Pitch yang dipakai',
  'calc.rModules': 'Modul',
  'calc.rStrings': 'Rangkaian isi 30',
  'calc.rWatts': 'Beban',
  'calc.rPsu': 'Catu daya dengan margin 80%',
  'calc.note': 'Ini hitungan jumlah, bukan desain pencahayaan. Lux pada akrilik bergantung pada diffuser dan bahan muka; bila muka harus mencapai angka lux dari klien, kirim geometrinya dan kami cocokkan dengan lembar data.',
  'calc.cta': 'Periksa bersama kami',
  'calc.faqTitle': 'Dua hal yang tidak bisa diketahui kalkulator',
  'calc.related': 'Aritmetika di balik aturan: kedalaman menentukan pitch',
};
withTW(ID_CALC);
for (const k of Object.keys(ID_CALC)) if (DICT[k]) DICT[k].id = ID_CALC[k];

const TR_DICT: Record<string, string> = {
  'calc.crumb': 'Araçlar',
  'calc.title': 'Kaç LED modül gerekir? — aralık ve adet hesaplayıcı',
  'calc.desc': 'Kutu genişliği, yüksekliği ve derinliğini girin: aralığı, modül adedini, string sayısını, vat cinsinden yükü ve sürücü boyunu alın. 160° optikler için başlangıç noktası, aralık düzenlenebilir.',
  'calc.h1': 'Aralık, adet ve yük — üç sayıdan',
  'calc.lead': 'Aşağıdaki aralık kuralı 160° lensler için geçerlidir: milimetre cinsinden aralık, milimetre cinsinden kutu derinliğine eşit başlar. Daha dar optikler daha geniş aralığa izin verir — aralığı değiştirin, adet onu izler.',
  'calc.w': 'Kutu genişliği (mm)',
  'calc.h': 'Kutu yüksekliği (mm)',
  'calc.depth': 'Derinlik (mm)',
  'calc.watt': 'Modül başına vat',
  'calc.pitch': 'Aralık (mm)',
  'calc.results': 'Sonuç',
  'calc.rPitch': 'Kullanılan aralık',
  'calc.rModules': 'Modül',
  'calc.rStrings': '30’luk string',
  'calc.rWatts': 'Yük',
  'calc.rPsu': '%80 pay ile sürücü',
  'calc.note': 'Bir adet hesabı, aydınlatma tasarımı değil. Akrilik üzerindeki lüks difüzöre ve yüzey malzemesine bağlıdır; yüzey müşterinin verdiği lüks değerine ulaşmak zorundaysa geometriyi gönderin, veri sayfasına karşı kontrol edelim.',
  'calc.cta': 'Bizimle kontrol edin',
  'calc.faqTitle': 'Hesaplayıcının bilemeyeceği iki şey',
  'calc.related': 'Kuralın arkasındaki aritmetik: derinlik aralığı belirler',
};
for (const key of Object.keys(TR_DICT)) DICT[key].tr = TR_DICT[key];

export function cl(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}


/* Hindi tool copy — module count and pitch. */
const HI_CALC: Record<string, string> = {
  'calc.crumb': 'टूल',
  'calc.title': 'कितने LED मॉड्यूल चाहिए? — पिच और संख्या कैलकुलेटर',
  'calc.desc': 'बॉक्स की चौड़ाई, ऊँचाई और गहराई डालें: पिच, मॉड्यूल संख्या, स्ट्रिंग संख्या, वाट में लोड और ड्राइवर का साइज़ मिलेगा। 160° ऑप्टिक्स के लिए शुरुआती बिंदु, पिच बदली जा सकती है।',
  'calc.h1': 'तीन संख्याओं से पिच, संख्या और लोड',
  'calc.lead': 'नीचे दिया नियम 160° लेंस के लिए है: पिच के मिलीमीटर बॉक्स की गहराई के मिलीमीटर के बराबर लेकर शुरू करें। संकरा ऑप्टिक ज़्यादा दूरी देता है — पिच बदलें, संख्या साथ बदल जाएगी।',
  'calc.w': 'बॉक्स की चौड़ाई (मिमी)',
  'calc.h': 'बॉक्स की ऊँचाई (मिमी)',
  'calc.depth': 'गहराई (मिमी)',
  'calc.watt': 'प्रति मॉड्यूल वाट',
  'calc.pitch': 'पिच (मिमी)',
  'calc.results': 'नतीजा',
  'calc.rPitch': 'इस्तेमाल हुई पिच',
  'calc.rModules': 'मॉड्यूल',
  'calc.rStrings': '30 के स्ट्रिंग',
  'calc.rWatts': 'लोड',
  'calc.rPsu': '80% हेडरूम पर ड्राइवर',
  'calc.note': 'यह संख्या है, लाइटिंग डिज़ाइन नहीं। ऐक्रिलिक पर लक्स डिफ्यूज़र और फेस के मटीरियल पर निर्भर है; अगर फेस को ग्राहक के लक्स आंकड़े तक पहुँचना है, ज्यामिति भेजें और हम डेटाशीट से मिलाकर जाँचेंगे।',
  'calc.cta': 'हमसे जाँच कराएं',
  'calc.faqTitle': 'दो बातें जो कैलकुलेटर नहीं जान सकता',
  'calc.related': 'नियम के पीछे का गणित: गहराई पिच तय करती है'
};
for (const key of Object.keys(HI_CALC)) DICT[key].hi = HI_CALC[key];
RAW_CALC_FAQ[0].q.hi = 'गहराई बदलने पर संख्या क्यों उछलती है?';
RAW_CALC_FAQ[0].a.hi = 'पिच गहराई के पीछे चलती है और संख्या पिच के वर्ग के पीछे: गहराई आधी करने पर उसी फेस के लिए मॉड्यूल लगभग चार गुना हो जाते हैं। पतले बॉक्स की क़ीमत इसी गणित में है।';
RAW_CALC_FAQ[1].q.hi = 'क्या नतीजे में ड्राइवर और केबल शामिल हैं?';
RAW_CALC_FAQ[1].a.hi = 'लोड वाली पंक्ति 20% हेडरूम के साथ ड्राइवर का साइज़ देती है; केबल, कनेक्टर और प्रति बॉक्स कितने ड्राइवर — यह प्रोजेक्ट के हिसाब से कोट होता है, क्योंकि रन की लंबाई केबल का साइज़ तय करती है।';

/* HE_CALC */
const HE_CALC: Record<string, string> = {
  "calc.crumb": "מחשבונים",
  "calc.title": "כמה מודולי LED אני צריך? — מחשבון מרווח וכמות",
  "calc.desc": "הזינו רוחב, גובה ועומק תיבה: קבלו את המרווח, מספר המודולים, מספר המקטעים, העומס בוואט וגודל הספק. נקודת פתיחה לאופטיקה של 160°, מרווח ניתן לעריכה.",
  "calc.h1": "מרווח, כמות ועומס — משלושה מספרים",
  "calc.lead": "כלל המרווח שלמטה תקף לעדשות של 160°: התחילו במרווח במילימטרים ששווה לעומק התיבה במילימטרים. אופטיקה צרה יותר מאפשרת מרווח רחב יותר — ערכו את המרווח והכמות תעקוב.",
  "calc.w": "רוחב תיבה (מ״מ)",
  "calc.h": "גובה תיבה (מ״מ)",
  "calc.depth": "עומק (מ״מ)",
  "calc.watt": "וואט למודול",
  "calc.pitch": "מרווח (מ״מ)",
  "calc.results": "תוצאה",
  "calc.rPitch": "מרווח בשימוש",
  "calc.rModules": "מודולים",
  "calc.rStrings": "מקטעים של 30",
  "calc.rWatts": "עומס",
  "calc.rPsu": "ספק ב־80% מרווח",
  "calc.note": "זו כמות, לא תכנון תאורה. רמת הלוקס על האקריליק תלויה במפזר ובחומר הפנים; אם הפנים צריך לעמוד במספר לוקס של לקוח, שלחו את הגאומטריה ונבדוק אותה מול גיליון הנתונים.",
  "calc.cta": "לבדוק איתנו",
  "calc.faqTitle": "שני דברים שהמחשבון לא יכול לדעת",
  "calc.related": "החישוב שמאחורי הכלל: העומק קובע את המרווח",
  "q": "למה הכמות קופצת כשאני משנה את העומק?",
  "a": "המרווח עוקב אחרי העומק, והכמות עוקבת אחרי ריבוע המרווח: חצי עומק מביא לפי ארבעה מודולים לאותו שטח. זו החשבונאות שתיבה דקה גובה.",
};
Object.keys(HE_CALC).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_CALC[k]; });
RAW_CALC_FAQ[0].q.he = "למה הכמות קופצת כשאני משנה את העומק?";
RAW_CALC_FAQ[0].a.he = "המרווח עוקב אחרי העומק, והכמות עוקבת אחרי ריבוע המרווח: חצי עומק מביא לפי ארבעה מודולים לאותו שטח. זו החשבונאות שתיבה דקה גובה.";
RAW_CALC_FAQ[1].q.he = "האם התוצאה כוללת ספקים וכבל?";
RAW_CALC_FAQ[1].a.he = "שורת העומס נותנת גודל ספק עם 20% מרווח; כבל, מחברים ומספר הספקים לתיבה מתומחרים לפי פרויקט, כי אורך הקו קובע את חתך הכבל.";

export const CALC_FAQ = cleanDictList(RAW_CALC_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];
const ID_CALC_FAQ: { q: string; a: string }[] = [
  { q: 'Mengapa jumlahnya melonjak saat kedalaman saya ubah?', a: 'Pitch mengikuti kedalaman, dan jumlah mengikuti kuadrat pitch: kedalaman dipotong setengah membuat jumlah modul pada muka yang sama kurang lebih empat kali lipat. Itulah aritmetika yang harus dibayar oleh kotak yang tipis.' },
  { q: 'Apakah hasilnya sudah termasuk catu daya dan kabel?', a: 'Baris beban memberi ukuran catu daya dengan margin 20%; kabel, konektor, dan jumlah catu daya per kotak dihitung per proyek, karena panjang jalur menentukan penampang.' },
];
withTW(CALC_FAQ);
ID_CALC_FAQ.forEach((f, i) => {
  if (CALC_FAQ[i]) { CALC_FAQ[i].q.id = f.q; CALC_FAQ[i].a.id = f.a; }
});

const VI_CALC_FAQ: { q: string; a: string }[] = [
  { q: 'Vì sao số lượng nhảy khi tôi đổi độ sâu?', a: 'Bước đi theo độ sâu, số lượng đi theo bình phương của bước: giảm độ sâu một nửa thì số mô-đun trên cùng một mặt tăng gần bốn lần. Đó là phép tính mà hộp nông phải trả.' },
  { q: 'Kết quả có gồm nguồn và dây không?', a: 'Dòng tải đã cho ra cỡ nguồn với dự phòng 20%; dây, đầu nối và số nguồn mỗi hộp báo theo từng dự án, vì chiều dài nhánh quyết định tiết diện dây.' },
];
withTW(VI_CALC_FAQ);
VI_CALC_FAQ.forEach((f, i) => {
  if (CALC_FAQ[i]) { CALC_FAQ[i].q.vi = f.q; CALC_FAQ[i].a.vi = f.a; }
});

const IT_CALC_FAQ: { q: string; a: string }[] = [
  { q: 'Perché il conteggio salta quando cambio la profondità?', a: 'Il passo segue la profondità e il numero segue il quadrato del passo: dimezzare la profondità quadruplica all’incirca i moduli a parità di faccia. È l’aritmetica che un cassone sottile fa pagare.' },
  { q: 'Il risultato include alimentatori e cavo?', a: 'La riga del carico dà la taglia dell’alimentatore con il 20% di margine; cavo, connettori e numero di alimentatori per cassone si quotano per progetto, perché la lunghezza della tratta decide la sezione.' },
];
withTW(IT_CALC_FAQ);
IT_CALC_FAQ.forEach((f, i) => {
  if (CALC_FAQ[i]) { CALC_FAQ[i].q.it = f.q; CALC_FAQ[i].a.it = f.a; }
});


/* Turkish FAQ copy. */
CALC_FAQ[0].q.tr = 'Derinliği değiştirdiğimde sayı neden fırlıyor';
CALC_FAQ[0].a.tr = 'Aralık derinliği izler, sayı ise aralığın karesini: derinliği yarıya indirmek aynı yüz için modül sayısını kabaca dörde katlar. İnce kutunun maliyet baskısı tam bu aritmetikte.';
CALC_FAQ[1].q.tr = 'Sonuç sürücüleri ve kabloyu içeriyor mu';
CALC_FAQ[1].a.tr = 'Yük satırı sürücü gücünü %20 payla verir; kablo, konnektörler ve kutu başına sürücü sayısı proje bazında fiyatlanır, çünkü kesiti hat uzunluğu belirler.';

/* Malay tool copy — module count. */
const MS_CALC: Record<string, string> = {
  'calc.h1': 'Jarak modul, bilangan dan beban — daripada tiga angka',
  'calc.lead': 'Peraturan jarak di bawah untuk kanta 160°: mulakan dengan jarak dalam milimeter sama dengan kedalaman kotak dalam milimeter. Optik yang lebih sempit membenarkan jarak lebih lebar — ubah jarak, bilangan mengikut.',
  'calc.note': 'Ini kiraan bilangan, bukan reka bentuk pencahayaan. Lux pada akrilik juga bergantung pada penyebar dan bahan muka; jika muka mesti mencapai angka lux yang ditetapkan pelanggan, hantar geometrinya dan kami semak dengan helaian data.',
  'calc.faqTitle': 'Dua perkara yang kalkulator tidak boleh tahu',
  'calc.related': 'Aritmetik di sebalik peraturan: kedalaman menentukan jarak',
  'calc.crumb': 'Alat',
  'calc.title': 'Berapa banyak modul LED yang saya perlukan? — kalkulator jarak dan bilangan',
  'calc.desc': 'Masukkan lebar, tinggi dan kedalaman kotak: dapatkan jarak, bilangan modul, bilangan rentetan, beban dalam watt dan saiz pemacu. Titik mula untuk optik 160°, jarak boleh diubah.',
  'calc.w': 'Lebar kotak (mm)',
  'calc.h': 'Tinggi kotak (mm)',
  'calc.depth': 'Kedalaman (mm)',
  'calc.watt': 'Watt setiap modul',
  'calc.pitch': 'Jarak (mm)',
  'calc.results': 'Keputusan',
  'calc.rPitch': 'Jarak digunakan',
  'calc.rModules': 'Modul',
  'calc.rStrings': 'Rentetan 30',
  'calc.rWatts': 'Beban',
  'calc.rPsu': 'Pemacu pada ruang 80%',
  'calc.cta': 'Semak dengan kami',
};
for (const key of Object.keys(MS_CALC)) { const row = DICT[key]; if (row) row.ms = MS_CALC[key]; }
CALC_FAQ[0].q.ms = 'Mengapa bilangan melonjak apabila saya ubah kedalaman?';
CALC_FAQ[0].a.ms = 'Jarak mengikut kedalaman, dan bilangan mengikut kuasa dua jarak: separuh kedalaman bermakna kira-kira empat kali ganda modul untuk muka yang sama. Itulah aritmetik yang dibayar oleh kotak nipis.';
CALC_FAQ[1].q.ms = 'Adakah hasilnya termasuk pemacu dan kabel?';
CALC_FAQ[1].a.ms = 'Baris beban memberi saiz pemacu dengan rizab dua puluh peratus; kabel, penyambung dan bilangan pemacu setiap kotak dikuotasi mengikut projek, kerana panjang larian menentukan keratan kabel.';
DICT['calc.title'].ms = 'Berapa modul LED yang saya perlukan? — kalkulator jarak dan bilangan';
DICT['calc.desc'].ms = 'Masukkan lebar, tinggi dan kedalaman kotak: dapatkan jarak, bilangan modul, bilangan rangkaian, beban dalam watt dan saiz pemacu. Titik permulaan untuk optik 160°, jarak boleh diubah.';

/* Dutch (Nederlands) — module count calculator. */
const NL_CALC: Record<string, string> = {
  'calc.crumb': 'Gereedschap',
  'calc.title': 'Hoeveel LED-modules heb ik nodig? — steek- en aantallenrekenaar',
  'calc.desc': 'Vul breedte, hoogte en diepte van de bak in: u krijgt de steek, het aantal modules, het aantal strings, de last in watt en de voeding. Uitgangspunt voor 160°-optiek, steek aanpasbaar.',
  'calc.h1': 'Steek, aantal en last — uit drie getallen',
  'calc.lead': 'De steekregel hieronder geldt voor 160°-lenzen: begin met een steek in millimeters gelijk aan de diepte in millimeters. Nauwere optiek staat grotere afstand toe — pas de steek aan en het aantal volgt.',
  'calc.w': 'Breedte bak (mm)',
  'calc.h': 'Hoogte bak (mm)',
  'calc.depth': 'Diepte (mm)',
  'calc.watt': 'Watt per module',
  'calc.pitch': 'Steek (mm)',
  'calc.results': 'Resultaat',
  'calc.rPitch': 'Gebruikte steek',
  'calc.rModules': 'Modules',
  'calc.rStrings': 'Strings van 30',
  'calc.rWatts': 'Last',
  'calc.rPsu': 'Voeding bij 80 % marge',
  'calc.note': 'Een aantal, geen lichtontwerp. Lux op het acryl hangt af van de diffuser en het vlakmateriaal; moet het vlak een luxwaarde van de klant halen, stuur de geometrie dan en wij toetsen het aan de datasheet.',
  'calc.cta': 'Laat het ons narekenen',
  'calc.faqTitle': 'Twee dingen die de rekenaar niet kan weten',
  'calc.related': 'De som achter de regel: diepte bepaalt de steek',
  'calc.f1q': 'Waarom springt het aantal als ik de diepte wijzig?',
  'calc.f1a': 'De steek volgt de diepte en het aantal volgt het kwadraat van de steek: diepte halveren betekent ruwweg vier keer zoveel modules voor hetzelfde vlak. Dat is de rekening die een dunne bak presenteert.',
  'calc.f2q': 'Zitten voedingen en kabel in het resultaat?',
  'calc.f2a': 'De voeding wel, op 80 % marge. Kabelverlies zit er niet in — daarvoor gebruikt u de spanningsval- en kabelrekentools, met dezelfde indeling als invoer.',
};
for (const key of Object.keys(NL_CALC)) {
  const row = DICT[key];
  if (row) row.nl = NL_CALC[key];
}
CALC_FAQ[0].q.nl = NL_CALC['calc.f1q'];
CALC_FAQ[0].a.nl = NL_CALC['calc.f1a'];
CALC_FAQ[1].q.nl = NL_CALC['calc.f2q'];
CALC_FAQ[1].a.nl = NL_CALC['calc.f2a'];

/* PL_WAVE */
const PL_CALC: Record<string, string> = {
  'calc.crumb': 'Narzędzia',
  'calc.title': 'Ile modułów LED potrzebuję? — kalkulator rozstawu i liczby sztuk',
  'calc.desc': 'Podaj szerokość, wysokość i głębokość kasetonu: dostajesz rozstaw, liczbę modułów, liczbę łańcuchów, obciążenie w watach i moc zasilacza. Punkt startowy dla optyki 160°, rozstaw do edycji.',
  'calc.h1': 'Rozstaw, liczba i obciążenie — z trzech liczb',
  'calc.lead': 'Reguła poniżej dotyczy soczewek 160°: zacznij od rozstawu w milimetrach równego głębokości kasetonu w milimetrach. Węższa optyka pozwala na większy odstęp — zmień rozstaw, a liczba pójdzie za nim.',
  'calc.w': 'Szerokość kasetonu (mm)',
  'calc.h': 'Wysokość kasetonu (mm)',
  'calc.depth': 'Głębokość (mm)',
  'calc.watt': 'Moc na moduł (W)',
  'calc.pitch': 'Rozstaw (mm)',
  'calc.results': 'Wynik',
  'calc.rPitch': 'Użyty rozstaw',
  'calc.rModules': 'Moduły',
  'calc.rStrings': 'Łańcuchy po 30',
  'calc.rWatts': 'Obciążenie',
  'calc.rPsu': 'Zasilacz z 80 % zapasu',
  'calc.note': 'To liczba sztuk, a nie projekt oświetlenia. Luksy na akrylu zależą od dyfuzora i materiału lica; jeśli lico ma osiągnąć luksy podane przez klienta, wyślij geometrię i sprawdzimy to z kartą katalogową.',
  'calc.cta': 'Sprawdź to z nami',
  'calc.faqTitle': 'Dwie rzeczy, których kalkulator nie wie',
  'calc.faq1q': 'Dlaczego liczba skacze, gdy zmieniam głębokość?',
  'calc.faq1a': 'Bo rozstaw startowy jest równy głębokości. Zmiana głębokości zmienia rozstaw, a przy stałej szerokości i wysokości zmienia się też liczba kolumn i wierszy. Rozstaw możesz nadpisać ręcznie i liczba pójdzie za nim.',
  'calc.faq2q': 'Czy wynik uwzględnia zasilacze i kabel?',
  'calc.faq2a': 'Tylko zasilacz — pokazujemy moc przy 80 % zapasu. Kabla nie liczymy: dobierz go osobno kalkulatorem przekroju, bo długość i prąd zależą od trasy, której to narzędzie nie zna.',
  'calc.related': 'Rachunek stojący za regułą: głębokość ustala rozstaw',
};
for (const key of Object.keys(PL_CALC)) {
  const row = DICT[key];
  if (row) row.pl = PL_CALC[key];
}
CALC_FAQ[0].q.pl = PL_CALC['calc.faq1q'];
CALC_FAQ[0].a.pl = PL_CALC['calc.faq1a'];
CALC_FAQ[1].q.pl = PL_CALC['calc.faq2q'];
CALC_FAQ[1].a.pl = PL_CALC['calc.faq2a'];

/* CS_WAVE */
((DICT['calc.crumb'] ?? {}) as Record<string, string>).cs = 'Nástroje';
((DICT['calc.title'] ?? {}) as Record<string, string>).cs = 'Kolik LED modulů potřebuji? — kalkulačka rozteče a počtu';
((DICT['calc.desc'] ?? {}) as Record<string, string>).cs = 'Zadejte šířku, výšku a hloubku skříně: dostanete rozteč, počet modulů, počet větví, zátěž ve wattech a velikost zdroje. Výchozí bod pro optiku 160°, rozteč lze upravit.';
((DICT['calc.h1'] ?? {}) as Record<string, string>).cs = 'Rozteč, počet a zátěž — ze tří čísel';
((DICT['calc.lead'] ?? {}) as Record<string, string>).cs = 'Pravidlo níže platí pro optiku 160°: začněte roztečí v milimetrech rovnou hloubce skříně v milimetrech. Užší optika dovolí větší odstup — upravte rozteč a počet se přepočítá.';
((DICT['calc.w'] ?? {}) as Record<string, string>).cs = 'Šířka skříně (mm)';
((DICT['calc.h'] ?? {}) as Record<string, string>).cs = 'Výška skříně (mm)';
((DICT['calc.depth'] ?? {}) as Record<string, string>).cs = 'Hloubka (mm)';
((DICT['calc.watt'] ?? {}) as Record<string, string>).cs = 'Watty na modul';
((DICT['calc.pitch'] ?? {}) as Record<string, string>).cs = 'Rozteč (mm)';
((DICT['calc.results'] ?? {}) as Record<string, string>).cs = 'Výsledek';
((DICT['calc.rPitch'] ?? {}) as Record<string, string>).cs = 'Použitá rozteč';
((DICT['calc.rModules'] ?? {}) as Record<string, string>).cs = 'Moduly';
((DICT['calc.rStrings'] ?? {}) as Record<string, string>).cs = 'Větve po 30';
((DICT['calc.rWatts'] ?? {}) as Record<string, string>).cs = 'Zátěž';
((DICT['calc.rPsu'] ?? {}) as Record<string, string>).cs = 'Zdroj s 80 % rezervou';
((DICT['calc.note'] ?? {}) as Record<string, string>).cs = 'Počet, ne světelný návrh. Luxy na akrylátu závisí na difuzoru a materiálu čela; pokud musí čelo splnit klientem danou hodnotu luxů, pošlete geometrii a zkontrolujeme ji proti datovému listu.';
((DICT['calc.cta'] ?? {}) as Record<string, string>).cs = 'Projděte to s námi';
((DICT['calc.faqTitle'] ?? {}) as Record<string, string>).cs = 'Dvě věci, které kalkulačka nemůže vědět';
((DICT['calc.related'] ?? {}) as Record<string, string>).cs = 'Aritmetika za pravidlem: hloubka určuje rozteč';
CALC_FAQ[0].q.cs = 'Proč počet skočí, když změním hloubku?';
CALC_FAQ[0].a.cs = 'Rozteč sleduje hloubku a počet sleduje druhou mocninu rozteče: při poloviční hloubce vyjde na stejné čelo zhruba čtyřnásobek modulů. To je aritmetika, kterou tenká skříň trestá.';
CALC_FAQ[1].q.cs = 'Je ve výsledku zdroj i kabel?';
CALC_FAQ[1].a.cs = 'Řádek zátěže vám dá velikost zdroje s 20 % rezervou; kabel, konektory a počet zdrojů na skříň se cení podle projektu, protože průřez určuje délka vedení.';
/* CS_SAFE */

/* RO_WAVE_CALC */
((DICT['calc.crumb'] ?? {}) as Record<string, string>).ro = "Instrumente";
((DICT['calc.title'] ?? {}) as Record<string, string>).ro = "Câte module LED îmi trebuie? — calculator de pas și număr";
((DICT['calc.desc'] ?? {}) as Record<string, string>).ro = "Introdu lățimea, înălțimea și adâncimea casetei: primești pasul, numărul de module, numărul de ramuri, sarcina în wați și mărimea sursei. Punct de plecare pentru optică de 160°, pas editabil.";
((DICT['calc.h1'] ?? {}) as Record<string, string>).ro = "Pas, număr și sarcină — din trei numere";
((DICT['calc.lead'] ?? {}) as Record<string, string>).ro = "Regula de pas de mai jos este valabilă pentru lentile de 160°: pornește cu pasul în milimetri egal cu adâncimea casetei în milimetri. Optica mai îngustă permite spațiere mai mare — editează pasul, iar numărul urmează.";
((DICT['calc.w'] ?? {}) as Record<string, string>).ro = "Lățime casetă (mm)";
((DICT['calc.h'] ?? {}) as Record<string, string>).ro = "Înălțime casetă (mm)";
((DICT['calc.depth'] ?? {}) as Record<string, string>).ro = "Adâncime (mm)";
((DICT['calc.watt'] ?? {}) as Record<string, string>).ro = "Wați pe modul";
((DICT['calc.pitch'] ?? {}) as Record<string, string>).ro = "Pas (mm)";
((DICT['calc.results'] ?? {}) as Record<string, string>).ro = "Rezultat";
((DICT['calc.rPitch'] ?? {}) as Record<string, string>).ro = "Pasul folosit";
((DICT['calc.rModules'] ?? {}) as Record<string, string>).ro = "Module";
((DICT['calc.rStrings'] ?? {}) as Record<string, string>).ro = "Ramuri de 30";
((DICT['calc.rWatts'] ?? {}) as Record<string, string>).ro = "Sarcina";
((DICT['calc.rPsu'] ?? {}) as Record<string, string>).ro = "Sursă la 80 % rezervă";
((DICT['calc.note'] ?? {}) as Record<string, string>).ro = "Un număr, nu un studiu de iluminat. Luxii pe acrilat depind de difuzor și de materialul feței; dacă fața trebuie să atingă cifra de lux a clientului, trimite geometria și o verificăm față de fișa tehnică.";
((DICT['calc.cta'] ?? {}) as Record<string, string>).ro = "Verifică împreună cu noi";
((DICT['calc.faqTitle'] ?? {}) as Record<string, string>).ro = "Două lucruri pe care calculatorul nu le poate ști";
((DICT['calc.related'] ?? {}) as Record<string, string>).ro = "Aritmetica din spatele regulii: adâncimea dă pasul";
CALC_FAQ[0].q.ro = "De ce sare numărul când schimb adâncimea?";
CALC_FAQ[0].a.ro = "Pasul urmează adâncimea, iar numărul urmează pătratul pasului: înjumătățind adâncimea, pentru aceeași față ai de aproximativ patru ori mai multe module. Este aritmetica pe care o casetă subțire o pedepsește.";
CALC_FAQ[1].q.ro = "Rezultatul include sursele și cablul?";
CALC_FAQ[1].a.ro = "Linia de sarcină îți dă mărimea sursei cu 20 % rezervă; cablul, conectorii și numărul de surse pe casetă se cotizează pe proiect, pentru că lungimea traseului decide secțiunea.";

/* EL_CALC */
const EL_CALCUI: Record<string, string> = {
  "calc.crumb": "Εργαλεία",
  "calc.title": "Πόσα μοντούλ LED χρειάζομαι; — υπολογιστής βήματος και πλήθους",
  "calc.desc": "Δώστε πλάτος, ύψος και βάθος κουτιού: πάρτε βήμα, αριθμό μοντούλ, αριθμό γραμμών, φορτίο σε βατ και μέγεθος τροφοδοτικού. Σημείο εκκίνησης για οπτικά 160°, με βήμα επεξεργάσιμο.",
  "calc.h1": "Βήμα, πλήθος και φορτίο — από τρία νούμερα",
  "calc.lead": "Ο κανόνας βήματος παρακάτω ισχύει για φακούς 160°: ξεκινήστε με βήμα σε χιλιοστά ίσο με το βάθος του κουτιού σε χιλιοστά. Στενότερα οπτικά επιτρέπουν μεγαλύτερη απόσταση — αλλάξτε το βήμα και το πλήθος ακολουθεί.",
  "calc.w": "Πλάτος κουτιού (mm)",
  "calc.h": "Ύψος κουτιού (mm)",
  "calc.depth": "Βάθος (mm)",
  "calc.watt": "Βατ ανά μοντούλ",
  "calc.pitch": "Βήμα (mm)",
  "calc.results": "Αποτέλεσμα",
  "calc.rPitch": "Βήμα σε χρήση",
  "calc.rModules": "Μοντούλ",
  "calc.rStrings": "Γραμμές των 30",
  "calc.rWatts": "Φορτίο",
  "calc.rPsu": "Τροφοδοτικό με περιθώριο 80%",
  "calc.note": "Πλήθος, όχι φωτιστική μελέτη. Τα lux στο ακρυλικό εξαρτώνται από τον διαχύτη και το υλικό της επιφάνειας· αν η επιφάνεια πρέπει να πιάσει συγκεκριμένο lux πελάτη, στείλτε τη γεωμετρία και θα το ελέγξουμε με το φύλλο δεδομένων.",
  "calc.cta": "Ελέγξτε το μαζί μας",
  "calc.faqTitle": "Δύο πράγματα που ο υπολογιστής δεν μπορεί να ξέρει",
  "calc.related": "Η αριθμητική πίσω από τον κανόνα: το βάθος ορίζει το βήμα",
  "calc.f1a": "Το βήμα ακολουθεί το βάθος και το πλήθος ακολουθεί το τετράγωνο του βήματος: μισό βάθος σημαίνει περίπου τετραπλάσια μοντούλ για την ίδια επιφάνεια. Αυτή είναι η αριθμητική που τιμωρεί ένα λεπτό κουτί.",
  "calc.f2a": "Η γραμμή φορτίου σας δίνει μέγεθος τροφοδοτικού με περιθώριο 20%· καλώδιο, ακροδέκτες και αριθμός τροφοδοτικών ανά κουτί κοστολογούνται ανά έργο, γιατί το μήκος της διαδρομής κρίνει τη διατομή.",
};
Object.keys(EL_CALCUI).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_CALCUI[k]; });

/* EL_FAQ_CALC_FAQ */
CALC_FAQ[0].q.el = "Γιατί το πλήθος πηδά όταν αλλάζω το βάθος;";
CALC_FAQ[0].a.el = "Το βήμα ακολουθεί το βάθος και το πλήθος ακολουθεί το τετράγωνο του βήματος: μισό βάθος σημαίνει περίπου τετραπλάσια μοντούλ για την ίδια επιφάνεια.";
CALC_FAQ[1].q.el = "Το αποτέλεσμα περιλαμβάνει τροφοδοτικά και καλώδιο;";
CALC_FAQ[1].a.el = "Η γραμμή φορτίου δίνει μέγεθος τροφοδοτικού με περιθώριο 20%· καλώδιο, ακροδέκτες και αριθμός τροφοδοτικών ανά κουτί κοστολογούνται ανά έργο.";
