import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDictList } from './fill';

/** Copy for the power-supply sizing calculator (/tools/power-supply/). */

const DICT: Record<string, Record<Lang, string>> = {
  'tools.crumb': { en: 'Tools', zh: '工具', ar: 'أدوات', es: 'Herramientas', ru: 'Инструменты', de: 'Werkzeuge', fr: 'Outils', ja: 'ツール', ko: '도구', pt: 'Ferramentas', vi: 'Công cụ' },
  'ps.title': { en: 'Power supply sizing calculator for LED modules', zh: 'LED 模组电源选型计算器', ar: 'حاسبة اختيار مصدر الطاقة لوحدات LED', es: 'Calculadora de fuente de alimentación para módulos LED', ru: 'Калькулятор подбора блока питания для LED-модулей', de: 'Netzteil-Auslegung für LED-Module', fr: 'Dimensionnement d’alimentation pour modules LED', ja: 'LED モジュールの電源選定計算', ko: 'LED 모듈 전원 용량 계산기', pt: 'Calculadora de fonte para módulos LED', vi: 'Máy tính chọn nguồn cho mô-đun LED' },
  'ps.desc': { en: 'Enter watts per module, module count, driver size and how it is mounted: get the total load, the usable capacity per driver, the number of drivers and how hard each one works.', zh: '输入单颗瓦数、模组数量、电源规格与安装方式，得出总负载、单台可用容量、需要的台数与每台的负载率。', ar: 'أدخل واط الوحدة وعدد الوحدات وحجم المصدر وطريقة التركيب لتحصل على الحمل الكلي والسعة المتاحة لكل مصدر وعدد المصادر ونسبة تحميل كل منها.', es: 'Introduzca vatios por módulo, cantidad, tamaño de fuente y montaje: obtiene la carga total, la capacidad útil por fuente, cuántas hacen falta y a qué régimen trabaja cada una.', ru: 'Введите ватт на модуль, количество, размер блока и способ монтажа: получите общую нагрузку, полезную мощность блока, их число и загрузку каждого.', de: 'Watt je Modul, Modulzahl, Netzteigröße und Einbauart eingeben: Sie erhalten Gesamtlast, nutzbare Leistung je Netzteil, Anzahl und Auslastung.', fr: 'Saisissez watts par module, quantité, taille d’alimentation et mode de pose : vous obtenez la charge totale, la capacité utile par alimentation, le nombre requis et le taux de charge.', ja: '1 本あたり W・本数・電源容量・取付方法を入れると、総負荷・1 台あたりの使える容量・必要台数・負荷率が出ます。', ko: '모듈당 W, 모듈 수, 전원 용량, 설치 방식을 넣으면 총부하, 전원당 사용 가능 용량, 필요 대수, 부하율이 나옵니다.', pt: 'Informe watts por módulo, número de módulos, porte do driver e como ele é instalado: você recebe a carga total, a capacidade útil por driver, quantos drivers são necessários e o quanto cada um trabalha.', vi: 'Nhập số watt mỗi mô-đun, số mô-đun, công suất nguồn và cách lắp: ra tổng tải, công suất dùng được của mỗi nguồn, số nguồn cần và mức tải của từng nguồn.' },
  'ps.h1': { en: 'How many drivers, and how hard they work', zh: '要几台电源，每台干多少活', ar: 'كم مصدراً، وبأي نسبة يعمل كل منها', es: 'Cuántas fuentes y a qué régimen trabajan', ru: 'Сколько блоков и как они нагружены', de: 'Wie viele Netzteile und wie stark belastet', fr: 'Combien d’alimentations, et à quel régime', ja: '電源は何台、それぞれ何割で使うか', ko: '전원 몇 대, 각각 얼마나 혹사되는가', pt: 'Quantos drivers, e o quanto eles trabalham', vi: 'Cần mấy nguồn, và mỗi nguồn gánh bao nhiêu' },
  'ps.lead': { en: 'A driver run at its nameplate rating in a closed box lives a short life. The de-rating below is the one most sign makers use: 80% in open air, 65% inside a sealed enclosure.', zh: '电源在密闭箱里按铭牌满载跑，寿命一定短。下面的降额是行业里多数标识厂的做法：敞开 80%，密封箱内 65%。', ar: 'المصدر الذي يعمل على قدرته الاسمية داخل صندوق مغلق يعيش قصيراً. التخفيض أدناه هو ما يستخدمه معظم مصنّعي اللافتات: 80% في الهواء الطلق و65% داخل صندوق مغلق.', es: 'Una fuente al 100% dentro de un caja cerrada dura poco. El margen de abajo es el que usa la mayoría del sector: 80% al aire y 65% encerrada.', ru: 'Блок, работающий на номинале в закрытом коробе, живёт недолго. Ниже — обычная практика: 80% на открытом воздухе, 65% в закрытом корпусе.', de: 'Ein Netzteil auf Nennlast im geschlossenen Kasten lebt kurz. Der Abschlag unten ist Branchenpraxis: 80% offen, 65% im geschlossenen Gehäuse.', fr: 'Une alimentation à 100% dans un caisson fermé vit peu. L’abattement ci-dessous est la pratique du métier : 80% à l’air libre, 65% en caisson fermé.', ja: '密閉箱で定格いっぱいに使う電源は短命です。下の低減率は業界の標準的な考え方で、開放 80%、密閉 65% です。', ko: '밀폐 박스에서 정격대로 쓰는 전원은 수명이 짧습니다. 아래 감액률은 업계 관행으로 개방 80%, 밀폐 65%입니다.', pt: 'Um driver rodando na potência de placa dentro de uma caixa fechada vive pouco. A redução abaixo é a que a maioria dos fabricantes de letreiro usa: 80% ao ar livre, 65% dentro de invólucro selado.', vi: 'Một nguồn chạy đúng công suất ghi trên nhãn trong hộp kín thì tuổi thọ rất ngắn. Mức giảm dưới đây là cách làm phổ biến của các xưởng biển hiệu: 80 % khi thoáng, 65 % trong hộp kín.' },
  'ps.watt': { en: 'Watts per module', zh: '单颗瓦数', ar: 'واط لكل وحدة', es: 'Vatios por módulo', ru: 'Ватт на модуль', de: 'Watt je Modul', fr: 'Watts par module', ja: '1 本あたり W', ko: '모듈당 W', pt: 'Watts por módulo', vi: 'W mỗi mô-đun' },
  'ps.count': { en: 'Modules', zh: '模组数量', ar: 'عدد الوحدات', es: 'Módulos', ru: 'Модулей', de: 'Module', fr: 'Modules', ja: '本数', ko: '모듈 수', pt: 'Módulos', vi: 'Số mô-đun' },
  'ps.driver': { en: 'Driver size (W)', zh: '电源规格（W）', ar: 'حجم المصدر (واط)', es: 'Tamaño de fuente (W)', ru: 'Мощность блока (Вт)', de: 'Netzteilgröße (W)', fr: 'Taille d’alimentation (W)', ja: '電源容量（W）', ko: '전원 용량(W)', pt: 'Porte do driver (W)', vi: 'Công suất nguồn (W)' },
  'ps.enclosure': { en: 'Mounting', zh: '安装方式', ar: 'طريقة التركيب', es: 'Montaje', ru: 'Монтаж', de: 'Einbau', fr: 'Pose', ja: '取付方法', ko: '설치 방식', pt: 'Instalação', vi: 'Cách lắp' },
  'ps.open': { en: 'Open air — 80%', zh: '敞开散热——80%', ar: 'هواء طلق — 80٪', es: 'Al aire — 80%', ru: 'Открыто — 80%', de: 'Offen — 80%', fr: 'Air libre — 80%', ja: '開放 — 80%', ko: '개방 — 80%', pt: 'Ao ar livre — 80%', vi: 'Thoáng — 80 %' },
  'ps.sealed': { en: 'Sealed box — 65%', zh: '密封箱内——65%', ar: 'صندوق مغلق — 65٪', es: 'Caja cerrada — 65%', ru: 'Закрытый короб — 65%', de: 'Geschlossen — 65%', fr: 'Caisson fermé — 65%', ja: '密閉 — 65%', ko: '밀폐 — 65%', pt: 'Caixa selada — 65%', vi: 'Hộp kín — 65 %' },
  'ps.results': { en: 'Sizing result', zh: '选型结果', ar: 'نتيجة الحساب', es: 'Resultado', ru: 'Результат расчёта', de: 'Ergebnis', fr: 'Résultat', ja: '計算結果', ko: '계산 결과', pt: 'Resultado do dimensionamento', vi: 'Kết quả chọn nguồn' },
  'ps.rLoad': { en: 'Total load', zh: '总负载', ar: 'الحمل الكلي', es: 'Carga total', ru: 'Общая нагрузка', de: 'Gesamtlast', fr: 'Charge totale', ja: '総負荷', ko: '총부하', pt: 'Carga total', vi: 'Tổng tải' },
  'ps.rUsable': { en: 'Usable per driver', zh: '单台可用容量', ar: 'المتاح لكل مصدر', es: 'Útil por fuente', ru: 'Полезно с блока', de: 'Nutzbar je Netzteil', fr: 'Utile par alimentation', ja: '1 台あたり使える容量', ko: '전원당 사용 가능', pt: 'Útil por driver', vi: 'Dùng được mỗi nguồn' },
  'ps.rDrivers': { en: 'Drivers needed', zh: '需要台数', ar: 'عدد المصادر', es: 'Fuentes necesarias', ru: 'Нужно блоков', de: 'Netzteile nötig', fr: 'Alimentations requises', ja: '必要台数', ko: '필요 대수', pt: 'Drivers necessários', vi: 'Số nguồn cần' },
  'ps.rPerDriver': { en: 'Load per driver', zh: '每台负载', ar: 'الحمل لكل مصدر', es: 'Carga por fuente', ru: 'Нагрузка на блок', de: 'Last je Netzteil', fr: 'Charge par alimentation', ja: '1 台あたり負荷', ko: '전원당 부하', pt: 'Carga por driver', vi: 'Tải mỗi nguồn' },
  'ps.rUtil': { en: 'Share of installed capacity', zh: '装机容量占用', ar: 'نسبة القدرة المركّبة', es: 'Uso de la capacidad instalada', ru: 'Использование мощности', de: 'Anteil der installierten Leistung', fr: 'Part de la capacité installée', ja: '設置容量に対する比率', ko: '설치 용량 대비 비율', pt: 'Fatia da capacidade instalada', vi: 'Tỷ lệ trên công suất đã lắp' },
  'ps.rVerdict': { en: 'Verdict', zh: '判定', ar: 'الحكم', es: 'Veredicto', ru: 'Вывод', de: 'Urteil', fr: 'Verdict', ja: '判定', ko: '판정', pt: 'Veredito', vi: 'Kết luận' },
  'ps.badgeLight': { en: 'Light', zh: '偏轻', ar: 'خفيف', es: 'Ligera', ru: 'Недогруз', de: 'Leicht', fr: 'Léger', ja: '余裕大', ko: '여유 큼', pt: 'Leve', vi: 'Nhẹ' },
  'ps.badgeBalanced': { en: 'Balanced', zh: '合适', ar: 'متوازن', es: 'Equilibrada', ru: 'Норма', de: 'Ausgewogen', fr: 'Équilibré', ja: '適正', ko: '적정', pt: 'Equilibrado', vi: 'Cân' },
  'ps.badgeTight': { en: 'Tight', zh: '偏紧', ar: 'مشدود', es: 'Ajustada', ru: 'На пределе', de: 'Knapp', fr: 'Juste', ja: 'ぎりぎり', ko: '빡빡함', pt: 'No limite', vi: 'Sát' },
  'ps.msgLight': { en: 'Well under the ceiling — a smaller driver, or fewer of them, would cost less and idle cooler.', zh: '远低于上限——换更小一档、或减少台数，成本更低、空载也更凉。', ar: 'أقل بكثير من السقف — مصدر أصغر أو عدد أقل يكلّف أقل ويبقى أبرد في وضع الخمول.', es: 'Muy por debajo del techo: una fuente menor, o menos unidades, cuesta menos y queda más fría en vacío.', ru: 'Сильно ниже предела — блок поменьше или их меньше будет дешевле и холоднее в простое.', de: 'Deutlich unter der Grenze — ein kleineres Netzteil oder weniger kosten weniger und bleiben im Leerlauf kühler.', fr: 'Bien sous le plafond : une alimentation plus petite, ou moins d’unités, coûte moins et chauffe moins à vide.', ja: '上限まで大きく余裕があります。1 段小さい電源か台数を減らせばコストも発熱も下がります。', ko: '상한보다 훨씬 낮습니다. 한 단계 작은 전원이나 더 적은 대수가 비용과 발열에 유리합니다.', pt: 'Bem abaixo do teto — um driver menor, ou menos deles, custaria menos e ficaria mais frio em vazio.', vi: 'Còn xa mức trần — một nguồn nhỏ hơn, hoặc ít nguồn hơn, sẽ rẻ hơn và chạy nguội hơn.' },
  'ps.msgBalanced': { en: 'Inside the band that most installers aim for: enough headroom for inrush and a hot afternoon, not so much that the driver idles.', zh: '落在多数安装商的目标区间：够扛启动冲击和夏天的下午，又不至于让电源长期空转。', ar: 'داخل النطاق الذي يستهدفه معظم المركّبين: هامش يكفي لتيار البدء وبعد ظهر حار، بلا خمول زائد.', es: 'Dentro de la banda habitual: margen para el arranque y una tarde calurosa, sin exceso de capacidad ociosa.', ru: 'В обычной рабочей зоне: хватает на пусковой ток и жаркий день, но блок не простаивает.', de: 'Im üblichen Band: Reserve für Einschaltstrom und einen heißen Nachmittag, ohne Leerlauf.', fr: 'Dans la plage visée : de la marge pour l’appel de courant et un après-midi chaud, sans capacité oisive.', ja: '一般的な目標域です。突入電流や暑い午後には足り、遊びすぎません。', ko: '일반적인 목표 구간입니다. 돌입 전류와 더운 오후를 견디면서 놀지도 않습니다.', pt: 'Dentro da faixa que a maioria dos instaladores busca: folga para a corrente de partida e para uma tarde quente, sem deixar o driver ocioso.', vi: 'Nằm trong dải mà phần lớn thợ lắp nhắm tới: đủ dư cho dòng khởi động và một buổi chiều nắng nóng, mà không đến mức để nguồn chạy không tải.' },
  'ps.msgTight': { en: 'Near the ceiling of what this mounting allows — the next hot week will show it as flicker or a short-lived driver.', zh: '已经贴近这种安装方式的上限——下一个高温周就会以闪烁或短命电源的形式表现出来。', ar: 'قريب من سقف ما تسمح به طريقة التركيب — الأسبوع الحار القادم سيُظهره كوميض أو مصدر قصير العمر.', es: 'Cerca del techo que permite este montaje: la próxima ola de calor lo mostrará como parpadeo o fuente de vida corta.', ru: 'Близко к пределу для этого монтажа — следующая жаркая неделя покажет это мерцанием или коротким сроком службы.', de: 'Nahe der Grenze dieser Einbauart — die nächste Hitzewoche zeigt es als Flackern oder kurzes Netzteilleben.', fr: 'Près du plafond de cette pose : la prochaine semaine chaude le montrera en scintillement ou en alimentation de courte vie.', ja: 'この取付方法の上限に近接。次の猛暑週にちらつきや短寿命として現れます。', ko: '이 설치 방식의 상한에 가깝습니다. 다음 폭염 주에 깜박임이나 짧은 수명으로 드러납니다.', pt: 'Perto do teto que esta instalação permite — a próxima semana quente vai mostrar isso como cintilação ou driver de vida curta.', vi: 'Sát mức trần mà cách lắp này cho phép — tuần nắng tới sẽ lộ ra bằng hiện tượng nhấp nháy hoặc một nguồn chết sớm.' },
  'ps.note': { en: 'Steady-state arithmetic only. Inrush on a cold start can be several times the running current, which is why the driver is sized on running load but the breaker is not; cable and connector losses come on top of the figure above.', zh: '只算稳态。冷启动的浪涌电流可能是运行电流的好几倍，所以电源按运行负载选、断路器却不能按运行电流配；线材与接头的损耗还要在这个数字上再加。', ar: 'حساب الحالة المستقرة فقط. تيار البدء البارد قد يكون أضعاف تيار التشغيل، ولهذا يُختار المصدر على حمل التشغيل ولا يُختار القاطع على تيار التشغيل؛ وتُضاف خسائر الكابل والموصلات إلى الرقم أعلاه.', es: 'Solo régimen permanente. El arranque en frío puede ser varias veces la corriente de trabajo: por eso la fuente se elige por la carga y el breaker no; las pérdidas de cable y conectores se suman.', ru: 'Только установившийся режим. Пусковой ток холодного старта кратен рабочему — поэтому блок выбирают по нагрузке, а автомат по рабочему току нельзя; потери в кабеле и разъёмах идут сверху.', de: 'Nur Dauerbetrieb. Der Kaltstartstrom kann ein Vielfaches des Betriebsstroms sein — daher wird das Netzteil nach der Last gewählt, der Automat aber nicht; Kabel- und Steckerverluste kommen hinzu.', fr: 'Régime établi seulement. L’appel au démarrage à froid peut valoir plusieurs fois le courant de service : l’alimentation se choisit sur la charge, pas le disjoncteur ; les pertes de câble et de connecteurs s’ajoutent.', ja: '定常状態のみの計算です。冷間始動の突入電流は運転電流の数倍になることがあり、電源は運転負荷で選び、ブレーカは運転電流では選べません。ケーブルとコネクタの損失はこの上に加わります。', ko: '정상 상태만 계산합니다. 냉간 기동 돌입 전류는 운전 전류의 몇 배가 될 수 있어 전원은 운전 부하로 고르지만 차단기는 그렇게 고르지 않습니다. 케이블과 커넥터 손실은 이 값 위에 더해집니다.', pt: 'Aritmética de regime permanente apenas. A corrente de partida a frio pode ser várias vezes a corrente de trabalho, e é por isso que o driver é dimensionado pela carga de regime e o disjuntor não; perdas em cabo e conector somam ao número acima.', vi: 'Chỉ là phép tính ở trạng thái ổn định. Dòng khởi động lúc nguội có thể gấp mấy lần dòng chạy, nên nguồn chọn theo tải chạy còn cầu chì thì không; tổn hao trên dây và ở đầu nối cộng thêm lên trên con số trên.' },
  'ps.related': { en: 'The rules behind 80% and 65%: matching a power supply', zh: '80% 与 65% 背后的规则：电源匹配', ar: 'القواعد خلف 80% و65%: مطابقة المصدر', es: 'Las reglas tras el 80% y el 65%: matching de fuente', ru: 'Правила за 80% и 65%: подбор блока', de: 'Die Regeln hinter 80% und 65%: Netzteil passend wählen', fr: 'Les règles derrière 80% et 65% : choisir l’alimentation', ja: '80% と 65% の根拠：電源の適合', ko: '80%와 65%의 근거: 전원 매칭', pt: 'As regras por trás dos 80% e 65%: casar a fonte com a carga', vi: 'Cơ sở của 80 % và 65 %: ghép nguồn cho mô-đun' },
  'ps.cta': { en: 'Send the load list, get the driver plan', zh: '把负载清单发过来，我们给电源方案', ar: 'أرسل قائمة الأحمال ونعطيك خطة المصادر', es: 'Envíe la lista de cargas y le damos el plan de fuentes', ru: 'Пришлите список нагрузок — дадим схему блоков', de: 'Lastliste schicken, Netzteilplan bekommen', fr: 'Envoyez la liste des charges, recevez le plan d’alimentation', ja: '負荷リストを送れば電源構成をお答えします', ko: '부하 목록을 보내면 전원 구성을 드립니다', pt: 'Envie a lista de cargas, receba o plano de drivers', vi: 'Gửi danh sách tải, nhận phương án nguồn' },
  'ps.faqTitle': { en: 'Three things the count hides', zh: '台数背后藏着的三件事', ar: 'ثلاثة أمور يخفيها العدد', es: 'Tres cosas que el número esconde', ru: 'Три вещи, которые скрывает число', de: 'Drei Dinge, die die Zahl verdeckt', fr: 'Trois choses que le nombre cache', ja: '台数の裏にある 3 つのこと', ko: '대수 뒤에 숨은 세 가지', pt: 'Três coisas que a contagem esconde', vi: 'Ba điều con số này che mất' },
  'ps.s1h': { en: 'Why 65% and not 100%', zh: '为什么是 65%，不是 100%', ar: 'لماذا 65% وليس 100%', es: 'Por qué 65% y no 100%', ru: 'Почему 65%, а не 100%', de: 'Warum 65% und nicht 100%', fr: 'Pourquoi 65% et pas 100%', ja: 'なぜ 100% ではなく 65% か', ko: '왜 100%가 아니라 65%인가', pt: 'Por que 65% e não 100%', vi: 'Vì sao 65 % chứ không 100 %' },
  'ps.s1p': { en: 'Every watt the load draws leaves the driver as heat as well as light, and a sealed box removes that heat only through its surface. At nameplate load the internal temperature climbs past the capacitor rating, and the electrolytic is the first part to die. The de-rating is buying capacitor life, not safety margin.', zh: '负载吃掉的每一瓦，除了变成光也变成热，而密封箱只能靠外壳表面把热散掉。满载时内部温度会越过电容的额定值，而电解电容总是第一个死的。降额买的是电容寿命，不是安全余量。', ar: 'كل واط يسحبه الحمل يخرج من المصدر حرارةً أيضاً، والصندوق المغلق يصرفها من سطحه فقط. عند الحمل الاسمي تتجاوز الحرارة الداخلية تصنيف المكثفات، والمكثف الإلكتروليتي أول ما يموت. التخفيض يشتري عمر المكثف لا هامش أمان.', es: 'Cada vatio que toma la carga sale también como calor, y una caja cerrada solo lo evacua por su superficie. A plena carga la temperatura interna supera el régimen del condensador, y el electrolítico es la primera pieza en morir. El margen compra vida de condensador, no seguridad.', ru: 'Каждый ватт нагрузки выходит из блока не только светом, но и теплом, а закрытый короб отводит его только поверхностью. На номинале внутренняя температура уходит выше допуска конденсаторов, и электролит умирает первым. Запас покупает ресурс конденсатора, а не безопасность.', de: 'Jedes Watt der Last verlässt das Netzteil auch als Wärme, und ein geschlossener Kasten gibt sie nur über die Oberfläche ab. Auf Nennlast steigt die Innentemperatur über die Kondensatorgrenze, und der Elektrolyt stirbt zuerst. Der Abschlag kauft Kondensatorleben, keine Sicherheit.', fr: 'Chaque watt appelé sort aussi en chaleur, et un caisson fermé ne l’évacue que par sa surface. À pleine charge la température interne dépasse la limite des condensateurs, et l’électrolytique meurt en premier. L’abattement achète de la durée de condensateur, pas de la sécurité.', ja: '負荷のワットは光だけでなく熱としても出て、密閉箱は表面でしか逃がせません。定格負荷では内部温度がコンデンサの定格を超え、電解コンデンサが最初に壊れます。低減は安全率ではなくコンデンサ寿命を買うものです。', ko: '부하가 쓰는 와트는 빛뿐 아니라 열로도 나오고, 밀폐 박스는 표면으로만 배출합니다. 정격 부하에서는 내부 온도가 콘덴서 정격을 넘고 전해 콘덴서가 가장 먼저 죽습니다. 감액은 안전 여유가 아니라 콘덴서 수명을 사는 것입니다.', pt: 'Cada watt que a carga puxa sai do driver como calor além de luz, e uma caixa selada só remove esse calor pela superfície. Na potência de placa a temperatura interna passa da classificação do capacitor, e o eletrolítico é a primeira peça a morrer. A redução compra vida de capacitor, não margem de segurança.', vi: 'Mỗi watt tải lấy đi đều rời nguồn dưới dạng nhiệt chứ không chỉ ánh sáng, mà hộp kín chỉ thoát nhiệt qua bề mặt. Chạy đúng công suất nhãn, nhiệt độ bên trong vượt mức chịu của tụ, và tụ điện phân là linh kiện chết trước tiên. Giảm tải là mua tuổi thọ cho tụ, không phải mua biên an toàn.' },
  'ps.s2h': { en: 'Why the count is never exact', zh: '为什么台数永远算不准', ar: 'لماذا لا يكون العدد دقيقاً أبداً', es: 'Por qué el número nunca es exacto', ru: 'Почему число никогда не точное', de: 'Warum die Zahl nie exakt ist', fr: 'Pourquoi le nombre n’est jamais exact', ja: '台数が必ず端数になる理由', ko: '대수가 정확할 수 없는 이유', pt: 'Por que a contagem nunca é exata', vi: 'Vì sao số nguồn không bao giờ chẵn' },
  'ps.s2p': { en: 'Drivers come in fixed sizes and loads come in odd numbers, so the last driver is always partly empty. Place the drivers along the run rather than in one corner: shorter DC runs mean less drop, and one driver per zone means a failure takes out a zone, not the sign.', zh: '电源是固定档位，负载是零碎数字，最后一台总是半空。把电源沿线路分布而不是都堆在一个角落：直流段更短、压降更小；一个分区一台电源，坏一台只黑一个区，不会整块黑。', ar: 'المصادر بأحجام ثابتة والأحمال بأرقام غير منتظمة، فالمصدر الأخير يبقى فارغاً جزئياً. وزّع المصادر على طول الخط لا في زاوية واحدة: مسافات DC أقصر وهبوط أقل، ومصدر لكل منطقة يعني أن العطل يطفئ منطقة لا اللافتة.', es: 'Las fuentes vienen en escalones y las cargas en números impares: la última siempre queda medio vacía. Reparta las fuentes a lo largo, no en una esquina: tramos DC más cortos, menos caída, y una fuente por zona hace que un fallo apague una zona, no el rótulo.', ru: 'Блоки идут фиксированными ступенями, нагрузки — дробными числами, поэтому последний всегда полупустой. Ставьте блоки вдоль линии, а не в один угол: короче DC-участки, меньше падение; блок на зону — отказ гасит зону, а не всю вывеску.', de: 'Netzteile gibt es in Stufen, Lasten in krummen Zahlen — das letzte bleibt halb leer. Verteilen Sie die Netzteile entlang der Strecke statt in einer Ecke: kürzere DC-Wege, weniger Abfall, und ein Ausfall nimmt eine Zone, nicht das Schild.', fr: 'Les alimentations ont des tailles fixes et les charges des chiffres impairs : la dernière reste à moitié vide. Répartissez-les le long du tracé plutôt que dans un coin : moins de chute en continu, et une panne éteint une zone, pas l’enseigne.', ja: '電源は決まった容量刻み、負荷は半端な数なので最後の 1 台は必ず余ります。隅にまとめず線に沿って配置すると、直流区間が短く降下も小さく、1 台故障でも消えるのはその区画だけです。', ko: '전원은 정해진 용량 단위, 부하는 반올림 없는 숫자라 마지막 한 대는 항상 남습니다. 한쪽 구석에 몰지 말고 선을 따라 배치하면 DC 구간이 짧아 강하가 줄고, 구역별 전원이면 고장 시 그 구역만 꺼집니다.', pt: 'Drivers vêm em portes fixos e cargas vêm em números ímpares, então o último driver sempre fica em parte vazio. Distribua os drivers ao longo do trecho em vez de concentrar num canto: trechos DC mais curtos significam menos queda, e um driver por zona faz uma falha derrubar uma zona, não o letreiro.', vi: 'Nguồn có cỡ cố định còn tải thì ra số lẻ, nên nguồn cuối luôn thiếu tải. Hãy đặt nguồn rải dọc tuyến thay vì dồn một góc: đoạn DC ngắn hơn thì sụt áp ít hơn, và mỗi vùng một nguồn thì hỏng một nguồn chỉ mất một vùng, không mất cả biển.' },
};
withTW(DICT);

const RAW_PS_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'Can one 400 W driver carry 380 W of modules?', zh: '一台 400W 电源能带 380W 模组吗？', ar: 'هل يحمل مصدر 400 واط وحدات بقدرة 380 واط؟', es: '¿Una fuente de 400 W aguanta 380 W de módulos?', ru: 'Потянет ли блок 400 Вт модули на 380 Вт?', de: 'Trägt ein 400-W-Netzteil 380 W Module?', fr: 'Une alimentation 400 W porte-t-elle 380 W de modules ?', ja: '400W 電源で 380W のモジュールは持つ？', ko: '400W 전원으로 380W 모듈을 감당할 수 있나요?', pt: 'Posso usar um driver maior e ligar tudo nele' },
    a: { en: 'On the bench, yes. In a sealed box through a summer, no — that is 95% of nameplate, and the electrolytic will be the first casualty. At 65% the same driver carries 260 W, which is why the count usually surprises people upward.', zh: '台面上可以，密封箱里过夏天不行——那是铭牌的 95%，先坏的是电解电容。按 65% 算，同一台只带 260W，所以实际台数总比想象的多。', ar: 'على الطاولة نعم، وفي صندوق مغلق عبر الصيف لا — فهذا 95% من الاسمي والمكثف أول الضحايا. عند 65% يحمل نفس المصدر 260 واط، ولهذا يكون العدد أكبر من المتوقع.', es: 'En banco sí; en caja cerrada todo un verano no: es el 95% de la placa y el electrolítico será la primera baja. Al 65% esa misma fuente porta 260 W, por eso el número suele salir mayor de lo esperado.', ru: 'На столе — да. В закрытом коробе всё лето — нет: это 95% номинала, и первым сдастся электролит. При 65% тот же блок несёт 260 Вт — поэтому число всегда больше ожидаемого.', de: 'Auf dem Tisch ja, im geschlossenen Kasten über einen Sommer nein — das sind 95% des Nennwerts, und der Elektrolyt ist das erste Opfer. Bei 65% trägt dasselbe Netzteil 260 W, deshalb fällt die Zahl meist höher aus als erwartet.', fr: 'Sur l’établi oui, en caisson fermé tout un été non : c’est 95% de la plaque et l’électrolytique sera la première victime. À 65%, la même alimentation porte 260 W, d’où un compte souvent plus élevé que prévu.', ja: '台の上なら可能、密閉箱で夏を越すのは無理です。銘板の 95% で、最初に壊れるのは電解コンデンサです。65% なら同じ電源で 260W。だから台数は想像より多くなります。', ko: '작업대에서는 가능하지만 밀폐 박스로 여름을 나면 안 됩니다. 명판의 95%이고 전해 콘덴서가 먼저 죽습니다. 65%면 같은 전원이 260W를 감당하므로 대수가 예상보다 늘어납니다.', pt: 'Pode, se a distância não importar. Um driver grande significa trecho DC longo, mais queda e um único ponto de falha. Dois drivers menores normalmente custam o mesmo e dividem o risco.' },
  },
  {
    q: { en: 'Does a bigger driver fix voltage drop?', zh: '换更大的电源能解决压降吗？', ar: 'هل يحل مصدر أكبر مشكلة هبوط الجهد؟', es: '¿Una fuente mayor corrige la caída?', ru: 'Устранит ли больший блок падение?', de: 'Behebt ein größeres Netzteil den Abfall?', fr: 'Une alimentation plus grosse corrige-t-elle la chute ?', ja: '大きい電源にすれば電圧降下は直る？', ko: '더 큰 전원으로 강하가 해결되나요?', pt: 'O que fazer com a corrente de partida' },
    a: { en: 'No. Drop happens in the cable after the driver; a bigger driver only holds its terminals better under load. Cable section, 24 V, or feeding both ends is what moves the number.', zh: '不能。压降发生在电源后面的线里，更大的电源只是在负载下把端子电压撑得更稳。真正改数字的是线径、24V、或两端供电。', ar: 'لا. الهبوط يحدث في الكابل بعد المصدر، والمصدر الأكبر يثبّت طرفيه تحت الحمل فقط. الذي يغيّر الرقم هو مقطع الكابل أو 24 فولت أو التغذية من الطرفين.', es: 'No. La caída ocurre en el cable tras la fuente; una fuente mayor solo sostiene mejor sus bornes con carga. Lo que mueve la cifra es la sección, el 24 V o alimentar por ambos extremos.', ru: 'Нет. Падение происходит в кабеле после блока; больший блок лишь крепче держит напряжение на клеммах под нагрузкой. Цифру меняют сечение, 24 В или питание с двух концов.', de: 'Nein. Der Abfall entsteht im Kabel hinter dem Netzteil; ein größeres hält nur seine Klemmen unter Last stabiler. Die Zahl ändern Querschnitt, 24 V oder beidseitige Einspeisung.', fr: 'Non. La chute se produit dans le câble après l’alimentation ; une plus grosse tient seulement mieux ses bornes en charge. Ce qui change le chiffre, c’est la section, le 24 V ou l’alimentation par les deux bouts.', ja: 'いいえ。降下は電源より後ろのケーブルで起きます。大きい電源は負荷時に端子電圧を保つだけ。変わるのは断面積・24V・両端給電です。', ko: '아니요. 강하는 전원 뒤쪽 케이블에서 생깁니다. 큰 전원은 부하 시 단자 전압을 더 잘 유지할 뿐입니다. 숫자를 바꾸는 것은 단면적, 24V, 양단 급전입니다.', pt: 'Dimensione o disjuntor pela corrente de partida e o driver pela carga de regime. São duas contas diferentes, e trocar uma pela outra é como se queimam contatos.' },
  },
  {
    q: { en: 'Is it cheaper to use one big driver or several small ones?', zh: '一台大电源便宜还是几台小电源便宜？', ar: 'هل الأرخص مصدر كبير أم عدة مصادر صغيرة؟', es: '¿Sale mejor una fuente grande o varias pequeñas?', ru: 'Что дешевле — один большой блок или несколько малых?', de: 'Ist ein großes Netzteil günstiger oder mehrere kleine?', fr: 'Une grosse alimentation ou plusieurs petites ?', ja: '大きい 1 台と小さい複数、どちらが安い？', ko: '큰 전원 하나가 싸나요, 작은 것 여러 개가 싸나요?', pt: 'Driver selado precisa da mesma folga' },
    a: { en: 'Per watt, the mid sizes usually win; per installation, small drivers near the load save copper and make a failure local. Price the cable before deciding — on long faces the copper often costs more than the extra drivers.', zh: '按瓦单价，中等规格通常最划算；按整套安装，靠近负载的小电源省铜、故障也只影响局部。决定前先把线材报价算进去——长面上铜常常比多出来的电源更贵。', ar: 'لكل واط، الأحجام المتوسطة هي الأفضل عادةً؛ ولكل تركيب، المصادر الصغيرة قرب الحمل توفّر النحاس وتجعل العطل محلياً. سعّر الكابل قبل القرار — على الأوجه الطويلة يكون النحاس أغلى من المصادر الإضافية غالباً.', es: 'Por vatio suelen ganar los tamaños medios; por instalación, fuentes pequeñas cerca de la carga ahorran cobre y localizan el fallo. Cotice el cable antes de decidir: en caras largas el cobre suele costar más que las fuentes extra.', ru: 'В расчёте на ватт обычно выигрывают средние; в расчёте на монтаж малые блоки у нагрузки экономят медь и локализуют отказ. Считайте кабель до решения — на длинных плоскостях медь часто дороже лишних блоков.', de: 'Pro Watt gewinnen meist die mittleren Größen; pro Installation sparen kleine Netzteile nahe der Last Kupfer und halten einen Ausfall lokal. Kabel vorher kalkulieren — auf langen Flächen kostet Kupfer oft mehr als die zusätzlichen Netzteile.', fr: 'Au watt, les tailles moyennes gagnent ; à l’installation, de petites alimentations près de la charge économisent le cuivre et localisent la panne. Chiffrez le câble avant de décider : sur les grandes faces il coûte souvent plus que les alimentations en plus.', ja: 'ワット単価では中間容量が有利、設置全体では負荷の近くに小さい電源を置く方が銅線を節約し故障も局部化します。決める前にケーブルを試算してください。長い面では銅の方が高くつくことが多いです。', ko: '와트당으로는 중간 용량이 유리하고, 설치 전체로는 부하 근처의 작은 전원이 동을 아끼고 고장을 국소화합니다. 결정 전에 케이블 값을 계산하십시오. 긴 면에서는 동이 추가 전원보다 비싼 경우가 많습니다.', pt: 'Mais, não menos. Um invólucro selado só perde calor pela superfície, então 65% é o teto prático; em caixa metálica fechada no sol, fique abaixo disso.' },
  },
];
withTW(RAW_PS_FAQ);

/* Italian tool copy. */
const IT_PSU: Record<string, string> = {
  'tools.crumb': 'Strumenti',
  'ps.title': 'Calcolatore di dimensionamento dell’alimentatore per moduli LED',
  'ps.desc': 'Inserite watt per modulo, numero di moduli, taglia dell’alimentatore e tipo di installazione: ottenete il carico totale, la capacità utile per alimentatore, quante unità servono e quanto lavora ciascuna.',
  'ps.h1': 'Quanti alimentatori, e quanto lavorano',
  'ps.lead': 'Un alimentatore fatto lavorare alla targa dentro un cassone chiuso vive poco. Il derating qui sotto è quello che usa quasi tutti i produttori di insegne: 80% all’aria aperta, 65% dentro un involucro sigillato.',
  'ps.badgeLight': 'Leggero',
  'ps.badgeBalanced': 'Equilibrato',
  'ps.badgeTight': 'Al limite',
  'ps.msgLight': 'Ben sotto il tetto: un alimentatore più piccolo, o meno unità, costerebbe meno e scalderebbe meno a vuoto.',
  'ps.msgBalanced': 'Dentro la banda che quasi tutti gli installatori cercano: margine per lo spunto e per un pomeriggio caldo, senza far girare l’alimentatore a vuoto.',
  'ps.msgTight': 'Vicino al tetto che questo montaggio consente: la prima settimana calda lo mostrerà come sfarfallio o come alimentatore dalla vita breve.',
  'ps.note': 'Solo aritmetica a regime. All’avvio a freddo lo spunto può essere diverse volte la corrente di marcia: per questo l’alimentatore si dimensiona sul carico di marcia e l’interruttore no; le perdite di cavo e connettori si aggiungono al valore qui sopra.',
  'ps.cta': 'Mandate la lista dei carichi, ricevete il piano alimentatori',
  'ps.faqTitle': 'Tre cose che il conteggio nasconde',
  'ps.s1h': 'Perché 65% e non 100%',
  'ps.s1p': 'Ogni watt assorbito dal carico esce dall’alimentatore come calore oltre che come luce, e un cassone sigillato smaltisce quel calore solo dalla superficie. A carico di targa la temperatura interna supera il limite del condensatore, e l’elettrolitico è il primo pezzo a cedere. Il derating compra vita del condensatore, non margine di sicurezza.',
  'ps.s2h': 'Perché il conteggio non torna mai esatto',
  'ps.s2p': 'Gli alimentatori hanno taglie fisse e i carichi numeri dispari, quindi l’ultimo resta sempre in parte vuoto. Disponete gli alimentatori lungo la linea invece che in un angolo: tratte DC più corte significano meno caduta, e un alimentatore per zona significa che un guasto spegne una zona, non l’insegna.',
  'ps.watt': 'Watt per modulo',
  'ps.count': 'Moduli',
  'ps.driver': 'Taglia alimentatore (W)',
  'ps.enclosure': 'Montaggio',
  'ps.open': 'Aria aperta — 80%',
  'ps.sealed': 'Cassone sigillato — 65%',
  'ps.results': 'Risultato del dimensionamento',
  'ps.rLoad': 'Carico totale',
  'ps.rUsable': 'Capacità utile per alimentatore',
  'ps.rDrivers': 'Alimentatori necessari',
  'ps.rPerDriver': 'Carico per alimentatore',
  'ps.rUtil': 'Quota di capacità installata',
  'ps.rVerdict': 'Valutazione',
  'ps.related': 'Le regole dietro 80% e 65%: abbinare l’alimentatore',
};
withTW(IT_PSU);
for (const k of Object.keys(IT_PSU)) if (DICT[k]) DICT[k].it = IT_PSU[k];

/* Indonesian overlay. */
const ID_PSU: Record<string, string> = {
  'ps.title': 'Kalkulator ukuran catu daya untuk modul LED',
  'ps.desc': 'Masukkan watt per modul, jumlah modul, ukuran catu daya, dan cara pemasangannya: keluar beban total, kapasitas terpakai per catu daya, jumlah catu daya, dan seberapa berat masing-masing bekerja.',
  'ps.h1': 'Berapa catu daya, dan seberapa berat kerjanya',
  'ps.lead': 'Catu daya yang dijalankan pada daya nominalnya di dalam kotak tertutup berumur pendek. Derating di bawah ini yang paling banyak dipakai pembuat signage: 80% di udara terbuka, 65% di dalam wadah tertutup.',
  'ps.watt': 'Watt per modul',
  'ps.count': 'Modul',
  'ps.driver': 'Ukuran catu daya (W)',
  'ps.enclosure': 'Pemasangan',
  'ps.open': 'Udara terbuka — 80%',
  'ps.sealed': 'Kotak tertutup — 65%',
  'ps.results': 'Hasil perhitungan',
  'ps.rLoad': 'Beban total',
  'ps.rUsable': 'Terpakai per catu daya',
  'ps.rDrivers': 'Catu daya dibutuhkan',
  'ps.rPerDriver': 'Beban per catu daya',
  'ps.rUtil': 'Porsi kapasitas terpasang',
  'ps.rVerdict': 'Penilaian',
  'ps.badgeLight': 'Ringan',
  'ps.badgeBalanced': 'Seimbang',
  'ps.badgeTight': 'Ketat',
  'ps.msgLight': 'Jauh di bawah batas — catu daya lebih kecil, atau lebih sedikit, akan lebih murah dan lebih dingin saat menganggur.',
  'ps.msgBalanced': 'Di dalam rentang yang paling banyak dibidik pemasang: cukup ruang untuk arus masuk dan siang yang panas, tidak terlalu longgar hingga catu daya menganggur.',
  'ps.msgTight': 'Mendekati batas yang diizinkan pemasangan ini — pekan panas berikutnya akan terlihat sebagai kedip atau catu daya yang berumur pendek.',
  'ps.note': 'Hanya aritmetika kondisi tunak. Arus masuk saat start dingin bisa beberapa kali arus kerja, itulah sebabnya catu daya dihitung dari beban kerja tetapi pemutus tidak; rugi-rugi kabel dan konektor menambah angka di atas.',
  'ps.related': 'Aturan di balik 80% dan 65%: mencocokkan catu daya',
  'ps.cta': 'Kirim daftar beban, terima rencana catu daya',
  'ps.faqTitle': 'Tiga hal yang disembunyikan angka jumlah',
  'ps.s1h': 'Mengapa 65%, bukan 100%',
  'ps.s1p': 'Setiap watt yang ditarik beban keluar dari catu daya sebagai panas sekaligus cahaya, dan kotak tertutup hanya membuang panas itu lewat permukaannya. Pada beban nominal suhu dalam naik melewati batas kapasitor, dan elko adalah komponen pertama yang mati. Derating membeli umur kapasitor, bukan margin keamanan.',
  'ps.s2h': 'Mengapa jumlahnya tidak pernah pas',
  'ps.s2p': 'Catu daya tersedia dalam ukuran tetap dan beban datang dengan angka ganjil, jadi unit terakhir selalu terisi sebagian. Tempatkan catu daya di sepanjang jalur, bukan di satu sudut: jalur DC lebih pendek berarti jatuh tegangan lebih kecil, dan satu catu daya per zona berarti satu kegagalan hanya mematikan satu zona, bukan seluruh papan.',
};
withTW(ID_PSU);
for (const k of Object.keys(ID_PSU)) if (DICT[k]) DICT[k].id = ID_PSU[k];

export function ps(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}


/* Hindi tool copy — power-supply sizing. */
const HI_PS: Record<string, string> = {
  'tools.crumb': 'टूल',
  'ps.title': 'LED मॉड्यूल के लिए पावर सप्लाई साइज़िंग कैलकुलेटर',
  'ps.desc': 'प्रति मॉड्यूल वाट, मॉड्यूल संख्या, ड्राइवर का साइज़ और लगाने का तरीका डालें: कुल लोड, प्रति ड्राइवर उपयोगी क्षमता, कितने ड्राइवर और हर एक कितना काम करता है — सब मिलेगा।',
  'ps.h1': 'कितने ड्राइवर, और हर एक कितना झेलता है',
  'ps.lead': 'बंद बॉक्स में नेमप्लेट रेटिंग पर चलता ड्राइवर कम उम्र पाता है। नीचे दी डी-रेटिंग वही है जो ज़्यादातर साइन निर्माता इस्तेमाल करते हैं: खुली हवा में 80%, सीलबंद एनक्लोज़र के अंदर 65%।',
  'ps.watt': 'प्रति मॉड्यूल वाट',
  'ps.count': 'मॉड्यूल',
  'ps.driver': 'ड्राइवर का साइज़ (W)',
  'ps.enclosure': 'लगाने का तरीका',
  'ps.open': 'खुली हवा — 80%',
  'ps.sealed': 'सीलबंद बॉक्स — 65%',
  'ps.results': 'साइज़िंग का नतीजा',
  'ps.rLoad': 'कुल लोड',
  'ps.rUsable': 'प्रति ड्राइवर उपयोगी',
  'ps.rDrivers': 'ज़रूरी ड्राइवर',
  'ps.rPerDriver': 'प्रति ड्राइवर लोड',
  'ps.rUtil': 'लगी क्षमता का हिस्सा',
  'ps.rVerdict': 'फ़ैसला',
  'ps.badgeLight': 'हल्का',
  'ps.badgeBalanced': 'संतुलित',
  'ps.badgeTight': 'कसा',
  'ps.msgLight': 'सीमा से काफ़ी नीचे — छोटा ड्राइवर, या कम ड्राइवर, सस्ता पड़ेगा और ठंडा रहेगा।',
  'ps.msgBalanced': 'उस दायरे के भीतर जो ज़्यादातर इंस्टॉलर चाहते हैं: इनरश और गर्म दोपहर के लिए हेडरूम है, पर इतना नहीं कि ड्राइवर खाली बैठे।',
  'ps.msgTight': 'इस माउंटिंग की जो सीमा है उसके बहुत पास — अगला गर्म हफ़्ता इसे झिलमिलाहट या कम उम्र वाले ड्राइवर के रूप में दिखाएगा।',
  'ps.note': 'सिर्फ़ स्टेडी-स्टेट गणित। ठंडे स्टार्ट पर इनरश चलते करंट का कई गुना हो सकता है, इसीलिए ड्राइवर चलते लोड पर तय होता है और ब्रेकर नहीं; केबल व कनेक्टर की हानि ऊपर के आंकड़े के ऊपर जुड़ती है।',
  'ps.related': '80% और 65% के पीछे के नियम: पावर सप्लाई का मिलान',
  'ps.cta': 'लोड लिस्ट भेजें, ड्राइवर प्लान लें',
  'ps.faqTitle': 'तीन बातें जो संख्या छिपा देती है',
  'ps.s1h': '100% क्यों नहीं, 65% क्यों',
  'ps.s1p': 'लोड जो भी वाट खींचता है, उसका कुछ हिस्सा ड्राइवर से रोशनी और कुछ गर्मी बनकर निकलता है, और सीलबंद बॉक्स यह गर्मी सिर्फ़ अपनी सतह से निकाल पाता है। नेमप्लेट लोड पर अंदर का तापमान कैपेसिटर की रेटिंग से ऊपर चला जाता है, और सबसे पहले इलेक्ट्रोलिटिक ही मरता है। डी-रेटिंग सुरक्षा का मार्जिन नहीं, कैपेसिटर की उम्र खरीद रही है।',
  'ps.s2h': 'संख्या कभी सटीक क्यों नहीं होती',
  'ps.s2p': 'ड्राइवर तय साइज़ में आते हैं और लोड अजीब संख्याओं में, इसलिए आख़िरी ड्राइवर हमेशा कुछ खाली रहता है। ड्राइवर एक कोने में नहीं, रन के साथ-साथ रखें: छोटे DC रन में कम गिरावट होती है, और हर ज़ोन का अपना ड्राइवर हो तो एक खराबी एक ज़ोन ले जाती है, पूरा साइन नहीं।'
};
for (const key of Object.keys(HI_PS)) DICT[key].hi = HI_PS[key];
RAW_PS_FAQ[0].q.hi = 'क्या एक 400 W ड्राइवर 380 W के मॉड्यूल चला सकता है?';
RAW_PS_FAQ[0].a.hi = 'बेंच पर हाँ। सीलबंद बॉक्स में पूरी गर्मी भर नहीं — वह नेमप्लेट का 95% है, और सबसे पहले इलेक्ट्रोलिटिक जाएगा। 65% पर वही ड्राइवर 260 W उठाता है, इसीलिए संख्या लोगों को आमतौर पर ऊपर की ओर चौंकाती है।';
RAW_PS_FAQ[1].q.hi = 'क्या बड़ा ड्राइवर वोल्टेज ड्रॉप ठीक कर देता है?';
RAW_PS_FAQ[1].a.hi = 'नहीं। गिरावट ड्राइवर के बाद केबल में होती है; बड़ा ड्राइवर सिर्फ़ लोड में अपने टर्मिनल बेहतर संभालता है। संख्या केबल का क्रॉस-सेक्शन, 24 V, या दोनों सिरों से फ़ीड करना बदलता है।';
RAW_PS_FAQ[2].q.hi = 'एक बड़ा ड्राइवर सस्ता है या कई छोटे?';
RAW_PS_FAQ[2].a.hi = 'प्रति वाट आमतौर पर बीच के साइज़ जीतते हैं; प्रति इंस्टॉलेशन, लोड के पास रखे छोटे ड्राइवर तांबा बचाते हैं और खराबी को स्थानीय रखते हैं। फ़ैसला करने से पहले केबल का दाम देखें — लंबे फेस पर तांबा अक्सर अतिरिक्त ड्राइवर से महंगा पड़ता है।';

/* HE_PSU */
const HE_PS: Record<string, string> = {
  "ps.title": "מחשבון בחירת ספק כוח למודולי LED",
  "ps.desc": "הזינו וואט למודול, מספר מודולים, גודל ספק ואופן ההתקנה: קבלו את העומס הכולל, את הקיבולת השמישה לספק, את מספר הספקים ואת מידת העמסה של כל אחד.",
  "ps.h1": "כמה ספקים, ועד כמה הם עובדים",
  "ps.lead": "ספק שפועל בהספק הנקוב בתוך תיבה סגורה חי חיים קצרים. הדירוג המופחת שלמטה הוא מה שרוב יצרני השלטים מיישמים: 80% באוויר פתוח, 65% בתוך מארז אטום.",
  "ps.watt": "וואט למודול",
  "ps.count": "מודולים",
  "ps.driver": "גודל ספק (W)",
  "ps.enclosure": "אופן התקנה",
  "ps.open": "אוויר פתוח — 80%",
  "ps.sealed": "תיבה אטומה — 65%",
  "ps.results": "תוצאת התכנון",
  "ps.rLoad": "עומס כולל",
  "ps.rUsable": "שמיש לספק",
  "ps.rDrivers": "ספקים דרושים",
  "ps.rPerDriver": "עומס לספק",
  "ps.rUtil": "ניצול מהקיבולת המותקנת",
  "ps.rVerdict": "מסקנה",
  "ps.badgeLight": "קל",
  "ps.badgeBalanced": "מאוזן",
  "ps.badgeTight": "צמוד",
  "ps.msgLight": "הרבה מתחת לתקרה — ספק קטן יותר, או פחות ספקים, היה עולה פחות ועובד קר יותר.",
  "ps.msgBalanced": "בתוך הטווח שרוב המתקינים מכוונים אליו: די מרווח לזרם הפתעה ולשעות חמות, אבל לא עד כדי כך שהספק סתם מתבטל.",
  "ps.msgTight": "קרוב לתקרה שההתקנה הזאת מתירה — השבוע החם הבא יראה את זה כהבהוב או כספק קצר חיים.",
  "ps.note": "חשבון במצב יציב בלבד. זרם הפתעה בהתנעה קרה יכול להיות פי כמה מהזרם השוטף, ולכן הספק נבחר לפי עומס שוטף והמפסק לא; הפסדי כבל ומחברים מתווספים לנתון שלמעלה.",
  "ps.related": "הכללים שמאחורי 80% ו־65%: התאמת ספק כוח",
  "ps.cta": "שלחו את רשימת העומסים, תקבלו תכנון ספקים",
  "ps.faqTitle": "שלושה דברים שהמספר מסתיר",
  "ps.s1h": "למה 65% ולא 100%",
  "ps.s1p": "כל וואט שהעומס צורך יוצא מהספק גם כחום וגם כאור, ותיבה אטומה מוציאה את החום הזה רק דרך שטחה. בעומס נקוב הטמפרטורה הפנימית עולה מעל דירוג הקבל, והאלקטרוליטי הוא הראשון שנכנע. ההפחתה קונה חיי קבל, לא מרווח בטיחות.",
  "ps.s2h": "למה המספר אף פעם לא מדויק",
  "ps.s2p": "ספקים מגיעים בגדלים קבועים והעומסים במספרים לא עגולים, ולכן הספק האחרון תמיד ריק חלקית. פזרו את הספקים לאורך הקו ולא בפינה אחת: קווי DC קצרים יותר פירושם פחות נפילה, וספק לכל אזור פירושו שתקלה מפילה אזור ולא את השלט כולו.",
  "ps.f1a": "על שולחן העבודה כן. בתיבה אטומה לאורך קיץ לא — זה 95% מההספק הנקוב, והאלקטרוליטי יהיה הנפגע הראשון. ב־65% אותו ספק נושא 260W, ולכן המספר בדרך כלל מפתיע אנשים כלפי מעלה.",
  "ps.f2a": "לא. הנפילה קורית בכבל שאחרי הספק; ספק גדול יותר רק מחזיק טוב יותר את ההדקים תחת עומס. חתך הכבל, 24V או הזנה משני הקצוות הם מה שמזיז את המספר.",
  "ps.f3a": "לוואט, הגדלים הבינוניים בדרך כלל מנצחים; להתקנה, ספקים קטנים ליד העומס חוסכים נחושת והופכים תקלה למקומית. תמחרו את הכבל לפני ההחלטה — בשטחים ארוכים הנחושת עולה לרוב יותר מהספקים הנוספים.",
  "q": "האם ספק אחד של 400W יכול לשאת 380W של מודולים?",
  "a": "בבדיקה על שולחן, כן. בתיבה אטומה לאורך קיץ, לא — זה 95% מההספק הנקוב, והאלקטרוליטי יהיה הנפגע הראשון. ב־65% אותו ספק נושא 260W, ולכן המספר בדרך כלל מפתיע כלפי מעלה.",
};
Object.keys(HE_PS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_PS[k]; });
RAW_PS_FAQ[0].q.he = "האם ספק אחד של 400W יכול לשאת 380W של מודולים?";
RAW_PS_FAQ[0].a.he = "בבדיקה על שולחן, כן. בתיבה אטומה לאורך קיץ, לא — זה 95% מההספק הנקוב, והאלקטרוליטי יהיה הנפגע הראשון. ב־65% אותו ספק נושא 260W, ולכן המספר בדרך כלל מפתיע כלפי מעלה.";
RAW_PS_FAQ[1].q.he = "האם ספק גדול יותר פותר נפילת מתח?";
RAW_PS_FAQ[1].a.he = "לא. הנפילה קורית בכבל שאחרי הספק; ספק גדול יותר רק מחזיק טוב יותר את ההדקים תחת עומס. חתך הכבל, 24V או הזנה משני הקצוות הם מה שמזיז את המספר.";
RAW_PS_FAQ[2].q.he = "מה זול יותר — ספק גדול אחד או כמה קטנים?";
RAW_PS_FAQ[2].a.he = "לוואט, הגדלים הבינוניים בדרך כלל מנצחים; להתקנה, ספקים קטנים ליד העומס חוסכים נחושת והופכים תקלה למקומית. תמחרו את הכבל לפני ההחלטה — בשטחים ארוכים הנחושת עולה לרוב יותר מהספקים הנוספים.";

export const PS_FAQ = cleanDictList(RAW_PS_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];
const ID_PS_FAQ: { q: string; a: string }[] = [
  { q: 'Satu catu daya 400 W bisa membawa modul 380 W?', a: 'Di bangku uji bisa. Di kotak tertutup sepanjang musim panas tidak: itu 95% dari nominal, dan elko akan jadi korban pertama. Pada 65% catu daya yang sama membawa 260 W, dan itulah sebabnya hasil hitungan biasanya mengejutkan ke arah lebih banyak.' },
  { q: 'Catu daya lebih besar menyelesaikan jatuh tegangan?', a: 'Tidak. Jatuh tegangan terjadi di kabel setelah catu daya; catu daya lebih besar hanya menjaga terminalnya sendiri lebih baik di bawah beban. Penampang kabel, 24 V, atau catu daya yang masuk dari dua ujung yang mengubah angkanya.' },
  { q: 'Sebaiknya satu catu daya besar atau beberapa yang kecil?', a: 'Dari sisi watt, ukuran menengah biasanya menang; dari sisi pemasangan, catu daya kecil dekat beban menghemat tembaga dan membuat kegagalan bersifat lokal. Minta kabel dihitung dulu sebelum memutuskan: pada muka yang panjang, tembaga sering lebih mahal daripada tambahan catu daya.' },
];
withTW(PS_FAQ);
ID_PS_FAQ.forEach((f, i) => {
  if (PS_FAQ[i]) { PS_FAQ[i].q.id = f.q; PS_FAQ[i].a.id = f.a; }
});

const VI_PS_FAQ: { q: string; a: string }[] = [
  { q: 'Một nguồn 400 W gánh được 380 W mô-đun không?', a: 'Trên bàn thử thì được. Trong hộp kín suốt mùa hè thì không — đó là 95% định mức, và tụ điện phân sẽ hỏng trước. Ở mức 65%, cùng chiếc nguồn đó chỉ gánh 260 W, nên số nguồn thường nhiều hơn người ta tưởng.' },
  { q: 'Nguồn lớn hơn có xử lý được sụt áp không?', a: 'Không. Sụt áp xảy ra trên dây sau nguồn; nguồn lớn hơn chỉ giữ đầu cực của nó tốt hơn khi tải. Tiết diện dây, mức 24 V hoặc cấp nguồn hai đầu mới là thứ đổi con số.' },
  { q: 'Nên một nguồn lớn hay nhiều nguồn nhỏ?', a: 'Về watt, cỡ trung thường thắng; về lắp đặt, nguồn nhỏ đặt gần tải tiết kiệm đồng và làm hỏng hóc cục bộ. Hãy để dây được tính trước khi quyết: ở mặt dài, đồng thường đắt hơn mấy chiếc nguồn thêm.' },
];
withTW(VI_PS_FAQ);
VI_PS_FAQ.forEach((f, i) => {
  if (PS_FAQ[i]) { PS_FAQ[i].q.vi = f.q; PS_FAQ[i].a.vi = f.a; }
});

const IT_PS_FAQ: { q: string; a: string }[] = [
  { q: 'Un solo alimentatore da 400 W può portare 380 W di moduli?', a: 'Sul banco sì. In un cassone sigillato per tutta un’estate no: è il 95% della targa, e l’elettrolitico sarà la prima vittima. Al 65% lo stesso alimentatore porta 260 W, ed è per questo che il conteggio di solito sorprende verso l’alto.' },
  { q: 'Un alimentatore più grande risolve la caduta di tensione?', a: 'No. La caduta avviene nel cavo dopo l’alimentatore; un alimentatore più grande tiene solo meglio i propri morsetti sotto carico. È la sezione del cavo, i 24 V o l’alimentazione ai due capi a spostare il numero.' },
  { q: 'Conviene un solo alimentatore grande o diversi piccoli?', a: 'Per watt vincono di solito le taglie intermedie; per installazione, alimentatori piccoli vicino al carico risparmiano rame e rendono il guasto locale. Fate quotare il cavo prima di decidere: sulle facce lunghe il rame costa spesso più degli alimentatori in più.' },
];
withTW(IT_PS_FAQ);
IT_PS_FAQ.forEach((f, i) => {
  if (PS_FAQ[i]) { PS_FAQ[i].q.it = f.q; PS_FAQ[i].a.it = f.a; }
});

const TH_PSU: Record<string, string> = {
  'tools.crumb': 'เครื่องมือ',
  'ps.title': 'เครื่องคำนวณขนาดดราฟเวอร์สำหรับโมดูล LED',
  'ps.desc': 'ใส่กำลังต่อโมดูล จำนวนโมดูล ขนาดดราฟเวอร์ และวิธีติดตั้ง แล้วได้โหลดรวม ความจุที่ใช้ได้ต่อตัว จำนวนตัวที่ต้องใช้ และแต่ละตัวทำงานหนักแค่ไหน',
  'ps.h1': 'ต้องใช้ดราฟเวอร์กี่ตัว และแต่ละตัวทำงานหนักแค่ไหน',
  'ps.lead': 'ดราฟเวอร์ที่วิ่งเต็มพิกัดในกล่องปิดอายุสั้น การลดกำลังด้านล่างคือแนวทางที่ร้านป้ายส่วนใหญ่ใช้: 80 % ในที่โล่ง 65 % ในกล่องปิดสนิท',
  'ps.watt': 'วัตต์ต่อโมดูล',
  'ps.count': 'จำนวนโมดูล',
  'ps.driver': 'ขนาดดราฟเวอร์ (W)',
  'ps.enclosure': 'วิธีติดตั้ง',
  'ps.open': 'ที่โล่ง — 80 %',
  'ps.sealed': 'กล่องปิด — 65 %',
  'ps.results': 'ผลการเลือกขนาด',
  'ps.rLoad': 'โหลดรวม',
  'ps.rUsable': 'ใช้ได้ต่อตัว',
  'ps.rDrivers': 'จำนวนตัวที่ต้องใช้',
  'ps.rPerDriver': 'โหลดต่อตัว',
  'ps.rUtil': 'สัดส่วนของกำลังที่ติดตั้ง',
  'ps.rVerdict': 'สรุป',
  'ps.badgeLight': 'เบาไป',
  'ps.badgeBalanced': 'พอดี',
  'ps.badgeTight': 'ตึง',
  'ps.msgLight': 'ต่ำกว่าเพดานมาก — ดราฟเวอร์เล็กกว่านี้ หรือจำนวนน้อยกว่านี้ จะถูกกว่าและเย็นกว่า',
  'ps.msgBalanced': 'อยู่ในช่วงที่ช่างติดตั้งส่วนใหญ่ต้องการ: เหลือพอสำหรับกระแสพุ่งตอนเปิดและบ่ายที่ร้อน แต่ไม่มากจนดราฟเวอร์วิ่งเปล่า',
  'ps.msgTight': 'ใกล้เพดานที่การติดตั้งแบบนี้รับได้ — สัปดาห์ที่ร้อนจัดถัดไปจะเห็นเป็นอาการกะพริบหรือดราฟเวอร์อายุสั้น',
  'ps.note': 'คำนวณเฉพาะสภาวะคงตัว กระแสพุ่งตอนเปิดเย็นอาจเป็นหลายเท่าของกระแสใช้งาน ดราฟเวอร์จึงเลือกตามโหลดใช้งาน แต่เลือกเบรกเกอร์ตามกระแสใช้งานไม่ได้ การสูญเสียในสายและหัวต่อบวกเพิ่มจากตัวเลขข้างบน',
  'ps.related': 'กฎเบื้องหลัง 80 % และ 65 %: จับคู่ดราฟเวอร์กับโหลด',
  'ps.cta': 'ส่งรายการโหลดมา รับแผนดราฟเวอร์',
  'ps.faqTitle': 'สามเรื่องที่จำนวนตัวปิดไว้',
  'ps.s1h': 'ทำไม 65 % ไม่ใช่ 100 %',
  'ps.s1p': 'ทุกวัตต์ที่โหลดดึงออกไป นอกจากแสงแล้วยังออกมาเป็นความร้อน และกล่องปิดระบายความร้อนนั้นได้ทางผิวภายนอกเท่านั้น ที่พิกัดเต็ม อุณหภูมิภายในจะสูงเกินพิกัดของตัวเก็บประจุ และตัวเก็บประจุอิเล็กโทรไลต์คือชิ้นแรกที่พัง การลดกำลังจึงซื้ออายุตัวเก็บประจุ ไม่ได้ซื้อความปลอดภัย',
  'ps.s2h': 'ทำไมจำนวนตัวไม่เคยลงตัว',
  'ps.s2p': 'ดราฟเวอร์มีขนาดตายตัว ส่วนโหลดเป็นเลขไม่กลม ตัวสุดท้ายจึงเต็มไม่สุดเสมอ วางดราฟเวอร์กระจายตามแนวสายแทนที่จะกองไว้มุมเดียว: ช่วง DC สั้นลงแรงดันตกก็น้อยลง และหนึ่งโซนหนึ่งดราฟเวอร์หมายถึงเสียตัวหนึ่งดับแค่โซนนั้น ไม่ดับทั้งป้าย',
};
withTW(TH_PSU);
for (const k of Object.keys(TH_PSU)) if (DICT[k]) DICT[k].th = TH_PSU[k];

const TH_PS_FAQ: { q: string; a: string }[] = [
  { q: 'ดราฟเวอร์ 400 W ตัวเดียวรับโมดูล 380 W ได้ไหม', a: 'บนแท่นทดสอบได้ ในกล่องปิดตลอดหน้าร้อนไม่ได้ นั่นคือ 95 % ของพิกัด และตัวเก็บประจุจะเป็นเหยื่อรายแรก ที่ 65 % ดราฟเวอร์ตัวเดิมรับได้ 260 W นี่คือเหตุผลที่ผลคำนวณมักออกมามากกว่าที่คาด' },
  { q: 'ดราฟเวอร์ใหญ่ขึ้นช่วยแก้แรงดันตกไหม', a: 'ไม่ช่วย แรงดันตกเกิดที่สายหลังจากดราฟเวอร์ ดราฟเวอร์ใหญ่ขึ้นเพียงรักษาขั้วของตัวเองได้ดีขึ้นตอนมีโหลด สิ่งที่เปลี่ยนตัวเลขคือขนาดสาย การใช้ 24 V หรือการป้อนไฟสองด้าน' },
  { q: 'ควรใช้ดราฟเวอร์ใหญ่ตัวเดียวหรือหลายตัวเล็ก', a: 'ด้านวัตต์ ขนาดกลางมักชนะ ด้านติดตั้ง ดราฟเวอร์เล็กที่อยู่ใกล้โหลดประหยัดทองแดงและทำให้ความเสียหายจำกัดอยู่จุดเดียว ให้คำนวณสายก่อนตัดสินใจ: บนหน้าป้ายที่ยาว ทองแดงมักแพงกว่าดราฟเวอร์ที่เพิ่มขึ้น' },
];
withTW(TH_PS_FAQ);
TH_PS_FAQ.forEach((f, i) => {
  if (PS_FAQ[i]) { PS_FAQ[i].q.th = f.q; PS_FAQ[i].a.th = f.a; }
});


/* Turkish tool copy. */
const TR_PSU: Record<string, string> = {
  'tools.crumb': 'Araçlar',
  'ps.title': 'LED modülleri için güç kaynağı seçme hesaplayıcısı',
  'ps.desc': 'Modül başına vat, modül sayısı, sürücü gücü ve montaj biçimini girin: toplam yükü, sürücü başına kullanılabilir kapasiteyi, gereken sürücü sayısını ve her birinin ne kadar zorlandığını görün.',
  'ps.h1': 'Kaç sürücü, ve ne kadar zorlanıyorlar',
  'ps.lead': 'Kapalı bir kutuda etiket değerinde çalışan sürücü kısa ömürlüdür. Aşağıdaki derating, tabela üreticilerinin çoğunun kullandığı orandır: açık havada %80, sızdırmaz kutu içinde %65.',
  'ps.watt': 'Modül başına vat',
  'ps.count': 'Modül sayısı',
  'ps.driver': 'Sürücü gücü (W)',
  'ps.enclosure': 'Montaj',
  'ps.open': 'Açık hava — %80',
  'ps.sealed': 'Sızdırmaz kutu — %65',
  'ps.results': 'Seçim sonucu',
  'ps.rLoad': 'Toplam yük',
  'ps.rUsable': 'Sürücü başına kullanılabilir',
  'ps.rDrivers': 'Gereken sürücü',
  'ps.rPerDriver': 'Sürücü başına yük',
  'ps.rUtil': 'Kurulu kapasitenin kullanımı',
  'ps.rVerdict': 'Değerlendirme',
  'ps.badgeLight': 'Hafif',
  'ps.badgeBalanced': 'Dengeli',
  'ps.badgeTight': 'Sıkı',
  'ps.msgLight': 'Tavanın çok altında — daha küçük bir sürücü ya da daha az sayı daha ucuza gelir ve boşta daha serin kalır.',
  'ps.msgBalanced': 'Kurucuların çoğunun hedeflediği bantta: kalkış akımına ve sıcak bir öğleden sonraya yetecek pay var, sürücüyü boşta bırakmayacak kadar.',
  'ps.msgTight': 'Bu montajın izin verdiği tavanın hemen yanında — gelecek sıcak hafta bunu titreşim ya da kısa ömürlü sürücü olarak gösterecek.',
  'ps.note': 'Yalnızca kararlı hâl hesabı. Soğuk kalkıştaki kalkış akımı çalışma akımının birkaç katı olabilir; sürücü çalışma yüküne göre seçilir ama sigorta öyle seçilmez. Kablo ve konnektör kayıpları yukarıdaki sayının üstüne eklenir.',
  'ps.related': '%80 ve %65’in arkasındaki kurallar: sürücüyü yüke eşleştirmek',
  'ps.cta': 'Yük listesini gönderin, sürücü planını alın',
  'ps.faqTitle': 'Sayının gizlediği üç şey',
  'ps.s1h': 'Neden %100 değil %65',
  'ps.s1p': 'Yükün çektiği her vat sürücüden ışık kadar ısı olarak da çıkar ve sızdırmaz kutu bu ısıyı yalnızca yüzeyinden atar. Etiket yükünde iç sıcaklık kondansatörün anma değerini aşar ve ilk ölen parça elektrolitiktir. Derating güvenlik payı değil kondansatör ömrü satın alır.',
  'ps.s2h': 'Sayı neden hiç tam çıkmaz',
  'ps.s2p': 'Sürücüler sabit güçlerde, yükler küsuratlı sayılarda gelir; son sürücü her zaman kısmen boş kalır. Sürücüleri bir köşeye yığmak yerine hat boyunca yerleştirin: kısa DC hatları daha az düşüm demektir ve bölge başına bir sürücü, bir arızanın tabelayı değil bir bölgeyi karartması demektir.',
};
withTW(TR_PSU);
for (const k of Object.keys(TR_PSU)) if (DICT[k]) DICT[k].tr = TR_PSU[k];

const TR_PS_FAQ: { q: string; a: string }[] = [
  { q: '400 W bir sürücü 380 W modül taşıyabilir mi', a: 'Tezgahta evet. Sızdırmaz bir kutuda yaz boyunca hayır: bu etiketin %95’idir ve ilk kurban elektrolitik olur. %65’te aynı sürücü 260 W taşır; sayının insanları genelde yukarı doğru şaşırtmasının nedeni budur.' },
  { q: 'Daha büyük sürücü gerilim düşümünü düzeltir mi', a: 'Hayır. Düşüm sürücüden sonra kabloda olur; daha büyük sürücü yalnızca yük altında klemenslerini daha iyi tutar. Sayıyı değiştiren şey kesit, 24 V ya da iki uçtan beslemedir.' },
  { q: 'Tek büyük sürücü mü, birkaç küçük sürücü mü daha ucuz', a: 'Vat başına genelde orta güçler kazanır; montaj bütününde yüke yakın küçük sürücüler bakırı korur ve arızayı yerelleştirir. Karar vermeden önce kabloyu fiyatlandırın: uzun yüzlerde bakır, fazladan sürücülerden pahalıya gelir.' },
];
withTW(TR_PS_FAQ);
TR_PS_FAQ.forEach((f, i) => {
  if (PS_FAQ[i]) { PS_FAQ[i].q.tr = f.q; PS_FAQ[i].a.tr = f.a; }
});

/* Malay tool copy — power supply sizing. */
const MS_PS: Record<string, string> = {
  'ps.h1': 'Berapa pemacu, dan sejauh mana ia bekerja',
  'ps.lead': 'Pemacu yang dijalankan pada kadar papan namanya dalam kotak tertutup hidup singkat. Penurunan kadar di bawah ialah yang digunakan kebanyakan pembuat papan tanda: 80% di udara terbuka, 65% di dalam selongsong tertutup.',
  'ps.note': 'Aritmetik keadaan mantap sahaja. Arus masuk semasa mula sejuk boleh beberapa kali arus berjalan, sebab itu pemacu disaizkan pada beban berjalan tetapi pemutus litar tidak; kehilangan kabel dan penyambung ditambah di atas angka itu.',
  'ps.faqTitle': 'Tiga perkara yang disembunyikan oleh bilangan',
  'ps.s1h': 'Mengapa 65% dan bukan 100%',
  'ps.s1p': 'Setiap watt yang ditarik beban meninggalkan pemacu sebagai haba dan juga cahaya, dan kotak tertutup hanya membuang haba itu melalui permukaannya. Pada beban papan nama suhu dalaman memanjat melepasi kadar kapasitor, dan elektrolitik ialah bahagian pertama yang mati. Penurunan kadar itu membeli hayat kapasitor, bukan margin keselamatan.',
  'ps.s2h': 'Mengapa bilangannya tidak pernah tepat',
  'ps.s2p': 'Pemacu datang dalam saiz tetap dan beban datang dalam angka ganjil, jadi pemacu terakhir selalu sebahagiannya kosong. Letakkan pemacu di sepanjang larian dan bukan di satu penjuru: larian DC lebih pendek bermakna kejatuhan kurang, dan satu pemacu setiap zon bermakna kegagalan mengambil satu zon, bukan seluruh papan tanda.',
  'tools.crumb': 'Alat',
  'ps.title': 'Kalkulator saiz bekalan kuasa untuk modul LED',
  'ps.desc': 'Masukkan watt setiap modul, bilangan modul, saiz pemacu dan cara pemasangannya: dapatkan jumlah beban, kapasiti boleh guna setiap pemacu, bilangan pemacu dan betapa keras setiap satu bekerja.',
  'ps.watt': 'Watt setiap modul',
  'ps.count': 'Modul',
  'ps.driver': 'Saiz pemacu (W)',
  'ps.enclosure': 'Pemasangan',
  'ps.open': 'Terbuka — 80%',
  'ps.sealed': 'Kotak tertutup — 65%',
  'ps.results': 'Keputusan saiz',
  'ps.rLoad': 'Jumlah beban',
  'ps.rUsable': 'Boleh guna setiap pemacu',
  'ps.rDrivers': 'Pemacu diperlukan',
  'ps.rPerDriver': 'Beban setiap pemacu',
  'ps.rUtil': 'Bahagian kapasiti terpasang',
  'ps.rVerdict': 'Penilaian',
  'ps.badgeLight': 'Ringan',
  'ps.badgeBalanced': 'Seimbang',
  'ps.badgeTight': 'Ketat',
  'ps.msgLight': 'Jauh di bawah siling — pemacu lebih kecil, atau lebih sedikit, akan lebih murah dan lebih sejuk semasa melahu.',
  'ps.msgBalanced': 'Dalam julat yang paling banyak disasarkan pemasang: ruang cukup untuk arus masuk dan petang panas, tidak terlalu banyak sehingga pemacu melahu.',
  'ps.msgTight': 'Hampir siling yang dibenarkan pemasangan ini — minggu panas seterusnya akan menunjukkannya sebagai kelip atau pemacu yang pendek umur.',
  'ps.related': 'Peraturan di sebalik 80% dan 65%: memadankan bekalan kuasa',
  'ps.cta': 'Hantar senarai beban, terima pelan pemacu',
};
for (const key of Object.keys(MS_PS)) { const row = DICT[key]; if (row) row.ms = MS_PS[key]; }
PS_FAQ[0].q.ms = 'Bolehkah satu pemacu 400 W membawa 380 W modul?';
PS_FAQ[0].a.ms = 'Di bangku, boleh. Dalam kotak tertutup sepanjang musim panas, tidak — itu 95% papan nama, dan elektrolitik akan menjadi korban pertama. Pada 65% pemacu yang sama membawa 260 W, sebab itu bilangannya biasanya mengejutkan orang.';
PS_FAQ[1].q.ms = 'Adakah pemacu lebih besar membaiki kejatuhan voltan?';
PS_FAQ[1].a.ms = 'Tidak. Kejatuhan berlaku dalam kabel selepas pemacu; pemacu lebih besar hanya memegang terminalnya lebih baik di bawah beban. Keratan kabel, 24 V, atau menyuap kedua-dua hujung itulah yang menggerakkan angka itu.';
PS_FAQ[2].q.ms = 'Adakah lebih murah guna satu pemacu besar atau beberapa yang kecil?';
PS_FAQ[2].a.ms = 'Bagi setiap watt, saiz pertengahan biasanya menang; bagi setiap pemasangan, pemacu kecil berhampiran beban menjimatkan kuprum dan menjadikan kegagalan setempat. Harga kabel dahulu sebelum memutuskan — pada muka panjang kuprum sering lebih mahal daripada pemacu tambahan.';
DICT['ps.related'].ms = 'Peraturan di sebalik 80% dan 65%: memadankan bekalan kuasa';
DICT['ps.cta'].ms = 'Hantar senarai beban, terima rancangan pemacu';
DICT['ps.title'].ms = 'Kalkulator saiz bekalan kuasa untuk modul LED';
DICT['ps.desc'].ms = 'Masukkan watt per modul, bilangan modul, saiz pemacu dan cara ia dipasang: dapatkan jumlah beban, kapasiti boleh guna setiap pemacu, bilangan pemacu dan sejauh mana setiap satu bekerja.';

/* Dutch (Nederlands) — power supply sizing tool. */
const NL_PS: Record<string, string> = {
  'ps.title': 'Calculator voor voedingen bij LED-modules',
  'ps.desc': 'Vul watt per module, aantal modules, voeding en montage in: u krijgt de totale last, de bruikbare capaciteit per voeding, het aantal voedingen en hoe zwaar elk werkt.',
  'ps.h1': 'Hoeveel voedingen, en hoe zwaar ze werken',
  'ps.lead': 'Een voeding die op zijn naamplaatwaarde in een gesloten kast draait, leeft kort. De derating hieronder is de gangbare in de reclamebranche: 80 % in open lucht, 65 % in een gesloten behuizing.',
  'ps.watt': 'Watt per module',
  'ps.count': 'Modules',
  'ps.driver': 'Voeding (W)',
  'ps.enclosure': 'Montage',
  'ps.open': 'Open lucht — 80 %',
  'ps.sealed': 'Gesloten kast — 65 %',
  'ps.results': 'Dimensioneringsresultaat',
  'ps.rLoad': 'Totale last',
  'ps.rUsable': 'Bruikbaar per voeding',
  'ps.rDrivers': 'Benodigde voedingen',
  'ps.rPerDriver': 'Last per voeding',
  'ps.rUtil': 'Aandeel van de geïnstalleerde capaciteit',
  'ps.rVerdict': 'Oordeel',
  'ps.badgeLight': 'Ruim',
  'ps.badgeBalanced': 'In balans',
  'ps.badgeTight': 'Krap',
  'ps.msgLight': 'Ruim onder het plafond — een kleinere voeding, of minder ervan, kost minder en blijft koeler.',
  'ps.msgBalanced': 'Binnen de band die de meeste monteurs nastreven: genoeg ruimte voor inschakelstroom en een hete middag, niet zoveel dat de voeding staat te niksen.',
  'ps.msgTight': 'Dicht bij het plafond dat deze montage toestaat — de volgende warme week laat het zien als flikkering of een kortlevende voeding.',
  'ps.note': 'Alleen stationaire rekenkunde. Inschakelstroom bij een koude start kan een veelvoud van de bedrijfsstroom zijn; daarom wordt de voeding op bedrijfslast gekozen en de automaat niet. Verliezen in kabel en connectoren komen bovenop dit getal.',
  'ps.related': 'De regels achter 80 % en 65 %: een voeding matchen',
  'ps.cta': 'Stuur de lastlijst, krijg het voedingsplan',
  'ps.faqTitle': 'Drie dingen die de telling verbergt',
  'ps.s1h': 'Waarom 65 % en niet 100 %',
  'ps.s1p': 'Elke watt die de last opneemt, verlaat de voeding als licht én als warmte, en een gesloten kast voert die warmte alleen via het oppervlak af. Op naamplaatlast loopt de interne temperatuur boven de condensatorspec, en de elco is het eerste onderdeel dat sterft. De derating koopt elco-leven, geen veiligheidsmarge.',
  'ps.s2h': 'Waarom de telling nooit exact is',
  'ps.s2p': 'Voedingen komen in vaste maten en lasten in oneven getallen, dus de laatste voeding blijft altijd deels leeg. Plaats voedingen langs de lijn in plaats van in één hoek: kortere DC-lijnen betekenen minder val, en één voeding per zone betekent dat een storing een zone treft, niet de hele reclame.',
  'ps.f1q': 'Kan één voeding van 400 W 380 W aan modules dragen?',
  'ps.f1a': 'Op de werkbank wel. In een gesloten kast, een hele zomer, niet — dat is 95 % van de naamplaat en de elco is het eerste slachtoffer. Bij 65 % draagt dezelfde voeding 260 W, en daarom valt het aantal meestal hoger uit dan verwacht.',
  'ps.f2q': 'Lost een grotere voeding de spanningsval op?',
  'ps.f2a': 'Nee. De val zit in de kabel, niet in de voeding: meer vermogen verandert de weerstand van het koper niet. Kies een dikkere doorsnede of ga naar 24 V.',
  'ps.f3q': 'Is één grote voeding goedkoper dan meerdere kleine?',
  'ps.f3a': 'Per watt meestal wel, maar u betaalt met één storingspunt en langere DC-lijnen. Bij grote vlakken is de som van kabelverlies en stilstand vaak duurder dan het verschil in aanschaf.',
};
for (const key of Object.keys(NL_PS)) {
  const row = DICT[key];
  if (row) row.nl = NL_PS[key];
}
PS_FAQ[0].q.nl = NL_PS['ps.f1q'];
PS_FAQ[0].a.nl = NL_PS['ps.f1a'];
PS_FAQ[1].q.nl = NL_PS['ps.f2q'];
PS_FAQ[1].a.nl = NL_PS['ps.f2a'];
PS_FAQ[2].q.nl = NL_PS['ps.f3q'];
PS_FAQ[2].a.nl = NL_PS['ps.f3a'];

/* PL_WAVE */
const PL_PS: Record<string, string> = {
  'tools.crumb': 'Narzędzia',
  'ps.title': 'Kalkulator doboru zasilacza do modułów LED',
  'ps.desc': 'Podaj moc na moduł, liczbę modułów, moc zasilacza i sposób montażu: dostajesz obciążenie całkowite, użyteczną moc jednego zasilacza, liczbę sztuk i stopień obciążenia każdego.',
  'ps.h1': 'Ile zasilaczy i jak mocno pracują',
  'ps.lead': 'Zasilacz pracujący na tabliczce znamionowej w zamkniętej skrzynce żyje krótko. Poniższe zmniejszenie obciążenia to praktyka większości producentów szyldów: 80 % na otwartej przestrzeni, 65 % w zamkniętej obudowie.',
  'ps.watt': 'Moc na moduł (W)',
  'ps.count': 'Liczba modułów',
  'ps.driver': 'Moc zasilacza (W)',
  'ps.enclosure': 'Montaż',
  'ps.open': 'Otwarta przestrzeń — 80 %',
  'ps.sealed': 'Zamknięta skrzynka — 65 %',
  'ps.results': 'Wynik doboru',
  'ps.rLoad': 'Obciążenie całkowite',
  'ps.rUsable': 'Użyteczne na zasilacz',
  'ps.rDrivers': 'Potrzebne zasilacze',
  'ps.rPerDriver': 'Obciążenie na zasilacz',
  'ps.rUtil': 'Wykorzystanie zainstalowanej mocy',
  'ps.rVerdict': 'Ocena',
  'ps.badgeLight': 'Lekko',
  'ps.badgeBalanced': 'W równowadze',
  'ps.badgeTight': 'Ciasno',
  'ps.msgLight': 'Znacznie poniżej sufitu — mniejszy zasilacz albo mniej sztuk kosztowałoby mniej i grzało się słabiej.',
  'ps.msgBalanced': 'W przedziale, do którego dąży większość instalatorów: dość zapasu na prąd załączenia i gorące popołudnie, ale nie tyle, by zasilacz chodził na jałowo.',
  'ps.msgTight': 'Blisko sufitu, jaki dopuszcza ten montaż — pierwszy upalny tydzień pokaże to migotaniem albo krótkim życiem zasilacza.',
  'ps.note': 'Tylko rachunek stanu ustalonego. Prąd załączenia na zimno bywa kilkakrotnie wyższy od roboczego, dlatego zasilacz dobiera się na prąd pracy, a bezpiecznika nie; straty na kablu i złączach dochodzą do powyższej liczby.',
  'ps.related': 'Skąd biorą się 80 % i 65 %: dopasowanie zasilacza',
  'ps.cta': 'Wyślij listę obciążeń, dostaniesz plan zasilaczy',
  'ps.faqTitle': 'Trzy rzeczy, które ukrywa liczba sztuk',
  'ps.s1h': 'Dlaczego 65 %, a nie 100 %',
  'ps.s1p': 'Każdy wat pobrany przez obciążenie wychodzi z zasilacza jako ciepło obok światła, a zamknięta skrzynka odprowadza je tylko powierzchnią. Przy mocy nominalnej temperatura w środku przekracza klasę kondensatora, a elektrolit umiera pierwszy. Zmniejszenie obciążenia kupuje życie kondensatora, nie margines bezpieczeństwa.',
  'ps.s2h': 'Dlaczego liczba nigdy nie jest dokładna',
  'ps.s2p': 'Zasilacze mają stałe moce, a obciążenia wychodzą w dziwnych liczbach, więc ostatni zasilacz zawsze jest częściowo pusty. Rozstaw zasilacze wzdłuż linii, a nie w jednym kącie: krótsze odcinki DC to mniejszy spadek, a jeden zasilacz na strefę oznacza, że awaria gasi strefę, a nie cały szyld.',
  'ps.f1q': 'Czy jeden zasilacz 400 W uciągnie 380 W modułów?',
  'ps.f1a': 'Na stole tak. W zamkniętej skrzynce przez całe lato nie — to 95 % tabliczki, a pierwszy padnie elektrolit. Przy 65 % ten sam zasilacz niesie 260 W i dlatego liczba sztuk zwykle wychodzi wyższa, niż się wydaje.',
  'ps.f2q': 'Czy większy zasilacz naprawia spadek napięcia?',
  'ps.f2a': 'Nie. Spadek bierze się z prądu i przekroju kabla, nie z mocy zasilacza. Większy zasilacz daje zapas mocy, ale na końcu linii napięcie nadal spada tyle samo.',
  'ps.f3q': 'Taniej jest jeden duży zasilacz czy kilka małych?',
  'ps.f3a': 'Mechanicznie zwykle taniej wychodzi kilka mniejszych: krótsze odcinki DC, mniejszy spadek i awaria gasi jedną strefę, a nie cały szyld. Jeden duży wygrywa tylko przy bardzo ciasnej skrzynce i krótkich przewodach.',
};
for (const key of Object.keys(PL_PS)) {
  const row = DICT[key];
  if (row) row.pl = PL_PS[key];
}
PS_FAQ[0].q.pl = PL_PS['ps.f1q'];
PS_FAQ[0].a.pl = PL_PS['ps.f1a'];
PS_FAQ[1].q.pl = PL_PS['ps.f2q'];
PS_FAQ[1].a.pl = PL_PS['ps.f2a'];
PS_FAQ[2].q.pl = PL_PS['ps.f3q'];
PS_FAQ[2].a.pl = PL_PS['ps.f3a'];

/* CS_WAVE */
((DICT['ps.title'] ?? {}) as Record<string, string>).cs = 'Kalkulačka dimenzování zdroje pro LED moduly';
((DICT['ps.desc'] ?? {}) as Record<string, string>).cs = 'Zadejte watty na modul, počet modulů, velikost zdroje a způsob montáže: dostanete celkovou zátěž, použitelnou kapacitu zdroje, počet zdrojů a jak tvrdě každý pracuje.';
((DICT['ps.h1'] ?? {}) as Record<string, string>).cs = 'Kolik zdrojů a jak tvrdě pracují';
((DICT['ps.lead'] ?? {}) as Record<string, string>).cs = 'Zdroj provozovaný na jmenovitém výkonu v uzavřené skříni žije krátce. Snížení níže používá většina výrobců reklamy: 80 % ve volném prostoru, 65 % v uzavřené skříni.';
((DICT['ps.watt'] ?? {}) as Record<string, string>).cs = 'Watty na modul';
((DICT['ps.count'] ?? {}) as Record<string, string>).cs = 'Moduly';
((DICT['ps.driver'] ?? {}) as Record<string, string>).cs = 'Velikost zdroje (W)';
((DICT['ps.enclosure'] ?? {}) as Record<string, string>).cs = 'Montáž';
((DICT['ps.open'] ?? {}) as Record<string, string>).cs = 'Volně — 80 %';
((DICT['ps.sealed'] ?? {}) as Record<string, string>).cs = 'Uzavřená skříň — 65 %';
((DICT['ps.results'] ?? {}) as Record<string, string>).cs = 'Výsledek dimenzování';
((DICT['ps.rLoad'] ?? {}) as Record<string, string>).cs = 'Celková zátěž';
((DICT['ps.rUsable'] ?? {}) as Record<string, string>).cs = 'Použitelné na zdroj';
((DICT['ps.rDrivers'] ?? {}) as Record<string, string>).cs = 'Potřeba zdrojů';
((DICT['ps.rPerDriver'] ?? {}) as Record<string, string>).cs = 'Zátěž na zdroj';
((DICT['ps.rUtil'] ?? {}) as Record<string, string>).cs = 'Vytížení instalovaného výkonu';
((DICT['ps.rVerdict'] ?? {}) as Record<string, string>).cs = 'Hodnocení';
((DICT['ps.badgeLight'] ?? {}) as Record<string, string>).cs = 'Lehké';
((DICT['ps.badgeBalanced'] ?? {}) as Record<string, string>).cs = 'Vyvážené';
((DICT['ps.badgeTight'] ?? {}) as Record<string, string>).cs = 'Těsné';
((DICT['ps.msgLight'] ?? {}) as Record<string, string>).cs = 'Hluboko pod stropem — menší zdroj, nebo jich méně, by vyšel levněji a běžel chladněji.';
((DICT['ps.msgBalanced'] ?? {}) as Record<string, string>).cs = 'V pásmu, o které většina montážníků usiluje: dost rezervy na náběhový proud i horké odpoledne, ale ne tolik, aby zdroj zahálel.';
((DICT['ps.msgTight'] ?? {}) as Record<string, string>).cs = 'Blízko stropu, který tato montáž dovoluje — první horký týden se to projeví blikáním nebo krátkou životností zdroje.';
((DICT['ps.note'] ?? {}) as Record<string, string>).cs = 'Jen ustálený stav. Náběhový proud při studeném startu bývá několikanásobek provozního, proto se zdroj dimenzuje podle provozní zátěže, ale jistič ne; ztráty v kabelu a konektorech jdou nad to.';
((DICT['ps.related'] ?? {}) as Record<string, string>).cs = 'Pravidla za 80 % a 65 %: jak sladit napájecí zdroj';
((DICT['ps.cta'] ?? {}) as Record<string, string>).cs = 'Pošlete seznam zátěží, vrátíme plán zdrojů';
((DICT['ps.faqTitle'] ?? {}) as Record<string, string>).cs = 'Tři věci, které počet skrývá';
((DICT['ps.s1h'] ?? {}) as Record<string, string>).cs = 'Proč 65 %, a ne 100 %';
((DICT['ps.s1p'] ?? {}) as Record<string, string>).cs = 'Každý watt, který zátěž odebere, opouští zdroj jako teplo i jako světlo, a uzavřená skříň to teplo odvede jen svým povrchem. Při jmenovité zátěži vnitřní teplota přeleze kategorii kondenzátoru a elektrolyt odejde první. Snížení kupuje životnost kondenzátoru, ne bezpečnostní rezervu.';
((DICT['ps.s2h'] ?? {}) as Record<string, string>).cs = 'Proč počet nikdy nevyjde přesně';
((DICT['ps.s2p'] ?? {}) as Record<string, string>).cs = 'Zdroje se dělají v pevných velikostech a zátěže vycházejí v lichých číslech, takže poslední zdroj je vždycky zčásti prázdný. Rozmístěte zdroje podél vedení, ne do jednoho rohu: kratší DC trasy znamenají menší úbytek a jeden zdroj na zónu znamená, že porucha vyřadí zónu, ne celou reklamu.';
PS_FAQ[0].q.cs = 'Uživí jeden 400W zdroj 380 W modulů?';
PS_FAQ[0].a.cs = 'Na stole ano. V uzavřené skříni přes léto ne — to je 95 % jmenovitého výkonu a elektrolyt to odnese první. Při 65 % tentýž zdroj unese 260 W, a proto ten počet lidi obvykle překvapí směrem nahoru.';
PS_FAQ[1].q.cs = 'Vyřeší větší zdroj úbytek napětí?';
PS_FAQ[1].a.cs = 'Ne. Úbytek vzniká v kabelu za zdrojem; větší zdroj jen lépe drží své svorky pod zátěží. Číslem pohne průřez kabelu, 24 V, nebo napájení z obou stran.';
PS_FAQ[2].q.cs = 'Je levnější jeden velký zdroj, nebo několik malých?';
PS_FAQ[2].a.cs = 'Na watt obvykle vítězí střední velikosti; na instalaci malé zdroje blízko zátěže šetří měď a poruchu drží lokálně. Před rozhodnutím si naceníte kabel — na dlouhých čelech měď často stojí víc než zdroje navíc.';
/* CS_SAFE */

/* RO_WAVE_PS */
((DICT['tools.crumb'] ?? {}) as Record<string, string>).ro = "Instrumente";
((DICT['ps.title'] ?? {}) as Record<string, string>).ro = "Calculator pentru dimensionarea sursei modulelor LED";
((DICT['ps.desc'] ?? {}) as Record<string, string>).ro = "Introdu wații pe modul, numărul de module, mărimea sursei și modul de montaj: primești sarcina totală, capacitatea utilizabilă pe sursă, numărul de surse și cât de încărcată lucrează fiecare.";
((DICT['ps.h1'] ?? {}) as Record<string, string>).ro = "Câte surse și cât de încărcate lucrează";
((DICT['ps.lead'] ?? {}) as Record<string, string>).ro = "O sursă condusă la valoarea de pe plăcuță într-o casetă închisă trăiește puțin. Deratingul de mai jos este cel folosit de majoritatea atelierelor: 80 % în aer liber, 65 % într-o carcasă etanșă.";
((DICT['ps.watt'] ?? {}) as Record<string, string>).ro = "Wați pe modul";
((DICT['ps.count'] ?? {}) as Record<string, string>).ro = "Module";
((DICT['ps.driver'] ?? {}) as Record<string, string>).ro = "Mărimea sursei (W)";
((DICT['ps.enclosure'] ?? {}) as Record<string, string>).ro = "Montaj";
((DICT['ps.open'] ?? {}) as Record<string, string>).ro = "Aer liber — 80 %";
((DICT['ps.sealed'] ?? {}) as Record<string, string>).ro = "Casetă închisă — 65 %";
((DICT['ps.results'] ?? {}) as Record<string, string>).ro = "Rezultatul dimensionării";
((DICT['ps.rLoad'] ?? {}) as Record<string, string>).ro = "Sarcina totală";
((DICT['ps.rUsable'] ?? {}) as Record<string, string>).ro = "Utilizabil pe sursă";
((DICT['ps.rDrivers'] ?? {}) as Record<string, string>).ro = "Surse necesare";
((DICT['ps.rPerDriver'] ?? {}) as Record<string, string>).ro = "Sarcină pe sursă";
((DICT['ps.rUtil'] ?? {}) as Record<string, string>).ro = "Pondere din capacitatea instalată";
((DICT['ps.rVerdict'] ?? {}) as Record<string, string>).ro = "Verdict";
((DICT['ps.badgeLight'] ?? {}) as Record<string, string>).ro = "Lejer";
((DICT['ps.badgeBalanced'] ?? {}) as Record<string, string>).ro = "Echilibrat";
((DICT['ps.badgeTight'] ?? {}) as Record<string, string>).ro = "Strâns";
((DICT['ps.msgLight'] ?? {}) as Record<string, string>).ro = "Bine sub plafon — o sursă mai mică, sau mai puține, ar costa mai puțin și ar sta mai rece.";
((DICT['ps.msgBalanced'] ?? {}) as Record<string, string>).ro = "În banda pe care o urmăresc majoritatea montatorilor: suficientă rezervă pentru curentul de pornire și o după-amiază caldă, fără ca sursa să stea degeaba.";
((DICT['ps.msgTight'] ?? {}) as Record<string, string>).ro = "Aproape de plafonul pe care îl admite acest montaj — următoarea săptămână caldă o va arăta ca pâlpâire sau ca o sursă cu viață scurtă.";
((DICT['ps.note'] ?? {}) as Record<string, string>).ro = "Doar calcul de regim staționar. Curentul de pornire la rece poate fi de câteva ori curentul de lucru, de aceea sursa se dimensionează pe sarcina de lucru, dar întrerupătorul nu; pierderile pe cablu și conectori se adaugă peste cifra de mai sus.";
((DICT['ps.related'] ?? {}) as Record<string, string>).ro = "Regulile din spatele lui 80 % și 65 %: cum se potrivește o sursă";
((DICT['ps.cta'] ?? {}) as Record<string, string>).ro = "Trimite lista de sarcini, primești planul de surse";
((DICT['ps.faqTitle'] ?? {}) as Record<string, string>).ro = "Trei lucruri pe care numărul le ascunde";
((DICT['ps.s1h'] ?? {}) as Record<string, string>).ro = "De ce 65 % și nu 100 %";
((DICT['ps.s1p'] ?? {}) as Record<string, string>).ro = "Fiecare watt tras de sarcină iese din sursă ca lumină și ca căldură, iar o casetă etanșă evacuează căldura doar prin suprafață. La sarcina de pe plăcuță, temperatura internă trece peste valoarea condensatoarelor, iar electroliticul este prima piesă care cedează. Deratingul cumpără viața condensatorului, nu marjă de siguranță.";
((DICT['ps.s2h'] ?? {}) as Record<string, string>).ro = "De ce numărul nu iese niciodată exact";
((DICT['ps.s2p'] ?? {}) as Record<string, string>).ro = "Sursele vin în mărimi fixe, iar sarcinile în numere impare, așa că ultima sursă rămâne mereu parțial goală. Așază sursele de-a lungul traseului, nu într-un colț: traseele DC mai scurte înseamnă cădere mai mică, iar o sursă pe zonă înseamnă că o defecțiune scoate o zonă, nu toată reclama.";
PS_FAQ[0].q.ro = "Poate o sursă de 400 W să ducă 380 W de module?";
PS_FAQ[0].a.ro = "Pe banc, da. Într-o casetă închisă, peste o vară, nu — înseamnă 95 % din plăcuță, iar electroliticul va fi prima victimă. La 65 % aceeași sursă duce 260 W, de aceea numărul îi surprinde de obicei pe oameni în sus.";
PS_FAQ[1].q.ro = "Rezolvă o sursă mai mare căderea de tensiune?";
PS_FAQ[1].a.ro = "Nu. Căderea apare în cablu, după sursă; o sursă mai mare doar își ține mai bine bornele sub sarcină. Secțiunea cablului, 24 V sau alimentarea la ambele capete mișcă cifra.";
PS_FAQ[2].q.ro = "Este mai ieftin o sursă mare sau mai multe mici?";
PS_FAQ[2].a.ro = "Pe watt, mărimile de mijloc câștigă de obicei; pe instalație, sursele mici lângă sarcină economisesc cupru și fac defecțiunea locală. Prețuiește cablul înainte de a decide — pe fețele lungi cuprul costă adesea mai mult decât sursele în plus.";

/* EL_PSU */
const EL_PS: Record<string, string> = {
  "ps.title": "Υπολογιστής διαστασιολόγησης τροφοδοτικού για μοντούλ LED",
  "ps.desc": "Δώστε βατ ανά μοντούλ, αριθμό μοντούλ, μέγεθος τροφοδοτικού και τρόπο στήριξης: πάρτε συνολικό φορτίο, ωφέλιμη ισχύ ανά τροφοδοτικό, αριθμό τροφοδοτικών και πόσο σκληρά δουλεύει το καθένα.",
  "ps.h1": "Πόσα τροφοδοτικά, και πόσο σκληρά δουλεύουν",
  "ps.lead": "Τροφοδοτικό που τρέχει στην ονομαστική του πινακίδας μέσα σε κλειστό κουτί έχει σύντομη ζωή. Η απομείωση παρακάτω είναι αυτή που χρησιμοποιούν οι περισσότεροι κατασκευαστές πινακίδων: 80% σε ανοιχτό αέρα, 65% μέσα σε σφραγισμένο περίβλημα.",
  "ps.watt": "Βατ ανά μοντούλ",
  "ps.count": "Μοντούλ",
  "ps.driver": "Μέγεθος τροφοδοτικού (W)",
  "ps.enclosure": "Στήριξη",
  "ps.open": "Ανοιχτός αέρας — 80%",
  "ps.sealed": "Σφραγισμένο κουτί — 65%",
  "ps.results": "Αποτέλεσμα διαστασιολόγησης",
  "ps.rLoad": "Συνολικό φορτίο",
  "ps.rUsable": "Ωφέλιμη ισχύς ανά τροφοδοτικό",
  "ps.rDrivers": "Τροφοδοτικά που χρειάζονται",
  "ps.rPerDriver": "Φορτίο ανά τροφοδοτικό",
  "ps.rUtil": "Ποσοστό της εγκατεστημένης ισχύος",
  "ps.rVerdict": "Ετυμηγορία",
  "ps.badgeLight": "Ελαφρύ",
  "ps.badgeBalanced": "Ισορροπημένο",
  "ps.badgeTight": "Στενό",
  "ps.msgLight": "Καλά κάτω από την οροφή — μικρότερο τροφοδοτικό, ή λιγότερα, θα κόστιζε λιγότερο και θα δούλευε πιο δροσερό.",
  "ps.msgBalanced": "Μέσα στο εύρος που στοχεύουν οι περισσότεροι εγκαταστάτες: αρκετό περιθώριο για ρεύμα εκκίνησης και για ένα καυτό απόγευμα, όχι τόσο ώστε το τροφοδοτικό να μένει αργό.",
  "ps.msgTight": "Κοντά στην οροφή που επιτρέπει αυτή η στήριξη — η επόμενη καυτή εβδομάδα θα το δείξει ως τρεμόπαιγμα ή ως τροφοδοτικό με σύντομη ζωή.",
  "ps.note": "Μόνο αριθμητική μόνιμης κατάστασης. Το ρεύμα εκκίνησης σε κρύα εκκίνηση μπορεί να είναι πολλαπλάσιο του ρεύματος λειτουργίας, γι’ αυτό το τροφοδοτικό διαστασιολογείται με το ρεύμα λειτουργίας αλλά ο διακόπτης όχι· απώλειες καλωδίου και επαφών έρχονται επιπλέον.",
  "ps.related": "Οι κανόνες πίσω από το 80% και το 65%: ταίριασμα τροφοδοτικού",
  "ps.cta": "Στείλτε τη λίστα φορτίων, πάρτε σχέδιο τροφοδοτικών",
  "ps.faqTitle": "Τρία πράγματα που κρύβει ο αριθμός",
  "ps.s1h": "Γιατί 65% και όχι 100%",
  "ps.s1p": "Κάθε βατ που τραβά το φορτίο φεύγει από το τροφοδοτικό ως θερμότητα μαζί με το φως, και ένα σφραγισμένο κουτί αποβάλλει αυτή τη θερμότητα μόνο από την επιφάνειά του. Στην ονομαστική φορτίο η εσωτερική θερμοκρασία ανεβαίνει πάνω από την κλάση των πυκνωτών, και ο ηλεκτρολυτικός είναι το πρώτο εξάρτημα που πεθαίνει. Η απομείωση αγοράζει ζωή πυκνωτών, όχι περιθώριο ασφαλείας.",
  "ps.s2h": "Γιατί ο αριθμός δεν βγαίνει ποτέ ακριβής",
  "ps.s2p": "Τα τροφοδοτικά έρχονται σε σταθερά μεγέθη και τα φορτία σε μονούς αριθμούς, άρα το τελευταίο τροφοδοτικό μένει πάντα εν μέρει άδειο. Τοποθετήστε τα κατά μήκος της γραμμής και όχι σε μία γωνία: μικρότερες διαδρομές DC σημαίνουν λιγότερη πτώση, και ένα τροφοδοτικό ανά ζώνη σημαίνει ότι μια βλάβη παίρνει ζώνη, όχι την πινακίδα.",
  "ps.f1a": "Στον πάγκο, ναι. Σε σφραγισμένο κουτί μέσα στο καλοκαίρι, όχι — αυτό είναι 95% της πινακίδας, και ο ηλεκτρολυτικός θα είναι το πρώτο θύμα. Στο 65% το ίδιο τροφοδοτικό σηκώνει 260 W, γι’ αυτό ο αριθμός συνήθως εκπλήσσει προς τα πάνω.",
  "ps.f2a": "Όχι. Η πτώση γίνεται στο καλώδιο μετά το τροφοδοτικό· ένα μεγαλύτερο τροφοδοτικό κρατά απλώς καλύτερα τους ακροδέκτες του υπό φορτίο. Διατομή, 24 V ή τροφοδοσία από τα δύο άκρα κινούν το νούμερο.",
  "ps.f3a": "Ανά βατ κερδίζουν συνήθως τα μεσαία μεγέθη· ανά εγκατάσταση, μικρά τροφοδοτικά κοντά στο φορτίο γλιτώνουν χαλκό και κάνουν τη βλάβη τοπική. Κοστολογήστε το καλώδιο πριν αποφασίσετε — στις μακριές επιφάνειες ο χαλκός κοστίζει συχνά περισσότερο από τα επιπλέον τροφοδοτικά.",
};
Object.keys(EL_PS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_PS[k]; });

/* tools.crumb for the power-supply page: other tool pages read it from vdrop.ts, this one from here */
{
  const crumb = (DICT['tools.crumb'] ?? {}) as Record<string, string>;
  crumb.he = 'מחשבונים';
  crumb.el = 'Εργαλεία';
  crumb.nl = 'Gereedschap';
  crumb.cs = 'Nástroje';
  crumb.id = 'Alat';
  DICT['tools.crumb'] = crumb as Record<Lang, string>;
}

/* EL_FAQ_PS_FAQ */
PS_FAQ[0].q.el = "Μπορεί ένα τροφοδοτικό 400 W να σηκώσει 380 W μοντούλ;";
PS_FAQ[0].a.el = "Στον πάγκο, ναι. Σε σφραγισμένο κουτί μέσα στο καλοκαίρι, όχι — αυτό είναι 95% της πινακίδας και ο ηλεκτρολυτικός θα είναι το πρώτο θύμα. Στο 65% το ίδιο τροφοδοτικό σηκώνει 260 W, γι’ αυτό ο αριθμός συνήθως εκπλήσσει προς τα πάνω.";
PS_FAQ[1].q.el = "Ένα μεγαλύτερο τροφοδοτικό διορθώνει την πτώση τάσης;";
PS_FAQ[1].a.el = "Όχι. Η πτώση γίνεται στο καλώδιο μετά το τροφοδοτικό· ένα μεγαλύτερο κρατά απλώς καλύτερα τους ακροδέκτες υπό φορτίο. Διατομή, 24 V ή τροφοδοσία από τα δύο άκρα κινούν το νούμερο.";
PS_FAQ[2].q.el = "Είναι φθηνότερο ένα μεγάλο ή πολλά μικρά;";
PS_FAQ[2].a.el = "Ανά βατ κερδίζουν συνήθως τα μεσαία μεγέθη· ανά εγκατάσταση, μικρά τροφοδοτικά κοντά στο φορτίο γλιτώνουν χαλκό και κάνουν τη βλάβη τοπική. Κοστολογήστε το καλώδιο πριν αποφασίσετε.";
