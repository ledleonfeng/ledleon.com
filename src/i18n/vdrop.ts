import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDictList } from './fill';

/** Copy for the tools hub (/tools/) and the voltage-drop calculator (/tools/voltage-drop/). */

const DICT: Record<string, Record<Lang, string>> = {
  'tools.crumb': { en: 'Tools', zh: '工具', ar: 'أدوات', es: 'Herramientas', ru: 'Инструменты', de: 'Werkzeuge', fr: 'Outils', ja: 'ツール', ko: '도구', pt: 'Ferramentas', vi: 'Công cụ' },
  'tools.h1': { en: 'Four calculators, no sign-up, no email gate', zh: '四个计算器，不用注册，不要邮箱', ar: 'أربع حاسبات، بلا تسجيل وبلا بريد', es: 'Cuatro calculadoras, sin registro ni correo', ru: 'Четыре калькулятора, без регистрации и почты', de: 'Vier Rechner, ohne Anmeldung, ohne E-Mail', fr: 'Quatre calculateurs, sans inscription ni e-mail', ja: '計算機 4 つ。登録もメールも不要', ko: '계산기 네 개, 가입도 이메일도 없이', pt: 'Quatro calculadoras, sem cadastro, sem pedir e-mail', vi: 'Bốn máy tính, không đăng ký, không đòi email' },
  'tools.lead': { en: 'The four sums that decide most sign projects before a single module is ordered: how many modules a face needs, what the cable does to the voltage at the far end, how many drivers the load honestly needs, and how thick the cable has to be to hold your drop limit.', zh: '在订第一颗模组之前，四个算式几乎决定了所有灯箱项目：一块面要几颗模组、线材把末端电压吃掉了多少、这份负载老实说需要几台电源、以及一个面要好线得多粗才能扛住你定的压降。', ar: 'أربعة حسابات تحسم معظم مشاريع اللافتات قبل طلب أي وحدة: كم وحدة يحتاج الوجه، وماذا يفعل الكابل بالجهد عند الطرف البعيد، وكم مصدراً يحتاج الحمل فعلاً، وأي مقطع كابل يحمل حد الهبوط الذي تقبله.', es: 'Las cuatro cuentas que deciden casi todo proyecto de rótulo antes de pedir un módulo: cuántos módulos pide una cara, qué hace el cable con la tensión al final, cuántas fuentes pide la carga de verdad y qué sección aguanta su límite de caída.', ru: 'Четыре расчёта решают почти весь проект вывески ещё до заказа модулей: сколько модулей нужно лицу, что кабель делает с напряжением на дальнем конце, сколько блоков реально требует нагрузка и какое сечение держит ваш предел падения.', de: 'Vier Rechnungen entscheiden fast jedes Schildprojekt, bevor ein Modul bestellt wird: wie viele Module eine Fläche braucht, was das Kabel mit der Spannung am Ende macht, wie viele Netzteile die Last wirklich braucht und welcher Querschnitt Ihren Abfall-Grenzwert hält.', fr: 'Les quatre calculs qui décident de presque tout projet d’enseigne avant la première commande : combien de modules pour une face, ce que le câble fait de la tension au bout, combien d’alimentations la charge demande vraiment et quelle section tient votre limite de chute.', ja: '発注前に決まる 4 つの計算。面に何本必要か、ケーブルが末端電圧をどれだけ奪うか、その負荷に電源が本当に何台必要か、そして許容降下に収まる断面積はいくつか。', ko: '발주 전에 결정되는 네 가지 계산: 면에 모듈이 몇 개 필요한지, 케이블이 끝단 전압을 얼마나 잡아먹는지, 그 부하에 전원이 정직하게 몇 대 필요한지, 허용 강하를 지키려면 케이블이 얼마나 굵어야 하는지.', pt: 'As quatro contas que decidem a maioria dos projetos de letreiro antes de um único módulo ser pedido: quantos módulos uma face precisa, o que o cabo faz com a tensão no fim, quantas fontes a carga realmente pede e qual seção de cabo segura o seu limite de queda.', vi: 'Bốn phép tính quyết định phần lớn công trình biển hiệu trước khi đặt mô-đun đầu tiên: một mặt cần bao nhiêu mô-đun, dây làm mất bao nhiêu vôn ở đầu xa, tải đó thật sự cần mấy nguồn, và dây phải dày bao nhiêu để giữ mức sụt áp bạn đặt ra.' },
  'tools.t1name': { en: 'Module count and pitch', zh: '模组数量与间距', ar: 'عدد الوحدات والمسافة', es: 'Cantidad y paso de módulos', ru: 'Количество модулей и шаг', de: 'Modulzahl und Abstand', fr: 'Nombre de modules et pas', ja: '本数とピッチ', ko: '모듈 수와 피치', pt: 'Número de módulos e passo', vi: 'Số mô-đun và bước', ms: 'Bilangan modul dan jarak' },
  'tools.t1desc': { en: 'Box width, height and depth in; pitch, module count, load and driver size out.', zh: '输入宽、高、深，得出间距、模组数、负载与电源规格。', ar: 'أدخل العرض والارتفاع والعمق لتحصل على المسافة والعدد والحمل وحجم المصدر.', es: 'Ancho, alto y profundidad; salen paso, cantidad, carga y fuente.', ru: 'Ширина, высота и глубина на входе — шаг, количество, нагрузка и блок на выходе.', de: 'Breite, Höhe, Tiefe rein — Abstand, Modulzahl, Last und Netzteil raus.', fr: 'Largeur, hauteur, profondeur ; en sortie pas, quantité, charge et alimentation.', ja: '幅・高さ・奥行きから、ピッチ・本数・負荷・電源容量。', ko: '가로·세로·깊이를 넣으면 피치, 수량, 부하, 전원 용량이 나옵니다.', pt: 'Largura, altura e profundidade entram; passo, número de módulos, carga e porte da fonte saem.', vi: 'Nhập rộng, cao, sâu của hộp; ra bước, số mô-đun, tải và công suất nguồn.' },
  'tools.t2name': { en: 'Voltage drop over a run', zh: '线路压降', ar: 'هبوط الجهد على الخط', es: 'Caída de tensión en la línea', ru: 'Падение напряжения на линии', de: 'Spannungsabfall auf der Leitung', fr: 'Chute de tension sur la ligne', ja: '配線の電圧降下', ko: '배선 전압 강하', pt: 'Queda de tensão no trecho', vi: 'Sụt áp trên một tuyến dây', ms: 'Voltan turun sepanjang larian' },
  'tools.t2desc': { en: 'Voltage, cable section, length and current in; volts lost and volts left at the last module out.', zh: '输入电压、线径、长度、电流，得出损耗伏数与末端的剩余电压。', ar: 'أدخل الجهد ومقطع الكابل والطول والتيار لتحصل على الفولت المفقود والمتبقي عند آخر وحدة.', es: 'Tensión, sección, longitud y corriente; salen los voltios perdidos y los que quedan al final.', ru: 'Напряжение, сечение, длина и ток на входе — потерянные вольты и остаток на последнем модуле.', de: 'Spannung, Querschnitt, Länge, Strom rein — verlorene Volt und Rest am letzten Modul raus.', fr: 'Tension, section, longueur, courant ; en sortie les volts perdus et ceux qui restent au dernier module.', ja: '電圧・断面積・長さ・電流から、失う電圧と末端に残る電圧。', ko: '전압, 단면적, 길이, 전류를 넣으면 손실 전압과 끝단 잔여 전압이 나옵니다.', pt: 'Tensão, seção, comprimento e corrente entram; volts perdidos e volts que restam no último módulo saem.', vi: 'Nhập điện áp, tiết diện dây, chiều dài và dòng; ra số vôn mất đi và số vôn còn lại ở mô-đun cuối.' },
  'tools.open': { en: 'Open', zh: '打开', ar: 'افتح', es: 'Abrir', ru: 'Открыть', de: 'Öffnen', fr: 'Ouvrir', ja: '開く', ko: '열기', pt: 'Abrir', vi: 'Mở' },
  'tools.t3name': { en: 'Power supply sizing', zh: '电源选型', ar: 'اختيار مصدر الطاقة', es: 'Dimensionado de fuente', ru: 'Подбор блока питания', de: 'Netzteil-Auslegung', fr: 'Dimensionnement d’alimentation', ja: '電源の選定', ko: '전원 용량 산정', pt: 'Dimensionamento da fonte', vi: 'Chọn công suất nguồn', ms: 'Saiz bekalan kuasa' },
  'tools.t3desc': { en: 'Load and mounting in; usable capacity per driver, number of drivers and how hard each one works out.', zh: '输入负载与安装方式，得出单台可用容量、需要台数与每台负载率。', ar: 'أدخل الحمل وطريقة التركيب لتحصل على السعة المتاحة لكل مصدر وعدد المصادر ونسبة التحميل.', es: 'Carga y montaje; salen la capacidad útil por fuente, el número de fuentes y su régimen.', ru: 'Нагрузка и монтаж на входе — полезная мощность, число блоков и их загрузка на выходе.', de: 'Last und Einbau rein — nutzbare Leistung, Anzahl und Auslastung raus.', fr: 'Charge et pose ; en sortie la capacité utile, le nombre d’alimentations et leur taux de charge.', ja: '負荷と取付方法から、1 台あたりの容量・台数・負荷率。', ko: '부하와 설치 방식을 넣으면 전원당 용량, 대수, 부하율이 나옵니다.', pt: 'Carga e instalação entram; capacidade útil por driver, número de drivers e regime de cada um saem.', vi: 'Nhập tải và cách lắp; ra công suất dùng được mỗi nguồn, số nguồn cần và mức tải của từng nguồn.' },
  'tools.t4name': { en: 'Cable size from an allowed drop', zh: '按允许压降反算线径', ar: 'مقطع الكابل من هبوط مسموح', es: 'Sección desde una caída admisible', ru: 'Сечение по допустимому падению', de: 'Querschnitt aus zulässigem Abfall', fr: 'Section selon une chute admise', ja: '許容電圧降下から断面積', ko: '허용 강하에서 단면적', pt: 'Seção de cabo a partir de uma queda admitida', vi: 'Tiết diện dây theo mức sụt áp cho phép' , id: 'Ukuran kabel dari penurunan tegangan yang diizinkan', ms: 'Saiz kabel dari susutan dibenarkan' },
  'tools.note': { en: 'All four tools run in the browser. Nothing is sent, nothing is stored, and no address is asked for.', zh: '四个工具都在浏览器里算完。不上传、不存数据、不问邮箱。', ar: 'الأدوات الأربع تعمل في المتصفح. لا إرسال ولا تخزين ولا طلب بريد.', es: 'Las cuatro calculan en el navegador. No se envía ni se guarda nada, y no se pide correo.', ru: 'Все четыре считают в браузере. Ничего не отправляется и не хранится, почта не запрашивается.', de: 'Alle vier rechnen im Browser. Nichts wird gesendet oder gespeichert, keine Adresse verlangt.', fr: 'Les quatre calculent dans le navigateur. Rien n’est envoyé ni stocké, aucune adresse demandée.', ja: '4 つともブラウザ内で計算します。送信も保存もなく、メールも聞きません。', ko: '네 도구 모두 브라우저에서 계산합니다. 전송도 저장도 없고 이메일도 묻지 않습니다.', pt: 'As quatro ferramentas rodam no navegador. Nada é enviado, nada é guardado e nenhum e-mail é pedido.', vi: 'Cả bốn công cụ chạy trong trình duyệt. Không gửi đi đâu, không lưu gì, không hỏi email.' },

  'vd.title': { en: 'Voltage drop calculator for 12 V and 24 V LED runs', zh: '12V／24V LED 线路压降计算器', ar: 'حاسبة هبوط الجهد لخطوط LED 12 و24 فولت', es: 'Calculadora de caída de tensión para líneas LED de 12 y 24 V', ru: 'Калькулятор падения напряжения для линий LED 12 и 24 В', de: 'Spannungsabfall-Rechner für 12-V- und 24-V-LED-Linien', fr: 'Calculateur de chute de tension pour lignes LED 12 et 24 V', ja: '12V／24V LED 配線の電圧降下計算', ko: '12V·24V LED 배선 전압 강하 계산기', pt: 'Calculadora de queda de tensão para linhas LED de 12 V e 24 V', vi: 'Máy tính sụt áp cho tuyến LED 12 V và 24 V' },
  'vd.desc': { en: 'Enter supply voltage, cable section, one-way length and load current: get the loop resistance, the volts lost, the percentage and the voltage the last module actually sees.', zh: '输入电源电压、线径、单程长度与负载电流，得到回路电阻、损耗伏数、百分比，以及最后一颗模组实际拿到的电压。', ar: 'أدخل جهد المصدر ومقطع الكابل والطول في اتجاه واحد وتيار الحمل لتحصل على مقاومة الحلقة والفولت المفقود والنسبة والجهد الذي تصله آخر وحدة فعلاً.', es: 'Introduzca tensión, sección, longitud de ida y corriente: obtiene la resistencia del bucle, los voltios perdidos, el porcentaje y la tensión real del último módulo.', ru: 'Введите напряжение, сечение, длину в одну сторону и ток: получите сопротивление петли, потерянные вольты, процент и реальное напряжение на последнем модуле.', de: 'Spannung, Querschnitt, einfache Länge und Strom eingeben: Sie erhalten Schleifenwiderstand, verlorene Volt, Prozent und die Spannung am letzten Modul.', fr: 'Saisissez tension, section, longueur simple et courant : vous obtenez la résistance de boucle, les volts perdus, le pourcentage et la tension réelle au dernier module.', ja: '電源電圧・断面積・片道長・負荷電流を入れると、往復抵抗・失う電圧・割合・最後のモジュールに届く電圧が出ます。', ko: '전원 전압, 단면적, 편도 길이, 부하 전류를 넣으면 왕복 저항, 손실 전압, 비율, 마지막 모듈에 실제로 도달하는 전압이 나옵니다.', pt: 'Informe tensão de alimentação, seção do cabo, comprimento de ida e corrente de carga: você recebe a resistência do laço, os volts perdidos, o percentual e a tensão que o último módulo realmente vê.', vi: 'Nhập điện áp nguồn, tiết diện dây, chiều dài một chiều và dòng tải: ra điện trở vòng, số vôn mất đi, phần trăm và điện áp mà mô-đun cuối thật sự nhận.' },
  'vd.h1': { en: 'What the last module actually gets', zh: '最后一颗模组到底拿到多少伏', ar: 'ما الذي تصله آخر وحدة فعلاً', es: 'Lo que realmente recibe el último módulo', ru: 'Что на самом деле получает последний модуль', de: 'Was das letzte Modul wirklich bekommt', fr: 'Ce que reçoit vraiment le dernier module', ja: '最後のモジュールに実際に届く電圧', ko: '마지막 모듈이 실제로 받는 전압', pt: 'O que o último módulo realmente recebe', vi: 'Mô-đun cuối cùng thật sự nhận được gì' },
  'vd.lead': { en: 'Copper obeys Ohm’s law whether or not the drawing says so. This is the same arithmetic a site electrician does with a meter, done before the cable is pulled.', zh: '铜不会因为图纸没写就不遵守欧姆定律。这是现场电工用万用表做的同一个算式，只是提前到拉线之前。', ar: 'النحاس يخضع لقانون أوم سواء ذُكر في المخطط أم لا. هذا نفس الحساب الذي يجريه كهربائي الموقع بالجهاز، لكن قبل سحب الكابل.', es: 'El cobre cumple la ley de Ohm aunque el plano no lo diga. Es la misma cuenta que hace el electricista con el polímetro, antes de tirar el cable.', ru: 'Медь подчиняется закону Ома независимо от чертежа. Это тот же расчёт, что делает электрик с тестером, только до прокладки кабеля.', de: 'Kupfer folgt dem Ohmschen Gesetz, ob der Plan es sagt oder nicht. Dieselbe Rechnung, die der Elektriker mit dem Messgerät macht — nur vor dem Kabelzug.', fr: 'Le cuivre obéit à la loi d’Ohm, que le plan le dise ou non. C’est le calcul que fait l’électricien au multimètre, avant de tirer le câble.', ja: '図面に書いてなくても銅はオームの法則に従います。現場の電気工がテスターで行う計算を、配線を引く前に。', ko: '도면에 없어도 구리는 옴의 법칙을 따릅니다. 현장 전기기사가 테스터로 하는 계산을 배선 전에 미리 하는 것입니다.', pt: 'O cobre obedece à lei de Ohm, o desenho diga ou não. É a mesma conta que o eletricista faz com o multímetro, só que antes de o cabo ser puxado.', vi: 'Đồng vẫn theo định luật Ohm, bản vẽ có ghi hay không. Đây đúng là phép tính người thợ điện làm bằng đồng hồ đo, nhưng làm trước khi kéo dây.' },
  'vd.voltage': { en: 'Supply voltage (V)', zh: '电源电压（V）', ar: 'جهد المصدر (فولت)', es: 'Tensión de alimentación (V)', ru: 'Напряжение питания (В)', de: 'Versorgungsspannung (V)', fr: 'Tension d’alimentation (V)', ja: '電源電圧（V）', ko: '전원 전압(V)', pt: 'Tensão de alimentação (V)', vi: 'Điện áp nguồn (V)' },
  'vd.section': { en: 'Cable section (mm²)', zh: '线径（mm²）', ar: 'مقطع الكابل (مم²)', es: 'Sección del cable (mm²)', ru: 'Сечение кабеля (мм²)', de: 'Kabelquerschnitt (mm²)', fr: 'Section du câble (mm²)', ja: 'ケーブル断面積（mm²）', ko: '케이블 단면적(mm²)', pt: 'Seção do cabo (mm²)', vi: 'Tiết diện dây (mm²)' },
  'vd.length': { en: 'One-way length (m)', zh: '单程长度（m）', ar: 'الطول في اتجاه واحد (م)', es: 'Longitud de ida (m)', ru: 'Длина в одну сторону (м)', de: 'Einfache Länge (m)', fr: 'Longueur simple (m)', ja: '片道長（m）', ko: '편도 길이(m)', pt: 'Comprimento de ida (m)', vi: 'Chiều dài một chiều (m)' },
  'vd.current': { en: 'Load current (A)', zh: '负载电流（A）', ar: 'تيار الحمل (أمبير)', es: 'Corriente de carga (A)', ru: 'Ток нагрузки (А)', de: 'Laststrom (A)', fr: 'Courant de charge (A)', ja: '負荷電流（A）', ko: '부하 전류(A)', pt: 'Corrente de carga (A)', vi: 'Dòng tải (A)' },
  'vd.results': { en: 'Result at 20 °C copper', zh: '20 °C 铜的结果', ar: 'النتيجة في نحاس عند 20 درجة مئوية', es: 'Resultado con cobre a 20 °C', ru: 'Результат для меди при 20 °C', de: 'Ergebnis für Kupfer bei 20 °C', fr: 'Résultat pour du cuivre à 20 °C', ja: '20 °C の銅での結果', ko: '20 °C 구리 기준 결과', pt: 'Resultado em cobre a 20 °C', vi: 'Kết quả với đồng ở 20 °C' },
  'vd.rLoop': { en: 'Loop resistance', zh: '回路电阻', ar: 'مقاومة الحلقة', es: 'Resistencia del bucle', ru: 'Сопротивление петли', de: 'Schleifenwiderstand', fr: 'Résistance de boucle', ja: '往復抵抗', ko: '왕복 저항', pt: 'Resistência do laço', vi: 'Điện trở vòng' },
  'vd.rDrop': { en: 'Volts lost', zh: '损耗电压', ar: 'الفولت المفقود', es: 'Voltios perdidos', ru: 'Потеряно вольт', de: 'Verlorene Volt', fr: 'Volts perdus', ja: '失う電圧', ko: '손실 전압', pt: 'Volts perdidos', vi: 'Số vôn mất đi' },
  'vd.rPct': { en: 'Share of supply', zh: '占电源比例', ar: 'نسبة من المصدر', es: 'Porcentaje de la fuente', ru: 'Доля от питания', de: 'Anteil der Versorgung', fr: 'Part de l’alimentation', ja: '電源に対する割合', ko: '전원 대비 비율', pt: 'Fatia da alimentação', vi: 'Tỷ lệ so với nguồn' },
  'vd.rEnd': { en: 'Voltage at the last module', zh: '末端电压', ar: 'الجهد عند آخر وحدة', es: 'Tensión en el último módulo', ru: 'Напряжение на последнем модуле', de: 'Spannung am letzten Modul', fr: 'Tension au dernier module', ja: '末端の電圧', ko: '끝단 전압', pt: 'Tensão no último módulo', vi: 'Điện áp ở mô-đun cuối' },
  'vd.rVerdict': { en: 'Verdict', zh: '判定', ar: 'الحكم', es: 'Veredicto', ru: 'Вывод', de: 'Urteil', fr: 'Verdict', ja: '判定', ko: '판정', pt: 'Veredito', vi: 'Kết luận' },
  'vd.badgeOk': { en: 'Fine', zh: '可用', ar: 'مقبول', es: 'Correcto', ru: 'Норма', de: 'In Ordnung', fr: 'Correct', ja: '問題なし', ko: '양호', pt: 'OK', vi: 'Ổn' },
  'vd.badgeWarn': { en: 'Visible', zh: '看得出来', ar: 'ملحوظ', es: 'Visible', ru: 'Заметно', de: 'Sichtbar', fr: 'Visible', ja: '見える', ko: '보임', pt: 'Visível', vi: 'Thấy rõ' },
  'vd.badgeBad': { en: 'Too much', zh: '过大', ar: 'كبير جداً', es: 'Demasiado', ru: 'Слишком много', de: 'Zu viel', fr: 'Trop', ja: '過大', ko: '과다', pt: 'Demais', vi: 'Quá nhiều' },
  'vd.ok': { en: 'Fine — under 5%, the eye cannot separate head from tail', zh: '可以——低于 5%，眼睛分不出头尾', ar: 'مقبول — أقل من 5%، والعين لا تفرّق بين البداية والنهاية', es: 'Correcto: por debajo del 5% el ojo no separa cabeza y cola', ru: 'Норма — ниже 5% глаз не различает начало и конец', de: 'In Ordnung — unter 5% trennt das Auge Kopf und Ende nicht', fr: 'Correct : sous 5%, l’œil ne sépare pas la tête de la queue', ja: '問題なし。5% 未満なら目には頭と端の差が見えません', ko: '양호 — 5% 미만이면 눈으로 머리와 끝을 구분하지 못합니다', pt: 'OK — abaixo de 5 %, o olho não separa início e fim', vi: 'Ổn — dưới 5 %, mắt không tách được đầu với cuối' },
  'vd.warn': { en: 'Visible — 5% to 10% shows as a dark tail on a large face', zh: '看得出来——5% 到 10%，大面积会出现尾巴偏暗', ar: 'ملحوظ — من 5% إلى 10% يظهر ذيل داكن على وجه كبير', es: 'Visible: del 5% al 10% se ve una cola oscura en una cara grande', ru: 'Заметно — от 5% до 10% на большой плоскости виден тёмный хвост', de: 'Sichtbar — 5% bis 10% zeigen sich als dunkles Ende auf großer Fläche', fr: 'Visible : de 5% à 10%, une queue sombre apparaît sur une grande face', ja: '見える。5% から 10% で大きな面に暗い端が出ます', ko: '보임 — 5%에서 10%면 큰 면에서 끝이 어둡게 보입니다', pt: 'Visível — de 5 % a 10 % aparece uma cauda escura em face grande', vi: 'Thấy rõ — từ 5 % đến 10 % hiện thành vệt tối ở cuối một mặt lớn' },
  'vd.bad': { en: 'Too much — above 10% the last metre reads as a different product', zh: '过大——超过 10%，最后一米看起来像另一个产品', ar: 'كبير جداً — فوق 10% يبدو المتر الأخير كمنتج آخر', es: 'Demasiado: por encima del 10% el último metro parece otro producto', ru: 'Слишком много — выше 10% последний метр выглядит другим изделием', de: 'Zu viel — über 10% wirkt der letzte Meter wie ein anderes Produkt', fr: 'Trop : au-delà de 10%, le dernier mètre semble un autre produit', ja: '過大。10% を超えると最後の 1 m が別製品に見えます', ko: '과다 — 10%를 넘으면 마지막 1 m가 다른 제품처럼 보입니다', pt: 'Demais — acima de 10 %, o último metro lê como outro produto', vi: 'Quá nhiều — trên 10 %, mét cuối đọc ra như một sản phẩm khác' },
  'vd.note': { en: 'Pure copper at 20 °C, resistivity 0.0172 Ω·mm²/m, loop counted twice. CCA, tinned copper at temperature and connector contact resistance all add to this figure; treat the result as a floor, not a ceiling.', zh: '按 20 °C 纯铜、电阻率 0.0172 Ω·mm²/m、回路按两倍长度计。铜包铝、高温下的镀锡铜、接头接触电阻都会在这个数字上再加；把这个结果当下限，不是上限。', ar: 'نحاس نقي عند 20 درجة مئوية بمقاومة 0.0172 أوم·مم²/م، والحلقة محسوبة مرتين. النحاس المطلي بالألمنيوم والنحاس المعلَّب عند حرارة أعلى ومقاومة التلامس تضيف إلى هذا الرقم؛ اعتبره حداً أدنى لا أقصى.', es: 'Cobre puro a 20 °C, resistividad 0,0172 Ω·mm²/m, bucle contado dos veces. El CCA, el estañado en caliente y la resistencia de contacto suman a esta cifra: tómela como suelo, no como techo.', ru: 'Чистая медь при 20 °C, удельное сопротивление 0,0172 Ом·мм²/м, петля считается дважды. Омеднённый алюминий, лужёная медь при нагреве и переходные сопротивления добавляются к этой цифре: считайте её нижней границей.', de: 'Reinkupfer bei 20 °C, spezifischer Widerstand 0,0172 Ω·mm²/m, Schleife doppelt gezählt. CCA, verzinntes Kupfer bei Temperatur und Übergangswiderstände kommen hinzu: der Wert ist eine Untergrenze.', fr: 'Cuivre pur à 20 °C, résistivité 0,0172 Ω·mm²/m, boucle comptée deux fois. Le CCA, le cuivre étamé à chaud et les résistances de contact s’y ajoutent : prenez ce chiffre comme un plancher.', ja: '20 °C の純銅、抵抗率 0.0172 Ω·mm²/m、往復で 2 倍。CCA、温度上昇した錫メッキ銅、接点抵抗はさらに加算されます。この値は下限です。', ko: '20 °C 순동, 저항률 0.0172 Ω·mm²/m, 왕복 2배 계산. CCA, 온도가 오른 주석 도금 동, 접점 저항은 여기에 더해집니다. 이 값은 하한으로 보십시오.', pt: 'Cobre puro a 20 °C, resistividade 0,0172 Ω·mm²/m, laço contado duas vezes. CCA, cobre estanhado em temperatura e resistência de contato dos conectores somam a este número; trate o resultado como piso, não como teto.', vi: 'Đồng nguyên chất ở 20 °C, điện trở suất 0,0172 Ω·mm²/m, chiều dài tính hai lần. Dây CCA, dây đồng mạ thiếc khi nóng và điện trở tiếp xúc ở đầu nối đều cộng thêm vào con số này; hãy coi kết quả là mức sàn, không phải mức trần.' },
  'vd.related': { en: 'The field version of this arithmetic, with the meter readings: why one run goes dark at the far end', zh: '同一个算式的现场版，带万用表读数：为什么一段跑到底就暗了', ar: 'النسخة الميدانية من هذا الحساب مع قراءات الجهاز: لماذا يُظلم الطرف البعيد', es: 'La versión de campo de esta cuenta, con lecturas de polímetro: por qué el extremo se oscurece', ru: 'Полевая версия этого расчёта с показаниями тестера: почему дальний конец темнеет', de: 'Die Feldversion dieser Rechnung mit Messwerten: warum das Ende dunkel wird', fr: 'La version terrain de ce calcul, avec les relevés : pourquoi le bout s’assombrit', ja: 'テスターの実測を添えた現場版。なぜ末端が暗くなるのか', ko: '테스터 측정값을 곁들인 현장판: 왜 끝이 어두워지는가', pt: 'A versão de campo desta conta, com leituras de multímetro: por que um trecho escurece no fim', vi: 'Bản thực địa của phép tính này, kèm số đọc trên đồng hồ: vì sao một tuyến tối dần ở đầu xa' },
  'vd.cta': { en: 'Send the layout, get the cable size', zh: '把布置图发过来，我们给线径', ar: 'أرسل المخطط ونعطيك مقطع الكابل', es: 'Envíe el plano y le damos la sección', ru: 'Пришлите схему — назовём сечение', de: 'Plan schicken, Querschnitt bekommen', fr: 'Envoyez le plan, recevez la section', ja: '配置図を送れば断面積をお答えします', ko: '배치도를 보내면 단면적을 알려드립니다', pt: 'Envie o layout, receba a seção', vi: 'Gửi sơ đồ bố trí, nhận tiết diện dây' },
  'vd.faqTitle': { en: 'Three questions the number raises', zh: '这个数字引出的三个问题', ar: 'ثلاثة أسئلة يطرحها الرقم', es: 'Tres preguntas que plantea la cifra', ru: 'Три вопроса, которые вызывает цифра', de: 'Drei Fragen, die die Zahl aufwirft', fr: 'Trois questions que pose le chiffre', ja: 'この数字から出る 3 つの疑問', ko: '이 숫자가 부르는 세 가지 질문', pt: 'Três perguntas que o número levanta', vi: 'Ba câu hỏi mà con số này đặt ra' },
  'vd.s1h': { en: 'Why the run counts twice', zh: '为什么要按两倍长度算', ar: 'لماذا يُحسب الخط مرتين', es: 'Por qué la línea cuenta dos veces', ru: 'Почему длина считается дважды', de: 'Warum die Strecke doppelt zählt', fr: 'Pourquoi la ligne compte deux fois', ja: 'なぜ 2 倍で数えるのか', ko: '왜 두 배로 계산하는가', pt: 'Por que o trecho conta duas vezes', vi: 'Vì sao chiều dài tính hai lần' },
  'vd.s1p': { en: 'Current leaves the driver on one conductor and returns on the other, so a ten-metre run is twenty metres of copper in the circuit. Half the drops quoted on site come from counting the length once.', zh: '电流从一根线出去、从另一根线回来，十米的线路在电路里是二十米的铜。现场算错的一半，都是只数了单程。', ar: 'التيار يخرج على موصل ويعود على الآخر، فخط بطول عشرة أمتار يعني عشرين متراً من النحاس في الدائرة. نصف الأخطاء في الموقع تأتي من حساب الطول مرة واحدة.', es: 'La corriente sale por un conductor y vuelve por el otro: diez metros de línea son veinte de cobre en el circuito. La mitad de los errores en obra vienen de contar una sola vez.', ru: 'Ток уходит по одной жиле и возвращается по другой: десять метров линии — это двадцать метров меди в цепи. Половина ошибок на объекте — из-за счёта в одну сторону.', de: 'Der Strom geht auf einer Ader hin und auf der anderen zurück: zehn Meter Strecke sind zwanzig Meter Kupfer im Kreis. Die Hälfte der Fehler auf der Baustelle kommt vom einfachen Zählen.', fr: 'Le courant part par un conducteur et revient par l’autre : dix mètres de ligne font vingt mètres de cuivre dans le circuit. La moitié des erreurs de chantier vient du comptage simple.', ja: '電流は片側で行き、もう片側で戻ります。10 m の配線は回路内で 20 m の銅です。現場の計算違いの半分は片道で数えたことによるものです。', ko: '전류는 한 도체로 나가 다른 도체로 돌아옵니다. 10 m 배선은 회로 안에서 20 m의 구리입니다. 현장 계산 오류의 절반이 편도로 세는 데서 나옵니다.', pt: 'A corrente sai da fonte por um condutor e volta pelo outro, então um trecho de dez metros são vinte metros de cobre no circuito. Metade dos erros em obra vem de contar o comprimento uma vez só.', vi: 'Dòng điện rời nguồn trên một sợi và quay về trên sợi kia, nên tuyến mười mét là hai mươi mét đồng trong mạch. Một nửa số con số sụt áp nói trên công trường đến từ việc chỉ tính chiều dài một lần.' },
  'vd.s2h': { en: 'What the percentage looks like', zh: '百分比看起来是什么样', ar: 'كيف تبدو النسبة', es: 'Cómo se ve el porcentaje', ru: 'Как выглядит процент', de: 'Wie der Prozentsatz aussieht', fr: 'À quoi ressemble le pourcentage', ja: '割合はどう見えるか', ko: '비율은 어떻게 보이는가', pt: 'Como o percentual aparece', vi: 'Tỷ lệ phần trăm trông ra sao' },
  'vd.s2p': { en: 'Light output tracks current, not voltage, but over a long diffused face the eye is good at gradients. Under five per cent reads as even; ten per cent reads as a gradient on a two-metre face; twenty per cent reads as two different batches.', zh: '光输出跟电流走，不直接跟电压走，但在一条长扩散面上，眼睛对渐变很敏感。低于 5% 看着均匀；10% 在两米面上能看出渐变；20% 就像两批不同的货。', ar: 'خرج الضوء يتبع التيار لا الجهد، لكن العين حساسة للتدرج على وجه ناشر طويل. أقل من 5% يبدو متساوياً، و10% يُظهر تدرجاً على وجه بطول مترين، و20% يبدو كدفعتين مختلفتين.', es: 'La luz sigue a la corriente, no a la tensión, pero en una cara difusa larga el ojo detecta gradientes. Menos del 5% se ve uniforme; el 10% se ve como degradado en dos metros; el 20% parece dos lotes.', ru: 'Свет следует за током, а не за напряжением, но на длинном рассеивающем лице глаз хорошо видит градиент. Меньше 5% — ровно; 10% на двух метрах — градиент; 20% — две разные партии.', de: 'Licht folgt dem Strom, nicht der Spannung, doch auf einer langen diffusen Fläche sieht das Auge Verläufe gut. Unter 5% wirkt gleichmäßig, 10% als Verlauf über zwei Meter, 20% wie zwei Chargen.', fr: 'La lumière suit le courant, pas la tension, mais sur une grande face diffusante l’œil voit les dégradés. Sous 5% c’est uniforme, 10% se voit sur deux mètres, 20% ressemble à deux lots.', ja: '光は電圧ではなく電流に従いますが、長い拡散面では目がグラデーションに敏感です。5% 未満は均一、10% は 2 m で勾配、20% は別ロットに見えます。', ko: '빛은 전압이 아니라 전류를 따르지만, 긴 확산면에서는 눈이 그라데이션에 민감합니다. 5% 미만은 균일, 10%는 2 m에서 그라데이션, 20%는 다른 로트처럼 보입니다.', pt: 'O fluxo segue a corrente, não a tensão, mas em uma face difusa longa o olho percebe gradiente. Abaixo de cinco por cento lê como uniforme; dez por cento lê como gradiente em uma face de dois metros; vinte por cento lê como dois lotes diferentes.', vi: 'Lượng sáng bám theo dòng, không theo điện áp, nhưng trên một mặt khuếch tán dài thì mắt rất giỏi bắt chuyển sắc. Dưới năm phần trăm đọc là đều; mười phần trăm đọc thành một dải chuyển màu trên mặt hai mét; hai mươi phần trăm đọc thành hai lô khác nhau.' },
  'vd.f1a': { en: 'No. Parallel strings share the same feed and the same drop, so size the cable for the total current once. Adding them double-counts and buys cable you do not need.', zh: '不用。并联的灯串共用同一段馈线、同一个压降，按总电流算一次就够。相加会重复计算，白买粗线。', ar: 'لا. السلاسل المتوازية تشترك في نفس المغذي ونفس الهبوط، فاحسب الكابل على التيار الكلي مرة واحدة. الجمع يضاعف الحساب ويشتري كابلاً لا تحتاجه.', es: 'No. Las cadenas en paralelo comparten alimentación y caída: dimensione el cable una vez para la corriente total. Sumarlas cuenta doble y compra cable de más.', ru: 'Нет. Параллельные цепочки делят один подвод и одно падение — считайте кабель на суммарный ток один раз. Сложение даёт двойной счёт и лишнее сечение.', de: 'Nein. Parallele Stränge teilen Zuleitung und Abfall: den Querschnitt einmal auf den Gesamtstrom auslegen. Addition zählt doppelt und kauft unnötiges Kabel.', fr: 'Non. Les chaînes en parallèle partagent l’alimentation et la chute : dimensionnez le câble une fois pour le courant total. Additionner compte double et achète du câble inutile.', ja: 'いいえ。並列の列は同じ幹線と同じ降下を共有します。総電流で一度だけ計算してください。足すと二重計上になり、不要な太線を買います。', ko: '아니요. 병렬 스트링은 같은 급전선과 같은 강하를 공유합니다. 총 전류로 한 번만 계산하십시오. 더하면 이중 계산이 되어 불필요한 굵은 선을 사게 됩니다.', pt: 'Não. Trechos em paralelo compartilham a mesma alimentação e a mesma queda, então dimensione o cabo uma vez pela corrente total. Somar conta o mesmo cobre duas vezes e compra cabo que você não precisa.', vi: 'Không. Các chuỗi song song dùng chung một nguồn cấp và cùng một mức sụt, nên chỉ cần chọn dây theo tổng dòng một lần. Cộng dồn từng chuỗi là tính hai lần và mua dây không cần thiết.' },
  'vd.f2a': { en: 'Same watts at twice the voltage means half the current, and drop is current times resistance — so half. As a share of supply it falls to a quarter, which is why long faces are usually wired at 24 V.', zh: '同样的瓦数、双倍电压，电流减半；压降等于电流乘电阻，所以减半。占电源的比例则降到四分之一，长面通常走 24V 就是这个原因。', ar: 'نفس الواط على ضعف الجهد يعني نصف التيار، والهبوط تيار مضروب في مقاومة، أي النصف. ونسبته إلى المصدر تصبح الربع، ولهذا تُوصَّل الأوجه الطويلة على 24 فولت.', es: 'Los mismos vatios al doble de tensión son la mitad de corriente, y la caída es corriente por resistencia: la mitad. Como porcentaje cae a un cuarto; por eso las caras largas van a 24 V.', ru: 'Те же ватты при вдвое большем напряжении — вдвое меньший ток, а падение это ток на сопротивление: половина. В процентах — четверть, поэтому длинные плоскости обычно на 24 В.', de: 'Gleiche Watt bei doppelter Spannung heißt halber Strom, und Abfall ist Strom mal Widerstand: halb so viel. Als Anteil ein Viertel — deshalb laufen lange Flächen meist auf 24 V.', fr: 'Mêmes watts à tension double, moitié du courant, et la chute est courant fois résistance : moitié. En pourcentage, un quart — d’où le 24 V sur les grandes faces.', ja: '同じワットで電圧 2 倍なら電流は半分。降下は電流×抵抗なので半分。電源比では 1/4 になり、長い面を 24V で組む理由です。', ko: '같은 와트에서 전압이 두 배면 전류는 절반이고, 강하는 전류 곱하기 저항이므로 절반입니다. 전원 대비로는 1/4이 되어 긴 면을 24V로 배선합니다.', pt: 'A mesma potência no dobro da tensão significa metade da corrente, e a queda é corrente vezes resistência — então metade. Como fatia da alimentação cai para um quarto, e é por isso que faces longas costumam ir em 24 V.', vi: 'Cùng số watt ở gấp đôi điện áp nghĩa là một nửa dòng, mà sụt áp bằng dòng nhân điện trở — nên cũng một nửa. Tính theo tỷ lệ nguồn thì chỉ còn một phần tư, đó là lý do các mặt dài thường đi 24 V.' },
  'vd.f3a': { en: 'On short runs inside a small box, yes — under two metres the drop disappears into the measurement. Beyond that the cable is cheaper than the second visit, and the visit is what a dark tail costs you.', zh: '小箱内的短线路可以——两米以内压降小到测不出来。超过这个长度，粗线比二次上门便宜，而尾巴偏暗的代价就是那次上门。', ar: 'في الخطوط القصيرة داخل صندوق صغير نعم — تحت مترين يختفي الهبوط في حدود القياس. بعد ذلك الكابل أرخص من الزيارة الثانية، والزيارة هي ثمن الذيل الداكن.', es: 'En tramos cortos dentro de una caja pequeña sí: bajo dos metros la caída se pierde en la medida. Más allá, el cable es más barato que la segunda visita, y la visita es lo que cuesta una cola oscura.', ru: 'На коротких линиях в малом коробе — да: до двух метров падение теряется в погрешности. Дальше кабель дешевле второго выезда, а выезд и есть цена тёмного хвоста.', de: 'Auf kurzen Strecken in kleinem Kasten ja — unter zwei Metern verschwindet der Abfall im Messbereich. Darüber ist Kabel billiger als der zweite Einsatz, und der Einsatz ist der Preis des dunklen Endes.', fr: 'Sur de courtes lignes dans un petit caisson, oui : sous deux mètres la chute disparaît dans la mesure. Au-delà, le câble coûte moins qu’une seconde visite, et la visite est le prix d’une queue sombre.', ja: '小さな箱の短い配線なら可能です。2 m 未満では測定誤差に埋もれます。それを超えると、再訪問よりケーブルの方が安い。暗い端の代償が再訪問です。', ko: '작은 박스 안의 짧은 배선은 가능합니다. 2 m 이내면 측정 오차에 묻힙니다. 그 이상은 재방문보다 케이블이 쌉니다. 어두운 끝의 대가는 재방문입니다.', pt: 'Em trechos curtos dentro de uma caixa pequena, sim — abaixo de dois metros a queda some na medição. Acima disso, o cabo sai mais barato que a segunda visita, e a visita é o preço de uma cauda escura.', vi: 'Với tuyến ngắn trong hộp nhỏ thì được — dưới hai mét, mức sụt chìm vào sai số đo. Dài hơn thì tiền dây vẫn rẻ hơn một chuyến quay lại, và chuyến quay lại chính là cái giá của một vệt tối ở đầu xa.' },
};
withTW(DICT);

const RAW_VD_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'Do I add the drop of every string together?', zh: '每一串的压降要相加吗？', ar: 'هل أجمع هبوط كل سلسلة؟', es: '¿Sumo la caída de cada cadena?', ru: 'Складывать падение всех цепочек?', de: 'Addiere ich die Abfälle aller Stränge?', fr: 'Faut-il additionner la chute de chaque chaîne ?', ja: '各列の降下を足すのですか？', ko: '각 스트링의 강하를 더하나요?', pt: 'Preciso somar a queda de cada série?' },
    a: { en: 'No. Parallel strings share one feed and one drop, so size the cable for the total current once. Adding them counts the same copper twice.', zh: '不用。并联灯串共用一段馈线和同一个压降，按总电流算一次即可。相加等于把同一段铜算两遍。', ar: 'لا. السلاسل المتوازية تشترك في مغذٍ واحد وهبوط واحد، فاحسب الكابل على التيار الكلي مرة واحدة.', es: 'No. Las cadenas en paralelo comparten una alimentación y una caída: dimensione el cable una vez para el total.', ru: 'Нет. Параллельные цепочки делят один подвод и одно падение — считайте кабель на суммарный ток один раз.', de: 'Nein. Parallele Stränge teilen eine Zuleitung und einen Abfall: einmal auf den Gesamtstrom auslegen.', fr: 'Non. Les chaînes en parallèle partagent une alimentation et une chute : dimensionnez une fois pour le total.', ja: 'いいえ。並列の列は 1 本の幹線と 1 つの降下を共有します。総電流で一度だけ計算してください。', ko: '아니요. 병렬 스트링은 하나의 급전선과 하나의 강하를 공유합니다. 총 전류로 한 번만 계산하십시오.', pt: 'Não. Séries em paralelo dividem uma alimentação e uma queda, então dimensione o cabo pela corrente total uma vez. Somar conta o mesmo cobre duas vezes.' },
  },
  {
    q: { en: 'Why does 24 V halve the drop?', zh: '为什么 24V 能把压降减半？', ar: 'لماذا يخفض 24 فولت الهبوط إلى النصف؟', es: '¿Por qué 24 V reduce la caída a la mitad?', ru: 'Почему 24 В уменьшает падение вдвое?', de: 'Warum halbiert 24 V den Abfall?', fr: 'Pourquoi 24 V divise-t-il la chute par deux ?', ja: 'なぜ 24V で降下が半分になる？', ko: '왜 24V면 강하가 절반이 되나요?', pt: 'Por que 24 V reduz a queda pela metade?' },
    a: { en: 'Same watts at twice the voltage means half the current, and drop is current times resistance. As a share of supply it falls to a quarter — the reason long faces run at 24 V.', zh: '同样瓦数、双倍电压，电流减半，而压降是电流乘电阻，所以减半；占电源的比例降到四分之一，长面走 24V 就是这个原因。', ar: 'نفس الواط على ضعف الجهد يعني نصف التيار، والهبوط تيار مضروب في مقاومة. ونسبته إلى المصدر تصبح الربع.', es: 'Los mismos vatios al doble de tensión son la mitad de corriente, y la caída es corriente por resistencia: la mitad, un cuarto del suministro.', ru: 'Те же ватты при вдвое большем напряжении — вдвое меньший ток; падение это ток на сопротивление. В процентах — четверть.', de: 'Gleiche Watt bei doppelter Spannung heißt halber Strom, und Abfall ist Strom mal Widerstand. Als Anteil bleibt ein Viertel.', fr: 'Mêmes watts à tension double, moitié du courant, et la chute est courant fois résistance : moitié, un quart en pourcentage.', ja: '同じワットで電圧 2 倍なら電流は半分。降下は電流×抵抗なので半分、電源比では 1/4 です。', ko: '같은 와트에서 전압이 두 배면 전류가 절반이고, 강하는 전류 곱하기 저항입니다. 전원 대비로는 1/4입니다.', pt: 'A mesma potência no dobro da tensão é metade da corrente, e a queda é corrente vezes resistência. Como fatia da alimentação cai a um quarto — o motivo das faces longas em 24 V.' },
  },
  {
    q: { en: 'Can I just turn the supply up?', zh: '把电源调高一点行不行？', ar: 'هل أرفع جهد المصدر قليلاً؟', es: '¿Puedo subir la tensión de la fuente?', ru: 'Можно просто поднять напряжение?', de: 'Kann ich die Spannung einfach hochdrehen?', fr: 'Puis-je simplement monter la tension ?', ja: '電源電圧を上げれば済みますか？', ko: '전원 전압을 올리면 되나요?', pt: 'Posso simplesmente subir a tensão da fonte?' },
    a: { en: 'A little, if the supply has a trim and the modules tolerate the top of their range. It buys the same percentage everywhere, including at the first module, and it eats the driver’s margin. Cable and layout are the cheaper fix.', zh: '电源有微调、模组也吃得住上限时可以稍微调。但它是全线一起加，第一颗也跟着超，还吃掉电源余量；改线径和布点更便宜。', ar: 'قليلاً، إن كان للمصدر ضبط دقيق والوحدات تتحمل أعلى نطاقها. لكنه يرفع النسبة في كل مكان حتى أول وحدة، ويأكل هامش المصدر. الكابل والتوزيع أرخص.', es: 'Un poco, si la fuente tiene ajuste y los módulos toleran el tope de su rango. Sube el mismo porcentaje en todas partes, incluso en el primer módulo, y se come el margen. Cable y reparto son más baratos.', ru: 'Немного — если у блока есть подстройка и модули держат верх диапазона. Но это поднимает всё, включая первый модуль, и съедает запас блока. Кабель и разводка дешевле.', de: 'Etwas, wenn das Netzteil einen Trimmer hat und die Module das obere Ende vertragen. Es hebt überall an, auch am ersten Modul, und frisst die Reserve. Kabel und Aufteilung sind billiger.', fr: 'Un peu, si l’alimentation a un réglage et que les modules tiennent le haut de leur plage. Cela remonte partout, y compris au premier module, et mange la marge. Câble et implantation coûtent moins.', ja: '微調整があり、モジュールが上限に耐えるなら少しは可能です。ただし最初の 1 本も含めて全体が上がり、電源の余裕を食います。ケーブルと配置の方が安価です。', ko: '전원에 미세 조정이 있고 모듈이 상한을 견디면 조금은 가능합니다. 다만 첫 모듈까지 전체가 올라가고 전원 여유를 잡아먹습니다. 케이블과 배치가 더 쌉니다.', pt: 'Um pouco, se a fonte tiver ajuste e os módulos tolerarem o topo da faixa. Isso compra a mesma porcentagem em tudo, inclusive no primeiro módulo, e come a margem do driver.' },
  },
];
withTW(RAW_VD_FAQ);

/* Italian tool copy. */
const IT_VDROP: Record<string, string> = {
  'tools.crumb': 'Strumenti',
  'tools.h1': 'Quattro calcolatrici, senza registrazione e senza email',
  'tools.lead': 'Le quattro somme che decidono quasi ogni progetto di insegna prima di ordinare un solo modulo: quanti moduli chiede una faccia, cosa fa il cavo alla tensione in fondo, quante alimentatori chiede davvero il carico e quanto deve essere grosso il cavo per tenere il vostro limite di caduta.',
  'tools.t1name': 'Numero e passo dei moduli',
  'tools.t1desc': 'Larghezza, altezza e profondità della cassa in ingresso; passo, numero di moduli, carico e taglia dell’alimentatore in uscita.',
  'tools.t2name': 'Caduta di tensione sul tratto',
  'tools.t2desc': 'Tensione, sezione del cavo, lunghezza e corrente in ingresso; volt persi e volt rimasti sull’ultimo modulo in uscita.',
  'tools.t3name': 'Dimensionamento dell’alimentatore',
  'tools.t3desc': 'Carico e tipo di installazione in ingresso; capacità utile per alimentatore, numero di unità e regime di lavoro di ciascuna.',
  'tools.t4name': 'Sezione del cavo da una caduta ammessa',
  'tools.open': 'Apri',
  'tools.note': 'Tutti e quattro gli strumenti girano nel browser. Niente viene inviato, niente viene memorizzato e non viene chiesto alcun indirizzo.',
  'vd.h1': 'Che cosa arriva davvero all’ultimo modulo',
  'vd.lead': 'Il rame obbedisce alla legge di Ohm, che il disegno lo dica o no. È la stessa aritmetica che fa l’elettricista in cantiere con il tester, fatta prima di tirare il cavo.',
  'vd.badgeOk': 'Regolare',
  'vd.badgeWarn': 'Visibile',
  'vd.badgeBad': 'Troppa',
  'vd.note': 'Rame puro a 20 °C, resistività 0,0172 Ω·mm²/m, tratta contata due volte. Rame rivestito in alluminio (CCA), rame stagnato in temperatura e resistenza di contatto dei connettori si aggiungono a questo valore: prendete il risultato come un minimo, non come un tetto.',
  'vd.cta': 'Mandate il layout, ricevete la sezione del cavo',
  'vd.faqTitle': 'Tre domande che il numero solleva',
  'vd.s1h': 'Perché la tratta si conta due volte',
  'vd.s1p': 'La corrente esce dall’alimentatore su un conduttore e torna sull’altro, quindi una tratta di dieci metri sono venti metri di rame nel circuito. Metà delle cadute dichiarate in cantiere nasce dall’aver contato la lunghezza una volta sola.',
  'vd.s2h': 'Come si legge la percentuale',
  'vd.s2p': 'Il flusso segue la corrente, non la tensione, ma su una faccia diffusa lunga l’occhio è sensibile ai gradienti. Sotto il cinque per cento si legge uniforme; al dieci per cento si legge un gradiente su una faccia da due metri; al venti per cento si leggono due lotti diversi.',
  'vd.f1a': 'No. Le stringhe in parallelo condividono la stessa alimentazione e la stessa caduta, quindi dimensionate il cavo una volta sola sulla corrente totale. Sommarle conta due volte e compra cavo che non serve.',
  'vd.f2a': 'Stessa potenza al doppio della tensione significa metà corrente, e la caduta è corrente per resistenza: quindi metà. Come quota dell’alimentazione scende a un quarto, ed è per questo che le facce lunghe si cablano di norma a 24 V.',
  'vd.f3a': 'Sulle tratte corte dentro un cassone piccolo sì: sotto i due metri la caduta sparisce nella misura. Oltre, il cavo costa meno della seconda visita, e la visita è quello che ti costa una coda scura.',
  'vd.title': 'Calcolatore di caduta di tensione per tratte LED a 12 V e 24 V',
  'vd.desc': 'Inserite tensione di alimentazione, sezione del cavo, lunghezza di una via e corrente di carico: ottenete la resistenza d’anello, i volt persi, la percentuale e la tensione che arriva all’ultimo modulo.',
  'vd.voltage': 'Tensione di alimentazione (V)',
  'vd.section': 'Sezione del cavo (mm²)',
  'vd.length': 'Lunghezza di una via (m)',
  'vd.current': 'Corrente di carico (A)',
  'vd.results': 'Risultato su rame a 20 °C',
  'vd.rLoop': 'Resistenza d’anello',
  'vd.rDrop': 'Volt persi',
  'vd.rPct': 'Quota dell’alimentazione',
  'vd.rEnd': 'Tensione all’ultimo modulo',
  'vd.rVerdict': 'Valutazione',
  'vd.ok': 'Regolare: sotto il 5% l’occhio non distingue testa e coda',
  'vd.warn': 'Visibile: dal 5% al 10% su una faccia grande si vede una coda scura',
  'vd.bad': 'Troppa: oltre il 10% l’ultimo metro si legge come un altro prodotto',
  'vd.related': 'La versione sul campo di questa aritmetica, con le letture del tester: perché una tratta si spegne in fondo',
};
withTW(IT_VDROP);
for (const k of Object.keys(IT_VDROP)) if (DICT[k]) DICT[k].it = IT_VDROP[k];

/* Indonesian overlay. */
const ID_VDROP: Record<string, string> = {
  'tools.crumb': 'Alat',
  'tools.h1': 'Empat kalkulator, tanpa daftar, tanpa pintu email',
  'tools.lead': 'Empat hitungan yang menentukan sebagian besar proyek signage sebelum satu modul pun dipesan: berapa modul yang dibutuhkan satu muka, apa yang dilakukan kabel pada tegangan di ujung jauh, berapa catu daya yang sebenarnya dibutuhkan beban, dan seberapa tebal kabel untuk menahan batas jatuh tegangan Anda.',
  'tools.t1name': 'Jumlah modul dan pitch',
  'tools.t1desc': 'Lebar, tinggi, dan kedalaman kotak masuk; pitch, jumlah modul, beban, dan ukuran catu daya keluar.',
  'tools.t2name': 'Jatuh tegangan sepanjang jalur',
  'tools.t2desc': 'Tegangan, penampang kabel, panjang, dan arus masuk; volt yang hilang dan volt yang tersisa di modul terakhir keluar.',
  'tools.open': 'Buka',
  'tools.t3name': 'Ukuran catu daya',
  'tools.t3desc': 'Beban dan cara pemasangan masuk; kapasitas terpakai per catu daya, jumlah unit, dan seberapa berat kerjanya keluar.',
  'tools.note': 'Keempat alat berjalan di browser. Tidak ada yang dikirim, tidak ada yang disimpan, dan alamat email tidak diminta.',
  'vd.title': 'Kalkulator jatuh tegangan untuk jalur LED 12 V dan 24 V',
  'vd.desc': 'Masukkan tegangan suplai, penampang kabel, panjang satu arah, dan arus beban: keluar hambatan loop, volt yang hilang, persentasenya, dan tegangan yang benar-benar diterima modul terakhir.',
  'vd.h1': 'Apa yang sebenarnya diterima modul terakhir',
  'vd.lead': 'Tembaga tetap mengikuti hukum Ohm, apakah gambar kerjanya menyebutnya atau tidak. Ini aritmetika yang sama dengan yang dikerjakan teknisi di lokasi memakai multimeter, hanya saja sebelum kabel ditarik.',
  'vd.voltage': 'Tegangan suplai (V)',
  'vd.section': 'Penampang kabel (mm²)',
  'vd.length': 'Panjang satu arah (m)',
  'vd.current': 'Arus beban (A)',
  'vd.results': 'Hasil pada tembaga 20 °C',
  'vd.rLoop': 'Hambatan loop',
  'vd.rDrop': 'Volt yang hilang',
  'vd.rPct': 'Porsi tegangan suplai',
  'vd.rEnd': 'Tegangan di modul terakhir',
  'vd.rVerdict': 'Penilaian',
  'vd.badgeOk': 'Aman',
  'vd.badgeWarn': 'Terlihat',
  'vd.badgeBad': 'Terlalu besar',
  'vd.ok': 'Aman — di bawah 5%, mata tidak bisa memisahkan ujung pangkal dan ujung jauh',
  'vd.warn': 'Terlihat — 5% sampai 10% muncul sebagai ekor gelap pada muka yang besar',
  'vd.bad': 'Terlalu besar — di atas 10% meter terakhir terbaca sebagai produk lain',
  'vd.note': 'Tembaga murni pada 20 °C, resistivitas 0,0172 Ω·mm²/m, jalur dihitung dua kali. CCA, tembaga tinned pada suhu kerja, dan hambatan kontak konektor menambah angka ini; perlakukan hasilnya sebagai batas bawah, bukan batas atas.',
  'vd.related': 'Versi lapangan dari aritmetika ini, lengkap dengan bacaan multimeter: mengapa satu jalur gelap di ujung jauh',
  'vd.cta': 'Kirim tata letak, terima ukuran kabel',
  'vd.faqTitle': 'Tiga pertanyaan yang muncul dari angka ini',
  'vd.s1h': 'Mengapa jalurnya dihitung dua kali',
  'vd.s1p': 'Arus keluar dari catu daya lewat satu konduktor dan kembali lewat konduktor lain, jadi jalur sepuluh meter berarti dua puluh meter tembaga di dalam rangkaian. Separuh angka jatuh tegangan yang disebut di lapangan berasal dari panjang yang dihitung sekali.',
  'vd.s2h': 'Seperti apa bentuk persentasenya',
  'vd.s2p': 'Keluaran cahaya mengikuti arus, bukan tegangan, tetapi pada muka berdiffuser yang panjang mata peka terhadap gradasi. Di bawah lima persen terbaca rata; sepuluh persen terbaca sebagai gradasi pada muka dua meter; dua puluh persen terbaca sebagai dua batch berbeda.',
  'vd.f1a': 'Tidak. Rangkaian paralel berbagi suplai dan jatuh tegangan yang sama, jadi hitung kabel sekali untuk arus total. Menjumlahkannya menghitung ganda dan membeli kabel yang tidak perlu.',
  'vd.f2a': 'Watt sama pada tegangan dua kali berarti arus separuh, dan jatuh tegangan adalah arus kali hambatan — jadi separuh. Sebagai porsi suplai turun jadi seperempat, itulah sebabnya muka panjang biasanya dipasang 24 V.',
  'vd.f3a': 'Pada jalur pendek di dalam kotak kecil, ya — di bawah dua meter jatuh tegangan hilang dalam ketelitian pengukuran. Lebih dari itu, kabel lebih murah daripada kunjungan kedua, dan kunjungan itulah harga dari ekor yang gelap.',
};
withTW(ID_VDROP);
for (const k of Object.keys(ID_VDROP)) if (DICT[k]) DICT[k].id = ID_VDROP[k];

export function vd(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}


/* Hindi tool copy — voltage drop and the tools hub. */
const HI_VD: Record<string, string> = {
  'tools.crumb': 'टूल',
  'tools.h1': 'चार कैलकुलेटर, न रजिस्ट्रेशन, न ईमेल',
  'tools.lead': 'वे चार जोड़ जो एक भी मॉड्यूल ऑर्डर होने से पहले ज़्यादातर साइन प्रोजेक्ट तय कर देते हैं: एक फेस को कितने मॉड्यूल चाहिए, केबल दूर वाले सिरे पर वोल्टेज का क्या करती है, लोड को ईमानदारी से कितने ड्राइवर चाहिए, और आपकी गिरावट सीमा संभालने के लिए केबल कितनी मोटी होनी चाहिए।',
  'tools.t1name': 'मॉड्यूल संख्या और पिच',
  'tools.t1desc': 'बॉक्स की चौड़ाई, ऊँचाई और गहराई डालें; पिच, मॉड्यूल संख्या, लोड और ड्राइवर का साइज़ मिलेगा।',
  'tools.t2name': 'रन पर वोल्टेज ड्रॉप',
  'tools.t2desc': 'वोल्टेज, केबल क्रॉस-सेक्शन, लंबाई और करंट डालें; कितने वोल्ट गए और आख़िरी मॉड्यूल पर कितने बचे — मिलेगा।',
  'tools.open': 'खोलें',
  'tools.t3name': 'पावर सप्लाई साइज़िंग',
  'tools.t3desc': 'लोड और माउंटिंग डालें; प्रति ड्राइवर उपयोगी क्षमता, ड्राइवर की संख्या और हर एक पर कितना भार — मिलेगा।',
  'tools.t4name': 'अनुमत गिरावट से केबल का साइज़',
  'tools.note': 'चारों टूल ब्राउज़र में चलते हैं। कुछ भेजा नहीं जाता, कुछ सहेजा नहीं जाता, और कोई पता नहीं मांगा जाता।',
  'vd.title': '12 V और 24 V LED रन के लिए वोल्टेज ड्रॉप कैलकुलेटर',
  'vd.desc': 'सप्लाई वोल्टेज, केबल क्रॉस-सेक्शन, एकतरफ़ा लंबाई और लोड करंट डालें: लूप प्रतिरोध, गए वोल्ट, प्रतिशत और आख़िरी मॉड्यूल पर असल में बचा वोल्टेज मिलेगा।',
  'vd.h1': 'आख़िरी मॉड्यूल को असल में क्या मिलता है',
  'vd.lead': 'तांबा ओम के नियम को मानता है, चाहे ड्रॉइंग में लिखा हो या नहीं। यही गणित साइट का इलेक्ट्रिशियन मीटर से करता है — यहाँ केबल खिंचने से पहले।',
  'vd.voltage': 'सप्लाई वोल्टेज (V)',
  'vd.section': 'केबल क्रॉस-सेक्शन (mm²)',
  'vd.length': 'एकतरफ़ा लंबाई (मी)',
  'vd.current': 'लोड करंट (A)',
  'vd.results': '20 °C तांबे पर नतीजा',
  'vd.rLoop': 'लूप प्रतिरोध',
  'vd.rDrop': 'गए वोल्ट',
  'vd.rPct': 'सप्लाई का हिस्सा',
  'vd.rEnd': 'आख़िरी मॉड्यूल पर वोल्टेज',
  'vd.rVerdict': 'फ़ैसला',
  'vd.badgeOk': 'ठीक',
  'vd.badgeWarn': 'दिखता है',
  'vd.badgeBad': 'बहुत ज़्यादा',
  'vd.ok': 'ठीक — 5% से कम, आँख सिरे और पूँछ में फ़र्क़ नहीं कर पाती',
  'vd.warn': 'दिखता है — 5% से 10% बड़े फेस पर काली पूँछ जैसा दिखता है',
  'vd.bad': 'बहुत ज़्यादा — 10% से ऊपर आख़िरी मीटर अलग उत्पाद जैसा पढ़ता है',
  'vd.note': '20 °C पर शुद्ध तांबा, प्रतिरोधकता 0.0172 Ω·mm²/m, लूप दो बार गिना गया। CCA, तापमान पर टिन किया तांबा और कनेक्टर का संपर्क प्रतिरोध — सब इस आंकड़े में जुड़ते हैं; नतीजे को न्यूनतम मानें, ऊपरी सीमा नहीं।',
  'vd.related': 'इसी गणित का मैदानी रूप, मीटर की रीडिंग के साथ: एक रन का दूर वाला सिरा क्यों काला पड़ जाता है',
  'vd.cta': 'लेआउट भेजें, केबल साइज़ लें',
  'vd.faqTitle': 'संख्या से उठने वाले तीन सवाल',
  'vd.s1h': 'रन दो बार क्यों गिना जाता है',
  'vd.s1p': 'करंट एक चालक से ड्राइवर छोड़ता है और दूसरे से लौटता है, इसलिए दस मीटर का रन सर्किट में बीस मीटर तांबा है। साइट पर बताई गई आधी गिरावटें लंबाई एक बार गिनने से आती हैं।',
  'vd.s2h': 'प्रतिशत कैसा दिखता है',
  'vd.s2p': 'रोशनी करंट के साथ चलती है, वोल्टेज के साथ नहीं, पर लंबे डिफ्यूज़्ड फेस पर आँख ग्रेडिएंट में माहिर है। पाँच प्रतिशत से कम एक समान पढ़ता है; दस प्रतिशत दो मीटर के फेस पर ग्रेडिएंट जैसा; बीस प्रतिशत दो अलग बैच जैसा।',
  'vd.f1a': 'नहीं। समानांतर स्ट्रिंग एक ही फ़ीड और एक ही गिरावट साझा करते हैं, इसलिए केबल कुल करंट के हिसाब से एक बार तय करें। जोड़ने पर वही तांबा दो बार गिना जाता है और बेवजह केबल खरीदा जाता है।',
  'vd.f2a': 'दोगुने वोल्टेज पर वही वाट यानी आधा करंट, और गिरावट करंट गुणा प्रतिरोध है — यानी आधी। सप्लाई के हिस्से के तौर पर वह चौथाई रह जाती है, इसीलिए लंबे फेस आमतौर पर 24 V पर लगाए जाते हैं।',
  'vd.f3a': 'छोटे बॉक्स के छोटे रन पर, हाँ — दो मीटर से कम में गिरावट माप में ही खो जाती है। उससे आगे केबल दूसरी विज़िट से सस्ती है, और काली पूँछ की क़ीमत वही विज़िट है।'
};
for (const key of Object.keys(HI_VD)) DICT[key].hi = HI_VD[key];
RAW_VD_FAQ[0].q.hi = 'क्या हर स्ट्रिंग की गिरावट जोड़नी होती है?';
RAW_VD_FAQ[0].a.hi = 'नहीं। समानांतर स्ट्रिंग एक ही फ़ीड और एक ही गिरावट साझा करते हैं, इसलिए केबल कुल करंट के हिसाब से एक बार तय करें। जोड़ने पर वही तांबा दो बार गिना जाता है।';
RAW_VD_FAQ[1].q.hi = '24 V गिरावट आधी क्यों कर देता है?';
RAW_VD_FAQ[1].a.hi = 'दोगुने वोल्टेज पर वही वाट यानी आधा करंट, और गिरावट करंट गुणा प्रतिरोध है। सप्लाई के हिस्से के रूप में वह चौथाई रह जाती है — यही वजह है कि लंबे फेस 24 V पर चलते हैं।';
RAW_VD_FAQ[2].q.hi = 'क्या सप्लाई का वोल्टेज ऊपर कर दूँ?';
RAW_VD_FAQ[2].a.hi = 'थोड़ा, अगर सप्लाई में ट्रिम हो और मॉड्यूल अपनी रेंज का ऊपरी सिरा झेल लें। इससे हर जगह वही प्रतिशत मिलता है, पहले मॉड्यूल पर भी, और ड्राइवर का मार्जिन खा जाता है। केबल और लेआउट सस्ता इलाज हैं।';

/* HE_VDROP */
const HE_TOOLS: Record<string, string> = {
  "tools.crumb": "מחשבונים",
  "tools.h1": "ארבעה מחשבונים, בלי הרשמה ובלי שער אימייל",
  "tools.lead": "ארבעת החישובים שמכריעים רוב פרויקטי השילוט עוד לפני שהוזמן מודול אחד: כמה מודולים דרושים לפני אות, מה הכבל עושה למתח בקצה הרחוק, כמה ספקי כוח העומס באמת דורש, וכמה עבה צריך להיות הכבל כדי לשמור על מגבלת הנפילה שלכם.",
  "tools.t1name": "כמות מודולים ומרווח",
  "tools.t1desc": "רוחב, גובה ועומק התיבה נכנסים; מרווח, מספר מודולים, עומס וגודל ספק יוצאים.",
  "tools.t2name": "נפילת מתח לאורך הקו",
  "tools.t2desc": "מתח, חתך כבל, אורך וזרם נכנסים; וולטים שאבדו ווולטים שנשארו במודול האחרון יוצאים.",
  "tools.open": "לפתיחה",
  "tools.t3name": "בחירת ספק כוח",
  "tools.t3desc": "עומס ואופן ההתקנה נכנסים; קיבולת שמישה לספק, מספר ספקים ועד כמה כל אחד עמוס יוצאים.",
  "tools.t4name": "חתך כבל לפי נפילה מותרת",
  "tools.note": "כל ארבעת הכלים רצים בדפדפן. שום דבר לא נשלח, שום דבר לא נשמר, ולא מבוקשת כתובת.",
  "vd.title": "מחשבון נפילת מתח לקווי LED של 12V ו־24V",
  "vd.desc": "הזינו מתח אספקה, חתך כבל, אורך חד־כיווני וזרם עומס: קבלו את התנגדות הלולאה, את הוולטים שאבדו, את האחוז ואת המתח שהמודול האחרון באמת רואה.",
  "vd.h1": "מה המודול האחרון באמת מקבל",
  "vd.lead": "נחושת מצייתת לחוק אוהם בין אם השרטוט מציין זאת ובין אם לא. זה אותו חישוב שחשמלאי אתר עושה עם מד, רק לפני שהכבל נמשך.",
  "vd.voltage": "מתח אספקה (V)",
  "vd.section": "חתך כבל (mm²)",
  "vd.length": "אורך חד־כיווני (מ׳)",
  "vd.current": "זרם עומס (A)",
  "vd.results": "תוצאה בנחושת 20 °C",
  "vd.rLoop": "התנגדות לולאה",
  "vd.rDrop": "וולטים שאבדו",
  "vd.rPct": "חלק מאספקת המתח",
  "vd.rEnd": "מתח במודול האחרון",
  "vd.rVerdict": "מסקנה",
  "vd.badgeOk": "תקין",
  "vd.badgeWarn": "נראה לעין",
  "vd.badgeBad": "יותר מדי",
  "vd.ok": "תקין — מתחת ל־5%, העין לא מבדילה בין הראש לקצה",
  "vd.warn": "נראה לעין — 5% עד 10% מופיע כקצה כהה על פני שטח גדול",
  "vd.bad": "יותר מדי — מעל 10% המטר האחרון נראה כמו מוצר אחר",
  "vd.note": "נחושת טהורה ב־20 °C, התנגדות 0.0172 Ω·mm²/m, הלולאה נספרת פעמיים. נחושת מצופה, נחושת בסגסוגת CCA בטמפרטורה והתנגדות מגע של מחברים מוסיפים לנתון הזה; התייחסו לתוצאה כרצפה ולא כתקרה.",
  "vd.related": "הגרסה מהשטח של החישוב, עם קריאות מד: למה קו אחד נכבה בקצה הרחוק",
  "vd.cta": "שלחו את הפריסה, תקבלו חתך כבל",
  "vd.faqTitle": "שלוש שאלות שהמספר מעלה",
  "vd.s1h": "למה האורך נספר פעמיים",
  "vd.s1p": "הזרם יוצא מהספק על מוליך אחד וחוזר בשני, כך שריצה של עשרה מטרים היא עשרים מטר נחושת במעגל. חצי מהנפילות שמצטטים באתר נובעות מספירה אחת של האורך.",
  "vd.s2h": "איך נראה האחוז בעין",
  "vd.s2p": "תפוקת האור עוקבת אחרי הזרם ולא אחרי המתח, אבל על פני שטח מפוזר ארוך העין רגישה לגרדיאנט. מתחת לחמישה אחוז נראה אחיד; עשרה אחוז נראה כמעבר הדרגתי על פני שני מטרים; עשרים אחוז נראה כשני משלוחים שונים.",
  "vd.f1a": "לא. מקטעים מקבילים חולקים אותה הזנה ואותה נפילה, ולכן יש לבחור כבל לפי הזרם הכולל פעם אחת. חיבור סכום כפול קונה כבל שאינו נחוץ.",
  "vd.f2a": "אותם וואטים במתח כפול פירושם חצי זרם, והנפילה היא זרם כפול התנגדות — כלומר חצי. כחלק מאספקת המתח היא יורדת לרבע, וזו הסיבה ששטחים ארוכים מחווטים בדרך כלל ב־24V.",
  "vd.f3a": "בריצות קצרות בתוך תיבה קטנה כן — מתחת לשני מטרים הנפילה נעלמת בתוך המדידה. מעבר לכך הכבל זול יותר מביקור שני, והביקור הוא מה שעולה לכם קצה כהה.",
  "q": "האם מחברים את הנפילה של כל מקטע?",
  "a": "לא. מקטעים מקבילים חולקים הזנה אחת ונפילה אחת, ולכן קובעים את הכבל לפי הזרם הכולל פעם אחת. חיבור של סכום סופר את אותה נחושת פעמיים.",
};
Object.keys(HE_TOOLS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_TOOLS[k]; });
RAW_VD_FAQ[0].q.he = "האם מחברים את הנפילה של כל מקטע?";
RAW_VD_FAQ[0].a.he = "לא. מקטעים מקבילים חולקים הזנה אחת ונפילה אחת, ולכן קובעים את הכבל לפי הזרם הכולל פעם אחת. חיבור של סכום סופר את אותה נחושת פעמיים.";
RAW_VD_FAQ[1].q.he = "למה 24V מחצה את הנפילה?";
RAW_VD_FAQ[1].a.he = "אותם וואטים במתח כפול פירושם חצי זרם, והנפילה היא זרם כפול התנגדות. כחלק מאספקת המתח היא יורדת לרבע — הסיבה ששטחים ארוכים עובדים ב־24V.";
RAW_VD_FAQ[2].q.he = "אפשר פשוט להגביר את הספק?";
RAW_VD_FAQ[2].a.he = "קצת, אם לספק יש טרימר והמודולים עומדים בקצה העליון של הטווח. זה קונה את אותו אחוז בכל נקודה, כולל במודול הראשון, ואוכל את המרווח של הספק. כבל ופריסה הם התיקון הזול.";

export const VD_FAQ = cleanDictList(RAW_VD_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];
const ID_VD_FAQ: { q: string; a: string }[] = [
  { q: 'Apakah jatuh tegangan tiap rangkaian harus dijumlahkan?', a: 'Tidak. Rangkaian paralel berbagi satu suplai dan satu jatuh tegangan, jadi ukur kabel sekali untuk arus total. Menjumlahkannya menghitung tembaga yang sama dua kali.' },
  { q: 'Mengapa 24 V memotong jatuh tegangan jadi separuh?', a: 'Watt sama pada tegangan dua kali berarti arus separuh, dan jatuh tegangan adalah arus kali hambatan. Sebagai porsi suplai turun jadi seperempat: itulah sebabnya muka panjang biasanya 24 V.' },
  { q: 'Bisa hanya menaikkan tegangan suplai?', a: 'Sedikit, bila catu daya punya trimpot dan modul tahan batas atasnya. Kenaikannya sama persen di semua titik, termasuk modul pertama, dan memakan margin catu daya. Kabel dan tata letak tetap solusi yang paling murah.' },
];
withTW(VD_FAQ);
ID_VD_FAQ.forEach((f, i) => {
  if (VD_FAQ[i]) { VD_FAQ[i].q.id = f.q; VD_FAQ[i].a.id = f.a; }
});

const VI_VD_FAQ: { q: string; a: string }[] = [
  { q: 'Có phải cộng sụt áp của từng chuỗi không?', a: 'Không. Các chuỗi song song dùng chung một nguồn cấp và một mức sụt, nên chỉ tính dây một lần theo tổng dòng. Cộng lại là tính hai lần cùng một đoạn đồng.' },
  { q: 'Vì sao 24 V giảm sụt áp còn một nửa?', a: 'Cùng số watt ở điện áp gấp đôi nghĩa là dòng một nửa, mà sụt áp bằng dòng nhân điện trở — nên còn một nửa. Tính theo tỷ lệ nguồn thì còn một phần tư: đó là lý do mặt dài thường đi 24 V.' },
  { q: 'Chỉ cần nâng điện áp nguồn lên được không?', a: 'Được một chút, nếu nguồn có biến trở chỉnh và mô-đun chịu được mức trần. Nó cộng cùng một tỷ lệ ở mọi điểm, kể cả mô-đun đầu, và ăn vào dự phòng của nguồn. Dây và cách bố trí vẫn là cách rẻ nhất.' },
];
withTW(VI_VD_FAQ);
VI_VD_FAQ.forEach((f, i) => {
  if (VD_FAQ[i]) { VD_FAQ[i].q.vi = f.q; VD_FAQ[i].a.vi = f.a; }
});

const IT_VD_FAQ: { q: string; a: string }[] = [
  { q: 'Devo sommare la caduta di ogni stringa?', a: 'No. Le stringhe in parallelo condividono un’alimentazione e una caduta, quindi dimensionate il cavo una volta sola sulla corrente totale. Sommarle conta due volte lo stesso rame.' },
  { q: 'Perché i 24 V dimezzano la caduta?', a: 'Stessa potenza al doppio della tensione significa metà corrente, e la caduta è corrente per resistenza. Come quota dell’alimentazione scende a un quarto: è il motivo per cui le facce lunghe vanno a 24 V.' },
  { q: 'Posso semplicemente alzare la tensione di alimentazione?', a: 'Un poco, se l’alimentatore ha un trim e i moduli tollerano il fondo scala. Compra la stessa percentuale ovunque, anche al primo modulo, e mangia il margine dell’alimentatore. Cavo e layout sono la soluzione che costa meno.' },
];
withTW(IT_VD_FAQ);
IT_VD_FAQ.forEach((f, i) => {
  if (VD_FAQ[i]) { VD_FAQ[i].q.it = f.q; VD_FAQ[i].a.it = f.a; }
});

const TH_VDROP: Record<string, string> = {
  'tools.crumb': 'เครื่องมือ',
  'tools.h1': 'เครื่องคำนวณสี่ตัว ไม่ต้องสมัคร ไม่ต้องกรอกอีเมล',
  'tools.lead': 'สี่การคำนวณที่ตัดสินงานป้ายเกือบทั้งหมดก่อนจะสั่งโมดูลตัวแรก: หนึ่งหน้าต้องใช้กี่โมดูล สายกินแรงดันไปเท่าไรที่ปลายทาง โหลดนั้นต้องการดราฟเวอร์กี่ตัวจริง ๆ และสายต้องหนาเท่าไรจึงจะคุมแรงดันตกตามที่คุณตั้งไว้',
  'tools.t1name': 'จำนวนโมดูลและ pitch',
  'tools.t1desc': 'ใส่ความกว้าง ความสูง และความลึก ได้ pitch จำนวนโมดูล โหลด และขนาดดราฟเวอร์',
  'tools.t2name': 'แรงดันตกตลอดเส้นทาง',
  'tools.t2desc': 'ใส่แรงดัน ขนาดสาย ความยาว และกระแส ได้จำนวนโวลต์ที่หายไปและโวลต์ที่เหลือถึงโมดูลตัวสุดท้าย',
  'tools.open': 'เปิด',
  'tools.t3name': 'การเลือกขนาดดราฟเวอร์',
  'tools.t3desc': 'ใส่โหลดและวิธีติดตั้ง ได้ความจุที่ใช้ได้ต่อตัว จำนวนตัว และภาระของแต่ละตัว',
  'tools.t4name': 'ขนาดสายจากแรงดันตกที่ยอมรับได้',
  'tools.t4desc': 'ใส่แรงดัน ความยาว กระแส และแรงดันตกที่ยอมรับ ได้ขนาดสายมาตรฐานที่เล็กที่สุดที่ยังรับได้',
  'tools.note': 'ทั้งสี่เครื่องคำนวณในเบราว์เซอร์ ไม่ส่งข้อมูลไปไหน ไม่เก็บข้อมูล และไม่ถามอีเมล',
  'vd.title': 'เครื่องคำนวณแรงดันตกสำหรับสาย LED 12 V และ 24 V',
  'vd.desc': 'ใส่แรงดันจ่าย ขนาดสาย ความยาวด้านเดียว และกระแสโหลด ได้ความต้านทานวงจร จำนวนโวลต์ที่หายไป เปอร์เซ็นต์ และแรงดันที่โมดูลตัวสุดท้ายได้รับจริง',
  'vd.h1': 'โมดูลตัวสุดท้ายได้รับไปเท่าไรจริง ๆ',
  'vd.lead': 'ทองแดงเป็นไปตามกฎของโอห์มไม่ว่าแบบจะเขียนไว้หรือไม่ นี่คือการคำนวณเดียวกับที่ช่างไฟหน้างานทำด้วยมิเตอร์ แต่ทำก่อนดึงสาย',
  'vd.voltage': 'แรงดันจ่าย (V)',
  'vd.section': 'ขนาดสาย (mm²)',
  'vd.length': 'ความยาวด้านเดียว (m)',
  'vd.current': 'กระแสโหลด (A)',
  'vd.results': 'ผลที่ทองแดง 20 °C',
  'vd.rLoop': 'ความต้านทานวงจร',
  'vd.rDrop': 'โวลต์ที่หายไป',
  'vd.rPct': 'สัดส่วนของแรงดันจ่าย',
  'vd.rEnd': 'แรงดันที่โมดูลตัวสุดท้าย',
  'vd.rVerdict': 'สรุป',
  'vd.badgeOk': 'ใช้ได้',
  'vd.badgeWarn': 'มองออก',
  'vd.badgeBad': 'มากเกินไป',
  'vd.ok': 'ใช้ได้ — ต่ำกว่า 5 % ตาแยกหัวกับท้ายไม่ออก',
  'vd.warn': 'มองออก — 5 % ถึง 10 % จะเห็นเป็นหางมืดบนหน้าป้ายใหญ่',
  'vd.bad': 'มากเกินไป — เกิน 10 % เมตรสุดท้ายดูเหมือนเป็นอีกสินค้าหนึ่ง',
  'vd.note': 'ทองแดงบริสุทธิ์ที่ 20 °C ความต้านทานจำเพาะ 0,0172 Ω·mm²/m นับความยาวสองเท่า สาย CCA ทองแดงชุบดีบุกเมื่อร้อน และความต้านทานสัมผัสที่หัวต่อ ต่างบวกเพิ่มจากค่านี้ ให้ถือผลเป็นค่าต่ำสุด ไม่ใช่ค่าสูงสุด',
  'vd.related': 'เวอร์ชันหน้างานของการคำนวณนี้ พร้อมค่าที่อ่านได้จากมิเตอร์: ทำไมปลายทางถึงมืด',
  'vd.cta': 'ส่งผังการวางมา รับขนาดสาย',
  'vd.faqTitle': 'สามคำถามที่ตัวเลขนี้ทำให้เกิดขึ้น',
  'vd.s1h': 'ทำไมต้องนับความยาวสองเท่า',
  'vd.s1p': 'กระแสออกจากดราฟเวอร์ทางเส้นหนึ่งและกลับมาทางอีกเส้น สายสิบเมตรจึงเป็นทองแดงยี่สิบเมตรในวงจร ครึ่งหนึ่งของตัวเลขที่ผิดหน้างานมาจากการนับความยาวเที่ยวเดียว',
  'vd.s2h': 'เปอร์เซ็นต์ที่เห็นด้วยตามันคืออะไร',
  'vd.s2p': 'ปริมาณแสงตามกระแส ไม่ได้ตามแรงดันตรง ๆ แต่บนหน้าป้ายที่ยาวและกระจายแสง ตาจะไวต่อการไล่ระดับ ต่ำกว่าห้าเปอร์เซ็นต์อ่านว่าเรียบ สิบเปอร์เซ็นต์อ่านเป็นไล่ระดับบนหน้าสองเมตร ยี่สิบเปอร์เซ็นต์อ่านเป็นคนละล็อต',
};
withTW(TH_VDROP);
for (const k of Object.keys(TH_VDROP)) if (DICT[k]) DICT[k].th = TH_VDROP[k];

const TH_VD_FAQ: { q: string; a: string }[] = [
  { q: 'ต้องบวกแรงดันตกของทุกสายที่ต่อขนานกันไหม', a: 'ไม่ต้อง สายที่ต่อขนานใช้แหล่งจ่ายเดียวกันและแรงดันตกเดียวกัน จึงเลือกขนาดสายครั้งเดียวด้วยกระแส รวม การบวกทีละสายคือการนับทองแดงเส้นเดิมซ้ำ' },
  { q: 'ทำไม 24 V ลดแรงดันตกได้ครึ่งหนึ่ง', a: 'กำลังเท่าเดิมที่แรงดันสองเท่าหมายถึงกระแสครึ่งหนึ่ง และแรงดันตกเท่ากับกระแสคูณความต้านทาน จึงเหลือครึ่ง เมื่อคิดเป็นสัดส่วนของแหล่งจ่ายเหลือหนึ่งในสี่ นี่คือเหตุผลที่หน้าป้ายยาวมักเดิน 24 V' },
  { q: 'เพิ่มแรงดันที่แหล่งจ่ายขึ้นไปเลยได้ไหม', a: 'ได้เล็กน้อย ถ้าแหล่งจ่ายมีตัวปรับและโมดูลรับปลายช่วงได้ มันเพิ่มเปอร์เซ็นต์เดียวกันทุกจุดรวมถึงโมดูลตัวแรก และกินส่วนเผื่อของแหล่งจ่าย สายและการวางผังยังเป็นทางที่ถูกที่สุด' },
];
withTW(TH_VD_FAQ);
TH_VD_FAQ.forEach((f, i) => {
  if (VD_FAQ[i]) { VD_FAQ[i].q.th = f.q; VD_FAQ[i].a.th = f.a; }
});


/* Turkish tool copy. */
const TR_VDROP: Record<string, string> = {
  'tools.crumb': 'Araçlar',
  'tools.h1': 'Dört hesaplayıcı, kayıt yok, e-posta kapısı yok',
  'tools.lead': 'Tek bir modül sipariş edilmeden önce çoğu tabela projesine karar veren dört hesap: bir yüzün kaç modül istediği, kablonun uzak uçtaki gerilime ne yaptığı, yükün dürüstçe kaç sürücü istediği ve düşüm sınırınızı tutmak için kablonun ne kadar kalın olması gerektiği.',
  'tools.t1name': 'Modül sayısı ve aralık',
  'tools.t1desc': 'Kutu genişliği, yüksekliği ve derinliği girer; aralık, modül sayısı, yük ve sürücü gücü çıkar.',
  'tools.t2name': 'Hat boyunca gerilim düşümü',
  'tools.t2desc': 'Gerilim, kablo kesiti, uzunluk ve akım girer; kaybedilen volt ve son modülde kalan volt çıkar.',
  'tools.open': 'Aç',
  'tools.t3name': 'Güç kaynağı seçimi',
  'tools.t3desc': 'Yük ve montaj girer; sürücü başına kullanılabilir kapasite, sürücü sayısı ve her birinin ne kadar zorlandığı çıkar.',
  'tools.t4name': 'İzin verilen düşümden kablo kesiti',
  'tools.note': 'Dört araç da tarayıcıda çalışır. Hiçbir şey gönderilmez, hiçbir şey saklanmaz, e-posta istenmez.',
  'vd.title': '12 V ve 24 V LED hatları için gerilim düşümü hesaplayıcısı',
  'vd.desc': 'Besleme gerilimi, kablo kesiti, tek yön uzunluk ve yük akımını girin: gidiş dönüş direncini, kaybedilen voltu, yüzdeyi ve son modülün gerçekte gördüğü gerilimi alın.',
  'vd.h1': 'Son modül gerçekte ne alıyor',
  'vd.lead': 'Bakır Ohm yasasına uyar, çizim öyle desin demesin. Bu, sahadaki bir elektrikçinin ölçü aletiyle yaptığı hesabın aynısı; kablo çekilmeden önce yapılmış hâli.',
  'vd.voltage': 'Besleme gerilimi (V)',
  'vd.section': 'Kablo kesiti (mm²)',
  'vd.length': 'Tek yön uzunluk (m)',
  'vd.current': 'Yük akımı (A)',
  'vd.results': '20 °C bakırda sonuç',
  'vd.rLoop': 'Gidiş dönüş direnci',
  'vd.rDrop': 'Kaybedilen volt',
  'vd.rPct': 'Beslemenin yüzdesi',
  'vd.rEnd': 'Son modüldeki gerilim',
  'vd.rVerdict': 'Değerlendirme',
  'vd.badgeOk': 'Uygun',
  'vd.badgeWarn': 'Görünür',
  'vd.badgeBad': 'Fazla',
  'vd.ok': 'Uygun: %5 altında, göz başı kuyruktan ayıramaz',
  'vd.warn': 'Görünür: %5 ile %10 arası büyük bir yüzde koyu kuyruk olarak görünür',
  'vd.bad': 'Fazla: %10 üstünde son metre başka bir ürün gibi okunur',
  'vd.note': '20 °C de saf bakır, özdirenç 0,0172 Ω·mm²/m, gidiş dönüş iki kez sayılır. CCA, sıcakta kalaylı bakır ve konnektör temas direnci bu sayıya eklenir; sonucu tavan değil taban olarak alın.',
  'vd.related': 'Bu aritmetiğin saha hâli, ölçü aleti okumalarıyla: bir hat neden uzak uçta karanlık kalır',
  'vd.cta': 'Yerleşimi gönderin, kablo kesitini alın',
  'vd.faqTitle': 'Sayının akla getirdiği üç soru',
  'vd.s1h': 'Hat neden iki kez sayılır',
  'vd.s1p': 'Akım sürücüden bir iletkenden çıkar, diğerinden döner; yani on metrelik bir hat devrede yirmi metre bakırdır. Sahada verilen düşümlerin yarısı uzunluğun bir kez sayılmasından gelir.',
  'vd.s2h': 'Yüzde neye benzer',
  'vd.s2p': 'Işık çıkışı gerilimi değil akımı izler, ama uzun ve dağıtılmış bir yüzde göz gradyanlara çok iyidir. Yüzde beşin altı eşit okunur; yüzde on iki metrelik bir yüzde gradyan okunur; yüzde yirmi iki ayrı parti gibi okunur.',
  'vd.f1a': 'Hayır. Paralel stringler aynı beslemeyi ve aynı düşümü paylaşır, yani kabloyu toplam akıma göre bir kez boyutlandırın. Ayrı ayrı toplamak aynı bakırı iki kez sayar ve ihtiyacınız olmayan kablo aldırır.',
  'vd.f2a': 'Aynı vat iki kat gerilimde yarı akım demektir, düşüm de akım çarpı direnç olduğundan yarıya iner. Beslemenin yüzdesi olarak dörtte bire düşer; uzun yüzlerin genelde 24 V ile kablolanmasının nedeni budur.',
  'vd.f3a': 'Küçük bir kutunun içindeki kısa hatlarda evet: iki metrenin altında düşüm ölçümün içinde kaybolur. Ötesinde kablo ikinci ziyaretten ucuzdur ve koyu kuyruğun size maliyeti o ziyarettir.',
};
withTW(TR_VDROP);
for (const k of Object.keys(TR_VDROP)) if (DICT[k]) DICT[k].tr = TR_VDROP[k];

const TR_VD_FAQ: { q: string; a: string }[] = [
  { q: 'Her stringin düşümünü topluyor muyum', a: 'Hayır. Paralel stringler tek beslemeyi ve tek düşümü paylaşır, kabloyu toplam akıma göre bir kez boyutlandırın. Ayrı ayrı toplamak aynı bakırı iki kez saymaktır.' },
  { q: '24 V düşümü neden yarıya indirir', a: 'Aynı vat iki kat gerilimde yarı akım demek, düşüm de akım çarpı direnç. Beslemenin yüzdesi olarak dörtte bire iner; uzun yüzlerin 24 V ile çalışmasının nedeni.' },
  { q: 'Beslemeyi biraz yükseltemez miyim', a: 'Beslemede trim varsa ve modüller aralıklarının üst ucunu tolere ediyorsa biraz. İlk modül dâhil her yerde aynı yüzdeyi satın alır ve sürücünün payını yer. Kablo ve yerleşim daha ucuz çözümdür.' },
];
withTW(TR_VD_FAQ);
TR_VD_FAQ.forEach((f, i) => {
  if (VD_FAQ[i]) { VD_FAQ[i].q.tr = f.q; VD_FAQ[i].a.tr = f.a; }
});

/* Malay tool copy — tools index and voltage drop. */
const MS_VD: Record<string, string> = {
  'tools.h1': 'Empat kalkulator, tanpa daftar, tanpa pintu e-mel',
  'tools.lead': 'Empat kiraan yang menentukan kebanyakan projek papan tanda sebelum satu modul pun dipesan: berapa modul yang diperlukan satu muka, apa yang kabel lakukan pada voltan di hujung jauh, berapa pemacu yang benar-benar diperlukan beban, dan seberapa tebal kabel untuk menahan had kejatuhan anda.',
  'tools.t1desc': 'Lebar, tinggi dan kedalaman kotak masuk; jarak, bilangan modul, beban dan saiz pemacu keluar.',
  'tools.t2desc': 'Voltan, keratan kabel, panjang dan arus masuk; volt yang hilang dan volt yang tinggal di modul terakhir keluar.',
  'tools.t3desc': 'Beban dan pemasangan masuk; kapasiti boleh guna setiap pemacu, bilangan pemacu dan sejauh mana setiap satu bekerja keluar.',
  'tools.t4desc': 'Voltan, panjang, arus dan kejatuhan yang dibenarkan masuk; keratan piawai terkecil yang menahannya keluar.',
  'tools.note': 'Keempat-empat alat berjalan dalam pelayar. Tiada apa dihantar, tiada apa disimpan, dan tiada alamat diminta.',
  'vd.h1': 'Apa yang sebenarnya diterima modul terakhir',
  'vd.lead': 'Kuprum mematuhi hukum Ohm sama ada lukisan menyatakannya atau tidak. Ini aritmetik yang sama yang dibuat juruelektrik tapak dengan meter, dilakukan sebelum kabel ditarik.',
  'vd.note': 'Kuprum tulen pada 20 °C, kerintangan 0.0172 Ω·mm²/m, gelung dikira dua kali. CCA, kuprum bertimah pada suhu dan rintangan sentuhan penyambung semuanya menambah angka ini; anggap hasilnya sebagai lantai, bukan siling.',
  'vd.faqTitle': 'Tiga soalan yang dibangkitkan angka ini',
  'vd.s1h': 'Mengapa larian dikira dua kali',
  'vd.s1p': 'Arus keluar dari pemacu pada satu konduktor dan kembali pada yang lain, jadi larian sepuluh meter ialah dua puluh meter kuprum dalam litar. Separuh kejatuhan yang disebut di tapak datang daripada mengira panjang sekali sahaja.',
  'vd.s2h': 'Rupa peratus itu',
  'vd.s2p': 'Keluaran cahaya mengikut arus, bukan voltan, tetapi pada muka berselerak yang panjang mata sangat peka pada kecerunan. Di bawah lima peratus terbaca sekata; sepuluh peratus terbaca sebagai kecerunan pada muka dua meter; dua puluh peratus terbaca sebagai dua kelompok berbeza.',
  'tools.crumb': 'Alat',
  'tools.t1name': 'Bilangan modul dan jarak',
  'tools.t2name': 'Kejatuhan voltan sepanjang larian',
  'tools.open': 'Buka',
  'tools.t3name': 'Saiz bekalan kuasa',
  'tools.t4name': 'Saiz kabel daripada kejatuhan yang dibenarkan',
  'vd.title': 'Kalkulator kejatuhan voltan untuk larian LED 12 V dan 24 V',
  'vd.desc': 'Masukkan voltan bekalan, keratan kabel, panjang sehala dan arus beban: dapatkan rintangan gelung, volt yang hilang, peratusannya dan voltan yang benar-benar sampai ke modul terakhir.',
  'vd.voltage': 'Voltan bekalan (V)',
  'vd.section': 'Keratan kabel (mm²)',
  'vd.length': 'Panjang sehala (m)',
  'vd.current': 'Arus beban (A)',
  'vd.results': 'Keputusan pada kuprum 20 °C',
  'vd.rLoop': 'Rintangan gelung',
  'vd.rDrop': 'Volt yang hilang',
  'vd.rPct': 'Bahagian daripada bekalan',
  'vd.rEnd': 'Voltan pada modul terakhir',
  'vd.rVerdict': 'Penilaian',
  'vd.badgeOk': 'Elok',
  'vd.badgeWarn': 'Kelihatan',
  'vd.badgeBad': 'Terlalu tinggi',
  'vd.ok': 'Elok — bawah 5%, mata tidak dapat membezakan hujung dengan pangkal',
  'vd.warn': 'Kelihatan — 5% hingga 10% menunjukkan ekor gelap pada muka papan besar',
  'vd.bad': 'Terlalu tinggi — melebihi 10% meter terakhir terbaca seperti produk lain',
  'vd.related': 'Versi lapangan bagi kiraan ini, dengan bacaan meter: mengapa satu larian menjadi gelap di hujung jauh',
  'vd.cta': 'Hantar susun atur, terima saiz kabel',
  'vd.f1a': 'Tidak. Rentetan selari berkongsi suapan dan kejatuhan yang sama, jadi saizkan kabel untuk jumlah arus sekali sahaja. Menambahnya akan mengira dua kali dan membeli kabel yang tidak diperlukan.',
  'vd.f2a': 'Kuasa sama pada dua kali voltan bermakna separuh arus, dan kejatuhan ialah arus darab rintangan — jadi separuh. Sebagai bahagian bekalan ia turun kepada suku, sebab itulah muka panjang biasanya didawai pada 24 V.',
  'vd.f3a': 'Pada larian pendek dalam kotak kecil, ya — bawah dua meter kejatuhan hilang dalam bacaan. Melebihi itu, kabel lebih murah daripada kunjungan kedua, dan kunjungan itulah kos ekor gelap.',
};
for (const key of Object.keys(MS_VD)) { const row = DICT[key]; if (row) row.ms = MS_VD[key]; }
VD_FAQ[0].q.ms = 'Adakah saya tambah kejatuhan setiap rangkaian?';
VD_FAQ[0].a.ms = 'Tidak. Rangkaian selari berkongsi satu suapan dan satu kejatuhan, jadi saizkan kabel untuk jumlah arus sekali sahaja. Menambahnya bermakna mengira kuprum yang sama dua kali.';
VD_FAQ[1].q.ms = 'Mengapa 24 V memotong separuh kejatuhan?';
VD_FAQ[1].a.ms = 'Watt sama pada dua kali voltan bermakna separuh arus, dan kejatuhan ialah arus darab rintangan. Sebagai bahagian bekalan ia jatuh kepada satu perempat — sebab itulah muka panjang berjalan pada 24 V.';
VD_FAQ[2].q.ms = 'Bolehkah saya hanya naikkan voltan bekalan?';
VD_FAQ[2].a.ms = 'Sedikit, jika bekalan mempunyai pelaras dan modul menerima hujung atas julatnya. Ia membeli peratus yang sama di semua tempat, termasuk pada modul pertama, dan ia memakan rizab pemacu. Kabel dan susun atur lebih murah.';
DICT['vd.related'].ms = 'Versi lapangan bagi aritmetik ini, dengan bacaan meter: mengapa satu larian menjadi gelap di hujung jauh';
DICT['vd.cta'].ms = 'Hantar susun atur, terima saiz kabel';
DICT['vd.title'].ms = 'Kalkulator kejatuhan voltan untuk larian LED 12 V dan 24 V';
DICT['vd.desc'].ms = 'Masukkan voltan bekalan, keratan kabel, panjang satu arah dan arus beban: dapatkan rintangan gelung, volt yang hilang, bahagian bekalan dan voltan yang tinggal di modul terakhir.';

/* Dutch (Nederlands) — tools index copy carried in vdrop.ts. */
const NL_VD: Record<string, string> = {
  'tools.crumb': 'Gereedschap',
  'tools.h1': 'Vier rekenaars, geen account, geen e-mailpoort',
  'tools.lead': 'De vier sommen die de meeste reclameprojecten beslissen voordat er één module is besteld: hoeveel modules een vlak nodig heeft, wat de kabel doet met de spanning aan het einde, hoeveel voedingen de last eerlijk nodig heeft, en hoe dik de kabel moet zijn om binnen uw grens te blijven.',
  'tools.t1name': 'Aantal modules en steek',
  'tools.t1desc': 'Breedte, hoogte en diepte van de bak erin; steek, aantal modules, last en voeding eruit.',
  'tools.t2name': 'Spanningsval over een lijn',
  'tools.t2desc': 'Spanning, kabeldoorsnede, lengte en stroom erin; verloren volt en restspanning bij de laatste module eruit.',
  'tools.open': 'Openen',
  'tools.t3name': 'Voeding dimensioneren',
  'tools.t3desc': 'Last en montage erin; bruikbare capaciteit per voeding, aantal voedingen en hoe zwaar elk werkt eruit.',
  'tools.t4name': 'Kabeldoorsnede bij toegestane val',
  'tools.t4desc': 'Spanning, lengte, stroom en toegestane val erin; de kleinste standaarddoorsnede die het houdt eruit.',
  'tools.note': 'Alle vier rekenaars draaien in de browser. Niets wordt verzonden, niets opgeslagen en er wordt geen adres gevraagd.',
  'vd.title': 'Spanningsvalcalculator voor 12 V- en 24 V-LED-lijnen',
  'vd.desc': 'Vul voedingsspanning, kabeldoorsnede, eenrichtingslengte en laststroom in: u krijgt de lusweerstand, de verloren volt, het percentage en de spanning die de laatste module echt ziet.',
  'vd.h1': 'Wat de laatste module werkelijk krijgt',
  'vd.lead': 'Koper gehoorzaamt aan de wet van Ohm, of de tekening dat nu zegt of niet. Dit is dezelfde rekensom die een monteur met een meter maakt, maar dan voordat de kabel is getrokken.',
  'vd.voltage': 'Voedingsspanning (V)',
  'vd.section': 'Kabeldoorsnede (mm²)',
  'vd.length': 'Eenrichtingslengte (m)',
  'vd.current': 'Laststroom (A)',
  'vd.results': 'Resultaat bij koper van 20 °C',
  'vd.rLoop': 'Lusweerstand',
  'vd.rDrop': 'Verloren volt',
  'vd.rPct': 'Aandeel van de voeding',
  'vd.rEnd': 'Spanning bij de laatste module',
  'vd.rVerdict': 'Oordeel',
  'vd.badgeOk': 'In orde',
  'vd.badgeWarn': 'Zichtbaar',
  'vd.badgeBad': 'Te veel',
  'vd.ok': 'In orde — onder 5 % ziet het oog kop en staart niet verschillen',
  'vd.warn': 'Zichtbaar — 5 % tot 10 % toont als een donkere staart op een groot vlak',
  'vd.bad': 'Te veel — boven 10 % leest de laatste meter als een ander product',
  'vd.note': 'Puur koper bij 20 °C, soortelijke weerstand 0,0172 Ω·mm²/m, lus twee keer geteld. CCA, vertind koper op temperatuur en contactweerstand van connectoren komen er allemaal bij; behandel de uitkomst als een ondergrens, niet als een plafond.',
  'vd.related': 'De praktijkversie van deze som, met meteraflezingen: waarom één lijn aan het einde donker wordt',
  'vd.cta': 'Stuur de indeling, krijg de kabelmaat',
  'vd.faqTitle': 'Drie vragen die dit getal oproept',
  'vd.s1h': 'Waarom de lijn twee keer telt',
  'vd.s1p': 'Stroom vertrekt bij de voeding over de ene ader en komt terug over de andere, dus een lijn van tien meter is twintig meter koper in het circuit. De helft van de val die op locatie wordt genoemd, komt van één keer lengte rekenen.',
  'vd.s2h': 'Hoe dat percentage eruitziet',
  'vd.s2p': 'Lichtopbrengst volgt de stroom, niet de spanning, maar over een lang diffuus vlak is het oog sterk in gradiënten. Onder vijf procent leest het egaal; tien procent leest als een verloop op een vlak van twee meter; twintig procent leest als twee verschillende batches.',
  'vd.f1q': 'Tel ik de val van elke string bij elkaar op?',
  'vd.f1a': 'Nee. Parallelle strings delen één voeding en één val, dus reken de kabel één keer op de totale stroom. Optellen telt hetzelfde koper twee keer.',
  'vd.f2q': 'Waarom halveert 24 V de val?',
  'vd.f2a': 'Hetzelfde wattage bij dubbele spanning betekent de halve stroom, en val is stroom maal weerstand — dus de helft. Als aandeel van de voeding zakt het naar een kwart; daarom worden lange vlakken meestal op 24 V bedraad.',
  'vd.f3q': 'Kan ik de voeding gewoon hoger zetten?',
  'vd.f3a': 'Dat lost de kabel niet op, het verplaatst het probleem: de modules bij de voeding krijgen te veel en de verste te weinig, en boven de spec vervalt de garantie. Kies de doorsnede of ga naar 24 V.',
};
for (const key of Object.keys(NL_VD)) {
  const row = DICT[key];
  if (row) row.nl = NL_VD[key];
}
VD_FAQ[0].q.nl = NL_VD['vd.f1q'];
VD_FAQ[0].a.nl = NL_VD['vd.f1a'];
VD_FAQ[1].q.nl = NL_VD['vd.f2q'];
VD_FAQ[1].a.nl = NL_VD['vd.f2a'];
VD_FAQ[2].q.nl = NL_VD['vd.f3q'];
VD_FAQ[2].a.nl = NL_VD['vd.f3a'];

/* PL_WAVE */
const PL_VD: Record<string, string> = {
  'tools.crumb': 'Narzędzia',
  'tools.h1': 'Cztery kalkulatory, bez rejestracji i bez bramki mailowej',
  'tools.lead': 'Cztery rachunki, które rozstrzygają większość projektów szyldu, zanim zamówisz pierwszy moduł: ile modułów potrzebuje lico, co kabel robi z napięciem na końcu, ile zasilaczy naprawdę wymaga obciążenie i jak gruby musi być kabel, by utrzymać Twój limit spadku.',
  'tools.t1name': 'Liczba modułów i rozstaw',
  'tools.t1desc': 'Wpisz szerokość, wysokość i głębokość kasetonu — dostajesz rozstaw, liczbę modułów, obciążenie i moc zasilacza.',
  'tools.t2name': 'Spadek napięcia na odcinku',
  'tools.t2desc': 'Wpisz napięcie, przekrój kabla, długość i prąd — dostajesz utracone wolty i napięcie, które zostaje na ostatnim module.',
  'tools.open': 'Otwórz',
  'tools.t3name': 'Dobór zasilacza',
  'tools.t3desc': 'Wpisz obciążenie i sposób montażu — dostajesz użyteczną moc jednego zasilacza, liczbę sztuk i stopień obciążenia każdego.',
  'tools.t4name': 'Przekrój kabla przy założonym spadku',
  'tools.t4desc': 'Wpisz napięcie, długość, prąd i dopuszczalny spadek — dostajesz najmniejszy standardowy przekrój, który to utrzyma.',
  'tools.note': 'Wszystkie cztery narzędzia działają w przeglądarce. Nic nie jest wysyłane, nic nie jest zapisywane i nie pytamy o adres.',
  'vd.title': 'Kalkulator spadku napięcia dla linii LED 12 V i 24 V',
  'vd.desc': 'Podaj napięcie zasilania, przekrój kabla, długość w jedną stronę i prąd obciążenia: dostajesz rezystancję pętli, utracone wolty, udział procentowy i napięcie, które faktycznie widzi ostatni moduł.',
  'vd.h1': 'Co faktycznie dostaje ostatni moduł',
  'vd.lead': 'Miedź podlega prawu Ohma niezależnie od tego, co mówi rysunek. To ten sam rachunek, który elektryk robi miernikiem na budowie — tylko wykonany przed przeciągnięciem kabla.',
  'vd.voltage': 'Napięcie zasilania (V)',
  'vd.section': 'Przekrój kabla (mm²)',
  'vd.length': 'Długość w jedną stronę (m)',
  'vd.current': 'Prąd obciążenia (A)',
  'vd.results': 'Wynik dla miedzi w 20 °C',
  'vd.rLoop': 'Rezystancja pętli',
  'vd.rDrop': 'Utracone wolty',
  'vd.rPct': 'Udział napięcia zasilania',
  'vd.rEnd': 'Napięcie na ostatnim module',
  'vd.rVerdict': 'Ocena',
  'vd.badgeOk': 'W porządku',
  'vd.badgeWarn': 'Widoczne',
  'vd.badgeBad': 'Za dużo',
  'vd.ok': 'W porządku — poniżej 5 % oko nie odróżni początku od końca',
  'vd.warn': 'Widoczne — 5 do 10 % pokazuje się jako ciemny koniec na dużym licu',
  'vd.bad': 'Za dużo — powyżej 10 % ostatni metr czyta się jak inny produkt',
  'vd.note': 'Czysta miedź w 20 °C, rezystywność 0,0172 Ω·mm²/m, pętla liczona podwójnie. CCA, kabel cynowany w podwyższonej temperaturze i rezystancja styku złączy dodają do tej liczby — traktuj wynik jako dolne ograniczenie, nie górne.',
  'vd.related': 'Terenowa wersja tego rachunku, z odczytami miernika: dlaczego jeden odcinek gaśnie na końcu',
  'vd.cta': 'Wyślij układ, dostaniesz przekrój kabla',
  'vd.faqTitle': 'Trzy pytania, które nasuwa ta liczba',
  'vd.s1h': 'Dlaczego odcinek liczy się dwa razy',
  'vd.s1p': 'Prąd wychodzi z zasilacza jednym przewodem i wraca drugim, więc dziesięciometrowy odcinek to dwadzieścia metrów miedzi w obwodzie. Połowa błędnych spadków z budowy bierze się z policzenia długości tylko raz.',
  'vd.s2h': 'Jak wygląda ten procent',
  'vd.s2p': 'Strumień idzie za prądem, nie za napięciem, ale na długim rozproszonym licu oko dobrze łapie gradienty. Poniżej pięciu procent czyta się jako równo; dziesięć procent to gradient na dwumetrowym licu; dwadzieścia procent to dwa różne batche.',
  'vd.f1q': 'Czy sumować spadek każdego łańcucha?',
  'vd.f1a': 'Nie. Równoległe łańcuchy dzielą to samo zasilanie i ten sam spadek, więc przekrój liczy się raz, dla prądu całkowitego. Dodawanie ich liczy tę samą miedź dwa razy.',
  'vd.f2q': 'Dlaczego 24 V zmniejsza spadek o połowę?',
  'vd.f2a': 'Ta sama moc przy dwukrotnie wyższym napięciu to połowa prądu, a spadek to prąd razy rezystancja — więc połowa. Jako udział napięcia spada do jednej czwartej, dlatego długie lica prowadzi się zwykle na 24 V.',
  'vd.f3q': 'Czy mogę po prostu podkręcić napięcie zasilacza?',
  'vd.f3a': 'To nie naprawia kabla, tylko przenosi problem: moduły blisko zasilacza dostają za dużo, a najdalsze za mało, a powyżej specyfikacji gwarancja przestaje obowiązywać. Wybierz przekrój albo przejdź na 24 V.',
};
for (const key of Object.keys(PL_VD)) {
  const row = DICT[key];
  if (row) row.pl = PL_VD[key];
}
VD_FAQ[0].q.pl = PL_VD['vd.f1q'];
VD_FAQ[0].a.pl = PL_VD['vd.f1a'];
VD_FAQ[1].q.pl = PL_VD['vd.f2q'];
VD_FAQ[1].a.pl = PL_VD['vd.f2a'];
VD_FAQ[2].q.pl = PL_VD['vd.f3q'];
VD_FAQ[2].a.pl = PL_VD['vd.f3a'];

/* CS_WAVE */
((DICT['tools.crumb'] ?? {}) as Record<string, string>).cs = 'Nástroje';
((DICT['tools.h1'] ?? {}) as Record<string, string>).cs = 'Čtyři kalkulačky, bez registrace a bez e-mailu';
((DICT['tools.lead'] ?? {}) as Record<string, string>).cs = 'Čtyři výpočty, které rozhodnou většinu zakázek na reklamu dřív, než se objedná jediný modul: kolik modulů čelo potřebuje, co udělá kabel s napětím na vzdáleném konci, kolik zdrojů zátěž opravdu potřebuje a jak silný kabel udrží váš limit úbytku.';
((DICT['tools.t1name'] ?? {}) as Record<string, string>).cs = 'Počet modulů a rozteč';
((DICT['tools.t1desc'] ?? {}) as Record<string, string>).cs = 'Zadejte šířku, výšku a hloubku skříně — dostanete rozteč, počet modulů, zátěž a velikost zdroje.';
((DICT['tools.t2name'] ?? {}) as Record<string, string>).cs = 'Úbytek napětí na vedení';
((DICT['tools.t2desc'] ?? {}) as Record<string, string>).cs = 'Zadejte napětí, průřez kabelu, délku a proud — dostanete ztracené volty a volty, které zbývají na posledním modulu.';
((DICT['tools.open'] ?? {}) as Record<string, string>).cs = 'Otevřít';
((DICT['tools.t3name'] ?? {}) as Record<string, string>).cs = 'Dimenzování zdroje';
((DICT['tools.t3desc'] ?? {}) as Record<string, string>).cs = 'Zadejte zátěž a způsob montáže — dostanete použitelnou kapacitu zdroje, jejich počet a jak tvrdě každý pracuje.';
((DICT['tools.t4name'] ?? {}) as Record<string, string>).cs = 'Průřez kabelu z povoleného úbytku';
((DICT['tools.t4desc'] ?? {}) as Record<string, string>).cs = 'Zadejte napětí, délku, proud a povolený úbytek — dostanete nejmenší normovaný průřez, který to udrží.';
((DICT['tools.note'] ?? {}) as Record<string, string>).cs = 'Všechny čtyři nástroje běží v prohlížeči. Nic se neodesílá, nic se neukládá a o e-mail se neprosí.';
((DICT['vd.title'] ?? {}) as Record<string, string>).cs = 'Kalkulačka úbytku napětí pro LED vedení 12 V a 24 V';
((DICT['vd.desc'] ?? {}) as Record<string, string>).cs = 'Zadejte napájecí napětí, průřez kabelu, délku jedním směrem a proud zátěže: dostanete odpor smyčky, ztracené volty, procenta a napětí, které poslední modul skutečně dostane.';
((DICT['vd.h1'] ?? {}) as Record<string, string>).cs = 'Co poslední modul skutečně dostane';
((DICT['vd.lead'] ?? {}) as Record<string, string>).cs = 'Měď poslouchá Ohmův zákon, ať to výkres přiznává nebo ne. Je to stejná aritmetika, kterou elektrikář na stavbě dělá s multimetrem — jen dřív, než se kabel zatáhne.';
((DICT['vd.voltage'] ?? {}) as Record<string, string>).cs = 'Napájecí napětí (V)';
((DICT['vd.section'] ?? {}) as Record<string, string>).cs = 'Průřez kabelu (mm²)';
((DICT['vd.length'] ?? {}) as Record<string, string>).cs = 'Délka jedním směrem (m)';
((DICT['vd.current'] ?? {}) as Record<string, string>).cs = 'Proud zátěže (A)';
((DICT['vd.results'] ?? {}) as Record<string, string>).cs = 'Výsledek pro měď při 20 °C';
((DICT['vd.rLoop'] ?? {}) as Record<string, string>).cs = 'Odpor smyčky';
((DICT['vd.rDrop'] ?? {}) as Record<string, string>).cs = 'Ztracené napětí';
((DICT['vd.rPct'] ?? {}) as Record<string, string>).cs = 'Podíl napájení';
((DICT['vd.rEnd'] ?? {}) as Record<string, string>).cs = 'Napětí na posledním modulu';
((DICT['vd.rVerdict'] ?? {}) as Record<string, string>).cs = 'Hodnocení';
((DICT['vd.badgeOk'] ?? {}) as Record<string, string>).cs = 'V pořádku';
((DICT['vd.badgeWarn'] ?? {}) as Record<string, string>).cs = 'Viditelné';
((DICT['vd.badgeBad'] ?? {}) as Record<string, string>).cs = 'Příliš';
((DICT['vd.ok'] ?? {}) as Record<string, string>).cs = 'V pořádku — pod 5 %, oko rozdíl mezi začátkem a koncem nepozná';
((DICT['vd.warn'] ?? {}) as Record<string, string>).cs = 'Viditelné — 5 až 10 % se na velkém čele projeví jako tmavý konec';
((DICT['vd.bad'] ?? {}) as Record<string, string>).cs = 'Příliš — nad 10 % už poslední metr vypadá jako jiný produkt';
((DICT['vd.note'] ?? {}) as Record<string, string>).cs = 'Čistá měď při 20 °C, měrný odpor 0,0172 Ω·mm²/m, smyčka počítána dvakrát. CCA, pocínovaná měď při provozní teplotě i přechodový odpor konektorů k tomu přidávají; výsledek berte jako spodní mez, ne horní.';
((DICT['vd.related'] ?? {}) as Record<string, string>).cs = 'Tentýž výpočet z praxe, s odečty z multimetru: proč jedno vedení na vzdáleném konci zhasne';
((DICT['vd.cta'] ?? {}) as Record<string, string>).cs = 'Pošlete rozložení, vrátíme průřez kabelu';
((DICT['vd.faqTitle'] ?? {}) as Record<string, string>).cs = 'Tři otázky, které z čísla vyplývají';
((DICT['vd.s1h'] ?? {}) as Record<string, string>).cs = 'Proč se vedení počítá dvakrát';
((DICT['vd.s1p'] ?? {}) as Record<string, string>).cs = 'Proud odchází ze zdroje jedním vodičem a vrací se druhým, takže z desetimetrového vedení je ve obvodu dvacet metrů mědi. Polovina úbytků, které se na stavbě nahlásí, vzniká započtením délky jen jednou.';
((DICT['vd.s2h'] ?? {}) as Record<string, string>).cs = 'Jak vypadá to procento';
((DICT['vd.s2p'] ?? {}) as Record<string, string>).cs = 'Světelný výkon sleduje proud, ne napětí, ale na dlouhém rozptýleném čele je oko na přechody citlivé. Pod pět procent se to čte jako rovnoměrné, deset procent jako přechod na dvoumetrovém čele a dvacet procent jako dvě různé šarže.';
VD_FAQ[0].q.cs = 'Přičítám úbytek každé větve zvlášť?';
VD_FAQ[0].a.cs = 'Ne. Větve zapojené paralelně sdílejí jedno napájení i jeden úbytek, takže kabel dimenzujte jednou na celkový proud. Sčítáním byste stejnou měď počítali dvakrát.';
VD_FAQ[1].q.cs = 'Proč 24 V sníží úbytek na polovinu?';
VD_FAQ[1].a.cs = 'Stejné watty při dvojnásobném napětí znamenají poloviční proud a úbytek je proud krát odpor — tedy polovina. Jako podíl napájení spadne na čtvrtinu, a proto se dlouhá čela zapojují na 24 V.';
VD_FAQ[2].q.cs = 'Nemůžu prostě zvýšit napětí na zdroji?';
VD_FAQ[2].a.cs = 'Trochu ano, pokud má zdroj trimr a moduly snesou horní konec svého rozsahu. Koupíte tím stejné procento všude, včetně prvního modulu, a sníte rezervu zdroje. Kabel a rozložení jsou levnější řešení.';
/* CS_SAFE */

/* RO_WAVE_VD */
((DICT['tools.crumb'] ?? {}) as Record<string, string>).ro = "Instrumente";
((DICT['tools.h1'] ?? {}) as Record<string, string>).ro = "Patru calculatoare, fără cont, fără e-mail obligatoriu";
((DICT['tools.lead'] ?? {}) as Record<string, string>).ro = "Cele patru calcule care decid majoritatea proiectelor de reclamă înainte de a comanda un singur modul: câte module are nevoie o față, ce face cablul cu tensiunea la capătul îndepărtat, câte surse cere de fapt sarcina și ce secțiune trebuie să aibă cablul ca să respecți limita de cădere.";
((DICT['tools.t1name'] ?? {}) as Record<string, string>).ro = "Număr de module și pas";
((DICT['tools.t1desc'] ?? {}) as Record<string, string>).ro = "Introdu lățimea, înălțimea și adâncimea casetei; primești pasul, numărul de module, sarcina și mărimea sursei.";
((DICT['tools.t2name'] ?? {}) as Record<string, string>).ro = "Cădere de tensiune pe un traseu";
((DICT['tools.t2desc'] ?? {}) as Record<string, string>).ro = "Introdu tensiunea, secțiunea cablului, lungimea și curentul; primești volții pierduți și volții rămași la ultimul modul.";
((DICT['tools.open'] ?? {}) as Record<string, string>).ro = "Deschide";
((DICT['tools.t3name'] ?? {}) as Record<string, string>).ro = "Dimensionarea sursei";
((DICT['tools.t3desc'] ?? {}) as Record<string, string>).ro = "Introdu sarcina și modul de montaj; primești capacitatea utilizabilă pe sursă, numărul de surse și cât de încărcată lucrează fiecare.";
((DICT['tools.t4name'] ?? {}) as Record<string, string>).ro = "Secțiunea cablului pentru o cădere admisă";
((DICT['tools.note'] ?? {}) as Record<string, string>).ro = "Toate cele patru instrumente rulează în browser. Nimic nu se trimite, nimic nu se stochează și nu se cere nicio adresă.";
((DICT['vd.title'] ?? {}) as Record<string, string>).ro = "Calculator de cădere de tensiune pentru trasee LED de 12 V și 24 V";
((DICT['vd.desc'] ?? {}) as Record<string, string>).ro = "Introdu tensiunea de alimentare, secțiunea cablului, lungimea unui sens și curentul sarcinii: primești rezistența buclei, volții pierduți, procentul și tensiunea pe care o vede ultimul modul.";
((DICT['vd.h1'] ?? {}) as Record<string, string>).ro = "Ce primește de fapt ultimul modul";
((DICT['vd.lead'] ?? {}) as Record<string, string>).ro = "Cuprul respectă legea lui Ohm indiferent ce scrie desenul. Este același calcul pe care îl face un electrician cu multimetrul, făcut înainte de a trage cablul.";
((DICT['vd.voltage'] ?? {}) as Record<string, string>).ro = "Tensiune de alimentare (V)";
((DICT['vd.section'] ?? {}) as Record<string, string>).ro = "Secțiune cablu (mm²)";
((DICT['vd.length'] ?? {}) as Record<string, string>).ro = "Lungime un sens (m)";
((DICT['vd.current'] ?? {}) as Record<string, string>).ro = "Curent sarcină (A)";
((DICT['vd.results'] ?? {}) as Record<string, string>).ro = "Rezultat pentru cupru la 20 °C";
((DICT['vd.rLoop'] ?? {}) as Record<string, string>).ro = "Rezistența buclei";
((DICT['vd.rDrop'] ?? {}) as Record<string, string>).ro = "Volți pierduți";
((DICT['vd.rPct'] ?? {}) as Record<string, string>).ro = "Pondere din alimentare";
((DICT['vd.rEnd'] ?? {}) as Record<string, string>).ro = "Tensiune la ultimul modul";
((DICT['vd.rVerdict'] ?? {}) as Record<string, string>).ro = "Verdict";
((DICT['vd.badgeOk'] ?? {}) as Record<string, string>).ro = "În regulă";
((DICT['vd.badgeWarn'] ?? {}) as Record<string, string>).ro = "Vizibil";
((DICT['vd.badgeBad'] ?? {}) as Record<string, string>).ro = "Prea mult";
((DICT['vd.ok'] ?? {}) as Record<string, string>).ro = "În regulă — sub 5 %, ochiul nu separă capătul de început";
((DICT['vd.warn'] ?? {}) as Record<string, string>).ro = "Vizibil — între 5 și 10 % se vede ca o coadă întunecată pe o față mare";
((DICT['vd.bad'] ?? {}) as Record<string, string>).ro = "Prea mult — peste 10 %, ultimul metru arată ca alt produs";
((DICT['vd.note'] ?? {}) as Record<string, string>).ro = "Cupru pur la 20 °C, rezistivitate 0,0172 Ω·mm²/m, bucla socotită de două ori. Cuprul aluminiat (CCA), cuprul cositorit la temperatură și rezistența de contact a conectorilor se adaugă la această cifră; ia rezultatul ca limită de jos, nu de sus.";
((DICT['vd.related'] ?? {}) as Record<string, string>).ro = "Versiunea de teren a acestui calcul, cu citirile din multimetru: de ce un traseu se întunecă la capăt";
((DICT['vd.cta'] ?? {}) as Record<string, string>).ro = "Trimite montajul, primești secțiunea cablului";
((DICT['vd.faqTitle'] ?? {}) as Record<string, string>).ro = "Trei întrebări pe care le ridică cifra";
((DICT['vd.s1h'] ?? {}) as Record<string, string>).ro = "De ce traseul se socotește de două ori";
((DICT['vd.s1p'] ?? {}) as Record<string, string>).ro = "Curentul pleacă din sursă pe un conductor și se întoarce pe celălalt, așa că un traseu de zece metri înseamnă douăzeci de metri de cupru în circuit. Jumătate din căderile citate pe șantier vin din socotirea lungimii o singură dată.";
((DICT['vd.s2h'] ?? {}) as Record<string, string>).ro = "Cum arată procentul";
((DICT['vd.s2p'] ?? {}) as Record<string, string>).ro = "Fluxul urmează curentul, nu tensiunea, dar pe o față lungă și difuză ochiul e bun la degradeuri. Sub cinci procente se citește uniform; zece procente se citesc ca un degradeu pe o față de doi metri; douăzeci ca două loturi diferite.";
((DICT['vd.f1a'] ?? {}) as Record<string, string>).ro = "Nu. Ramurile în paralel împart aceeași alimentare și aceeași cădere, așa că dimensionează cablul o singură dată pentru curentul total. Adunându-le, socotești același cupru de două ori.";
((DICT['vd.f2a'] ?? {}) as Record<string, string>).ro = "Aceiași wați la tensiune dublă înseamnă jumătate din curent, iar căderea este curent ori rezistență — deci jumătate. Ca pondere din alimentare scade la un sfert, de aceea fețele lungi se leagă de obicei la 24 V.";
((DICT['vd.f3a'] ?? {}) as Record<string, string>).ro = "Pe trasee scurte într-o casetă mică, da — sub doi metri căderea dispare în eroarea de măsurare. Dincolo de asta, cablul costă mai puțin decât al doilea drum, iar drumul este ce te costă o coadă întunecată.";
VD_FAQ[0].q.ro = "Adun căderea fiecărei ramuri?";
VD_FAQ[0].a.ro = "Nu. Ramurile în paralel împart o singură alimentare și o singură cădere, așa că dimensionează cablul o dată pentru curentul total. Adunându-le, același cupru este socotit de două ori.";
VD_FAQ[1].q.ro = "De ce 24 V înjumătățește căderea?";
VD_FAQ[1].a.ro = "Aceiași wați la tensiune dublă înseamnă jumătate din curent, iar căderea este curent ori rezistență. Ca pondere din alimentare scade la un sfert — motivul pentru care fețele lungi merg la 24 V.";
VD_FAQ[2].q.ro = "Pot pur și simplu să cresc tensiunea sursei?";
VD_FAQ[2].a.ro = "Puțin, dacă sursa are trimmer și modulele suportă capătul superior al intervalului. Cumperi același procent peste tot, inclusiv la primul modul, și mănânci rezerva sursei. Cablul și montajul sunt soluția mai ieftină.";

/* EL_TOOLS_VD */
const EL_TOOLS: Record<string, string> = {
  "tools.crumb": "Εργαλεία",
  "tools.h1": "Τέσσερις υπολογιστές, χωρίς εγγραφή, χωρίς email",
  "tools.lead": "Τέσσερις πράξεις που κρίνουν τα περισσότερα έργα πινακίδων πριν παραγγελθεί ένα μοντούλ: πόσα μοντούλ χρειάζεται μια επιφάνεια, τι κάνει το καλώδιο στην τάση στο μακρινό άκρο, πόσα τροφοδοτικά χρειάζεται ειλικρινά το φορτίο και πόσο χοντρό πρέπει να είναι το καλώδιο για να κρατήσει το όριο πτώσης σας.",
  "tools.t1name": "Αριθμός μοντούλ και βήμα",
  "tools.t1desc": "Πλάτος, ύψος και βάθος κουτιού στην είσοδο· βήμα, αριθμός μοντούλ, φορτίο και μέγεθος τροφοδοτικού στην έξοδο.",
  "tools.t2name": "Πτώση τάσης σε μια γραμμή",
  "tools.t2desc": "Τάση, διατομή καλωδίου, μήκος και ρεύμα στην είσοδο· βολτ που χάθηκαν και βολτ που έμειναν στο τελευταίο μοντούλ στην έξοδο.",
  "tools.open": "Άνοιγμα",
  "tools.t3name": "Διαστασιολόγηση τροφοδοτικού",
  "tools.t3desc": "Φορτίο και τρόπος στήριξης στην είσοδο· ωφέλιμη ισχύς ανά τροφοδοτικό, αριθμός τροφοδοτικών και πόσο σκληρά δουλεύει το καθένα στην έξοδο.",
  "tools.t4name": "Διατομή καλωδίου από επιτρεπόμενη πτώση",
  "tools.t4desc": "Τάση, μήκος, ρεύμα και επιτρεπόμενη πτώση στην είσοδο· η μικρότερη τυπική διατομή που την κρατά στην έξοδο.",
  "tools.note": "Και τα τέσσερα εργαλεία τρέχουν στον περιηγητή. Τίποτα δεν αποστέλλεται, τίποτα δεν αποθηκεύεται και δεν ζητείται καμία διεύθυνση.",
};
Object.keys(EL_TOOLS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_TOOLS[k]; });

/* EL_VDROP */
const EL_VD: Record<string, string> = {
  "vd.title": "Υπολογιστής πτώσης τάσης για γραμμές LED 12 V και 24 V",
  "vd.desc": "Δώστε τάση τροφοδοσίας, διατομή καλωδίου, μονόδρομο μήκος και ρεύμα φορτίου: πάρτε αντίσταση βρόχου, βολτ που χάθηκαν, ποσοστό και την τάση που βλέπει πραγματικά το τελευταίο μοντούλ.",
  "vd.h1": "Τι παίρνει πραγματικά το τελευταίο μοντούλ",
  "vd.lead": "Ο χαλκός υπακούει στον νόμο του Ohm είτε το λέει το σχέδιο είτε όχι. Είναι η ίδια αριθμητική που κάνει ο ηλεκτρολόγος στο έργο με πολύμετρο, μόνο που γίνεται πριν τραβηχτεί το καλώδιο.",
  "vd.voltage": "Τάση τροφοδοσίας (V)",
  "vd.section": "Διατομή καλωδίου (mm²)",
  "vd.length": "Μονόδρομο μήκος (m)",
  "vd.current": "Ρεύμα φορτίου (A)",
  "vd.results": "Αποτέλεσμα σε χαλκό 20 °C",
  "vd.rLoop": "Αντίσταση βρόχου",
  "vd.rDrop": "Βολτ που χάθηκαν",
  "vd.rPct": "Ποσοστό της τροφοδοσίας",
  "vd.rEnd": "Τάση στο τελευταίο μοντούλ",
  "vd.rVerdict": "Ετυμηγορία",
  "vd.badgeOk": "Εντάξει",
  "vd.badgeWarn": "Ορατό",
  "vd.badgeBad": "Πολύ",
  "vd.ok": "Εντάξει — κάτω από 5%, το μάτι δεν ξεχωρίζει αρχή από τέλος",
  "vd.warn": "Ορατό — 5% έως 10% φαίνεται ως σκούρα ουρά σε μεγάλη επιφάνεια",
  "vd.bad": "Πολύ — πάνω από 10% το τελευταίο μέτρο διαβάζεται ως άλλο προϊόν",
  "vd.note": "Καθαρός χαλκός στους 20 °C, ειδική αντίσταση 0,0172 Ω·mm²/m, ο βρόχος μετράει δύο φορές. Επικασσιτερωμένος χαλκός, CCA, αντίσταση επαφών και θερμοκρασία προσθέτουν σε αυτό το νούμερο· θεωρήστε το αποτέλεσμα κατώφλι, όχι οροφή.",
  "vd.related": "Η εκδοχή πεδίου αυτής της αριθμητικής, με τις μετρήσεις: γιατί μια γραμμή σκοτεινιάζει στο άκρο",
  "vd.cta": "Στείλτε τη διάταξη, πάρτε διατομή καλωδίου",
  "vd.faqTitle": "Τρεις ερωτήσεις που γεννά το νούμερο",
  "vd.s1h": "Γιατί η γραμμή μετράει δύο φορές",
  "vd.s1p": "Το ρεύμα φεύγει από το τροφοδοτικό από τον έναν αγωγό και επιστρέφει από τον άλλο, άρα δέκα μέτρα γραμμής είναι είκοσι μέτρα χαλκού στο κύκλωμα. Οι μισές πτώσεις που ακούγονται στο έργο προέρχονται από μέτρηση του μήκους μία φορά.",
  "vd.s2h": "Πώς φαίνεται το ποσοστό",
  "vd.s2p": "Η φωτεινή έξοδος ακολουθεί το ρεύμα και όχι την τάση, αλλά πάνω σε μια μακριά διάχυτη επιφάνεια το μάτι διακρίνει κλίσεις. Κάτω από πέντε τοις εκατό διαβάζεται ομοιόμορφο· δέκα τοις εκατό διαβάζεται ως κλίση σε επιφάνεια δύο μέτρων· είκοσι τοις εκατό διαβάζεται ως δύο διαφορετικές παρτίδες.",
  "vd.f1a": "Όχι. Οι παράλληλες γραμμές μοιράζονται την ίδια τροφοδοσία και την ίδια πτώση, οπότε διαστασιολογήστε το καλώδιο μία φορά για το συνολικό ρεύμα. Αν τις προσθέσετε, μετράτε τον ίδιο χαλκό δύο φορές.",
  "vd.f2a": "Ίδια βατ σε διπλάσια τάση σημαίνει μισό ρεύμα, και η πτώση είναι ρεύμα επί αντίσταση — άρα μισή. Ως ποσοστό της τροφοδοσίας πέφτει στο ένα τέταρτο, γι’ αυτό οι μακριές επιφάνειες συνδέονται συνήθως στα 24 V.",
  "vd.f3a": "Σε κοντινές γραμμές μέσα σε μικρό κουτί, ναι — κάτω από δύο μέτρα η πτώση χάνεται στη μέτρηση. Πέρα από αυτό, το καλώδιο κοστίζει λιγότερο από τη δεύτερη επίσκεψη, και η επίσκεψη είναι το τίμημα μιας σκούρας ουράς.",
};
Object.keys(EL_VD).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_VD[k]; });

/* EL_FAQ_VD_FAQ */
VD_FAQ[0].q.el = "Προσθέτω την πτώση κάθε γραμμής;";
VD_FAQ[0].a.el = "Όχι. Οι παράλληλες γραμμές μοιράζονται μία τροφοδοσία και μία πτώση, οπότε διαστασιολογήστε το καλώδιο μία φορά για το συνολικό ρεύμα. Αν τις προσθέσετε, μετράτε τον ίδιο χαλκό δύο φορές.";
VD_FAQ[1].q.el = "Γιατί τα 24 V μειώνουν την πτώση στο μισό;";
VD_FAQ[1].a.el = "Ίδια βατ σε διπλάσια τάση σημαίνει μισό ρεύμα, και η πτώση είναι ρεύμα επί αντίσταση. Ως ποσοστό της τροφοδοσίας πέφτει στο ένα τέταρτο — ο λόγος που οι μακριές επιφάνειες δουλεύουν στα 24 V.";
VD_FAQ[2].q.el = "Μπορώ απλώς να ανεβάσω την τάση του τροφοδοτικού;";
VD_FAQ[2].a.el = "Λίγο, αν το τροφοδοτικό έχει ρύθμιση και τα μοντούλ αντέχουν το πάνω άκρο του εύρους τους. Κερδίζετε το ίδιο ποσοστό παντού, και στο πρώτο μοντούλ, και τρώτε το περιθώριο του τροφοδοτικού. Το καλώδιο και η διάταξη είναι η φθηνότερη λύση.";
