import { withTW } from './tw';
import type { Lang } from './routes';
import { cleanDictList } from './fill';

/** Copy for the cable-size calculator (/tools/cable-size/). */

const DICT: Record<string, Record<Lang, string>> = {
  'tools.t4name': { en: 'Cable size from an allowed drop', zh: '按允许压降反算线径', ar: 'مقطع الكابل من هبوط مسموح', es: 'Sección según la caída admitida', ru: 'Сечение по допустимому падению', de: 'Querschnitt aus zulässigem Abfall', fr: 'Section selon la chute admise', ja: '許容降下から断面積を逆算', ko: '허용 강하로 단면적 역산', pt: 'Seção de cabo a partir de uma queda admitida', vi: 'Tiết diện dây theo mức sụt cho phép' , id: 'Ukuran kabel dari penurunan tegangan yang diizinkan', ms: 'Saiz kabel dari susutan dibenarkan' },
  'tools.t4desc': { en: 'Voltage, length, current and allowed drop in; the smallest standard section that holds it out.', zh: '输入电压、长度、电流与允许压降，得出扛得住的最小标准截面。', ar: 'أدخل الجهد والطول والتيار والهبوط المسموح لتحصل على أصغر مقطع قياسي يكفي.', es: 'Tensión, longitud, corriente y caída admitida; sale la menor sección estándar que aguanta.', ru: 'Напряжение, длина, ток и допустимое падение на входе — минимальное стандартное сечение на выходе.', de: 'Spannung, Länge, Strom und zulässiger Abfall rein — kleinster genormter Querschnitt raus.', fr: 'Tension, longueur, courant et chute admise ; en sortie la plus petite section normalisée qui tient.', ja: '電圧・長さ・電流・許容降下から、耐える最小の標準断面積。', ko: '전압, 길이, 전류, 허용 강하를 넣으면 견디는 최소 표준 단면적이 나옵니다.', pt: 'Tensão, comprimento, corrente e queda admitida entram; sai a menor seção padrão que segura o limite.', vi: 'Nhập điện áp, chiều dài, dòng và mức sụt cho phép; ra tiết diện chuẩn nhỏ nhất chịu được.' },

  'cs.title': { en: 'Cable size calculator — smallest section for a 12 V or 24 V run', zh: '线径计算器——12V／24V 线路的最小截面', ar: 'حاسبة مقطع الكابل — أصغر مقطع لخط 12 أو 24 فولت', es: 'Calculadora de sección: la menor para una línea de 12 o 24 V', ru: 'Калькулятор сечения: минимум для линии 12 или 24 В', de: 'Querschnittsrechner: Minimum für eine 12- oder 24-V-Leitung', fr: 'Calculateur de section : la plus petite pour une ligne 12 ou 24 V', ja: '断面積計算：12V／24V 配線の最小値', ko: '단면적 계산기: 12V·24V 배선의 최소값', pt: 'Calculadora de seção de cabo — a menor bitola para um trecho de 12 V ou 24 V', vi: 'Máy tính tiết diện dây — mức nhỏ nhất cho tuyến 12 V hoặc 24 V' },
  'cs.desc': { en: 'Enter supply voltage, one-way length, load current and the drop you allow. Get the minimum copper section, the next standard size, and the drop that size really gives.', zh: '输入电源电压、单程长度、负载电流与允许压降，得出最小铜截面、上一档标准线径，以及那一档实际的压降。', ar: 'أدخل جهد المصدر والطول في اتجاه واحد وتيار الحمل والهبوط المسموح، لتحصل على أصغر مقطع نحاسي والمقاس القياسي التالي والهبوط الفعلي عنده.', es: 'Introduzca tensión, longitud de ida, corriente y la caída admitida: obtiene la sección mínima, la siguiente normalizada y su caída real.', ru: 'Введите напряжение, длину в одну сторону, ток и допустимое падение: получите минимум сечения, следующий стандарт и реальное падение на нём.', de: 'Spannung, einfache Länge, Strom und zulässigen Abfall eingeben: Sie erhalten Mindestquerschnitt, nächste Normgröße und deren echten Abfall.', fr: 'Saisissez tension, longueur simple, courant et chute admise : vous obtenez la section minimale, la taille normalisée suivante et sa chute réelle.', ja: '電源電圧・片道長・負荷電流・許容降下を入れると、最小断面積・次の標準サイズ・その実降下が出ます。', ko: '전원 전압, 편도 길이, 부하 전류, 허용 강하를 넣으면 최소 단면적, 다음 표준 규격, 그때의 실제 강하가 나옵니다.', pt: 'Informe tensão de alimentação, comprimento de ida, corrente de carga e a queda que você admite. Você recebe a seção mínima de cobre, a próxima bitola padrão e a queda que essa bitola realmente dá.', vi: 'Nhập điện áp nguồn, chiều dài một chiều, dòng tải và mức sụt bạn cho phép. Ra tiết diện đồng nhỏ nhất, cỡ chuẩn kế tiếp và mức sụt thật của cỡ đó.' },
  'cs.h1': { en: 'The smallest cable that keeps the far end honest', zh: '让末端不失真的最小线径', ar: 'أصغر كابل يُبقي الطرف البعيد صادقاً', es: 'El cable más pequeño que mantiene honesto el extremo', ru: 'Наименьший кабель, при котором дальний конец честен', de: 'Das kleinste Kabel, bei dem das Ende ehrlich bleibt', fr: 'Le plus petit câble qui garde l’extrémité honnête', ja: '末端を正直に保つ最小のケーブル', ko: '끝단을 정직하게 지키는 최소 케이블', pt: 'O menor cabo que mantém o fim honesto', vi: 'Sợi dây nhỏ nhất mà vẫn giữ đầu xa trung thực' },
  'cs.lead': { en: 'Decide the drop you can live with first — 5% is the working limit on constant-voltage runs — then let the arithmetic name the section. It will almost never land on a size you can buy, so the tool rounds up.', zh: '先定你能接受的压降——恒压走线的工作限值是 5%——再让算式给出截面。算出来的几乎永远不是能买到的规格，所以工具直接向上取一档。', ar: 'حدّد أولاً الهبوط المقبول — والحد العملي في الخطوط ثابتة الجهد 5٪ — ثم دع الحساب يسمّي المقطع. الناتج لن يقع غالباً على مقاس متوفر، فالأداة ترفعه إلى الأعلى.', es: 'Decida primero la caída admisible —el 5% es el límite en tensión constante— y deje que la cuenta nombre la sección. Casi nunca cae en una medida comercial, así que la herramienta redondea hacia arriba.', ru: 'Сначала решите, какое падение приемлемо — 5% это рабочий предел для линий постоянного напряжения, — затем пусть расчёт назовёт сечение. Он почти никогда не попадает в продаваемый размер, поэтому инструмент округляет вверх.', de: 'Erst den tragbaren Abfall festlegen — 5% ist die Arbeitsgrenze bei Konstantspannung —, dann den Querschnitt rechnen lassen. Er trifft fast nie eine kaufbare Größe, also rundet das Werkzeug auf.', fr: 'Fixez d’abord la chute acceptable — 5% est la limite en tension constante — puis laissez le calcul nommer la section. Il tombe rarement sur une taille commerciale : l’outil arrondit au-dessus.', ja: 'まず許容できる降下を決めます。定電圧回路の実用上限は 5% です。次に計算に断面積を出させます。市販サイズにぴったり合うことはほぼないので、上へ丸めます。', ko: '먼저 감수할 강하를 정합니다. 정전압 배선의 실무 한도는 5%입니다. 그다음 계산이 단면적을 정하게 합니다. 판매 규격에 딱 맞는 경우는 거의 없으므로 위로 올림합니다.', pt: 'Decida primeiro a queda com que você consegue conviver — 5% é o limite de trabalho em linhas de tensão constante — e deixe a conta nomear a seção. Ela quase nunca cai numa bitola que se compra, então a ferramenta arredonda para cima.', vi: 'Chọn trước mức sụt bạn chấp nhận được — 5 % là giới hạn làm việc của tuyến điện áp không đổi — rồi để phép tính gọi tên tiết diện. Nó gần như không bao giờ rơi đúng cỡ mua được, nên công cụ làm tròn lên.' },
  'cs.voltage': { en: 'Supply voltage (V)', zh: '电源电压（V）', ar: 'جهد المصدر (فولت)', es: 'Tensión de alimentación (V)', ru: 'Напряжение питания (В)', de: 'Versorgungsspannung (V)', fr: 'Tension d’alimentation (V)', ja: '電源電圧（V）', ko: '전원 전압(V)', pt: 'Tensão de alimentação (V)', vi: 'Điện áp nguồn (V)' },
  'cs.length': { en: 'One-way length (m)', zh: '单程长度（m）', ar: 'الطول في اتجاه واحد (م)', es: 'Longitud de ida (m)', ru: 'Длина в одну сторону (м)', de: 'Einfache Länge (m)', fr: 'Longueur simple (m)', ja: '片道長（m）', ko: '편도 길이(m)', pt: 'Comprimento de ida (m)', vi: 'Chiều dài một chiều (m)' },
  'cs.current': { en: 'Load current (A)', zh: '负载电流（A）', ar: 'تيار الحمل (أمبير)', es: 'Corriente de carga (A)', ru: 'Ток нагрузки (А)', de: 'Laststrom (A)', fr: 'Courant de charge (A)', ja: '負荷電流（A）', ko: '부하 전류(A)', pt: 'Corrente de carga (A)', vi: 'Dòng tải (A)' },
  'cs.limit': { en: 'Allowed drop', zh: '允许压降', ar: 'الهبوط المسموح', es: 'Caída admitida', ru: 'Допустимое падение', de: 'Zulässiger Abfall', fr: 'Chute admise', ja: '許容降下', ko: '허용 강하', pt: 'Queda admitida', vi: 'Mức sụt cho phép' },
  'cs.results': { en: 'Result at 20 °C copper', zh: '20 °C 铜的结果', ar: 'النتيجة في نحاس عند 20 درجة مئوية', es: 'Resultado con cobre a 20 °C', ru: 'Результат для меди при 20 °C', de: 'Ergebnis für Kupfer bei 20 °C', fr: 'Résultat pour du cuivre à 20 °C', ja: '20 °C の銅での結果', ko: '20 °C 구리 기준 결과', pt: 'Resultado em cobre a 20 °C', vi: 'Kết quả với đồng ở 20 °C' },
  'cs.rMin': { en: 'Minimum section', zh: '最小截面', ar: 'أصغر مقطع', es: 'Sección mínima', ru: 'Минимальное сечение', de: 'Mindestquerschnitt', fr: 'Section minimale', ja: '最小断面積', ko: '최소 단면적', pt: 'Seção mínima', vi: 'Tiết diện tối thiểu' },
  'cs.rPick': { en: 'Next standard size', zh: '上一档标准线径', ar: 'المقاس القياسي التالي', es: 'Siguiente medida estándar', ru: 'Следующий стандарт', de: 'Nächste Normgröße', fr: 'Taille normalisée suivante', ja: '次の標準サイズ', ko: '다음 표준 규격', pt: 'Próxima bitola padrão', vi: 'Cỡ chuẩn kế tiếp' },
  'cs.rDrop': { en: 'Drop at that size', zh: '该线径的压降', ar: 'الهبوط عند ذلك المقاس', es: 'Caída con esa sección', ru: 'Падение на нём', de: 'Abfall bei dieser Größe', fr: 'Chute à cette taille', ja: 'そのサイズでの降下', ko: '그 규격의 강하', pt: 'Queda nessa bitola', vi: 'Sụt áp ở cỡ đó' },
  'cs.rPct': { en: 'Share of supply', zh: '占电源比例', ar: 'نسبة من المصدر', es: 'Porcentaje de la fuente', ru: 'Доля от питания', de: 'Anteil der Versorgung', fr: 'Part de l’alimentation', ja: '電源に対する割合', ko: '전원 대비 비율', pt: 'Fatia da alimentação', vi: 'Tỷ lệ so với nguồn' },
  'cs.rVerdict': { en: 'Verdict', zh: '判定', ar: 'الحكم', es: 'Veredicto', ru: 'Вывод', de: 'Urteil', fr: 'Verdict', ja: '判定', ko: '판정', pt: 'Veredito', vi: 'Kết luận' },
  'cs.badgeOk': { en: 'On the list', zh: '常规规格', ar: 'مقاس متوفر', es: 'Medida normal', ru: 'Стандарт', de: 'Normgröße', fr: 'Sur liste', ja: '標準内', ko: '표준 범위', pt: 'Na lista', vi: 'Có sẵn' },
  'cs.badgeWarn': { en: 'Heavy', zh: '偏粗', ar: 'سميك', es: 'Gruesa', ru: 'Толсто', de: 'Dick', fr: 'Épais', ja: '太い', ko: '굵음', pt: 'Pesado', vi: 'Nặng' },
  'cs.badgeBad': { en: 'Change the design', zh: '改设计', ar: 'غيّر التصميم', es: 'Cambie el diseño', ru: 'Меняйте схему', de: 'Aufbau ändern', fr: 'Changez la conception', ja: '設計変更', ko: '설계 변경', pt: 'Mude o projeto', vi: 'Đổi thiết kế' },
  'cs.ok': { en: 'A size you can order today, and the drop stays under the limit.', zh: '今天就能订到的规格，压降也在限值内。', ar: 'مقاس متوفر اليوم والهبوط يبقى داخل الحد.', es: 'Una medida que puede pedir hoy y la caída queda dentro del límite.', ru: 'Размер, который можно заказать сегодня, и падение в пределе.', de: 'Eine heute bestellbare Größe, und der Abfall bleibt im Rahmen.', fr: 'Une taille commandable aujourd’hui, et la chute reste dans la limite.', ja: '今日発注できるサイズで、降下も上限内です。', ko: '오늘 주문 가능한 규격이고 강하도 한도 안입니다.', pt: 'Uma bitola que dá para pedir hoje, e a queda fica abaixo do limite.', vi: 'Cỡ đặt được ngay hôm nay, và mức sụt vẫn dưới giới hạn.' },
  'cs.warn': { en: 'It works, but above 2.5 mm² the copper starts to cost more than the problem. Check the run length and where the driver sits before ordering.', zh: '能用，但超过 2.5 mm² 之后，铜的钱开始比问题本身贵。下单前先复核走线长度和驱动位置。', ar: 'يعمل، لكن فوق 2.5 مم² يبدأ ثمن النحاس يتجاوز ثمن المشكلة. راجع طول الخط وموضع المشغل قبل الطلب.', es: 'Funciona, pero por encima de 2,5 mm² el cobre cuesta más que el problema. Revise la longitud y la posición del driver antes de pedir.', ru: 'Работает, но выше 2,5 мм² медь начинает стоить дороже самой проблемы. Проверьте длину линии и место драйвера до заказа.', de: 'Es funktioniert, aber über 2,5 mm² kostet das Kupfer mehr als das Problem. Länge und Treiberposition vor der Bestellung prüfen.', fr: 'Cela fonctionne, mais au-delà de 2,5 mm² le cuivre coûte plus cher que le problème. Vérifiez la longueur et la position du driver avant de commander.', ja: '成立しますが、2.5 mm² を超えると銅のコストが問題より高くつきます。発注前に配線長とドライバ位置を確認してください。', ko: '동작은 하지만 2.5mm²를 넘으면 구리 값이 문제보다 비싸집니다. 발주 전 배선 길이와 드라이버 위치를 확인하십시오.', pt: 'Funciona, mas acima de 2,5 mm² o cobre começa a custar mais que o problema. Confira o comprimento do trecho e onde o driver fica antes de pedir.', vi: 'Vẫn chạy được, nhưng trên 2,5 mm² thì tiền đồng bắt đầu đắt hơn vấn đề. Kiểm tra lại chiều dài tuyến và vị trí đặt nguồn trước khi đặt hàng.' },
  'cs.bad': { en: 'No sensible section holds this at that voltage. Go to 24 V, move the driver closer, or split the face — the cable is the wrong end to fix.', zh: '在这个电压下没有合理的线径能扛住。改 24V、把驱动挪近，或者把面拆开——从线材这头修是修错的。', ar: 'لا يوجد مقطع معقول يحمل هذا عند ذلك الجهد. انتقل إلى 24 فولت أو قرّب المشغل أو قسّم الوجه؛ الكابل ليس الطرف الصحيح للإصلاح.', es: 'Ninguna sección razonable lo sostiene a esa tensión. Pase a 24 V, acerque el driver o divida la cara: el cable no es el extremo correcto.', ru: 'Разумного сечения при таком напряжении нет. Переходите на 24 В, приблизьте драйвер или делите плоскость — кабель не тот конец, который надо чинить.', de: 'Kein sinnvoller Querschnitt hält das bei dieser Spannung. Auf 24 V gehen, Treiber näher setzen oder die Fläche teilen — das Kabel ist das falsche Ende.', fr: 'Aucune section raisonnable ne tient à cette tension. Passez en 24 V, rapprochez le driver ou divisez la face : le câble n’est pas le bon bout.', ja: 'その電圧で耐える妥当な断面積はありません。24 V にする、ドライバを寄せる、面を分割する。ケーブル側で直す話ではありません。', ko: '그 전압에서 견딜 만한 단면적이 없습니다. 24V로 올리거나 드라이버를 가까이, 또는 면을 나누십시오. 케이블 쪽에서 고칠 문제가 아닙니다.', pt: 'Nenhuma seção sensata segura isso nessa tensão. Vá para 24 V, aproxime o driver ou divida a face — o cabo é o lado errado para consertar.', vi: 'Không có tiết diện hợp lý nào giữ được mức này ở điện áp đó. Chuyển lên 24 V, dời nguồn lại gần, hoặc chia đôi mặt — sửa ở phía dây là sai đầu.' },
  'cs.note': { en: 'Pure copper at 20 °C, resistivity 0.0172 Ω·mm²/m, loop counted twice. Standard sizes used: 0.5, 0.75, 1.0, 1.5, 2.5, 4.0, 6.0 mm². Connector resistance, tinned copper at temperature and CCA all add to the drop, so treat the result as a floor.', zh: '按 20 °C 纯铜、电阻率 0.0172 Ω·mm²/m、回路按两倍长度计。取用的标准截面：0.5、0.75、1.0、1.5、2.5、4.0、6.0 mm²。接头电阻、高温下的镀锡铜、铜包铝都会在这个压降上再加，所以把结果当下限。', ar: 'نحاس نقي عند 20 درجة مئوية بمقاومة 0.0172 أوم·مم²/م، والحلقة محسوبة مرتين. المقاسات القياسية المستخدمة: 0.5 و0.75 و1.0 و1.5 و2.5 و4.0 و6.0 مم². مقاومة الوصلات والنحاس المعلَّب عند حرارة أعلى والنحاس المطلي بالألمنيوم تضيف إلى الهبوط، فاعتبر النتيجة حداً أدنى.', es: 'Cobre puro a 20 °C, resistividad 0,0172 Ω·mm²/m, bucle contado dos veces. Medidas usadas: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm². La resistencia de contactos, el estañado en caliente y el CCA suman a la caída: tómela como suelo.', ru: 'Чистая медь при 20 °C, 0,0172 Ом·мм²/м, петля считается дважды. Использованы сечения 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 мм². Переходные сопротивления, лужёная медь при нагреве и CCA добавляются к падению: считайте результат нижней границей.', de: 'Reinkupfer bei 20 °C, 0,0172 Ω·mm²/m, Schleife doppelt. Genutzte Größen: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm². Übergangswiderstände, verzinntes Kupfer bei Temperatur und CCA kommen hinzu: der Wert ist eine Untergrenze.', fr: 'Cuivre pur à 20 °C, résistivité 0,0172 Ω·mm²/m, boucle comptée deux fois. Sections utilisées : 0,5 ; 0,75 ; 1,0 ; 1,5 ; 2,5 ; 4,0 ; 6,0 mm². Les résistances de contact, le cuivre étamé à chaud et le CCA s’ajoutent : prenez le résultat comme un plancher.', ja: '20 °C の純銅、抵抗率 0.0172 Ω·mm²/m、往復 2 倍。使う標準サイズは 0.5／0.75／1.0／1.5／2.5／4.0／6.0 mm²。接点抵抗、温度上昇した錫メッキ銅、CCA はさらに加算されるため、結果は下限です。', ko: '20 °C 순동, 저항률 0.0172 Ω·mm²/m, 왕복 2배. 사용 규격은 0.5/0.75/1.0/1.5/2.5/4.0/6.0 mm². 접점 저항, 온도가 오른 주석 도금 동, CCA는 강하에 더해지므로 결과는 하한입니다.', pt: 'Cobre puro a 20 °C, resistividade 0,0172 Ω·mm²/m, laço contado duas vezes. Bitolas usadas: 0,5 · 0,75 · 1,0 · 1,5 · 2,5 · 4,0 · 6,0 mm². Resistência de conector, cobre estanhado em temperatura e CCA somam à queda, então trate o resultado como piso.', vi: 'Đồng nguyên chất ở 20 °C, điện trở suất 0,0172 Ω·mm²/m, chiều dài tính hai lần. Các cỡ chuẩn dùng: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm². Điện trở đầu nối, đồng mạ thiếc khi nóng và dây CCA đều cộng thêm mức sụt, nên hãy coi kết quả là mức sàn.' },
  'cs.related': { en: 'The reasoning behind the numbers, with the full table: which cable gauge a 24 V run needs', zh: '这些数字背后的推导与完整表：24V 走线该用多粗的线', ar: 'المنطق خلف الأرقام مع الجدول الكامل: أي مقطع يحتاجه خط 24 فولت', es: 'El razonamiento detrás de las cifras, con la tabla completa: qué sección pide una línea de 24 V', ru: 'Логика цифр и полная таблица: какое сечение нужно линии 24 В', de: 'Die Herleitung mit vollständiger Tabelle: welcher Querschnitt eine 24-V-Leitung braucht', fr: 'Le raisonnement derrière les chiffres, tableau complet : quelle section pour une ligne 24 V', ja: '数字の根拠と一覧表：24V 配線に必要な断面積', ko: '숫자의 근거와 전체 표: 24V 배선에 필요한 단면적', pt: 'O raciocínio por trás dos números, com a tabela completa: qual bitola um trecho de 24 V pede', vi: 'Lý lẽ đứng sau các con số, kèm bảng đầy đủ: tuyến 24 V cần cỡ dây nào' },
  'cs.cta': { en: 'Send the layout, get the cable list', zh: '把布置图发过来，我们给线材清单', ar: 'أرسل المخطط ونعطيك قائمة الكابلات', es: 'Envíe el plano y le damos la lista de cables', ru: 'Пришлите схему — дадим список кабеля', de: 'Plan schicken, Kabelliste bekommen', fr: 'Envoyez le plan, recevez la liste de câbles', ja: '配置図を送ればケーブル一覧をお返しします', ko: '배치도를 보내면 케이블 목록을 드립니다', pt: 'Envie o layout, receba a lista de cabos', vi: 'Gửi sơ đồ, nhận danh sách dây' },
  'cs.faqTitle': { en: 'Three questions this raises', zh: '这一步会引出的三个问题', ar: 'ثلاثة أسئلة يطرحها هذا', es: 'Tres preguntas que plantea', ru: 'Три вопроса по этому поводу', de: 'Drei Fragen dazu', fr: 'Trois questions que cela pose', ja: 'ここで出る 3 つの疑問', ko: '여기서 나오는 세 가지 질문', pt: 'Três perguntas que isso levanta', vi: 'Ba câu hỏi nảy ra từ đây' },
  'cs.s1h': { en: 'Why the answer is a minimum, not a size', zh: '为什么答案是下限，不是一个规格', ar: 'لماذا الجواب حد أدنى لا مقاس', es: 'Por qué la respuesta es un mínimo, no una medida', ru: 'Почему ответ — минимум, а не размер', de: 'Warum die Antwort ein Minimum ist, keine Größe', fr: 'Pourquoi la réponse est un minimum, pas une taille', ja: '答えがサイズではなく最小値である理由', ko: '답이 규격이 아니라 최소값인 이유', pt: 'Isto substitui a calculadora de queda de tensão?', vi: 'Vì sao kết quả là mức tối thiểu, không phải một cỡ' },
  'cs.s1p': { en: 'The formula gives the exact section that would hold the drop, and that number is meaningless to a supplier. Cables come in steps, so the useful answer is the first step above the calculation, and then the drop that step really produces.', zh: '公式给出的是刚好扛住压降的那个精确截面，而这个数对供应商没有意义。线是分档卖的，所以有用的答案是算出来的值往上取第一档，以及那一档实际产生的压降。', ar: 'المعادلة تعطي المقطع الدقيق الذي يحمل الهبوط، وهذا الرقم لا يعني المورّد شيئاً. الكابلات تُباع بدرجات، فالجواب المفيد هو أول درجة أعلى من الحساب، ثم الهبوط الذي تنتجه فعلاً.', es: 'La fórmula da la sección exacta que sostendría la caída, y esa cifra no significa nada para un proveedor. El cable viene por escalones: la respuesta útil es el primer escalón por encima y la caída que ese escalón produce.', ru: 'Формула даёт точное сечение, которое выдержало бы падение, и это число поставщику ничего не говорит. Кабель идёт ступенями: полезный ответ — первая ступень выше расчёта и падение, которое она реально даёт.', de: 'Die Formel liefert den exakten Querschnitt, der den Abfall hielte — eine Zahl ohne Bedeutung für den Lieferanten. Kabel gibt es in Stufen: die brauchbare Antwort ist die erste Stufe darüber und der Abfall, den sie wirklich erzeugt.', fr: 'La formule donne la section exacte qui tiendrait la chute, un chiffre sans sens pour un fournisseur. Le câble vient par paliers : la réponse utile est le premier palier au-dessus, et la chute qu’il produit réellement.', ja: '式が出すのは降下にちょうど耐える断面積で、仕入れ先には意味のない数字です。ケーブルは段階で売られます。役に立つ答えは、計算値の 1 段上と、その段で実際に出る降下です。', ko: '식은 강하를 딱 견디는 정확한 단면적을 주지만, 공급사에는 의미 없는 숫자입니다. 케이블은 단계로 판매됩니다. 쓸모 있는 답은 계산값의 한 단계 위와, 그 단계에서 실제로 나오는 강하입니다.', pt: 'A fórmula dá a seção exata que seguraria a queda, e esse número não significa nada para um fornecedor. Cabo vem em degraus, então a resposta útil é o primeiro degrau acima da conta — e a queda que esse degrau realmente produz.', vi: 'Công thức cho ra tiết diện chính xác giữ được mức sụt, và con số đó vô nghĩa với nhà cung cấp. Dây bán theo bậc, nên câu trả lời hữu ích là bậc đầu tiên phía trên kết quả tính, rồi mức sụt mà bậc đó thật sự tạo ra.' },
  'cs.s2h': { en: 'When the answer says change the design', zh: '什么时候答案是在说改设计', ar: 'متى يعني الجواب تغيير التصميم', es: 'Cuándo la respuesta pide cambiar el diseño', ru: 'Когда ответ означает «меняйте схему»', de: 'Wann die Antwort „Aufbau ändern“ heißt', fr: 'Quand la réponse dit de changer la conception', ja: '答えが設計変更を意味するとき', ko: '답이 설계 변경을 뜻할 때', pt: 'Quando a resposta é mudar o projeto', vi: 'Khi nào kết quả nói phải đổi thiết kế' },
  'cs.s2p': { en: 'If the minimum lands above 4 mm², the cable has stopped being the cheap part. Two metres of 12 V at 10 A can ask for more copper than the sign is worth. At that point 24 V halves the current, moving the driver quarters the length, and splitting the face halves the current again — all cheaper than the copper.', zh: '最小截面一旦超过 4 mm²，线材就不再是便宜的那一头。12V、10A 跑两米，有时要的铜比这块灯箱还贵。到这个地步：改 24V 电流减半，挪近驱动长度变四分之一，把面拆开电流再减半——都比买铜便宜。', ar: 'إذا تجاوز أصغر مقطع 4 مم² فقد توقف الكابل عن كونه الجزء الرخيص. متران على 12 فولت بـ10 أمبير قد يطلبان نحاساً أغلى من اللافتة. عندها 24 فولت ينصّف التيار، وتقريب المشغل يخفض الطول إلى الربع، وتقسيم الوجه ينصّف التيار مرة أخرى — وكلها أرخص من النحاس.', es: 'Si el mínimo pasa de 4 mm², el cable dejó de ser la parte barata. Dos metros a 12 V y 10 A pueden pedir más cobre de lo que vale el cartel. Ahí el 24 V reduce la corriente a la mitad, acercar el driver deja un cuarto de longitud y dividir la cara vuelve a reducir la corriente: todo más barato que el cobre.', ru: 'Если минимум выше 4 мм², кабель перестал быть дешёвой частью. Два метра на 12 В при 10 А могут потребовать меди дороже самой вывески. Тогда 24 В вдвое снижает ток, перенос драйвера даёт четверть длины, деление плоскости снова вдвое снижает ток — всё дешевле меди.', de: 'Liegt das Minimum über 4 mm², ist das Kabel nicht mehr der billige Teil. Zwei Meter bei 12 V und 10 A können mehr Kupfer verlangen, als das Schild wert ist. Dann halbiert 24 V den Strom, ein näherer Treiber viertelt die Länge, und eine geteilte Fläche halbiert den Strom erneut — alles billiger als Kupfer.', fr: 'Si le minimum dépasse 4 mm², le câble n’est plus la partie bon marché. Deux mètres en 12 V à 10 A peuvent demander plus de cuivre que l’enseigne ne vaut. Alors le 24 V divise le courant par deux, rapprocher le driver divise la longueur par quatre, diviser la face divise encore le courant : tout coûte moins que le cuivre.', ja: '最小値が 4 mm² を超えると、ケーブルは安い側ではなくなります。12 V・10 A の 2 m が看板より高い銅を要求することがあります。その時点で、24 V にすれば電流は半分、ドライバを寄せれば長さは 1/4、面を分ければ電流はさらに半分。どれも銅より安く済みます。', ko: '최소값이 4mm²를 넘으면 케이블은 더 이상 싼 부품이 아닙니다. 12V·10A 2m가 간판 값보다 비싼 구리를 요구할 수 있습니다. 그때는 24V로 전류를 절반, 드라이버를 가까이해 길이를 1/4, 면을 나눠 전류를 다시 절반으로 줄입니다. 모두 구리보다 쌉니다.', pt: 'Se o mínimo cair acima de 4 mm², o cabo deixou de ser a parte barata. Dois metros em 12 V com 10 A podem pedir mais cobre do que o letreiro vale. Nesse ponto, 24 V corta a corrente pela metade, aproximar o driver divide o comprimento por quatro, e dividir a face corta a corrente de novo — tudo mais barato que o cobre.', vi: 'Nếu mức tối thiểu vượt 4 mm² thì dây đã thôi là phần rẻ. Hai mét 12 V ở 10 A có thể đòi nhiều đồng hơn giá trị tấm biển. Lúc đó 24 V giảm nửa dòng, dời nguồn lại gần giảm bốn lần chiều dài, chia đôi mặt giảm nửa dòng lần nữa — đều rẻ hơn đồng.' },
};
withTW(DICT);

const RAW_CS_FAQ: { q: Partial<Record<Lang, string>>; a: Partial<Record<Lang, string>> }[] = [
  {
    q: { en: 'Does this replace the voltage-drop calculator?', zh: '这个能替代压降计算器吗？', ar: 'هل تغني عن حاسبة هبوط الجهد؟', es: '¿Sustituye a la calculadora de caída?', ru: 'Это заменяет калькулятор падения?', de: 'Ersetzt das den Spannungsabfall-Rechner?', fr: 'Cela remplace-t-il le calculateur de chute ?', ja: '電圧降下の計算機の代わりになりますか。', ko: '전압 강하 계산기를 대체하나요?', pt: 'Por que a resposta é um mínimo, não uma bitola' },
    a: { en: 'No, they are two directions of the same sum. This one asks what cable holds your limit; the other asks what a cable you already have will do. Use this one at quotation, the other one when someone insists on the cable already on site.', zh: '不能，它们是同一个算式的两个方向。这个问的是“什么线径能扛住我的限值”，那个问的是“我手上这根线会怎样”。报价时用这个，现场有人坚持用现有的线时用那个。', ar: 'لا، هما اتجاهان لنفس الحساب. هذه تسأل أي كابل يحمل حدّك، وتلك تسأل ماذا يفعل كابل موجود بالفعل. استخدم هذه عند العرض وتلك عندما يُصرّ أحد على كابل الموقع.', es: 'No: son dos direcciones de la misma cuenta. Esta pregunta qué cable sostiene su límite; la otra, qué hará un cable que ya tiene. Use esta al cotizar y la otra cuando alguien insista en el cable de obra.', ru: 'Нет, это два направления одного расчёта. Этот спрашивает, какой кабель держит ваш предел; тот — что сделает уже имеющийся. Этот — при расчёте цены, тот — когда настаивают на кабеле с объекта.', de: 'Nein, zwei Richtungen derselben Rechnung. Dieser fragt, welches Kabel Ihre Grenze hält; der andere, was ein vorhandenes Kabel tut. Diesen beim Angebot, den anderen, wenn jemand auf dem Kabel vor Ort beharrt.', fr: 'Non, deux sens du même calcul. Celui-ci demande quel câble tient votre limite ; l’autre, ce que fera un câble déjà présent. Celui-ci au devis, l’autre quand on impose le câble du chantier.', ja: 'いいえ、同じ計算の 2 方向です。こちらは上限を満たすケーブルを問い、もう一方は手持ちのケーブルがどうなるかを問います。見積りではこちら、現場のケーブルにこだわる相手にはもう一方です。', ko: '아니요, 같은 계산의 두 방향입니다. 이쪽은 한도를 견디는 케이블을 묻고, 저쪽은 이미 있는 케이블이 어떻게 되는지를 묻습니다. 견적에는 이쪽, 현장 케이블을 고집할 때는 저쪽입니다.', pt: 'A fórmula dá a seção exata que seguraria a queda, e esse número não significa nada para um fornecedor. Cabo vem em degraus, então a resposta útil é o primeiro degrau acima da conta — e a queda que ele realmente produz.' },
  },
  {
    q: { en: 'Why 5% and not 3%?', zh: '为什么是 5% 不是 3%？', ar: 'لماذا 5٪ لا 3٪؟', es: '¿Por qué 5% y no 3%?', ru: 'Почему 5%, а не 3%?', de: 'Warum 5% und nicht 3%?', fr: 'Pourquoi 5% et pas 3% ?', ja: 'なぜ 3% ではなく 5% ですか。', ko: '왜 3%가 아니라 5%인가요?', pt: 'Quando a resposta é mudar o projeto' },
    a: { en: 'Five per cent is where a diffused face still reads even. Three per cent is safer and costs a step of copper; take it when the face is long, the module is driven hard, or the client compares two signs side by side.', zh: '5% 是扩散面看着还均匀的位置。3% 更稳，代价是加一档铜；面很长、模组推得狠、或者客户会把两块灯箱并排比，就用 3%。', ar: 'خمسة بالمئة هي حيث يبقى الوجه الناشر متساوياً. و3٪ أأمن ويكلّف درجة نحاس أعلى؛ خذها إذا كان الوجه طويلاً أو الوحدة مُشغَّلة بقوة أو كان العميل يقارن لافتتين جنباً إلى جنب.', es: 'El 5% es donde una cara difusa aún se ve uniforme. El 3% es más seguro y cuesta un escalón de cobre: tómelo si la cara es larga, el módulo va exigido o el cliente compara dos carteles juntos.', ru: '5% — это где рассеивающая плоскость ещё выглядит ровно. 3% надёжнее и стоит ступени меди: берите, если плоскость длинная, модуль работает на пределе или клиент сравнивает две вывески рядом.', de: '5% ist der Punkt, an dem eine diffuse Fläche noch gleichmäßig wirkt. 3% ist sicherer und kostet eine Querschnittsstufe: nehmen, wenn die Fläche lang ist, das Modul hart läuft oder der Kunde zwei Schilder nebeneinander sieht.', fr: '5%, c’est là qu’une face diffusante reste uniforme. 3% est plus sûr et coûte un palier de cuivre : à prendre si la face est longue, le module poussé, ou si le client compare deux enseignes côte à côte.', ja: '5% は拡散面がまだ均一に見える水準です。3% はより安全で、銅が 1 段上がります。面が長い、モジュールを強く駆動する、客先が 2 枚を並べて見る、そうした場面では 3% を選びます。', ko: '5%는 확산면이 아직 균일해 보이는 지점입니다. 3%는 더 안전하고 구리가 한 단계 올라갑니다. 면이 길거나, 모듈을 세게 구동하거나, 고객이 두 간판을 나란히 비교하면 3%를 택합니다.', pt: 'Se o mínimo cai acima de 4 mm², o cabo deixou de ser a parte barata. Dois metros em 12 V com 10 A podem pedir mais cobre do que o letreiro vale. Aí 24 V corta a corrente pela metade, aproximar o driver divide o comprimento por quatro e dividir a face corta a corrente de novo.' },
  },
  {
    q: { en: 'What about the return conductor?', zh: '回路线要单独算吗？', ar: 'وماذا عن موصل العودة؟', es: '¿Y el conductor de retorno?', ru: 'А обратный провод?', de: 'Und der Rückleiter?', fr: 'Et le conducteur de retour ?', ja: '戻りの線は別に考えますか。', ko: '귀환 도체는 따로 보나요?', pt: 'Dá para usar a bitola do lado CA' },
    a: { en: 'It is already in the formula: the loop is counted twice. What is not in it is the connector, the joint and the tinned strand — those add a little, which is why the tool rounds up rather than down.', zh: '公式里已经含了：回路按两倍长度算。没含的是接头、对接点和镀锡铜丝，这些会再加一点，所以工具向上取档，不向下。', ar: 'هو داخل المعادلة أصلاً: الحلقة محسوبة مرتين. وغير المحسوب هو الوصلة والنقطة الوسطية والشعيرة المعلَّبة، وهي تضيف قليلاً، ولهذا ترفع الأداة إلى الأعلى لا إلى الأسفل.', es: 'Ya está en la fórmula: el bucle cuenta dos veces. Lo que no está es el conector, la unión y el hilo estañado: suman un poco, por eso la herramienta redondea hacia arriba y no hacia abajo.', ru: 'Он уже в формуле: петля считается дважды. Чего нет — клемма, соединение и лужёная жила: они добавляют немного, поэтому инструмент округляет вверх, а не вниз.', de: 'Er steckt schon in der Formel: die Schleife zählt doppelt. Nicht enthalten sind Klemme, Verbinder und verzinnte Litze — sie addieren etwas, darum rundet das Werkzeug auf und nicht ab.', fr: 'Il est déjà dans la formule : la boucle compte deux fois. Ce qui n’y est pas, c’est le connecteur, le raccord et le brin étamé : ils ajoutent un peu, d’où l’arrondi au-dessus.', ja: '式に入っています。往復で 2 倍に数えています。入っていないのは端子・接続点・錫メッキ線で、これらは少し加算されます。だから上へ丸めます。', ko: '식에 이미 들어 있습니다. 왕복 2배로 계산합니다. 빠진 것은 단자, 접속점, 주석 도금 심선이고 이들이 조금 더합니다. 그래서 위로 올림합니다.', pt: 'Não. A queda que importa aqui é a do lado DC, depois do driver, onde a tensão é baixa e a corrente é alta. Um cabo adequado em 220 V pode ser fino demais em 24 V.' },
  },
];
withTW(RAW_CS_FAQ);

/* Italian tool copy. */
const IT_CSIZE: Record<string, string> = {
  'tools.t4name': 'Sezione del cavo da una caduta ammessa',
  'tools.t4desc': 'Tensione, lunghezza, corrente e caduta ammessa in ingresso; la sezione standard più piccola che la tiene.',
  'cs.title': 'Calcolatore di sezione del cavo — la più piccola per un tratto a 12 V o 24 V',
  'cs.h1': 'La sezione più piccola che tiene onesta l’estremità',
  'cs.lead': 'Decidete prima la caduta che potete accettare — il 5% è il limite operativo sulle linee a tensione costante — poi lasciate che sia l’aritmetica a indicare la sezione. Quasi mai cade su una misura che si compra, quindi lo strumento arrotonda per eccesso.',
  'cs.badgeOk': 'In listino',
  'cs.badgeWarn': 'Pesante',
  'cs.badgeBad': 'Cambiare il progetto',
  'cs.note': 'Rame puro a 20 °C, resistività 0,0172 Ω·mm²/m, tratta contata due volte. Sezioni standard usate: 0,5 – 0,75 – 1,0 – 1,5 – 2,5 – 4,0 – 6,0 mm². Resistenza dei connettori, rame stagnato in temperatura e CCA si aggiungono alla caduta, quindi prendete il risultato come minimo.',
  'cs.cta': 'Mandate il layout, ricevete la lista cavi',
  'cs.faqTitle': 'Tre domande che questo solleva',
  'cs.s1h': 'Perché la risposta è un minimo, non una sezione',
  'cs.s1p': 'La formula dà la sezione esatta che terrebbe la caduta, e quel numero non significa nulla per un fornitore. I cavi vanno a scatti, quindi la risposta utile è lo scatto sopra il calcolo, e poi la caduta che quello scatto produce davvero.',
  'cs.s2h': 'Quando la risposta dice di cambiare il progetto',
  'cs.s2p': 'Se il minimo supera 4 mm², il cavo ha smesso di essere la parte economica. Due metri a 12 V e 10 A possono chiedere più rame di quanto valga l’insegna. A quel punto i 24 V dimezzano la corrente, spostare l’alimentatore riduce la tratta a un quarto e dividere la faccia dimezza di nuovo la corrente: tutto più economico del rame.',
  'cs.desc': 'Inserite tensione, lunghezza di una via, corrente di carico e la caduta che accettate. Ottenete la sezione minima di rame, la prima misura standard e la caduta che quella misura produce.',
  'cs.voltage': 'Tensione di alimentazione (V)',
  'cs.length': 'Lunghezza di una via (m)',
  'cs.current': 'Corrente di carico (A)',
  'cs.limit': 'Caduta ammessa',
  'cs.results': 'Risultato su rame a 20 °C',
  'cs.rMin': 'Sezione minima',
  'cs.rPick': 'Prima misura standard',
  'cs.rDrop': 'Caduta con quella misura',
  'cs.rPct': 'Quota dell’alimentazione',
  'cs.rVerdict': 'Valutazione',
  'cs.ok': 'Una misura che si ordina oggi, e la caduta resta sotto il limite.',
  'cs.warn': 'Funziona, ma sopra 2,5 mm² il rame comincia a costare più del problema. Controllate la lunghezza della tratta e dove sta l’alimentatore prima di ordinare.',
  'cs.bad': 'Nessuna sezione sensata tiene questo carico a quella tensione. Passate a 24 V, avvicinate l’alimentatore o dividete la faccia: il cavo è l’estremità sbagliata su cui intervenire.',
  'cs.related': 'Il ragionamento dietro i numeri, con la tabella completa: quale sezione serve a una tratta a 24 V',
};
withTW(IT_CSIZE);
for (const k of Object.keys(IT_CSIZE)) if (DICT[k]) DICT[k].it = IT_CSIZE[k];

export function cs(lang: Lang, key: string): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}

/* Indonesian overlay. */
const ID_CS: Record<string, string> = {
  'tools.t4name': 'Penampang kabel dari jatuh tegangan yang diizinkan',
  'tools.t4desc': 'Tegangan, panjang, arus, dan batas jatuh dimasukkan; keluar penampang standar terkecil yang memenuhi.',
  'cs.title': 'Kalkulator penampang kabel — ukuran terkecil untuk jalur 12 V atau 24 V',
  'cs.desc': 'Masukkan tegangan suplai, panjang satu arah, arus beban, dan jatuh tegangan yang Anda izinkan. Keluar penampang tembaga minimum, ukuran standar berikutnya, dan jatuh tegangan yang benar-benar dihasilkan ukuran itu.',
  'cs.h1': 'Kabel terkecil yang menjaga ujung jauh tetap jujur',
  'cs.lead': 'Tentukan dulu jatuh tegangan yang bisa Anda terima — 5% adalah batas kerja pada jalur tegangan konstan — lalu biarkan hitungan menyebut penampangnya. Hasilnya hampir tidak pernah tepat pada ukuran yang bisa dibeli, karena itu alat ini membulatkan ke atas.',
  'cs.voltage': 'Tegangan suplai (V)',
  'cs.length': 'Panjang satu arah (m)',
  'cs.current': 'Arus beban (A)',
  'cs.limit': 'Jatuh tegangan yang diizinkan',
  'cs.results': 'Hasil pada tembaga 20 °C',
  'cs.rMin': 'Penampang minimum',
  'cs.rPick': 'Ukuran standar berikutnya',
  'cs.rDrop': 'Jatuh tegangan pada ukuran itu',
  'cs.rPct': 'Porsi tegangan suplai',
  'cs.rVerdict': 'Penilaian',
  'cs.badgeOk': 'Ada di daftar',
  'cs.badgeWarn': 'Berat',
  'cs.badgeBad': 'Ubah rancangan',
  'cs.ok': 'Ukuran yang bisa Anda pesan hari ini, dan jatuh tegangannya tetap di bawah batas.',
  'cs.warn': 'Bisa, tetapi di atas 2,5 mm² tembaga mulai lebih mahal daripada masalahnya. Periksa panjang jalur dan posisi catu daya sebelum memesan.',
  'cs.bad': 'Tidak ada penampang masuk akal yang menahan ini pada tegangan itu. Naikkan ke 24 V, dekatkan catu daya, atau bagi mukanya — kabel bukan ujung yang tepat untuk diperbaiki.',
  'cs.note': 'Tembaga murni pada 20 °C, resistivitas 0,0172 Ω·mm²/m, jalur dihitung dua kali. Ukuran standar yang dipakai: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm². Hambatan konektor, tembaga tinned pada suhu kerja, dan CCA semuanya menambah jatuh tegangan, jadi perlakukan hasil ini sebagai batas bawah.',
  'cs.related': 'Alasan di balik angkanya, lengkap dengan tabel: ukuran kabel untuk jalur 24 V',
  'cs.cta': 'Kirim tata letak, terima daftar kabel',
  'cs.faqTitle': 'Tiga pertanyaan yang muncul',
  'cs.s1h': 'Mengapa jawabannya minimum, bukan satu ukuran',
  'cs.s1p': 'Rumus memberi penampang persis yang menahan jatuh tegangan, dan angka itu tidak berarti apa-apa bagi pemasok. Kabel dijual bertingkat, jadi jawaban yang berguna adalah tingkat pertama di atas hasil hitungan, lalu jatuh tegangan yang benar-benar dihasilkan tingkat itu.',
  'cs.s2h': 'Kapan jawabannya berarti ubah rancangan',
  'cs.s2p': 'Bila nilai minimum jatuh di atas 4 mm², kabel sudah berhenti menjadi bagian yang murah. Dua meter 12 V pada 10 A bisa menuntut tembaga lebih mahal daripada papannya. Pada titik itu 24 V memotong arus separuh, memindahkan catu daya memotong panjang jadi seperempat, dan membagi muka memotong arus sekali lagi — semuanya lebih murah daripada tembaganya.',
};
withTW(ID_CS);
for (const k of Object.keys(ID_CS)) if (DICT[k]) DICT[k].id = ID_CS[k];


/* Hindi tool copy — cable size from an allowed drop. */
const HI_CS: Record<string, string> = {
  'tools.t4name': 'अनुमत गिरावट से केबल का साइज़',
  'tools.t4desc': 'वोल्टेज, लंबाई, करंट और अनुमत गिरावट डालें; जो सबसे छोटा मानक क्रॉस-सेक्शन इसे संभाल ले, वही मिलेगा।',
  'cs.title': 'केबल साइज़ कैलकुलेटर — 12 V या 24 V रन के लिए सबसे छोटा क्रॉस-सेक्शन',
  'cs.desc': 'सप्लाई वोल्टेज, एकतरफ़ा लंबाई, लोड करंट और अनुमत गिरावट डालें। सबसे छोटा तांबे का क्रॉस-सेक्शन, अगला मानक साइज़ और उस साइज़ पर असल गिरावट मिलेगी।',
  'cs.h1': 'सबसे छोटी केबल जो दूर वाले सिरे को ईमानदार रखे',
  'cs.lead': 'पहले तय करें आप कितनी गिरावट संभाल सकते हैं — कॉन्स्टेंट-वोल्टेज रन पर 5% काम की सीमा है — फिर गणित को क्रॉस-सेक्शन चुनने दें। वह लगभग कभी ऐसे साइज़ पर नहीं ठहरता जो बाज़ार में मिले, इसलिए टूल ऊपर की ओर राउंड करता है।',
  'cs.voltage': 'सप्लाई वोल्टेज (V)',
  'cs.length': 'एकतरफ़ा लंबाई (मी)',
  'cs.current': 'लोड करंट (A)',
  'cs.limit': 'अनुमत गिरावट',
  'cs.results': '20 °C तांबे पर नतीजा',
  'cs.rMin': 'न्यूनतम क्रॉस-सेक्शन',
  'cs.rPick': 'अगला मानक साइज़',
  'cs.rDrop': 'उस साइज़ पर गिरावट',
  'cs.rPct': 'सप्लाई का हिस्सा',
  'cs.rVerdict': 'फ़ैसला',
  'cs.badgeOk': 'सूची में है',
  'cs.badgeWarn': 'भारी',
  'cs.badgeBad': 'डिज़ाइन बदलें',
  'cs.ok': 'ऐसा साइज़ जो आज ही ऑर्डर हो सकता है, और गिरावट सीमा के भीतर रहती है।',
  'cs.warn': 'चल तो जाएगा, पर 2.5 mm² से ऊपर तांबा समस्या से ज़्यादा महंगा पड़ने लगता है। ऑर्डर से पहले रन की लंबाई और ड्राइवर की जगह देखें।',
  'cs.bad': 'उस वोल्टेज पर कोई समझदार क्रॉस-सेक्शन इसे संभाल नहीं सकता। 24 V पर जाएं, ड्राइवर पास लाएं, या फेस बाँटें — गड़बड़ी केबल के सिरे पर ठीक नहीं होती।',
  'cs.note': '20 °C पर शुद्ध तांबा, प्रतिरोधकता 0.0172 Ω·mm²/m, लूप दो बार गिना गया। इस्तेमाल हुए मानक साइज़: 0.5, 0.75, 1.0, 1.5, 2.5, 4.0, 6.0 mm²। कनेक्टर का प्रतिरोध, तापमान पर टिन किया तांबा और CCA — सब गिरावट जोड़ते हैं, इसलिए नतीजे को न्यूनतम मानें।',
  'cs.related': 'आंकड़ों के पीछे की सोच, पूरी तालिका के साथ: 24 V रन को कौन-सा केबल गेज चाहिए',
  'cs.cta': 'लेआउट भेजें, केबल लिस्ट लें',
  'cs.faqTitle': 'इससे उठने वाले तीन सवाल',
  'cs.s1h': 'जवाब साइज़ क्यों नहीं, न्यूनतम क्यों है',
  'cs.s1p': 'फ़ॉर्मूला वह ठीक क्रॉस-सेक्शन देता है जो गिरावट संभाल ले, और वह संख्या किसी सप्लायर के लिए बेमतलब है। केबल सीढ़ीदार साइज़ में आती है, इसलिए काम का जवाब गणना से ऊपर का पहला डंडा है — और उस डंडे पर असल में जो गिरावट बनती है।',
  'cs.s2h': 'कब जवाब कहता है डिज़ाइन बदलो',
  'cs.s2p': 'अगर न्यूनतम 4 mm² से ऊपर पहुँचे, तो केबल सस्ता हिस्सा रह ही नहीं गई। 12 V पर 10 A के दो मीटर उस साइन की क़ीमत से ज़्यादा तांबा मांग सकते हैं। उस वक़्त 24 V करंट आधा कर देता है, ड्राइवर पास लाने से लंबाई चौथाई हो जाती है, और फेस बाँटने से करंट फिर आधा — तीनों तांबे से सस्ते।'
};
for (const key of Object.keys(HI_CS)) DICT[key].hi = HI_CS[key];
RAW_CS_FAQ[0].q.hi = 'क्या यह वोल्टेज-ड्रॉप कैलकुलेटर की जगह लेता है?';
RAW_CS_FAQ[0].a.hi = 'नहीं, ये एक ही जोड़ के दो रास्ते हैं। यह पूछता है कौन-सी केबल आपकी सीमा संभालेगी; वह पूछता है आपके पास की केबल क्या करेगी। कोटेशन के समय यह, और जब कोई साइट पर मौजूद केबल पर अड़े तब वह।';
RAW_CS_FAQ[1].q.hi = '5% क्यों, 3% क्यों नहीं?';
RAW_CS_FAQ[1].a.hi = '5% वह जगह है जहाँ डिफ्यूज़्ड फेस अब भी एक समान दिखता है। 3% ज़्यादा सुरक्षित है और तांबे का एक डंडा महंगा पड़ता है; जब फेस लंबा हो, मॉड्यूल ज़ोर से चल रहा हो, या ग्राहक दो साइन साथ रखकर तुलना करे, तब 3% लें।';
RAW_CS_FAQ[2].q.hi = 'रिटर्न कंडक्टर का क्या?';
RAW_CS_FAQ[2].a.hi = 'वह फ़ॉर्मूले में पहले से है: लूप दो बार गिना जाता है। जो नहीं है वह कनेक्टर, जोड़ और टिन किया तार — ये थोड़ा जोड़ते हैं, इसीलिए टूल नीचे नहीं, ऊपर राउंड करता है।';

/* HE_CSIZE */
const HE_CS: Record<string, string> = {
  "tools.t4name": "חתך כבל לפי נפילה מותרת",
  "tools.t4desc": "מתח, אורך, זרם ונפילה מותרת נכנסים; החתך התקני הקטן שמחזיק בהם יוצא.",
  "cs.title": "מחשבון חתך כבל — החתך הקטן לקו 12V או 24V",
  "cs.desc": "הזינו מתח אספקה, אורך חד־כיווני, זרם עומס והנפילה שאתם מתירים. קבלו את חתך הנחושת המינימלי, את המידה התקנית הבאה ואת הנפילה שמידה זו באמת נותנת.",
  "cs.h1": "הכבל הקטן ששומר על הקצה הרחוק",
  "cs.lead": "קודם תחליטו איזו נפילה מקובלת עליכם — 5% היא המגבלה המעשית בקווי מתח קבוע — ואז תנו לחשבון לקבוע את החתך. הוא כמעט לעולם לא ייפול על מידה שאפשר לקנות, ולכן הכלי מעגל כלפי מעלה.",
  "cs.voltage": "מתח אספקה (V)",
  "cs.length": "אורך חד־כיווני (מ׳)",
  "cs.current": "זרם עומס (A)",
  "cs.limit": "נפילה מותרת",
  "cs.results": "תוצאה בנחושת 20 °C",
  "cs.rMin": "חתך מינימלי",
  "cs.rPick": "המידה התקנית הבאה",
  "cs.rDrop": "נפילה במידה הזאת",
  "cs.rPct": "חלק מאספקת המתח",
  "cs.rVerdict": "מסקנה",
  "cs.badgeOk": "ברשימה",
  "cs.badgeWarn": "כבד",
  "cs.badgeBad": "לשנות תכנון",
  "cs.ok": "מידה שאפשר להזמין היום, והנפילה נשארת מתחת למגבלה.",
  "cs.warn": "זה עובד, אבל מעל 2.5 mm² הנחושת מתחילה לעלות יותר מהבעיה. בדקו את אורך הקו והיכן יושב הספק לפני ההזמנה.",
  "cs.bad": "אין חתך סביר שמחזיק את זה במתח הזה. עברו ל־24V, קרבו את הספק, או פצלו את השטח — הכבל הוא לא הקצה הנכון לתקן.",
  "cs.note": "נחושת טהורה ב־20 °C, התנגדות 0.0172 Ω·mm²/m, הלולאה נספרת פעמיים. המידות התקניות בשימוש: 0.5, 0.75, 1.0, 1.5, 2.5, 4.0, 6.0 mm². התנגדות מחברים, נחושת מצופה בטמפרטורה ו־CCA מוסיפים לנפילה, ולכן התייחסו לתוצאה כרצפה.",
  "cs.related": "ההנמקה שמאחורי המספרים, עם הטבלה המלאה: איזה חתך דורש קו 24V",
  "cs.cta": "שלחו את הפריסה, תקבלו רשימת כבלים",
  "cs.faqTitle": "שלוש שאלות שהתוצאה מעלה",
  "cs.s1h": "למה התשובה היא מינימום ולא מידה",
  "cs.s1p": "הנוסחה נותנת את החתך המדויק שיחזיק את הנפילה, ומספר כזה חסר משמעות לספק. כבלים מגיעים במדרגות, ולכן התשובה השימושית היא המדרגה הראשונה מעל החישוב, ואחריה הנפילה שהמדרגה הזאת באמת יוצרת.",
  "cs.s2h": "מתי התשובה אומרת לשנות תכנון",
  "cs.s2p": "אם המינימום נופל מעל 4 mm², הכבל הפסיק להיות החלק הזול. שני מטרים של 12V ב־10A יכולים לדרוש יותר נחושת ממה שהשלט שווה. בשלב הזה 24V חוצה את הזרם, קירוב הספק מרבע את האורך ופיצול השטח חוצה שוב את הזרם — הכול זול יותר מהנחושת.",
  "cs.f1a": "לא, אלו שני כיוונים של אותו חישוב. זה שואל איזה כבל מחזיק במגבלה שלכם; השני שואל מה כבל קיים יעשה. השתמשו בזה בהצעת מחיר, ובשני כשמישהו מתעקש על הכבל שכבר באתר.",
  "cs.f2a": "חמישה אחוז הוא הנקודה שבה שטח מפוזר עדיין נראה אחיד. שלושה אחוז בטוח יותר ועולה מדרגת נחושת; קחו אותו כשהשטח ארוך, המודול עובד חזק, או כשהלקוח משווה שני שלטים זה לצד זה.",
  "cs.f3a": "הוא כבר בנוסחה: הלולאה נספרת פעמיים. מה שלא在里面 הוא המחבר, החיבור והגדיל המצופה — אלה מוסיפים מעט, ולכן הכלי מעגל כלפי מעלה ולא כלפי מטה.",
  "q": "האם זה מחליף את מחשבון נפילת המתח?",
  "a": "לא, אלו שני כיוונים של אותו חישוב. זה שואל איזה כבל מחזיק במגבלה שלכם; השני שואל מה כבל קיים יעשה. השתמשו בזה בהצעת מחיר, ובשני כשמישהו מתעקש על הכבל שכבר באתר.",
};
Object.keys(HE_CS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).he = HE_CS[k]; });
RAW_CS_FAQ[0].q.he = "האם זה מחליף את מחשבון נפילת המתח?";
RAW_CS_FAQ[0].a.he = "לא, אלו שני כיוונים של אותו חישוב. זה שואל איזה כבל מחזיק במגבלה שלכם; השני שואל מה כבל קיים יעשה. השתמשו בזה בהצעת מחיר, ובשני כשמישהו מתעקש על הכבל שכבר באתר.";
RAW_CS_FAQ[1].q.he = "למה 5% ולא 3%?";
RAW_CS_FAQ[1].a.he = "חמישה אחוז הוא הנקודה שבה שטח מפוזר עדיין נראה אחיד. שלושה אחוז בטוח יותר ועולה מדרגת נחושת; קחו אותו כשהשטח ארוך, המודול עובד חזק, או כשהלקוח משווה שני שלטים זה לצד זה.";
RAW_CS_FAQ[2].q.he = "ומה עם מוליך החזרה?";
RAW_CS_FAQ[2].a.he = "הוא כבר בנוסחה: הלולאה נספרת פעמיים. מה שלא נמצא בה הוא המחבר, החיבור והגדיל המצופה — אלה מוסיפים מעט, ולכן הכלי מעגל כלפי מעלה ולא כלפי מטה.";

export const CS_FAQ = cleanDictList(RAW_CS_FAQ) as { q: Record<Lang, string>; a: Record<Lang, string> }[];
const ID_CS_FAQ: { q: string; a: string }[] = [
  { q: 'Apakah ini menggantikan kalkulator jatuh tegangan?', a: 'Tidak, keduanya dua arah dari hitungan yang sama. Yang ini bertanya kabel mana yang menahan batas Anda; yang itu bertanya apa yang akan dilakukan kabel yang sudah terpasang. Pakai yang ini saat menawar, yang itu saat ada yang bersikeras dengan kabel yang sudah di lokasi.' },
  { q: 'Mengapa 5%, bukan 3%?', a: 'Lima persen adalah titik di mana muka berdiffuser masih terbaca rata. Tiga persen lebih aman dan berharga satu tingkat tembaga lebih: ambil bila mukanya panjang, modulnya dipacu, atau klien membandingkan dua papan berdampingan.' },
  { q: 'Bagaimana dengan konduktor baliknya?', a: 'Sudah ada di rumus: jalur dihitung dua kali. Yang belum masuk adalah konektor, sambungan, dan kawat tinned: menambah sedikit, dan itulah sebabnya alat ini membulatkan ke atas, bukan ke bawah.' },
];
withTW(CS_FAQ);
ID_CS_FAQ.forEach((f, i) => {
  if (CS_FAQ[i]) { CS_FAQ[i].q.id = f.q; CS_FAQ[i].a.id = f.a; }
});

const VI_CS_FAQ: { q: string; a: string }[] = [
  { q: 'Công cụ này có thay máy tính sụt áp không?', a: 'Không, đây là hai chiều của cùng một phép tính. Cái này hỏi dây nào giữ được giới hạn của bạn; cái kia hỏi dây đang có sẽ làm gì. Dùng cái này khi báo giá, cái kia khi có người khăng khăng giữ dây sẵn có tại công trình.' },
  { q: 'Vì sao 5% mà không phải 3%?', a: 'Năm phần trăm là mức mà một mặt khuếch tán còn đọc ra đều. Ba phần trăm an toàn hơn và tốn thêm một bậc đồng: hãy chọn khi mặt dài, mô-đun chạy cao hoặc khách đặt hai biển cạnh nhau để so.' },
  { q: 'Còn dây về thì sao?', a: 'Đã nằm trong công thức: nhánh được tính hai lần. Phần chưa có là đầu nối, mối nối và dây mạ thiếc: cộng thêm ít, và đó là lý do công cụ làm tròn lên chứ không làm tròn xuống.' },
];
withTW(VI_CS_FAQ);
VI_CS_FAQ.forEach((f, i) => {
  if (CS_FAQ[i]) { CS_FAQ[i].q.vi = f.q; CS_FAQ[i].a.vi = f.a; }
});

const IT_CS_FAQ: { q: string; a: string }[] = [
  { q: 'Sostituisce il calcolatore di caduta di tensione?', a: 'No, sono le due direzioni della stessa somma. Questo chiede quale cavo tiene il vostro limite; l’altro chiede che cosa farà un cavo che avete già. Usate questo in fase di offerta, l’altro quando qualcuno insiste sul cavo già in cantiere.' },
  { q: 'Perché 5% e non 3%?', a: 'Il cinque per cento è il punto in cui una faccia diffusa si legge ancora uniforme. Il tre per cento è più sicuro e costa uno scatto di rame: prendetelo quando la faccia è lunga, il modulo è spinto o il cliente confronta due insegne una accanto all’altra.' },
  { q: 'E il conduttore di ritorno?', a: 'È già nella formula: la tratta è contata due volte. Quello che non c’è sono il connettore, il giunto e il filo stagnato: aggiungono poco, ed è per questo che lo strumento arrotonda per eccesso e non per difetto.' },
];
withTW(IT_CS_FAQ);
IT_CS_FAQ.forEach((f, i) => {
  if (CS_FAQ[i]) { CS_FAQ[i].q.it = f.q; CS_FAQ[i].a.it = f.a; }
});

const TH_CS: Record<string, string> = {
  'tools.t4name': 'ขนาดสายจากแรงดันตกที่ยอมรับได้',
  'tools.t4desc': 'ใส่แรงดัน ความยาว กระแส และแรงดันตกที่ยอมรับ ได้ขนาดสายมาตรฐานที่เล็กที่สุดที่ยังรับได้',
  'cs.title': 'เครื่องคำนวณขนาดสายไฟ — ขนาดเล็กสุดสำหรับสาย 12 V หรือ 24 V',
  'cs.desc': 'ใส่แรงดันจ่าย ความยาวด้านเดียว กระแสโหลด และแรงดันตกที่ยอมรับ ได้ขนาดทองแดงเล็กสุด ขนาดมาตรฐานถัดไป และแรงดันตกจริงที่ขนาดนั้น',
  'cs.h1': 'สายที่เล็กที่สุดที่ยังทำให้ปลายทางซื่อสัตย์',
  'cs.lead': 'เลือกแรงดันตกที่รับได้ก่อน — 5 % คือขีดใช้งานของสายแรงดันคงที่ — แล้วให้การคำนวณบอกขนาด สายที่คำนวณได้แทบไม่เคยตรงกับขนาดที่ขาย จึงปัดขึ้น',
  'cs.voltage': 'แรงดันจ่าย (V)',
  'cs.length': 'ความยาวด้านเดียว (m)',
  'cs.current': 'กระแสโหลด (A)',
  'cs.limit': 'แรงดันตกที่ยอมรับ',
  'cs.results': 'ผลที่ทองแดง 20 °C',
  'cs.rMin': 'ขนาดเล็กสุด',
  'cs.rPick': 'ขนาดมาตรฐานถัดไป',
  'cs.rDrop': 'แรงดันตกที่ขนาดนั้น',
  'cs.rPct': 'สัดส่วนของแรงดันจ่าย',
  'cs.rVerdict': 'สรุป',
  'cs.badgeOk': 'อยู่ในรายการ',
  'cs.badgeWarn': 'หนาเกิน',
  'cs.badgeBad': 'ต้องเปลี่ยนแบบ',
  'cs.ok': 'เป็นขนาดที่สั่งได้วันนี้ และแรงดันตกยังอยู่ในขีด',
  'cs.warn': 'ใช้ได้ แต่เกิน 2,5 mm² ขึ้นไป ทองแดงเริ่มแพงกว่าปัญหา ตรวจความยาวสายและตำแหน่งดราฟเวอร์ก่อนสั่ง',
  'cs.bad': 'ไม่มีขนาดที่สมเหตุสมผลรับไหวที่แรงดันนั้น เปลี่ยนเป็น 24 V เลื่อนดราฟเวอร์เข้ามาใกล้ หรือแบ่งหน้า — แก้ที่ฝั่งสายคือผิดปลาย',
  'cs.note': 'ทองแดงบริสุทธิ์ที่ 20 °C ความต้านทานจำเพาะ 0,0172 Ω·mm²/m นับความยาวสองเท่า ขนาดมาตรฐานที่ใช้: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm² ความต้านทานหัวต่อ ทองแดงชุบดีบุกเมื่อร้อน และสาย CCA ต่างบวกเพิ่มจากค่านี้ จึงให้ถือผลเป็นค่าต่ำสุด',
  'cs.related': 'เหตุผลเบื้องหลังตัวเลข พร้อมตารางเต็ม: สาย 24 V ต้องใช้ขนาดไหน',
  'cs.cta': 'ส่งผังการวางมา รับรายการสาย',
  'cs.faqTitle': 'สามคำถามที่ตามมา',
  'cs.s1h': 'ทำไมคำตอบเป็นค่าต่ำสุด ไม่ใช่ขนาด',
  'cs.s1p': 'สูตรให้ขนาดที่พอดีรับแรงดันตก และตัวเลขนั้นไม่มีความหมายกับผู้ขาย สายขายเป็นขั้น จึงต้องตอบเป็นขั้นแรกที่สูงกว่าผลคำนวณ แล้วบอกแรงดันตกที่ขั้นนั้นเกิดขึ้นจริง',
  'cs.s2h': 'เมื่อไรคำตอบคือเปลี่ยนแบบ',
  'cs.s2p': 'ถ้าค่าต่ำสุดเกิน 4 mm² สายก็ไม่ใช่ส่วนที่ถูกแล้ว สองเมตรที่ 12 V 10 A อาจต้องใช้ทองแดงแพงกว่าตัวป้าย ตอนนั้น 24 V ลดกระแสลงครึ่งหนึ่ง เลื่อนดราฟเวอร์เข้ามาลดความยาวเหลือหนึ่งในสี่ และแบ่งหน้าลดกระแสอีกครึ่ง ถูกกว่าซื้อทองแดงทั้งหมด',
};
withTW(TH_CS);
for (const k of Object.keys(TH_CS)) if (DICT[k]) DICT[k].th = TH_CS[k];

const TH_CS_FAQ: { q: string; a: string }[] = [
  { q: 'ทำไมแรงดันตกต้องคิดความยาวสองเท่า', a: 'กระแสออกจากดราฟเวอร์ทางหนึ่งเส้นและกลับอีกเส้น สายสิบบนกระดาษจึงเป็นยี่สิบเมตรของทองแดงในวงจร ครึ่งหนึ่งของการคำนวณผิดหน้างานมาจากการนับความยาวเพียงเที่ยวเดียว' },
  { q: 'ทำไมตัวเลขบอกให้ใช้สายใหญ่กว่าที่คาด', a: 'เพราะแรงดันตกเป็นสัดส่วนกำลังสองของกระแส และที่ 12 V กระแสสูงเป็นสองเท่าของ 24 V งานป้ายยาวจึงมักไม่ใช่เรื่องสาย แต่เป็นการเปลี่ยนไปใช้ 24 V หรือแบ่งหน้าให้สั้นลง' },
  { q: 'ใช้สายทองแดงชุบดีบุกหรือ CCA ได้ไหม', a: 'ได้ แต่ค่านี้คิดจากทองแดงบริสุทธิ์ที่ 20 °C สาย CCA มีความต้านทานสูงกว่า และทองแดงที่ร้อนก็สูงขึ้นตามอุณหภูมิ ถ้าใช้สายเหล่านี้ ให้เผื่อขนาดขึ้นหนึ่งขั้นหรือลดความยาวลง' },
];
withTW(TH_CS_FAQ);
TH_CS_FAQ.forEach((f, i) => {
  if (CS_FAQ[i]) { CS_FAQ[i].q.th = f.q; CS_FAQ[i].a.th = f.a; }
});


/* Turkish tool copy. */
const TR_CSIZE: Record<string, string> = {
  'tools.t4name': 'İzin verilen düşümden kablo kesiti',
  'tools.t4desc': 'Gerilim, uzunluk, akım ve izin verilen düşüm girer; bunu tutan en küçük standart kesit çıkar.',
  'cs.title': 'Kablo kesiti hesaplayıcısı — 12 V veya 24 V hat için en küçük kesit',
  'cs.desc': 'Besleme gerilimi, tek yön uzunluk, yük akımı ve izin verdiğiniz düşümü girin. Asgari bakır kesitini, bir üst standart kesiti ve o kesitin gerçekte verdiği düşümü alın.',
  'cs.h1': 'Uzak ucu dürüst tutan en küçük kablo',
  'cs.lead': 'Önce katlanabileceğiniz düşümü belirleyin — sabit gerilim hatlarında çalışma sınırı %5’tir — sonra kesiti aritmetik söylesin. Neredeyse hiç satın alınabilir bir ölçüye denk gelmez, bu yüzden araç yukarı yuvarlar.',
  'cs.voltage': 'Besleme gerilimi (V)',
  'cs.length': 'Tek yön uzunluk (m)',
  'cs.current': 'Yük akımı (A)',
  'cs.limit': 'İzin verilen düşüm',
  'cs.results': '20 °C bakırda sonuç',
  'cs.rMin': 'Asgari kesit',
  'cs.rPick': 'Bir üst standart kesit',
  'cs.rDrop': 'O kesitteki düşüm',
  'cs.rPct': 'Beslemenin yüzdesi',
  'cs.rVerdict': 'Değerlendirme',
  'cs.badgeOk': 'Listede',
  'cs.badgeWarn': 'Ağır',
  'cs.badgeBad': 'Tasarımı değiştirin',
  'cs.ok': 'Bugün sipariş edebileceğiniz bir ölçü ve düşüm sınırın altında kalıyor.',
  'cs.warn': 'İşe yarar ama 2,5 mm² üstünde bakır, çözdüğü sorundan pahalı olmaya başlar. Siparişten önce hat uzunluğunu ve sürücünün yerini kontrol edin.',
  'cs.bad': 'Bu gerilimde bunu tutacak makul bir kesit yok. 24 V geçin, sürücüyü yaklaştırın ya da yüzü bölün; düzeltilecek yer kablo değil.',
  'cs.note': '20 °C de saf bakır, özdirenç 0,0172 Ω·mm²/m, gidiş dönüş iki kez sayılır. Kullanılan standart kesitler: 0,5 / 0,75 / 1,0 / 1,5 / 2,5 / 4,0 / 6,0 mm². Konnektör direnci, sıcakta kalaylı bakır ve CCA düşüme eklenir; sonucu taban olarak alın.',
  'cs.related': 'Sayıların arkasındaki gerekçe, tam tabloyla: 24 V bir hat hangi kesiti ister',
  'cs.cta': 'Yerleşimi gönderin, kablo listesini alın',
  'cs.faqTitle': 'Bunun akla getirdiği üç soru',
  'cs.s1h': 'Cevap neden bir ölçü değil bir alt sınır',
  'cs.s1p': 'Formül düşümü tutacak tam kesiti verir ve o sayı bir tedarikçi için anlamsızdır. Kablolar kademeli gelir, yani işe yarayan cevap hesabın üstündeki ilk kademe ve o kademenin gerçekte ürettiği düşümdür.',
  'cs.s2h': 'Cevap ne zaman tasarımı değiştir der',
  'cs.s2p': 'Asgari kesit 4 mm² üstüne çıkıyorsa kablo ucuz parça olmaktan çıkmıştır. 12 V 10 A ile iki metre, tabelanın değerinden fazla bakır isteyebilir. O noktada 24 V akımı yarıya indirir, sürücüyü yaklaştırmak uzunluğu dörtte bire çeker, yüzü bölmek akımı bir kez daha yarıya indirir; hepsi bakırdan ucuza gelir.',
};
withTW(TR_CSIZE);
for (const k of Object.keys(TR_CSIZE)) if (DICT[k]) DICT[k].tr = TR_CSIZE[k];

const TR_CS_FAQ: { q: string; a: string }[] = [
  { q: 'Bu, gerilim düşümü hesaplayıcısının yerini alır mı', a: 'Hayır, aynı hesabın iki yönüdür. Buradaki sınırımı hangi kablo tutar diye sorar; öteki elimdeki kablo ne yapar diye. Bunu teklif aşamasında, ötekini sahada zaten kablo varsa ve biri ısrar ediyorsa kullanın.' },
  { q: 'Neden %3 değil %5', a: 'Yüzde beş, dağıtılmış bir yüzün hâlâ eşit okunduğu yerdir. Yüzde üç daha güvenlidir ve bir kademe bakıra mal olur; yüz uzunsa, modül sert sürülüyorsa ya da müşteri iki tabelayı yan yana kıyaslıyorsa onu seçin.' },
  { q: 'Dönüş iletkeni ne olacak', a: 'Formülde zaten var: gidiş dönüş iki kez sayılır. Formülde olmayan konnektör, ek ve kalaylı tel; bunlar biraz ekler, aracın aşağı değil yukarı yuvarlamasının nedeni de budur.' },
];
withTW(TR_CS_FAQ);
TR_CS_FAQ.forEach((f, i) => {
  if (CS_FAQ[i]) { CS_FAQ[i].q.tr = f.q; CS_FAQ[i].a.tr = f.a; }
});

/* Malay tool copy — cable size. */
const MS_CS: Record<string, string> = {
  'tools.t4desc': 'Voltan, panjang, arus dan kejatuhan yang dibenarkan masuk; keratan piawai terkecil yang menahannya keluar.',
  'cs.h1': 'Kabel terkecil yang menjaga hujung jauh jujur',
  'cs.lead': 'Tentukan dahulu kejatuhan yang boleh anda tanggung — 5% ialah had kerja pada larian voltan tetap — kemudian biar aritmetik menamakan keratannya. Ia hampir tidak pernah mendarat pada saiz yang boleh dibeli, jadi alat ini membundarkan ke atas.',
  'cs.note': 'Kuprum tulen pada 20 °C, kerintangan 0.0172 Ω·mm²/m, gelung dikira dua kali. Saiz piawai digunakan: 0.5, 0.75, 1.0, 1.5, 2.5, 4.0, 6.0 mm². Rintangan penyambung, kuprum bertimah pada suhu dan CCA semuanya menambah kejatuhan, jadi anggap hasilnya sebagai lantai.',
  'cs.faqTitle': 'Tiga soalan yang dibangkitkan ini',
  'cs.s1h': 'Mengapa jawapannya minimum, bukan saiz',
  'cs.s1p': 'Formula memberi keratan tepat yang akan menahan kejatuhan, dan angka itu tidak bermakna kepada pembekal. Kabel datang dalam langkah, jadi jawapan berguna ialah langkah pertama di atas pengiraan, dan kemudian kejatuhan yang benar-benar dihasilkan langkah itu.',
  'cs.s2h': 'Apabila jawapannya menyuruh ubah reka bentuk',
  'cs.s2p': 'Jika minimum mendarat di atas 4 mm², kabel sudah berhenti menjadi bahagian murah. Dua meter 12 V pada 10 A boleh meminta lebih kuprum daripada nilai papan tanda itu. Pada ketika itu 24 V memotong separuh arus, memindahkan pemacu memotong satu perempat panjang, dan membahagi muka memotong separuh arus lagi — semuanya lebih murah daripada kuprum.',
  'tools.t4name': 'Saiz kabel daripada kejatuhan yang dibenarkan',
  'cs.title': 'Kalkulator saiz kabel — keratan terkecil untuk larian 12 V atau 24 V',
  'cs.desc': 'Masukkan voltan bekalan, panjang sehala, arus beban dan kejatuhan yang anda benarkan. Dapatkan keratan kuprum minimum, saiz piawai seterusnya, dan kejatuhan sebenar pada saiz itu.',
  'cs.voltage': 'Voltan bekalan (V)',
  'cs.length': 'Panjang sehala (m)',
  'cs.current': 'Arus beban (A)',
  'cs.limit': 'Kejatuhan dibenarkan',
  'cs.results': 'Keputusan pada kuprum 20 °C',
  'cs.rMin': 'Keratan minimum',
  'cs.rPick': 'Saiz piawai seterusnya',
  'cs.rDrop': 'Kejatuhan pada saiz itu',
  'cs.rPct': 'Bahagian daripada bekalan',
  'cs.rVerdict': 'Penilaian',
  'cs.badgeOk': 'Dalam senarai',
  'cs.badgeWarn': 'Tebal',
  'cs.badgeBad': 'Ubah reka bentuk',
  'cs.ok': 'Saiz yang boleh dipesan hari ini, dan kejatuhan kekal di bawah had.',
  'cs.warn': 'Ia berfungsi, tetapi melebihi 2.5 mm² kuprum mula menelan kos lebih besar daripada masalahnya. Semak panjang larian dan kedudukan pemacu sebelum memesan.',
  'cs.bad': 'Tiada keratan munasabah yang menampung ini pada voltan itu. Tukar ke 24 V, dekatkan pemacu, atau pecahkan muka papan — kabel bukan hujung yang patut dibaiki.',
  'cs.related': 'Sebab di sebalik angka ini, dengan jadual penuh: saiz kabel yang diperlukan larian 24 V',
  'cs.cta': 'Hantar susun atur, terima senarai kabel',
};
for (const key of Object.keys(MS_CS)) { const row = DICT[key]; if (row) row.ms = MS_CS[key]; }
CS_FAQ[0].q.ms = 'Adakah ini menggantikan kalkulator kejatuhan voltan?';
CS_FAQ[0].a.ms = 'Tidak, ia dua arah bagi kiraan yang sama. Yang ini bertanya kabel mana yang menahan had anda; yang satu lagi bertanya apa yang akan dilakukan kabel yang sudah anda ada. Guna yang ini semasa sebut harga, yang satu lagi apabila seseorang berkeras menggunakan kabel sedia ada.';
CS_FAQ[1].q.ms = 'Mengapa 5% dan bukan 3%?';
CS_FAQ[1].a.ms = 'Lima peratus ialah tempat muka berselerak masih terbaca sekata. Tiga peratus lebih selamat dan berharga satu langkah kuprum; ambil ia apabila muka panjang, modul dipandu kuat, atau pelanggan membandingkan dua papan tanda sebelah menyebelah.';
CS_FAQ[2].q.ms = 'Bagaimana dengan konduktor balik?';
CS_FAQ[2].a.ms = 'Ia sudah ada dalam formula: gelung dikira dua kali. Yang tiada di dalamnya ialah penyambung, sambungan dan helai bertimah — semuanya menambah sedikit, sebab itu alat membundarkan ke atas dan bukan ke bawah.';
DICT['cs.related'].ms = 'Alasan di sebalik angka ini, dengan jadual penuh: keratan kabel yang diperlukan larian 24 V';
DICT['cs.cta'].ms = 'Hantar susun atur, terima senarai kabel';
DICT['cs.title'].ms = 'Kalkulator saiz kabel — keratan terkecil untuk larian LED 12 V dan 24 V';
DICT['cs.desc'].ms = 'Masukkan voltan bekalan, panjang satu arah, arus beban dan kejatuhan yang anda benarkan: dapatkan keratan minimum, saiz piawai pertama di atasnya dan kejatuhan sebenar pada saiz itu.';

/* Dutch (Nederlands) — cable size tool. */
const NL_CS: Record<string, string> = {
  'tools.t4name': 'Kabeldoorsnede bij toegestane val',
  'tools.t4desc': 'Spanning, lengte, stroom en toegestane val erin; de kleinste standaarddoorsnede die het houdt eruit.',
  'cs.title': 'Kabelcalculator — kleinste doorsnede voor een 12 V- of 24 V-lijn',
  'cs.desc': 'Vul voedingsspanning, eenrichtingslengte, laststroom en de toegestane val in. U krijgt de minimale koperdoorsnede, de eerstvolgende standaardmaat en de val die die maat werkelijk geeft.',
  'cs.h1': 'De kleinste kabel die het verre einde eerlijk houdt',
  'cs.lead': 'Bepaal eerst welke val u accepteert — 5 % is de werklimiet op constante-spanninglijnen — en laat de som daarna de doorsnede noemen. Die valt bijna nooit op een maat die u kunt kopen, dus het gereedschap rondt naar boven af.',
  'cs.voltage': 'Voedingsspanning (V)',
  'cs.length': 'Eenrichtingslengte (m)',
  'cs.current': 'Laststroom (A)',
  'cs.limit': 'Toegestane val',
  'cs.results': 'Resultaat bij koper van 20 °C',
  'cs.rMin': 'Minimale doorsnede',
  'cs.rPick': 'Eerstvolgende standaardmaat',
  'cs.rDrop': 'Val bij die maat',
  'cs.rPct': 'Aandeel van de voeding',
  'cs.rVerdict': 'Oordeel',
  'cs.badgeOk': 'Op de lijst',
  'cs.badgeWarn': 'Zwaar',
  'cs.badgeBad': 'Ontwerp aanpassen',
  'cs.ok': 'Een maat die u vandaag kunt bestellen, en de val blijft onder de grens.',
  'cs.warn': 'Het werkt, maar boven 2,5 mm² gaat het koper meer kosten dan het probleem. Controleer de lijnlengte en waar de voeding staat voordat u bestelt.',
  'cs.bad': 'Geen verstandige doorsnede houdt dit bij die spanning. Ga naar 24 V, zet de voeding dichterbij of splits het vlak — de kabel is het verkeerde einde om te repareren.',
  'cs.note': 'Puur koper bij 20 °C, soortelijke weerstand 0,0172 Ω·mm²/m, lus twee keer geteld. Gebruikte standaardmaten: 0,5 · 0,75 · 1,0 · 1,5 · 2,5 · 4,0 · 6,0 mm². Contactweerstand, vertind koper op temperatuur en CCA komen er allemaal bij, dus behandel de uitkomst als een ondergrens.',
  'cs.related': 'De redenering achter de getallen, met de volledige tabel: welke kabelmaat een 24 V-lijn nodig heeft',
  'cs.cta': 'Stuur de indeling, krijg de kabellijst',
  'cs.faqTitle': 'Drie vragen die dit oproept',
  'cs.s1h': 'Waarom het antwoord een minimum is, geen maat',
  'cs.s1p': 'De formule geeft de exacte doorsnede die de val zou houden, en dat getal zegt een leverancier niets. Kabel komt in stappen, dus het bruikbare antwoord is de eerste stap boven de berekening, en daarna de val die die stap echt geeft.',
  'cs.s2h': 'Wanneer het antwoord “ontwerp aanpassen” is',
  'cs.s2p': 'Komt het minimum boven 4 mm² uit, dan is de kabel het goedkope deel niet meer. Twee meter 12 V bij 10 A kan meer koper vragen dan de reclame waard is. Dan halveert 24 V de stroom, maakt de voeding dichterbij zetten de lengte een kwart, en halveert het vlak splitsen de stroom nog eens — allemaal goedkoper dan het koper.',
  'cs.f1q': 'Vervangt dit de spanningsvalcalculator?',
  'cs.f1a': 'Nee, het zijn twee richtingen van dezelfde som. Deze vraagt welke kabel uw grens houdt; die andere vraagt wat een kabel die u al heeft doet. Gebruik deze bij de offerte, de andere wanneer iemand vasthoudt aan de kabel die al op locatie ligt.',
  'cs.f2q': 'Waarom 5 % en niet 3 %?',
  'cs.f2a': 'Drie procent is veiliger en vraagt vaak een maat meer koper. Vijf procent is de werklimiet op constante spanning: daaronder is het verloop op een normaal vlak niet te zien, daarboven wel.',
  'cs.f3q': 'En de retourleiding?',
  'cs.f3a': 'Die zit er al in: de tool rekent de lus, dus heen en terug. Daarom is de lengte die u invult de eenrichtingslengte en niet de kabel die u op de rol hebt.',
};
for (const key of Object.keys(NL_CS)) {
  const row = DICT[key];
  if (row) row.nl = NL_CS[key];
}
CS_FAQ[0].q.nl = NL_CS['cs.f1q'];
CS_FAQ[0].a.nl = NL_CS['cs.f1a'];
CS_FAQ[1].q.nl = NL_CS['cs.f2q'];
CS_FAQ[1].a.nl = NL_CS['cs.f2a'];
CS_FAQ[2].q.nl = NL_CS['cs.f3q'];
CS_FAQ[2].a.nl = NL_CS['cs.f3a'];

/* PL_WAVE */
const PL_CS: Record<string, string> = {
  'tools.t4name': 'Przekrój kabla przy założonym spadku',
  'tools.t4desc': 'Wpisz napięcie, długość, prąd i dopuszczalny spadek — dostajesz najmniejszy standardowy przekrój, który to utrzyma.',
  'cs.title': 'Kalkulator przekroju kabla — minimum dla linii 12 V lub 24 V',
  'cs.desc': 'Podaj napięcie zasilania, długość w jedną stronę, prąd obciążenia i dopuszczalny spadek. Dostajesz minimalny przekrój miedzi, następny standardowy rozmiar i spadek, jaki ten rozmiar faktycznie daje.',
  'cs.h1': 'Najmniejszy kabel, przy którym koniec zostaje uczciwy',
  'cs.lead': 'Najpierw zdecyduj, jaki spadek jest do przyjęcia — 5 % to praktyczna granica dla linii stałonapięciowych — potem pozwól rachunkowi wskazać przekrój. Prawie nigdy nie wypadnie w rozmiarze, który można kupić, więc narzędzie zaokrągla w górę.',
  'cs.voltage': 'Napięcie zasilania (V)',
  'cs.length': 'Długość w jedną stronę (m)',
  'cs.current': 'Prąd obciążenia (A)',
  'cs.limit': 'Dopuszczalny spadek',
  'cs.results': 'Wynik dla miedzi w 20 °C',
  'cs.rMin': 'Minimalny przekrój',
  'cs.rPick': 'Następny standardowy rozmiar',
  'cs.rDrop': 'Spadek przy tym rozmiarze',
  'cs.rPct': 'Udział napięcia zasilania',
  'cs.rVerdict': 'Ocena',
  'cs.badgeOk': 'Jest w ofercie',
  'cs.badgeWarn': 'Ciężko',
  'cs.badgeBad': 'Zmień projekt',
  'cs.ok': 'Rozmiar, który kupisz od ręki, a spadek zostaje pod limitem.',
  'cs.warn': 'Działa, ale powyżej 2,5 mm² miedź zaczyna kosztować więcej niż problem. Sprawdź długość odcinka i miejsce zasilacza, zanim zamówisz.',
  'cs.bad': 'Żaden sensowny przekrój tego nie utrzyma przy tym napięciu. Przejdź na 24 V, przybliż zasilacz albo podziel lico — kabel to zły koniec do naprawiania.',
  'cs.note': 'Czysta miedź w 20 °C, rezystywność 0,0172 Ω·mm²/m, pętla liczona podwójnie. Standardowe przekroje: 0,5 / 0,75 / 1,0 / 1,5 / 2,5 / 4,0 / 6,0 mm². Rezystancja złączy, kabel cynowany w temperaturze i CCA dodają do spadku, więc wynik traktuj jako dolne ograniczenie.',
  'cs.related': 'Rozumowanie za tymi liczbami, z pełną tabelą: jaki przekrój potrzebuje linia 24 V',
  'cs.cta': 'Wyślij układ, dostaniesz listę kabli',
  'cs.faqTitle': 'Trzy pytania, które to nasuwa',
  'cs.s1h': 'Dlaczego odpowiedzią jest minimum, a nie rozmiar',
  'cs.s1p': 'Wzór daje dokładny przekrój, przy którym spadek mieści się w limicie — a ta liczba nic nie mówi dostawcy. Kable występują w skokach, więc użyteczna odpowiedź to pierwszy skok powyżej obliczenia, a potem spadek, jaki ten skok naprawdę daje.',
  'cs.s2h': 'Kiedy odpowiedź brzmi „zmień projekt”',
  'cs.s2p': 'Jeśli minimum wypada powyżej 4 mm², kabel przestał być tanią częścią. Dwa metry przy 12 V i 10 A mogą wymagać więcej miedzi, niż wart jest szyld. Wtedy 24 V zmniejsza prąd o połowę, przesunięcie zasilacza ćwiartuje długość, a podział lica znów zmniejsza prąd o połowę — wszystko tańsze niż miedź.',
  'cs.f1q': 'Czy to zastępuje kalkulator spadku napięcia?',
  'cs.f1a': 'Nie. Tamten liczy spadek dla znanego przekroju, ten idzie w drugą stronę — od dopuszczalnego spadku do najmniejszego przekroju. Używaj obu razem: jeden wybierze kabel, drugi sprawdzi, co zostaje na końcu linii.',
  'cs.f2q': 'Dlaczego 5 %, a nie 3 %?',
  'cs.f2a': 'Pięć procent to granica, przy której na długim licu nie widać jeszcze gradientu. Trzy procent oznacza o około 40 % więcej miedzi przy tym samym prądzie, a różnicy nie widać. Pięć procent to kompromis, który stosuje większość instalatorów.',
  'cs.f3q': 'A przewód powrotny?',
  'cs.f3a': 'Liczy się podwójnie — dlatego narzędzie mnoży długość przez dwa. To najczęstszy błąd na budowie: policzyć długość raz i zdziwić się ciemnym końcem.',
};
for (const key of Object.keys(PL_CS)) {
  const row = DICT[key];
  if (row) row.pl = PL_CS[key];
}
CS_FAQ[0].q.pl = PL_CS['cs.f1q'];
CS_FAQ[0].a.pl = PL_CS['cs.f1a'];
CS_FAQ[1].q.pl = PL_CS['cs.f2q'];
CS_FAQ[1].a.pl = PL_CS['cs.f2a'];
CS_FAQ[2].q.pl = PL_CS['cs.f3q'];
CS_FAQ[2].a.pl = PL_CS['cs.f3a'];

/* CS_WAVE */
((DICT['tools.t4name'] ?? {}) as Record<string, string>).cs = 'Průřez kabelu z povoleného úbytku';
((DICT['tools.t4desc'] ?? {}) as Record<string, string>).cs = 'Zadejte napětí, délku, proud a povolený úbytek — dostanete nejmenší normovaný průřez, který to udrží.';
((DICT['cs.title'] ?? {}) as Record<string, string>).cs = 'Kalkulačka průřezu kabelu — nejmenší průřez pro vedení 12 V nebo 24 V';
((DICT['cs.desc'] ?? {}) as Record<string, string>).cs = 'Zadejte napájecí napětí, délku jedním směrem, proud zátěže a úbytek, který připouštíte. Dostanete minimální průřez mědi, nejbližší normovaný rozměr a úbytek, který ten rozměr skutečně dá.';
((DICT['cs.h1'] ?? {}) as Record<string, string>).cs = 'Nejmenší kabel, u kterého vzdálený konec nelže';
((DICT['cs.lead'] ?? {}) as Record<string, string>).cs = 'Nejdřív rozhodněte, s jakým úbytkem se dá žít — u vedení s konstantním napětím je pracovní limit 5 % — a průřez nechte pojmenovat výpočtem. Ten téměř nikdy nesedne na rozměr, který se dá koupit, takže nástroj zaokrouhluje nahoru.';
((DICT['cs.voltage'] ?? {}) as Record<string, string>).cs = 'Napájecí napětí (V)';
((DICT['cs.length'] ?? {}) as Record<string, string>).cs = 'Délka jedním směrem (m)';
((DICT['cs.current'] ?? {}) as Record<string, string>).cs = 'Proud zátěže (A)';
((DICT['cs.limit'] ?? {}) as Record<string, string>).cs = 'Povolený úbytek';
((DICT['cs.results'] ?? {}) as Record<string, string>).cs = 'Výsledek pro měď při 20 °C';
((DICT['cs.rMin'] ?? {}) as Record<string, string>).cs = 'Minimální průřez';
((DICT['cs.rPick'] ?? {}) as Record<string, string>).cs = 'Nejbližší normovaný rozměr';
((DICT['cs.rDrop'] ?? {}) as Record<string, string>).cs = 'Úbytek při tomto rozměru';
((DICT['cs.rPct'] ?? {}) as Record<string, string>).cs = 'Podíl napájení';
((DICT['cs.rVerdict'] ?? {}) as Record<string, string>).cs = 'Hodnocení';
((DICT['cs.badgeOk'] ?? {}) as Record<string, string>).cs = 'V normě';
((DICT['cs.badgeWarn'] ?? {}) as Record<string, string>).cs = 'Těžké';
((DICT['cs.badgeBad'] ?? {}) as Record<string, string>).cs = 'Změnit návrh';
((DICT['cs.ok'] ?? {}) as Record<string, string>).cs = 'Rozměr, který koupíte dnes, a úbytek zůstane pod limitem.';
((DICT['cs.warn'] ?? {}) as Record<string, string>).cs = 'Funguje to, ale nad 2,5 mm² začne měď stát víc než ten problém. Před objednávkou zkontrolujte délku vedení a umístění zdroje.';
((DICT['cs.bad'] ?? {}) as Record<string, string>).cs = 'Žádný rozumný průřez to při tomto napětí neudrží. Přejděte na 24 V, přibližte zdroj nebo čelo rozdělte — kabel je špatný konec, kde to řešit.';
((DICT['cs.note'] ?? {}) as Record<string, string>).cs = 'Čistá měď při 20 °C, měrný odpor 0,0172 Ω·mm²/m, smyčka dvakrát. Použité normované průřezy: 0,5; 0,75; 1,0; 1,5; 2,5; 4,0; 6,0 mm². Odpor konektorů, pocínovaná měď při teplotě i CCA úbytek zvyšují, proto výsledek berte jako spodní mez.';
((DICT['cs.related'] ?? {}) as Record<string, string>).cs = 'Zdůvodnění čísel s celou tabulkou: jaký průřez potřebuje vedení na 24 V';
((DICT['cs.cta'] ?? {}) as Record<string, string>).cs = 'Pošlete rozložení, vrátíme seznam kabelů';
((DICT['cs.faqTitle'] ?? {}) as Record<string, string>).cs = 'Tři otázky, které z toho vyplývají';
((DICT['cs.s1h'] ?? {}) as Record<string, string>).cs = 'Proč je odpovědí minimum, a ne rozměr';
((DICT['cs.s1p'] ?? {}) as Record<string, string>).cs = 'Vzorec dá přesný průřez, který by úbytek udržel, a takové číslo je pro dodavatele bezvýznamné. Kabely se dělají ve stupních, takže užitečná odpověď je první stupeň nad výpočtem — a pak úbytek, který ten stupeň opravdu vyrobí.';
((DICT['cs.s2h'] ?? {}) as Record<string, string>).cs = 'Kdy odpověď říká změnit návrh';
((DICT['cs.s2p'] ?? {}) as Record<string, string>).cs = 'Když minimum vyjde nad 4 mm², kabel už přestal být tou levnou částí. Dva metry při 12 V a 10 A mohou chtít víc mědi, než má reklama hodnotu. V tu chvíli 24 V půlí proud, přiblížení zdroje zkracuje délku na čtvrtinu a rozdělení čela půlí proud znovu — všechno levnější než měď.';
CS_FAQ[0].q.cs = 'Nahradí to kalkulačku úbytku napětí?';
CS_FAQ[0].a.cs = 'Ne, jsou to dva směry téhož výpočtu. Tahle se ptá, jaký kabel udrží váš limit; tamta, co udělá kabel, který už máte. Tuhle použijte při nabídce, tamtu, když někdo trvá na kabelu, který je na stavbě.';
CS_FAQ[1].q.cs = 'Proč 5 %, a ne 3 %?';
CS_FAQ[1].a.cs = 'Pět procent je hranice, kdy rozptýlené čelo ještě vypadá rovnoměrně. Tři procenta jsou bezpečnější a stojí jeden stupeň mědi; vezměte je, když je čelo dlouhé, modul hodně vybuzený, nebo klient srovnává dvě reklamy vedle sebe.';
CS_FAQ[2].q.cs = 'A zpětný vodič?';
CS_FAQ[2].a.cs = 'Ten už ve vzorci je: smyčka se počítá dvakrát. Co tam není, je konektor, spoj a pocínovaný drátek — ty přidají trochu, a proto nástroj zaokrouhluje nahoru, ne dolů.';
/* CS_SAFE */

/* RO_WAVE_CS */
((DICT['tools.t4name'] ?? {}) as Record<string, string>).ro = "Secțiunea cablului pentru o cădere admisă";
((DICT['tools.t4desc'] ?? {}) as Record<string, string>).ro = "Introdu tensiunea, lungimea, curentul și căderea admisă; primești cea mai mică secțiune standard care o respectă.";
((DICT['cs.title'] ?? {}) as Record<string, string>).ro = "Calculator de secțiune — cea mai mică secțiune pentru un traseu de 12 V sau 24 V";
((DICT['cs.desc'] ?? {}) as Record<string, string>).ro = "Introdu tensiunea de alimentare, lungimea unui sens, curentul sarcinii și căderea pe care o accepți. Primești secțiunea minimă de cupru, următoarea mărime standard și căderea reală a acelei mărimi.";
((DICT['cs.h1'] ?? {}) as Record<string, string>).ro = "Cel mai mic cablu care ține capătul îndepărtat onest";
((DICT['cs.lead'] ?? {}) as Record<string, string>).ro = "Stabilește întâi căderea cu care poți trăi — 5 % este limita de lucru pe traseele în tensiune constantă — apoi lasă calculul să numească secțiunea. Aproape niciodată nu iese o mărime care se cumpără, așa că instrumentul rotunjește în sus.";
((DICT['cs.voltage'] ?? {}) as Record<string, string>).ro = "Tensiune de alimentare (V)";
((DICT['cs.length'] ?? {}) as Record<string, string>).ro = "Lungime un sens (m)";
((DICT['cs.current'] ?? {}) as Record<string, string>).ro = "Curent sarcină (A)";
((DICT['cs.limit'] ?? {}) as Record<string, string>).ro = "Cădere admisă";
((DICT['cs.results'] ?? {}) as Record<string, string>).ro = "Rezultat pentru cupru la 20 °C";
((DICT['cs.rMin'] ?? {}) as Record<string, string>).ro = "Secțiune minimă";
((DICT['cs.rPick'] ?? {}) as Record<string, string>).ro = "Următoarea mărime standard";
((DICT['cs.rDrop'] ?? {}) as Record<string, string>).ro = "Căderea la acea mărime";
((DICT['cs.rPct'] ?? {}) as Record<string, string>).ro = "Pondere din alimentare";
((DICT['cs.rVerdict'] ?? {}) as Record<string, string>).ro = "Verdict";
((DICT['cs.badgeOk'] ?? {}) as Record<string, string>).ro = "Din listă";
((DICT['cs.badgeWarn'] ?? {}) as Record<string, string>).ro = "Greu";
((DICT['cs.badgeBad'] ?? {}) as Record<string, string>).ro = "Schimbă proiectul";
((DICT['cs.ok'] ?? {}) as Record<string, string>).ro = "O mărime pe care o poți comanda azi, iar căderea rămâne sub limită.";
((DICT['cs.warn'] ?? {}) as Record<string, string>).ro = "Funcționează, dar peste 2,5 mm² cuprul începe să coste mai mult decât problema. Verifică lungimea traseului și locul sursei înainte de comandă.";
((DICT['cs.bad'] ?? {}) as Record<string, string>).ro = "Nicio secțiune rezonabilă nu ține asta la acea tensiune. Treci la 24 V, mută sursa mai aproape sau împarte fața — cablul este capătul greșit de reparat.";
((DICT['cs.note'] ?? {}) as Record<string, string>).ro = "Cupru pur la 20 °C, rezistivitate 0,0172 Ω·mm²/m, bucla socotită de două ori. Mărimi standard folosite: 0,5 / 0,75 / 1,0 / 1,5 / 2,5 / 4,0 / 6,0 mm². Rezistența conectorilor, cuprul cositorit la temperatură și CCA se adaugă la cădere, așa că ia rezultatul ca limită de jos.";
((DICT['cs.related'] ?? {}) as Record<string, string>).ro = "Raționamentul din spatele cifrelor, cu tabelul complet: ce secțiune cere un traseu de 24 V";
((DICT['cs.cta'] ?? {}) as Record<string, string>).ro = "Trimite montajul, primești lista de cabluri";
((DICT['cs.faqTitle'] ?? {}) as Record<string, string>).ro = "Trei întrebări pe care le ridică";
((DICT['cs.s1h'] ?? {}) as Record<string, string>).ro = "De ce răspunsul este un minim, nu o mărime";
((DICT['cs.s1p'] ?? {}) as Record<string, string>).ro = "Formula dă secțiunea exactă care ar ține căderea, iar acel număr nu înseamnă nimic pentru un furnizor. Cablurile vin în trepte, așa că răspunsul util este prima treaptă peste calcul, iar apoi căderea pe care acea treaptă o produce realmente.";
((DICT['cs.s2h'] ?? {}) as Record<string, string>).ro = "Când răspunsul spune să schimbi proiectul";
((DICT['cs.s2p'] ?? {}) as Record<string, string>).ro = "Dacă minimul iese peste 4 mm², cablul a încetat să mai fie partea ieftină. Doi metri de 12 V la 10 A pot cere mai mult cupru decât merită reclama. În acel punct, 24 V înjumătățește curentul, mutarea sursei sfertulește lungimea, iar împărțirea feței înjumătățește din nou curentul — toate mai ieftine decât cuprul.";
CS_FAQ[0].q.ro = "Înlocuiește calculatorul de cădere de tensiune?";
CS_FAQ[0].a.ro = "Nu, sunt două direcții ale aceluiași calcul. Acesta întreabă ce cablu ține limita ta; celălalt întreabă ce face un cablu pe care îl ai deja. Folosește-l pe acesta la ofertare, pe celălalt când cineva insistă pe cablul aflat deja pe șantier.";
CS_FAQ[1].q.ro = "De ce 5 % și nu 3 %?";
CS_FAQ[1].a.ro = "Cinci procente este punctul în care o față difuză încă se citește uniform. Trei procente este mai sigur și costă o treaptă de cupru; ia-l când fața este lungă, modulul este condus tare sau clientul compară două reclame alături.";
CS_FAQ[2].q.ro = "Dar conductorul de întoarcere?";
CS_FAQ[2].a.ro = "Este deja în formulă: bucla este socotită de două ori. Ce nu este în ea sunt conectorul, îmbinarea și firul cositorit — acelea adaugă puțin, de aceea instrumentul rotunjește în sus, nu în jos.";

/* EL_CSIZE */
const EL_CS: Record<string, string> = {
  "tools.t4name": "Διατομή καλωδίου από επιτρεπόμενη πτώση",
  "tools.t4desc": "Τάση, μήκος, ρεύμα και επιτρεπόμενη πτώση · βγαίνει η μικρότερη τυπική διατομή που κρατά το όριο.",
  "cs.title": "Υπολογιστής διατομής καλωδίου — η μικρότερη διατομή για γραμμή 12 V ή 24 V",
  "cs.desc": "Δώστε τάση τροφοδοσίας, μονόδρομο μήκος, ρεύμα φορτίου και την πτώση που επιτρέπετε. Πάρτε την ελάχιστη διατομή χαλκού, την επόμενη τυπική και την πτώση που δίνει πραγματικά αυτή η διατομή.",
  "cs.h1": "Το μικρότερο καλώδιο που κρατά το μακρινό άκρο ειλικρινές",
  "cs.lead": "Αποφασίστε πρώτα την πτώση με την οποία μπορείτε να ζήσετε — 5% είναι το πρακτικό όριο σε γραμμές σταθερής τάσης — και αφήστε την αριθμητική να ονομάσει τη διατομή. Σχεδόν ποτέ δεν πέφτει σε μέγεθος που αγοράζεται, γι’ αυτό το εργαλείο στρογγυλεύει προς τα πάνω.",
  "cs.voltage": "Τάση τροφοδοσίας (V)",
  "cs.length": "Μονόδρομο μήκος (m)",
  "cs.current": "Ρεύμα φορτίου (A)",
  "cs.limit": "Επιτρεπόμενη πτώση",
  "cs.results": "Αποτέλεσμα σε χαλκό 20 °C",
  "cs.rMin": "Ελάχιστη διατομή",
  "cs.rPick": "Επόμενη τυπική διατομή",
  "cs.rDrop": "Πτώση σε αυτή τη διατομή",
  "cs.rPct": "Ποσοστό της τροφοδοσίας",
  "cs.rVerdict": "Ετυμηγορία",
  "cs.badgeOk": "Στον κατάλογο",
  "cs.badgeWarn": "Βαρύ",
  "cs.badgeBad": "Αλλάξτε σχεδιασμό",
  "cs.ok": "Διατομή που παραγγέλνεται σήμερα, και η πτώση μένει κάτω από το όριο.",
  "cs.warn": "Δουλεύει, αλλά πάνω από 2,5 mm² ο χαλκός αρχίζει να κοστίζει περισσότερο από το πρόβλημα. Ελέγξτε το μήκος και τη θέση του τροφοδοτικού πριν παραγγείλετε.",
  "cs.bad": "Καμία λογική διατομή δεν το κρατά σε αυτή την τάση. Πάτε στα 24 V, μετακινήστε το τροφοδοτικό πιο κοντά ή χωρίστε την επιφάνεια — το καλώδιο είναι το λάθος άκρο για διόρθωση.",
  "cs.note": "Καθαρός χαλκός στους 20 °C, ειδική αντίσταση 0,0172 Ω·mm²/m, ο βρόχος μετράει δύο φορές. Τυπικές διατομές: 0,5, 0,75, 1,0, 1,5, 2,5, 4,0, 6,0 mm². Αντίσταση επαφών, επικασσιτερωμένος χαλκός σε θερμοκρασία και CCA προσθέτουν στην πτώση, γι’ αυτό το αποτέλεσμα είναι κατώφλι.",
  "cs.related": "Το σκεπτικό πίσω από τα νούμερα, με τον πλήρη πίνακα: τι καλώδιο χρειάζεται μια γραμμή 24 V",
  "cs.cta": "Στείλτε τη διάταξη, πάρτε λίστα καλωδίων",
  "cs.faqTitle": "Τρεις ερωτήσεις που γεννά αυτό",
  "cs.s1h": "Γιατί η απάντηση είναι ελάχιστη και όχι μέγεθος",
  "cs.s1p": "Ο τύπος δίνει την ακριβή διατομή που θα κρατούσε την πτώση, και αυτό το νούμερο δεν λέει τίποτα σε έναν προμηθευτή. Τα καλώδια έρχονται σε σκάλες, άρα η χρήσιμη απάντηση είναι το πρώτο σκαλί πάνω από τον υπολογισμό και μετά η πτώση που δίνει πραγματικά αυτό το σκαλί.",
  "cs.s2h": "Πότε η απάντηση λέει „αλλάξτε σχεδιασμό”",
  "cs.s2p": "Αν η ελάχιστη διατομή βγαίνει πάνω από 4 mm², το καλώδιο έπαψε να είναι το φθηνό μέρος. Δύο μέτρα στα 12 V με 10 A μπορούν να ζητήσουν περισσότερο χαλκό από την αξία της πινακίδας. Εκεί τα 24 V μειώνουν το ρεύμα στο μισό, η μετακίνηση του τροφοδοτικού κόβει το μήκος στο τέταρτο και το μοίρασμα της επιφάνειας ξανακόβει το ρεύμα — όλα φθηνότερα από τον χαλκό.",
  "cs.f1a": "Όχι, είναι δύο κατευθύνσεις της ίδιας πράξης. Αυτό ρωτά τι καλώδιο κρατά το όριό σας· το άλλο ρωτά τι θα κάνει ένα καλώδιο που ήδη έχετε. Χρησιμοποιήστε αυτό στην προσφορά και το άλλο όταν κάποιος επιμένει στο καλώδιο που υπάρχει στο έργο.",
  "cs.f2a": "Το πέντε τοις εκατό είναι το σημείο όπου μια διάχυτη επιφάνεια διαβάζεται ακόμη ομοιόμορφη. Το τρία είναι ασφαλέστερο και κοστίζει ένα σκαλί χαλκού· πάρτε το όταν η επιφάνεια είναι μακριά, το μοντούλ οδηγείται δυνατά ή ο πελάτης συγκρίνει δύο πινακίδες δίπλα δίπλα.",
  "cs.f3a": "Είναι ήδη στον τύπο: ο βρόχος μετριέται δύο φορές. Αυτό που δεν είναι μέσα είναι ο ακροδέκτης, η ένωση και το επικασσιτερωμένο σύρμα — αυτά προσθέτουν λίγο, γι’ αυτό το εργαλείο στρογγυλεύει προς τα πάνω.",
};
Object.keys(EL_CS).forEach((k) => { ((DICT[k] ?? {}) as Record<string, string>).el = EL_CS[k]; });

/* EL_FAQ_CS_FAQ */
CS_FAQ[0].q.el = "Αντικαθιστά αυτό τον υπολογιστή πτώσης τάσης;";
CS_FAQ[0].a.el = "Όχι, είναι δύο κατευθύνσεις της ίδιας πράξης. Αυτό ρωτά τι καλώδιο κρατά το όριό σας· το άλλο τι θα κάνει ένα καλώδιο που ήδη έχετε.";
CS_FAQ[1].q.el = "Γιατί 5% και όχι 3%;";
CS_FAQ[1].a.el = "Το πέντε τοις εκατό είναι το σημείο όπου μια διάχυτη επιφάνεια διαβάζεται ακόμη ομοιόμορφη. Το τρία είναι ασφαλέστερο και κοστίζει ένα σκαλί χαλκού· πάρτε το όταν η επιφάνεια είναι μακριά ή ο πελάτης συγκρίνει δύο πινακίδες δίπλα δίπλα.";
CS_FAQ[2].q.el = "Και ο αγωγός επιστροφής;";
CS_FAQ[2].a.el = "Είναι ήδη στον τύπο: ο βρόχος μετριέται δύο φορές. Αυτό που λείπει είναι ο ακροδέκτης, η ένωση και το επικασσιτερωμένο σύρμα, γι’ αυτό το εργαλείο στρογγυλεύει προς τα πάνω.";
