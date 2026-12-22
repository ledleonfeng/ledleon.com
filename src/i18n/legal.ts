import type { Lang } from './routes';

/**
 * Privacy notice and terms of sale.
 *
 * Both pages are short by design: a buyer who lands on them wants the six facts that
 * matter — what is collected, why, who sees it, how long it stays, what they can ask
 * for, and which rules apply to an order. Legal boilerplate that nobody reads protects
 * nobody, so each clause is one or two sentences and the specific numbers (30 days,
 * three years, 30% deposit) are stated rather than hedged.
 *
 * Wording rules: the brand is LEDLEON, never the factory entity; no street address is
 * published; the contact point is the same mailbox used on the enquiry form.
 */

export interface LegalSection {
  h: string;
  p: string[];
}

export interface LegalBlock {
  crumb: string;
  h1: string;
  lead: string;
  updated: string;
  s: LegalSection[];
}

const CONTACT = 'leon@ledleon.com';

export const LEGAL: Record<Lang, { privacy: LegalBlock; terms: LegalBlock }> = {
  en: {
    privacy: {
      crumb: 'Privacy',
      h1: 'Privacy notice',
      lead: 'What we collect when you send an enquiry, why we keep it, and how to have it removed.',
      updated: 'Last updated 13 December 2026',
      s: [
        {
          h: 'What we collect',
          p: [
            'When you send an enquiry we receive the name, company, email, country and application details you type into the form, plus any file you attach. Our server also records the IP address, browser and page requested for each visit, as every web server does.',
          ],
        },
        {
          h: 'Why we hold it',
          p: [
            'To answer your enquiry, quote a price and fulfil an order if one follows. Enquiry records are kept after the reply because a quote is often reopened months later, and because tax and export rules require commercial correspondence to be retained.',
          ],
        },
        {
          h: 'Cookies and measurement',
          p: [
            'The site sets no advertising or cross-site cookies and runs no ad pixels. Search runs on a local index. The only third-party request is a cookie-less page-view counter that cannot follow you to another site.',
          ],
        },
        {
          h: 'Who sees it',
          p: [
            'Our sales team, and the courier, bank or email provider needed to complete a shipment or a payment. We do not sell or rent contact data, and nobody is added to a mailing list without asking first.',
          ],
        },
        {
          h: 'Retention and your rights',
          p: [
            `Enquiry records are held while the commercial relationship is active and for the period tax law requires afterwards. You can ask for a copy, a correction or deletion at any time by writing to ${CONTACT}; we answer within 30 days. Buyers in the EEA or the UK may also complain to their local supervisory authority.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Terms',
      h1: 'Terms of sale',
      lead: 'How quotations, orders, payment and warranty work when you buy from LEDLEON.',
      updated: 'Last updated 13 December 2026',
      s: [
        {
          h: 'Scope',
          p: [
            'These terms cover quotations, orders and deliveries of LED modules, bars, strips, drivers and lenses. Where a signed contract or a purchase order says otherwise, that document prevails.',
          ],
        },
        {
          h: 'Quotations and orders',
          p: [
            'Quotations are valid for 30 days unless stated otherwise, and are subject to stock and to the specification agreed at the time. An order becomes binding when we confirm it in writing.',
          ],
        },
        {
          h: 'Payment',
          p: [
            'Standard terms are a 30% deposit with the order and the balance against a copy of the bill of lading, by bank transfer. Other terms can be agreed in writing before production starts.',
          ],
        },
        {
          h: 'Delivery and risk',
          p: [
            'Lead time runs from receipt of the deposit and approval of artwork or sample. Delivery follows the Incoterms 2020 rule named in the quotation, and risk passes at the point that rule defines.',
          ],
        },
        {
          h: 'Warranty',
          p: [
            'Modules and bars carry a three-year warranty against defects in materials and workmanship when operated within the electrical and thermal limits in the datasheet. It excludes damage from over-voltage, reversed polarity, water ingress after a seal has been opened, and repairs made without our agreement.',
          ],
        },
        {
          h: 'Liability and law',
          p: [
            'Our liability is limited to repair, replacement or refund of the goods concerned; lost profit and consequential loss are excluded. The contract is governed by the law named in it, and disputes go to negotiation first, then to the forum agreed there.',
          ],
        },
      ],
    },
  },

  es: {
    privacy: {
      crumb: 'Privacidad',
      h1: 'Aviso de privacidad',
      lead: 'Qué datos recibimos cuando nos envía una consulta, por qué los conservamos y cómo pedir su eliminación.',
      updated: 'Última actualización: 13 de diciembre de 2026',
      s: [
        {
          h: 'Qué datos recogemos',
          p: [
            'Cuando envía una consulta recibimos el nombre, la empresa, el correo, el país y los detalles de aplicación que escribe en el formulario, además de los archivos que adjunte. Nuestro servidor registra también la dirección IP, el navegador y la página solicitada en cada visita, como hace cualquier servidor web.',
          ],
        },
        {
          h: 'Para qué los usamos',
          p: [
            'Para responder a su consulta, cotizar un precio y ejecutar el pedido si llega a formalizarse. Conservamos el historial de consultas porque una cotización suele retomarse meses después y porque la normativa fiscal y de exportación obliga a guardar la correspondencia comercial.',
          ],
        },
        {
          h: 'Cookies y medición',
          p: [
            'El sitio no instala cookies publicitarias ni de seguimiento entre sitios, y no usa píxeles de anuncios. El buscador funciona con un índice local. La única petición a terceros es un contador de visitas sin cookies, que no puede seguirle a otro sitio.',
          ],
        },
        {
          h: 'Quién los ve',
          p: [
            'Nuestro equipo comercial y, cuando hace falta para un envío o un pago, la agencia de transporte, el banco o el proveedor de correo. No vendemos ni alquilamos datos de contacto, y nadie entra en una lista de correo sin haberlo pedido.',
          ],
        },
        {
          h: 'Conservación y derechos',
          p: [
            `Los expedientes de consulta se conservan mientras la relación comercial esté activa y, después, durante el plazo que exija la normativa fiscal. Puede solicitar copia, rectificación o supresión en cualquier momento escribiendo a ${CONTACT}; respondemos en un plazo de 30 días. Si se encuentra en el EEE o el Reino Unido, también puede reclamar ante su autoridad de control.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Condiciones',
      h1: 'Condiciones de venta',
      lead: 'Cómo funcionan las cotizaciones, los pedidos, el pago y la garantía cuando compra a LEDLEON.',
      updated: 'Última actualización: 13 de diciembre de 2026',
      s: [
        {
          h: 'Ámbito',
          p: [
            'Estas condiciones rigen las cotizaciones, los pedidos y las entregas de módulos LED, barras, tiras, fuentes de alimentación y lentes. Si un contrato firmado o una orden de compra dispone otra cosa, prevalece ese documento.',
          ],
        },
        {
          h: 'Cotizaciones y pedidos',
          p: [
            'Las cotizaciones tienen una validez de 30 días salvo indicación contraria y están sujetas a existencias y a la especificación acordada en ese momento. El pedido es vinculante cuando lo confirmamos por escrito.',
          ],
        },
        {
          h: 'Pago',
          p: [
            'La condición estándar es un 30 % de anticipo con el pedido y el saldo contra copia del conocimiento de embarque, por transferencia bancaria. Cabe pactar otras condiciones por escrito antes de iniciar la producción.',
          ],
        },
        {
          h: 'Entrega y riesgo',
          p: [
            'El plazo de fabricación empieza a contar desde el abono del anticipo y la aprobación del arte o de la muestra. La entrega se rige por la regla Incoterms 2020 indicada en la cotización y el riesgo se transmite en el punto que esa regla define.',
          ],
        },
        {
          h: 'Garantía',
          p: [
            'Los módulos y las barras tienen tres años de garantía frente a defectos de material y fabricación, siempre que se utilicen dentro de los límites eléctricos y térmicos de la ficha técnica. Quedan fuera los daños por sobretensión, polaridad invertida, entrada de agua tras abrir el sellado y reparaciones hechas sin nuestro acuerdo.',
          ],
        },
        {
          h: 'Responsabilidad y ley aplicable',
          p: [
            'Nuestra responsabilidad se limita a la reparación, la sustitución o el reembolso de la mercancía afectada; no respondemos del lucro cesante ni de daños indirectos. El contrato se rige por la ley que en él se indique y las controversias se someten primero a negociación y después al foro allí acordado.',
          ],
        },
      ],
    },
  },

  pt: {
    privacy: {
      crumb: 'Privacidade',
      h1: 'Aviso de privacidade',
      lead: 'O que recolhemos quando envia um pedido de cotação, porque o guardamos e como pedir a sua eliminação.',
      updated: 'Última atualização: 13 de dezembro de 2026',
      s: [
        {
          h: 'O que recolhemos',
          p: [
            'Quando envia um pedido de cotação recebemos o nome, a empresa, o e-mail, o país e os detalhes de aplicação que escreve no formulário, além dos ficheiros que anexar. O servidor regista ainda o endereço IP, o navegador e a página pedida em cada visita, como qualquer servidor web.',
          ],
        },
        {
          h: 'Para que serve',
          p: [
            'Para responder ao seu pedido, orçamentar um preço e executar a encomenda se ela se concretizar. Guardamos o histórico de contactos porque um orçamento costuma ser retomado meses depois e porque as regras fiscais e de exportação exigem a conservação da correspondência comercial.',
          ],
        },
        {
          h: 'Cookies e medição',
          p: [
            'O site não instala cookies publicitários nem de seguimento entre sites e não usa píxeis de anúncios. A pesquisa funciona com um índice local. O único pedido a terceiros é um contador de visitas sem cookies, que não consegue segui-lo para outro site.',
          ],
        },
        {
          h: 'Quem tem acesso',
          p: [
            'A nossa equipa comercial e, quando necessário para um envio ou um pagamento, a transportadora, o banco ou o fornecedor de e-mail. Não vendemos nem alugamos dados de contacto, e ninguém entra numa lista de envio sem o ter pedido.',
          ],
        },
        {
          h: 'Conservação e direitos',
          p: [
            `Os registos de contacto são conservados enquanto a relação comercial estiver ativa e, depois, durante o prazo exigido pela legislação fiscal. Pode pedir cópia, retificação ou eliminação a qualquer momento escrevendo para ${CONTACT}; respondemos no prazo de 30 dias. Quem esteja no EEE ou no Reino Unido pode ainda reclamar junto da autoridade de controlo nacional.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Condições',
      h1: 'Condições de venda',
      lead: 'Como funcionam os orçamentos, as encomendas, o pagamento e a garantia quando compra à LEDLEON.',
      updated: 'Última atualização: 13 de dezembro de 2026',
      s: [
        {
          h: 'Âmbito',
          p: [
            'Estas condições regem os orçamentos, as encomendas e as entregas de módulos LED, barras, tiras, fontes de alimentação e lentes. Se um contrato assinado ou uma nota de encomenda dispuser de outra forma, prevalece esse documento.',
          ],
        },
        {
          h: 'Orçamentos e encomendas',
          p: [
            'Os orçamentos são válidos por 30 dias salvo indicação em contrário e estão sujeitos a existências e à especificação acordada nesse momento. A encomenda vincula-nos quando a confirmamos por escrito.',
          ],
        },
        {
          h: 'Pagamento',
          p: [
            'A condição padrão é 30 % de sinal com a encomenda e o restante contra cópia do conhecimento de embarque, por transferência bancária. Outras condições podem ser acordadas por escrito antes do início da produção.',
          ],
        },
        {
          h: 'Entrega e risco',
          p: [
            'O prazo de produção conta-se a partir da receção do sinal e da aprovação da arte ou da amostra. A entrega segue a regra Incoterms 2020 indicada no orçamento e o risco transmite-se no ponto que essa regra define.',
          ],
        },
        {
          h: 'Garantia',
          p: [
            'Os módulos e as barras têm três anos de garantia contra defeitos de material e fabrico, desde que utilizados dentro dos limites elétricos e térmicos da ficha técnica. Ficam de fora danos por sobretensão, polaridade invertida, entrada de água depois de aberto o selo e reparações feitas sem o nosso acordo.',
          ],
        },
        {
          h: 'Responsabilidade e lei aplicável',
          p: [
            'A nossa responsabilidade limita-se à reparação, substituição ou reembolso da mercadoria em causa; lucros cessantes e danos indiretos estão excluídos. O contrato rege-se pela lei nele indicada e os litígios passam primeiro por negociação e depois pelo foro aí acordado.',
          ],
        },
      ],
    },
  },

  fr: {
    privacy: {
      crumb: 'Confidentialité',
      h1: 'Politique de confidentialité',
      lead: "Ce que nous recevons lorsque vous nous écrivez, pourquoi nous le conservons et comment en demander la suppression.",
      updated: 'Dernière mise à jour : 13 décembre 2026',
      s: [
        {
          h: 'Données collectées',
          p: [
            "Lorsque vous envoyez une demande, nous recevons le nom, la société, l'e-mail, le pays et l'application que vous saisissez dans le formulaire, ainsi que les fichiers joints. Notre serveur enregistre également l'adresse IP, le navigateur et la page demandée à chaque visite, comme tout serveur web.",
          ],
        },
        {
          h: 'Finalités',
          p: [
            "Répondre à votre demande, établir un devis et exécuter la commande si elle se concrétise. Nous conservons l'historique des demandes parce qu'un devis est souvent rouvert des mois plus tard et parce que les règles fiscales et douanières imposent de garder la correspondance commerciale.",
          ],
        },
        {
          h: 'Cookies et mesure',
          p: [
            "Le site ne dépose aucun cookie publicitaire ni de suivi inter-sites et n'utilise pas de pixel de reciblage. La recherche s'appuie sur un index local. Le seul appel à un tiers est un compteur de visites sans cookie, incapable de vous suivre sur un autre site.",
          ],
        },
        {
          h: 'Destinataires',
          p: [
            "Notre équipe commerciale et, lorsque c'est nécessaire à une expédition ou à un paiement, le transporteur, la banque ou le prestataire de messagerie. Nous ne vendons ni ne louons de données de contact, et personne n'est inscrit à une liste d'envoi sans l'avoir demandé.",
          ],
        },
        {
          h: 'Conservation et droits',
          p: [
            `Les dossiers de demande sont conservés pendant la relation commerciale, puis pendant la durée exigée par la fiscalité. Vous pouvez demander une copie, une rectification ou l'effacement à tout moment en écrivant à ${CONTACT} ; nous répondons sous 30 jours. Si vous résidez dans l'EEE ou au Royaume-Uni, vous pouvez aussi saisir votre autorité de contrôle.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Conditions',
      h1: 'Conditions de vente',
      lead: "Le fonctionnement des devis, des commandes, du paiement et de la garantie lorsque vous achetez à LEDLEON.",
      updated: 'Dernière mise à jour : 13 décembre 2026',
      s: [
        {
          h: 'Champ d’application',
          p: [
            "Les présentes conditions régissent les devis, les commandes et les livraisons de modules LED, barres, rubans, alimentations et lentilles. En cas de contrat signé ou de bon de commande contraire, ce document prévaut.",
          ],
        },
        {
          h: 'Devis et commandes',
          p: [
            "Les devis sont valables 30 jours sauf mention contraire, sous réserve de stock et de la spécification arrêtée à ce moment. La commande devient ferme lorsque nous la confirmons par écrit.",
          ],
        },
        {
          h: 'Paiement',
          p: [
            "Conditions standard : 30 % d'acompte à la commande et le solde contre copie du connaissement, par virement bancaire. D'autres conditions peuvent être convenues par écrit avant le lancement de la production.",
          ],
        },
        {
          h: 'Livraison et transfert des risques',
          p: [
            "Le délai de fabrication court à compter de la réception de l'acompte et de la validation du visuel ou de l'échantillon. La livraison suit la règle Incoterms 2020 indiquée sur le devis et les risques sont transférés au point que cette règle définit.",
          ],
        },
        {
          h: 'Garantie',
          p: [
            "Les modules et barres sont garantis trois ans contre les défauts de matière et de fabrication, dans les limites électriques et thermiques de la fiche technique. Sont exclus les dommages par surtension, inversion de polarité, infiltration après ouverture du joint et les réparations effectuées sans notre accord.",
          ],
        },
        {
          h: 'Responsabilité et droit applicable',
          p: [
            "Notre responsabilité se limite à la réparation, au remplacement ou au remboursement des marchandises concernées ; la perte de bénéfice et les dommages indirects sont exclus. Le contrat est régi par le droit qui y est désigné et les litiges passent d'abord par une négociation, puis par la juridiction qui y est convenue.",
          ],
        },
      ],
    },
  },

  de: {
    privacy: {
      crumb: 'Datenschutz',
      h1: 'Datenschutzhinweis',
      lead: 'Was wir erhalten, wenn Sie eine Anfrage senden, warum wir es aufbewahren und wie Sie die Löschung verlangen.',
      updated: 'Zuletzt aktualisiert am 13. Dezember 2026',
      s: [
        {
          h: 'Welche Daten wir erheben',
          p: [
            'Mit einer Anfrage erhalten wir Name, Firma, E-Mail, Land und Anwendungsangaben, die Sie in das Formular eintragen, sowie angehängte Dateien. Der Server protokolliert außerdem IP-Adresse, Browser und angeforderte Seite jedes Besuchs, wie jeder Webserver.',
          ],
        },
        {
          h: 'Wofür wir sie brauchen',
          p: [
            'Um Ihre Anfrage zu beantworten, einen Preis zu kalkulieren und den Auftrag abzuwickeln, falls einer daraus wird. Anfragen bleiben gespeichert, weil ein Angebot oft Monate später wieder aufgegriffen wird und weil steuer- und außenwirtschaftsrechtliche Vorgaben die Aufbewahrung geschäftlicher Korrespondenz verlangen.',
          ],
        },
        {
          h: 'Cookies und Messung',
          p: [
            'Die Seite setzt keine Werbe- oder seitenübergreifenden Cookies und keine Werbepixel. Die Suche läuft über einen lokalen Index. Die einzige Anfrage an Dritte ist ein cookieloser Zähler für Seitenaufrufe, der Sie nicht auf andere Seiten begleiten kann.',
          ],
        },
        {
          h: 'Wer die Daten sieht',
          p: [
            'Unser Vertrieb und, soweit für Versand oder Zahlung nötig, Spedition, Bank oder E-Mail-Dienstleister. Wir verkaufen oder vermieten keine Kontaktdaten, und niemand landet ohne eigene Anmeldung in einem Verteiler.',
          ],
        },
        {
          h: 'Speicherdauer und Ihre Rechte',
          p: [
            `Anfragen bleiben während der Geschäftsbeziehung gespeichert und danach so lange, wie es die Steuergesetze verlangen. Auskunft, Berichtigung oder Löschung können Sie jederzeit unter ${CONTACT} verlangen; wir antworten binnen 30 Tagen. Im EWR und in Großbritannien steht Ihnen zusätzlich die Beschwerde bei der Aufsichtsbehörde offen.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Bedingungen',
      h1: 'Verkaufsbedingungen',
      lead: 'Wie Angebote, Aufträge, Zahlung und Gewährleistung ablaufen, wenn Sie bei LEDLEON kaufen.',
      updated: 'Zuletzt aktualisiert am 13. Dezember 2026',
      s: [
        {
          h: 'Geltungsbereich',
          p: [
            'Diese Bedingungen gelten für Angebote, Aufträge und Lieferungen von LED-Modulen, Leisten, Bändern, Netzteilen und Linsen. Weicht ein unterschriebener Vertrag oder eine Bestellung ab, gilt jenes Dokument.',
          ],
        },
        {
          h: 'Angebote und Aufträge',
          p: [
            'Angebote gelten 30 Tage, sofern nicht anders angegeben, und stehen unter dem Vorbehalt der Verfügbarkeit sowie der zu diesem Zeitpunkt vereinbarten Spezifikation. Verbindlich wird ein Auftrag mit unserer schriftlichen Bestätigung.',
          ],
        },
        {
          h: 'Zahlung',
          p: [
            'Üblich sind 30 % Anzahlung mit dem Auftrag und der Rest gegen Kopie des Konnossements per Überweisung. Andere Konditionen lassen sich vor Produktionsbeginn schriftlich vereinbaren.',
          ],
        },
        {
          h: 'Lieferung und Gefahrübergang',
          p: [
            'Die Lieferzeit läuft ab Zahlungseingang und Freigabe von Druckvorlage oder Muster. Die Lieferung folgt der im Angebot genannten Incoterms-2020-Klausel; die Gefahr geht an dem dort definierten Punkt über.',
          ],
        },
        {
          h: 'Gewährleistung',
          p: [
            'Module und Leisten haben drei Jahre Gewährleistung auf Material- und Fertigungsfehler bei Betrieb innerhalb der elektrischen und thermischen Grenzen des Datenblatts. Ausgenommen sind Schäden durch Überspannung, Verpolung, Wassereintritt nach geöffneter Dichtung und Reparaturen ohne unsere Zustimmung.',
          ],
        },
        {
          h: 'Haftung und Recht',
          p: [
            'Unsere Haftung ist auf Nachbesserung, Ersatz oder Erstattung der betroffenen Ware begrenzt; entgangener Gewinn und Folgeschäden sind ausgeschlossen. Es gilt das im Vertrag genannte Recht; Streitigkeiten werden zuerst verhandelt und danach dem dort vereinbarten Gericht vorgelegt.',
          ],
        },
      ],
    },
  },

  ru: {
    privacy: {
      crumb: 'Конфиденциальность',
      h1: 'Политика конфиденциальности',
      lead: 'Какие данные мы получаем вместе с заявкой, зачем их храним и как потребовать удаления.',
      updated: 'Обновлено 13 декабря 2026 г.',
      s: [
        {
          h: 'Какие данные мы собираем',
          p: [
            'Отправляя заявку, вы передаёте имя, компанию, адрес почты, страну и описание применения, указанные в форме, а также приложенные файлы. Сервер, как и любой веб-сервер, записывает IP-адрес, браузер и запрошенную страницу при каждом посещении.',
          ],
        },
        {
          h: 'Зачем мы их храним',
          p: [
            'Чтобы ответить на заявку, рассчитать цену и выполнить заказ, если он состоится. Переписка сохраняется, потому что к коммерческому предложению часто возвращаются через несколько месяцев, а налоговое и экспортное законодательство требует хранить деловую корреспонденцию.',
          ],
        },
        {
          h: 'Файлы cookie и статистика',
          p: [
            'Сайт не устанавливает рекламные и межсайтовые cookie и не использует рекламные пиксели. Поиск работает на локальном индексе. Единственный сторонний запрос — счётчик просмотров без cookie, который не может отследить вас на других сайтах.',
          ],
        },
        {
          h: 'Кто имеет доступ',
          p: [
            'Наш отдел продаж и, когда это нужно для отправки или оплаты, перевозчик, банк или почтовый сервис. Мы не продаём и не сдаём в аренду контактные данные, и никто не попадает в рассылку без собственного запроса.',
          ],
        },
        {
          h: 'Сроки хранения и ваши права',
          p: [
            `Заявки хранятся, пока действуют деловые отношения, и далее в течение срока, установленного налоговым законодательством. Копию, исправление или удаление можно запросить в любое время по адресу ${CONTACT}; мы отвечаем в течение 30 дней. Покупатели в ЕЭЗ и Великобритании вправе также обратиться в надзорный орган.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Условия',
      h1: 'Условия продажи',
      lead: 'Как оформляются предложения, заказы, оплата и гарантия при покупке у LEDLEON.',
      updated: 'Обновлено 13 декабря 2026 г.',
      s: [
        {
          h: 'Область применения',
          p: [
            'Условия распространяются на предложения, заказы и поставки светодиодных модулей, линеек, лент, блоков питания и линз. Если подписанный договор или заказ предусматривает иное, действует этот документ.',
          ],
        },
        {
          h: 'Предложения и заказы',
          p: [
            'Коммерческое предложение действительно 30 дней, если не указано иное, и зависит от наличия товара и согласованных на тот момент характеристик. Заказ становится обязательным после нашего письменного подтверждения.',
          ],
        },
        {
          h: 'Оплата',
          p: [
            'Стандартные условия — предоплата 30 % с заказом и остаток против копии коносамента банковским переводом. Иные условия согласуются письменно до начала производства.',
          ],
        },
        {
          h: 'Поставка и переход риска',
          p: [
            'Срок изготовления отсчитывается с момента получения предоплаты и утверждения макета или образца. Поставка идёт по указанному в предложении правилу Incoterms 2020, и риск переходит в определённой этим правилом точке.',
          ],
        },
        {
          h: 'Гарантия',
          p: [
            'На модули и линейки действует гарантия три года на дефекты материалов и сборки при работе в электрических и тепловых пределах, указанных в паспорте. Гарантия не покрывает повреждения от перенапряжения, обратной полярности, попадания влаги после вскрытия герметика и ремонта без нашего согласия.',
          ],
        },
        {
          h: 'Ответственность и применимое право',
          p: [
            'Наша ответственность ограничена ремонтом, заменой или возвратом стоимости соответствующего товара; упущенная выгода и косвенные убытки не возмещаются. Договор регулируется указанным в нём правом, споры сначала рассматриваются путём переговоров, затем — в согласованном там органе.',
          ],
        },
      ],
    },
  },

  ar: {
    privacy: {
      crumb: 'الخصوصية',
      h1: 'إشعار الخصوصية',
      lead: 'ما نجمعه عند إرسال طلب عرض سعر، وسبب الاحتفاظ به ومدة بقائه، وكيفية طلب نسخة منه أو حذفه.',
      updated: 'آخر تحديث: 13 ديسمبر 2026',
      s: [
        {
          h: 'ما نجمعه',
          p: [
            'عند إرسال طلب نستلم الاسم والشركة والبريد الإلكتروني والبلد وتفاصيل التطبيق التي تكتبها في النموذج، إضافة إلى أي ملف ترفقه. ويسجّل الخادم كذلك عنوان IP والمتصفح والصفحة المطلوبة في كل زيارة، كما يفعل أي خادم ويب.',
          ],
        },
        {
          h: 'لماذا نحتفظ بها',
          p: [
            'للرد على طلبك وتسعير المنتج وتنفيذ الطلب إن تم. نحتفظ بسجل الطلبات لأن عرض السعر يُستأنف غالبًا بعد أشهر، ولأن الأنظمة الضريبية والجمركية تُلزم بالاحتفاظ بالمراسلات التجارية.',
          ],
        },
        {
          h: 'ملفات تعريف الارتباط والقياس',
          p: [
            'لا يضع الموقع ملفات ارتباط إعلانية أو عابرة للمواقع، ولا يستخدم بكسلات إعلانية. يعمل البحث على فهرس محلي. والطلب الخارجي الوحيد هو عدّاد زيارات بلا ملفات ارتباط، لا يستطيع تتبّعك إلى موقع آخر.',
          ],
        },
        {
          h: 'من يطّلع عليها',
          p: [
            'فريق المبيعات لدينا، وعند الحاجة إلى شحن أو دفع: شركة الشحن أو البنك أو مزوّد البريد. لا نبيع بيانات الاتصال أو نؤجّرها، ولا يُضاف أحد إلى قائمة بريدية دون طلبه.',
          ],
        },
        {
          h: 'مدة الاحتفاظ وحقوقك',
          p: [
            `تُحفظ ملفات الطلبات ما دامت العلاقة التجارية قائمة، ثم للمدة التي تفرضها الأنظمة الضريبية. يمكنك طلب نسخة أو تصحيح أو حذف في أي وقت بالكتابة إلى ${CONTACT}، ونرد خلال 30 يومًا. ولمشتري المنطقة الاقتصادية الأوروبية والمملكة المتحدة حق الشكوى لدى هيئة الرقابة المحلية.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'الشروط',
      h1: 'شروط البيع',
      lead: 'كيف تسير عروض الأسعار والطلبات والدفع ومدة التسليم والضمان عند الشراء من LEDLEON، وكيف تُحل الخلافات.',
      updated: 'آخر تحديث: 13 ديسمبر 2026',
      s: [
        {
          h: 'النطاق',
          p: [
            'تسري هذه الشروط على عروض الأسعار والطلبات وتسليم وحدات LED والشرائح والأشرطة ومصادر التغذية والعدسات. وإذا نصّ عقد موقّع أو أمر شراء على غير ذلك، تكون العبرة بذلك المستند.',
          ],
        },
        {
          h: 'العروض والطلبات',
          p: [
            'يظل عرض السعر صالحًا 30 يومًا ما لم يُذكر خلاف ذلك، وهو مرهون بالتوافر بالمواصفة المتفق عليها وقت العرض. ويصبح الطلب ملزمًا عند تأكيدنا الكتابي.',
          ],
        },
        {
          h: 'الدفع',
          p: [
            'الشروط القياسية دفعة مقدمة 30% مع الطلب والباقي مقابل نسخة من بوليصة الشحن عبر تحويل بنكي. ويمكن الاتفاق كتابةً على شروط أخرى قبل بدء الإنتاج.',
          ],
        },
        {
          h: 'التسليم وانتقال المخاطر',
          p: [
            'تُحتسب مدة التصنيع من استلام الدفعة المقدمة واعتماد التصميم أو العيّنة. ويجري التسليم وفق قاعدة Incoterms 2020 المذكورة في العرض، وتنتقل المخاطر عند النقطة التي تحددها تلك القاعدة.',
          ],
        },
        {
          h: 'الضمان',
          p: [
            'تحمل الوحدات والشرائح ضمانًا لثلاث سنوات ضد عيوب المواد والتصنيع عند التشغيل داخل الحدود الكهربائية والحرارية في ورقة البيانات. ولا يشمل الضمان التلف الناتج عن فرط الجهد أو عكس القطبية أو دخول الماء بعد فتح مانع التسريب أو الإصلاح دون موافقتنا.',
          ],
        },
        {
          h: 'المسؤولية والقانون الواجب التطبيق',
          p: [
            'تقتصر مسؤوليتنا على الإصلاح أو الاستبدال أو استرداد قيمة البضاعة المعنية، ولا تُغطى الأرباح الفائتة والأضرار غير المباشرة. ويخضع العقد للقانون المسمّى فيه، وتُحال النزاعات أولًا إلى التفاوض ثم إلى الجهة المتفق عليها فيه.',
          ],
        },
      ],
    },
  },

  it: {
    privacy: {
      crumb: 'Privacy',
      h1: 'Informativa sulla privacy',
      lead: 'Cosa raccogliamo quando ci invii una richiesta, perché lo conserviamo e come chiederne la cancellazione.',
      updated: 'Ultimo aggiornamento: 13 dicembre 2026',
      s: [
        {
          h: 'Cosa raccogliamo',
          p: [
            "Quando invii una richiesta riceviamo nome, azienda, e-mail, paese e dettagli applicativi inseriti nel modulo, oltre agli allegati. Il server registra inoltre indirizzo IP, browser e pagina richiesta a ogni visita, come qualsiasi server web.",
          ],
        },
        {
          h: 'Perché li conserviamo',
          p: [
            "Per rispondere alla richiesta, quotare un prezzo ed evadere l'ordine se viene confermato. Conserviamo lo storico perché un preventivo viene spesso ripreso mesi dopo e perché le norme fiscali e doganali impongono di mantenere la corrispondenza commerciale.",
          ],
        },
        {
          h: 'Cookie e misurazione',
          p: [
            "Il sito non imposta cookie pubblicitari o inter-sito e non usa pixel di remarketing. La ricerca funziona su un indice locale. L'unica chiamata a terzi è un contatore di visite senza cookie, che non può seguirti su altri siti.",
          ],
        },
        {
          h: 'Chi li vede',
          p: [
            "Il nostro team commerciale e, quando serve per una spedizione o un pagamento, corriere, banca o provider di posta. Non vendiamo né affittiamo dati di contatto e nessuno viene inserito in una lista senza averlo chiesto.",
          ],
        },
        {
          h: 'Conservazione e diritti',
          p: [
            `Le richieste restano archiviate finché il rapporto commerciale è attivo e poi per il periodo richiesto dalle norme fiscali. Puoi chiedere copia, rettifica o cancellazione in qualsiasi momento scrivendo a ${CONTACT}; rispondiamo entro 30 giorni. Chi risiede nel SEE o nel Regno Unito può inoltre rivolgersi all'autorità di controllo.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Condizioni',
      h1: 'Condizioni di vendita',
      lead: 'Come funzionano preventivi, ordini, pagamento e garanzia quando acquisti da LEDLEON.',
      updated: 'Ultimo aggiornamento: 13 dicembre 2026',
      s: [
        {
          h: 'Ambito',
          p: [
            "Queste condizioni regolano preventivi, ordini e consegne di moduli LED, barre, strisce, alimentatori e lenti. Se un contratto firmato o un ordine di acquisto dispone diversamente, prevale quel documento.",
          ],
        },
        {
          h: 'Preventivi e ordini',
          p: [
            "I preventivi valgono 30 giorni salvo indicazione contraria e sono soggetti alla disponibilità e alla specifica concordata in quel momento. L'ordine diventa vincolante con la nostra conferma scritta.",
          ],
        },
        {
          h: 'Pagamento',
          p: [
            "Condizione standard: 30% di acconto con l'ordine e saldo contro copia della polizza di carico, tramite bonifico. Altre condizioni si possono concordare per iscritto prima di avviare la produzione.",
          ],
        },
        {
          h: 'Consegna e rischio',
          p: [
            "Il tempo di produzione decorre dal ricevimento dell'acconto e dall'approvazione del file o del campione. La consegna segue la regola Incoterms 2020 indicata nel preventivo e il rischio passa nel punto definito da quella regola.",
          ],
        },
        {
          h: 'Garanzia',
          p: [
            "Moduli e barre hanno tre anni di garanzia per difetti di materiale e fabbricazione, se impiegati entro i limiti elettrici e termici della scheda tecnica. Sono esclusi danni da sovratensione, polarità invertita, infiltrazioni dopo l'apertura della guarnizione e riparazioni eseguite senza il nostro accordo.",
          ],
        },
        {
          h: 'Responsabilità e legge applicabile',
          p: [
            "La nostra responsabilità è limitata alla riparazione, sostituzione o rimborso della merce interessata; lucro cessante e danni indiretti sono esclusi. Il contratto è regolato dalla legge in esso indicata e le controversie passano prima dalla trattativa, poi dal foro ivi convenuto.",
          ],
        },
      ],
    },
  },

  ja: {
    privacy: {
      crumb: 'プライバシー',
      h1: 'プライバシーポリシー',
      lead: 'お問い合わせの際に受け取る情報、保管する理由、削除のご依頼方法について。',
      updated: '最終更新 2026年12月13日',
      s: [
        {
          h: '取得する情報',
          p: [
            'お問い合わせフォームにご記入いただいたお名前、会社名、メールアドレス、国、用途の内容と、添付ファイルを取得します。あわせて、通常のウェブサーバーと同様に、アクセスごとの IP アドレス、ブラウザ、要求されたページを記録します。',
          ],
        },
        {
          h: '利用目的',
          p: [
            'お問い合わせへの回答、お見積りの作成、ご注文いただいた場合の履行に使用します。見積りは数か月後に再検討されることが多く、また税務・輸出関連の法令により商業通信の保存が求められるため、履歴を保管します。',
          ],
        },
        {
          h: 'Cookie と計測',
          p: [
            '広告目的の Cookie やサイト間の追跡 Cookie は使用せず、広告ピクセルも設置していません。検索はサイト内のローカルインデックスで動作します。外部への通信は Cookie を使わない閲覧数カウンターのみで、他のサイトでの行動を追跡することはできません。',
          ],
        },
        {
          h: '閲覧できる範囲',
          p: [
            '当社の営業担当、および出荷や決済に必要な運送会社・銀行・メール配信事業者です。連絡先データの販売や貸与は行わず、ご希望なくメール配信リストに追加することもありません。',
          ],
        },
        {
          h: '保管期間とお客様の権利',
          p: [
            `お問い合わせの記録は取引関係が続く間、その後は税法が定める期間保管します。写しの交付、訂正、削除は ${CONTACT} までご連絡いただければいつでも承り、30 日以内に回答します。EEA および英国にお住まいの方は、所轄の監督機関に申し立てることもできます。`,
          ],
        },
      ],
    },
    terms: {
      crumb: '取引条件',
      h1: '販売条件',
      lead: 'LEDLEON からのご購入における見積り、ご注文、お支払い、保証の条件です。',
      updated: '最終更新 2026年12月13日',
      s: [
        {
          h: '適用範囲',
          p: [
            '本条件は、LED モジュール、バー、テープ、電源、レンズの見積り、ご注文、納品に適用されます。署名済みの契約書や発注書に別段の定めがある場合は、その文書が優先します。',
          ],
        },
        {
          h: '見積りとご注文',
          p: [
            '見積りは別段の記載がない限り 30 日間有効で、在庫とその時点で合意した仕様に依存します。ご注文は当社が書面で確認した時点で確定します。',
          ],
        },
        {
          h: 'お支払い',
          p: [
            '標準条件は、ご注文時の 30% 前払いと、船荷証券の写しと引き換えの残金のお振込みです。生産開始前に書面で別条件を合意することもできます。',
          ],
        },
        {
          h: '納期と危険の移転',
          p: [
            '製造期間は前払いの入金と、デザインまたはサンプルの承認から起算します。納品は見積りに記載の Incoterms 2020 の規則に従い、危険はその規則が定める時点で移転します。',
          ],
        },
        {
          h: '保証',
          p: [
            'モジュールとバーは、データシートの電気的・熱的範囲内でのご使用を条件に、材料および製造上の不具合に対し 3 年間保証します。過電圧、逆接続、封止を開いた後の浸水、当社の同意のない修理による損傷は対象外です。',
          ],
        },
        {
          h: '責任と準拠法',
          p: [
            '当社の責任は対象製品の修理、交換、返金に限られ、逸失利益や間接損害は含みません。契約は契約書に定める法に準拠し、紛争はまず協議、その後は同書で合意した機関に付託します。',
          ],
        },
      ],
    },
  },

  ko: {
    privacy: {
      crumb: '개인정보',
      h1: '개인정보 처리방침',
      lead: '문의를 보내실 때 수집하는 정보, 보관하는 이유, 삭제를 요청하는 방법입니다.',
      updated: '최종 수정 2026년 12월 13일',
      s: [
        {
          h: '수집하는 정보',
          p: [
            '문의 양식에 입력하신 이름, 회사명, 이메일, 국가, 적용 분야와 첨부 파일을 받습니다. 또한 모든 웹 서버와 마찬가지로 접속 시 IP 주소, 브라우저, 요청한 페이지를 기록합니다.',
          ],
        },
        {
          h: '보관하는 이유',
          p: [
            '문의에 답변하고 가격을 산출하며, 주문으로 이어질 경우 이를 이행하기 위해서입니다. 견적은 몇 달 뒤 다시 검토되는 경우가 많고, 세무·수출 관련 법규상 상업 서신 보관이 요구되므로 기록을 유지합니다.',
          ],
        },
        {
          h: '쿠키와 측정',
          p: [
            '광고 쿠키나 사이트 간 추적 쿠키를 사용하지 않으며 광고 픽셀도 설치하지 않습니다. 검색은 사이트 내 색인으로 동작합니다. 외부 요청은 쿠키를 쓰지 않는 조회수 카운터 하나뿐이며 다른 사이트에서의 활동을 추적할 수 없습니다.',
          ],
        },
        {
          h: '열람 범위',
          p: [
            '당사 영업팀과, 배송이나 결제에 필요한 운송사·은행·메일 발송 대행사입니다. 연락처 데이터를 판매하거나 대여하지 않으며, 요청 없이 메일 목록에 추가하지 않습니다.',
          ],
        },
        {
          h: '보관 기간과 권리',
          p: [
            `문의 기록은 거래 관계가 유지되는 동안, 이후에는 세법이 정한 기간 동안 보관합니다. 사본·정정·삭제는 ${CONTACT}로 언제든 요청하실 수 있으며 30일 이내에 답변합니다. EEA 및 영국 거주자는 감독 당국에 진정을 제기할 수도 있습니다.`,
          ],
        },
      ],
    },
    terms: {
      crumb: '거래 조건',
      h1: '판매 조건',
      lead: 'LEDLEON에서 구매하실 때 견적, 주문, 결제, 보증이 어떻게 진행되는지 안내합니다.',
      updated: '최종 수정 2026년 12월 13일',
      s: [
        {
          h: '적용 범위',
          p: [
            '본 조건은 LED 모듈, 바, 스트립, 전원장치, 렌즈의 견적·주문·납품에 적용됩니다. 서명된 계약서나 발주서에 다른 정함이 있으면 그 문서가 우선합니다.',
          ],
        },
        {
          h: '견적과 주문',
          p: [
            '견적은 별도 표기가 없으면 30일간 유효하며, 재고와 당시 합의한 사양에 따릅니다. 주문은 당사가 서면으로 확인할 때 확정됩니다.',
          ],
        },
        {
          h: '결제',
          p: [
            '표준 조건은 주문 시 30% 선금, 잔금은 선하증권 사본과 상환으로 은행 송금입니다. 생산 시작 전에 서면으로 다른 조건을 합의할 수 있습니다.',
          ],
        },
        {
          h: '납기와 위험 이전',
          p: [
            '제조 기간은 선금 입금과 도안 또는 샘플 승인 시점부터 계산합니다. 납품은 견적에 명시된 Incoterms 2020 규칙을 따르며, 위험은 그 규칙이 정한 지점에서 이전됩니다.',
          ],
        },
        {
          h: '보증',
          p: [
            '모듈과 바는 데이터시트의 전기적·열적 한도 내 사용을 조건으로 재료 및 제조 결함에 대해 3년간 보증합니다. 과전압, 극성 역결선, 밀봉 개봉 후 침수, 당사 동의 없는 수리에 의한 손상은 제외됩니다.',
          ],
        },
        {
          h: '책임과 준거법',
          p: [
            '당사 책임은 해당 제품의 수리·교체·환불로 한정되며 일실이익과 간접 손해는 포함하지 않습니다. 계약은 계약서에 기재된 법에 따르며, 분쟁은 우선 협의하고 이후 그 문서에서 합의한 기관에 회부합니다.',
          ],
        },
      ],
    },
  },

  vi: {
    privacy: {
      crumb: 'Quyền riêng tư',
      h1: 'Thông báo quyền riêng tư',
      lead: 'Chúng tôi thu thập gì khi bạn gửi yêu cầu, vì sao lưu giữ và cách yêu cầu xóa.',
      updated: 'Cập nhật lần cuối: 13/12/2026',
      s: [
        {
          h: 'Chúng tôi thu thập gì',
          p: [
            'Khi bạn gửi yêu cầu, chúng tôi nhận tên, công ty, email, quốc gia và thông tin ứng dụng bạn nhập vào biểu mẫu, cùng tệp đính kèm. Máy chủ cũng ghi lại địa chỉ IP, trình duyệt và trang được yêu cầu mỗi lần truy cập, như mọi máy chủ web.',
          ],
        },
        {
          h: 'Vì sao lưu giữ',
          p: [
            'Để trả lời yêu cầu, báo giá và thực hiện đơn hàng nếu có. Hồ sơ được giữ lại vì báo giá thường được mở lại sau nhiều tháng, và vì quy định thuế, xuất khẩu buộc phải lưu thư từ thương mại.',
          ],
        },
        {
          h: 'Cookie và đo lường',
          p: [
            'Trang không đặt cookie quảng cáo hay theo dõi giữa các trang, không dùng pixel quảng cáo. Tìm kiếm chạy trên chỉ mục nội bộ. Yêu cầu bên thứ ba duy nhất là bộ đếm lượt xem không cookie, không thể theo dõi bạn sang trang khác.',
          ],
        },
        {
          h: 'Ai được xem',
          p: [
            'Bộ phận kinh doanh của chúng tôi và, khi cần cho việc gửi hàng hoặc thanh toán, đơn vị vận chuyển, ngân hàng hoặc nhà cung cấp email. Chúng tôi không bán hay cho thuê dữ liệu liên hệ, và không ai bị thêm vào danh sách gửi thư khi chưa yêu cầu.',
          ],
        },
        {
          h: 'Thời gian lưu và quyền của bạn',
          p: [
            `Hồ sơ yêu cầu được lưu trong thời gian quan hệ thương mại còn hiệu lực và sau đó theo thời hạn luật thuế quy định. Bạn có thể yêu cầu bản sao, chỉnh sửa hoặc xóa bất cứ lúc nào bằng cách viết tới ${CONTACT}; chúng tôi phản hồi trong 30 ngày. Người mua ở EEA hoặc Anh cũng có thể khiếu nại cơ quan giám sát tại địa phương.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Điều khoản',
      h1: 'Điều khoản bán hàng',
      lead: 'Báo giá, đơn hàng, thanh toán, thời gian giao hàng và bảo hành khi bạn mua từ LEDLEON.',
      updated: 'Cập nhật lần cuối: 13/12/2026',
      s: [
        {
          h: 'Phạm vi',
          p: [
            'Điều khoản này áp dụng cho báo giá, đơn hàng và giao hàng module LED, thanh bar, dây LED, nguồn và thấu kính. Nếu hợp đồng đã ký hoặc đơn đặt hàng có quy định khác thì văn bản đó được ưu tiên.',
          ],
        },
        {
          h: 'Báo giá và đơn hàng',
          p: [
            'Báo giá có hiệu lực 30 ngày trừ khi có quy định khác, phụ thuộc tồn kho và thông số kỹ thuật đã thống nhất tại thời điểm đó. Đơn hàng có hiệu lực ràng buộc khi chúng tôi xác nhận bằng văn bản.',
          ],
        },
        {
          h: 'Thanh toán',
          p: [
            'Điều kiện tiêu chuẩn là tạm ứng 30% khi đặt hàng và phần còn lại thanh toán khi nhận bản sao vận đơn, bằng chuyển khoản. Các điều kiện khác có thể thỏa thuận bằng văn bản trước khi bắt đầu sản xuất.',
          ],
        },
        {
          h: 'Giao hàng và rủi ro',
          p: [
            'Thời gian sản xuất tính từ khi nhận tạm ứng và duyệt mẫu thiết kế hoặc mẫu hàng. Giao hàng theo điều kiện Incoterms 2020 ghi trong báo giá, rủi ro chuyển tại điểm mà điều kiện đó quy định.',
          ],
        },
        {
          h: 'Bảo hành',
          p: [
            'Module và thanh bar được bảo hành ba năm cho lỗi vật liệu và chế tạo khi vận hành trong giới hạn điện và nhiệt của tài liệu kỹ thuật. Không bảo hành hư hỏng do quá áp, đảo cực, nước vào sau khi mở keo niêm phong và sửa chữa không có sự đồng ý của chúng tôi.',
          ],
        },
        {
          h: 'Trách nhiệm và luật áp dụng',
          p: [
            'Trách nhiệm của chúng tôi giới hạn ở việc sửa chữa, thay thế hoặc hoàn tiền hàng hóa liên quan; không bao gồm lợi nhuận bị mất và thiệt hại gián tiếp. Hợp đồng theo luật ghi trong hợp đồng, tranh chấp trước hết được thương lượng, sau đó đưa ra cơ quan đã thỏa thuận trong đó.',
          ],
        },
      ],
    },
  },

  th: {
    privacy: {
      crumb: 'ความเป็นส่วนตัว',
      h1: 'ประกาศความเป็นส่วนตัว',
      lead: 'เราเก็บข้อมูลใดเมื่อคุณส่งคำขอ เพราะเหตุใดจึงเก็บไว้ และจะขอลบได้อย่างไร',
      updated: 'อัปเดตล่าสุด 13 ธันวาคม 2026',
      s: [
        {
          h: 'ข้อมูลที่เราเก็บ',
          p: [
            'เมื่อคุณส่งคำขอ เราจะได้รับชื่อ บริษัท อีเมล ประเทศ และรายละเอียดการใช้งานที่คุณกรอกในแบบฟอร์ม รวมถึงไฟล์ที่แนบมา เซิร์ฟเวอร์ยังบันทึกที่อยู่ IP เบราว์เซอร์ และหน้าที่ร้องขอในแต่ละครั้ง เหมือนเว็บเซิร์ฟเวอร์ทั่วไป',
          ],
        },
        {
          h: 'เหตุผลที่เก็บ',
          p: [
            'เพื่อตอบคำขอ เสนอราคา และดำเนินการสั่งซื้อหากเกิดขึ้น เราศึกษาประวัติคำขอเพราะใบเสนอราคามักถูกนำกลับมาพิจารณาอีกหลายเดือนต่อมา และเพราะกฎหมายภาษีและการส่งออกกำหนดให้เก็บจดหมายทางพาณิชย์',
          ],
        },
        {
          h: 'คุกกี้และการวัดผล',
          p: [
            'เว็บไซต์ไม่ตั้งคุกกี้โฆษณาหรือคุกกี้ติดตามข้ามเว็บไซต์ และไม่ใช้พิกเซลโฆษณา การค้นหาทำงานบนดัชนีภายในเว็บไซต์ การเรียกต่อบุคคลที่สามมีเพียงตัวนับการเข้าชมที่ไม่ใช้คุกกี้ ซึ่งไม่สามารถติดตามคุณไปยังเว็บอื่นได้',
          ],
        },
        {
          h: 'ผู้ที่เข้าถึงข้อมูล',
          p: [
            'ทีมขายของเรา และเมื่อจำเป็นต่อการจัดส่งหรือการชำระเงิน ผู้ขนส่ง ธนาคาร หรือผู้ให้บริการอีเมล เราไม่ขายหรือให้เช่าข้อมูลติดต่อ และจะไม่เพิ่มใครเข้าทำเนียบอีเมลโดยไม่ได้ขอ',
          ],
        },
        {
          h: 'ระยะเวลาเก็บและสิทธิของคุณ',
          p: [
            `ข้อมูลคำขอจะถูกเก็บตลอดระยะเวลาที่ความสัมพันธ์ทางธุรกิจยังดำเนินอยู่ และหลังจากนั้นตามระยะเวลาที่กฎหมายภาษีกำหนด คุณขอสำเนา แก้ไข หรือลบได้ทุกเมื่อโดยเขียนถึง ${CONTACT} เราตอบภายใน 30 วัน ผู้ซื้อในเขต EEA หรือสหราชอาณาจักรยังร้องเรียนต่อหน่วยงานกำกับดูแลในประเทศได้`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'เงื่อนไข',
      h1: 'เงื่อนไขการขาย',
      lead: 'ใบเสนอราคา คำสั่งซื้อ การชำระเงิน และการรับประกัน เมื่อคุณซื้อจาก LEDLEON',
      updated: 'อัปเดตล่าสุด 13 ธันวาคม 2026',
      s: [
        {
          h: 'ขอบเขต',
          p: [
            'เงื่อนไขนี้ใช้กับใบเสนอราคา คำสั่งซื้อ และการส่งมอบโมดูล LED บาร์แถบไฟ แหล่งจ่ายไฟ และเลนส์ หากสัญญาที่ลงนามหรือใบสั่งซื้อกำหนดไว้เป็นอย่างอื่น ให้ยึดเอกสารนั้น',
          ],
        },
        {
          h: 'ใบเสนอราคาและคำสั่งซื้อ',
          p: [
            'ใบเสนอราคามีอายุ 30 วัน เว้นแต่ระบุไว้เป็นอย่างอื่น และขึ้นอยู่กับสินค้าคงคลังและข้อกำหนดที่ตกลงกัน ณ ขณะนั้น คำสั่งซื้อมีผลผูกพันเมื่อเรายืนยันเป็นลายลักษณ์อักษร',
          ],
        },
        {
          h: 'การชำระเงิน',
          p: [
            'เงื่อนไขมาตรฐานคือมัดจำ 30% พร้อมคำสั่งซื้อ และชำระส่วนที่เหลือเมื่อได้รับสำเนาใบตราส่ง ผ่านการโอนเงินผ่านธนาคาร สามารถตกลงเงื่อนไขอื่นเป็นลายลักษณ์อักษรก่อนเริ่มผลิต',
          ],
        },
        {
          h: 'การส่งมอบและความเสี่ยง',
          p: [
            'ระยะเวลาผลิตนับจากวันที่ได้รับมัดจำและอนุมัติแบบหรือตัวอย่าง การส่งมอบเป็นไปตามเงื่อนไข Incoterms 2020 ที่ระบุในใบเสนอราคา และความเสี่ยงโอน ณ จุดที่เงื่อนไขนั้นกำหนด',
          ],
        },
        {
          h: 'การรับประกัน',
          p: [
            'โมดูลและบาร์รับประกันสามปีสำหรับข้อบกพร่องด้านวัสดุและงานผลิต เมื่อใช้งานภายในขีดจำกัดทางไฟฟ้าและความร้อนตามเอกสารข้อมูล ไม่รวมความเสียหายจากแรงดันเกิน การต่อขั้วกลับ น้ำเข้า หลังเปิดซีล และการซ่อมโดยไม่ได้รับความยินยอมจากเรา',
          ],
        },
        {
          h: 'ความรับผิดและกฎหมาย',
          p: [
            'ความรับผิดของเราจำกัดเฉพาะการซ่อม การเปลี่ยน หรือการคืนเงินสินค้าที่เกี่ยวข้อง ไม่รวมกำไรที่สูญเสียและความเสียหายทางอ้อม สัญญาอยู่ภายใต้กฎหมายที่ระบุไว้ในสัญญา ข้อพิพาทจะเจรจก่อน แล้วจึงไปยังองค์กรที่ตกลงกันไว้',
          ],
        },
      ],
    },
  },


  pl: {
    privacy: {
      crumb: 'Prywatność',
      h1: 'Informacja o prywatności',
      lead: 'Co zbieramy, gdy wysyłasz zapytanie, dlaczego to przechowujemy i jak poprosić o usunięcie.',
      updated: 'Ostatnia aktualizacja: 13 grudnia 2026',
      s: [
        {
          h: 'Jakie dane zbieramy',
          p: [
            'Gdy wysyłasz zapytanie, otrzymujemy imię, firmę, adres e-mail, kraj i opis zastosowania wpisane w formularzu oraz załączone pliki. Serwer zapisuje też adres IP, przeglądarkę i żądaną stronę przy każdej wizycie, jak każdy serwer WWW.',
          ],
        },
        {
          h: 'Po co je przechowujemy',
          p: [
            'Aby odpowiedzieć na zapytanie, wycenić produkt i zrealizować zamówienie, jeśli do niego dojdzie. Historię zapytań zachowujemy, bo oferta bywa wznawiana po miesiącach, a przepisy podatkowe i eksportowe nakazują przechowywanie korespondencji handlowej.',
          ],
        },
        {
          h: 'Pliki cookie i pomiar',
          p: [
            'Witryna nie ustawia plików cookie reklamowych ani śledzących między serwisami i nie używa pikseli reklamowych. Wyszukiwanie działa na lokalnym indeksie. Jedynym żądaniem do stron trzecich jest licznik odsłon bez plików cookie, który nie może śledzić Cię w innych serwisach.',
          ],
        },
        {
          h: 'Kto ma dostęp',
          p: [
            'Nasz zespół sprzedaży oraz, gdy wymaga tego wysyłka lub płatność, przewoźnik, bank lub dostawca poczty. Nie sprzedajemy ani nie wynajmujemy danych kontaktowych i nikt nie trafia na listę mailingową bez własnej prośby.',
          ],
        },
        {
          h: 'Okres przechowywania i prawa',
          p: [
            `Zapytania przechowujemy przez czas trwania relacji handlowej, a następnie przez okres wymagany przepisami podatkowymi. Kopię, sprostowanie lub usunięcie możesz zamówić w każdej chwili, pisząc na ${CONTACT}; odpowiadamy w ciągu 30 dni. Kupujący w EOG i Wielkiej Brytanii mogą też złożyć skargę do organu nadzorczego.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Warunki',
      h1: 'Warunki sprzedaży',
      lead: 'Jak działają oferty, zamówienia, płatność i gwarancja przy zakupie u LEDLEON.',
      updated: 'Ostatnia aktualizacja: 13 grudnia 2026',
      s: [
        {
          h: 'Zakres',
          p: [
            'Warunki obejmują oferty, zamówienia i dostawy modułów LED, listew, taśm, zasilaczy i soczewek. Jeśli podpisana umowa lub zamówienie stanowi inaczej, pierwszeństwo ma ten dokument.',
          ],
        },
        {
          h: 'Oferty i zamówienia',
          p: [
            'Oferty są ważne 30 dni, o ile nie zaznaczono inaczej, i zależą od stanu magazynowego oraz specyfikacji uzgodnionej w danym momencie. Zamówienie staje się wiążące po naszym pisemnym potwierdzeniu.',
          ],
        },
        {
          h: 'Płatność',
          p: [
            'Warunki standardowe to 30% zaliczki przy zamówieniu i reszta przeciw kopii konosamentu, przelewem bankowym. Inne warunki można uzgodnić pisemnie przed rozpoczęciem produkcji.',
          ],
        },
        {
          h: 'Dostawa i ryzyko',
          p: [
            'Czas produkcji liczy się od wpłaty zaliczki i zatwierdzenia projektu lub próbki. Dostawa odbywa się według reguły Incoterms 2020 wskazanej w ofercie, a ryzyko przechodzi w punkcie określonym przez tę regułę.',
          ],
        },
        {
          h: 'Gwarancja',
          p: [
            'Moduły i listwy mają trzyletnią gwarancję na wady materiałowe i wykonawcze przy pracy w granicach elektrycznych i termicznych z karty katalogowej. Gwarancja nie obejmuje uszkodzeń od przepięcia, odwrotnej polaryzacji, zalania po otwarciu uszczelnienia i napraw wykonanych bez naszej zgody.',
          ],
        },
        {
          h: 'Odpowiedzialność i prawo',
          p: [
            'Nasza odpowiedzialność ogranicza się do naprawy, wymiany lub zwrotu ceny dotyczącego towaru; utracone korzyści i szkody pośrednie są wyłączone. Umowa podlega prawu w niej wskazanemu, a spory rozstrzyga się najpierw w negocjacjach, potem w uzgodnionym tam forum.',
          ],
        },
      ],
    },
  },

  nl: {
    privacy: {
      crumb: 'Privacy',
      h1: 'Privacyverklaring',
      lead: 'Wat we ontvangen als u een aanvraag stuurt, waarom we het bewaren en hoe u verwijdering vraagt.',
      updated: 'Laatst bijgewerkt: 13 december 2026',
      s: [
        {
          h: 'Wat we verzamelen',
          p: [
            'Bij een aanvraag ontvangen we de naam, het bedrijf, het e-mailadres, het land en de toepassing die u in het formulier invult, plus bijlagen. De server legt daarnaast bij elk bezoek het IP-adres, de browser en de opgevraagde pagina vast, zoals elke webserver.',
          ],
        },
        {
          h: 'Waarom we het bewaren',
          p: [
            'Om uw aanvraag te beantwoorden, een prijs op te stellen en de order uit te voeren als die volgt. Aanvragen blijven bewaard omdat een offerte vaak maanden later opnieuw wordt bekeken en omdat fiscale en exportregels handelscorrespondentie verplicht stellen.',
          ],
        },
        {
          h: 'Cookies en meting',
          p: [
            'De site plaatst geen advertentie- of cross-site cookies en gebruikt geen advertentiepixels. Zoeken werkt op een lokale index. De enige externe aanvraag is een cookieloze bezoekersteller die u niet naar andere sites kan volgen.',
          ],
        },
        {
          h: 'Wie het ziet',
          p: [
            'Ons verkoopteam en, waar nodig voor verzending of betaling, de koerier, bank of e-mailprovider. We verkopen of verhuren geen contactgegevens en niemand komt zonder eigen aanmelding op een mailinglijst.',
          ],
        },
        {
          h: 'Bewaartermijn en uw rechten',
          p: [
            `Aanvragen worden bewaard zolang de handelsrelatie loopt en daarna zolang de belastingwetgeving dat eist. Een kopie, correctie of verwijdering kunt u altijd aanvragen via ${CONTACT}; we antwoorden binnen 30 dagen. Kopers in de EER of het Verenigd Koninkrijk kunnen ook bij hun toezichthouder klagen.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Voorwaarden',
      h1: 'Verkoopvoorwaarden',
      lead: 'Hoe offertes, orders, betaling en garantie werken wanneer u bij LEDLEON koopt.',
      updated: 'Laatst bijgewerkt: 13 december 2026',
      s: [
        {
          h: 'Toepassing',
          p: [
            'Deze voorwaarden gelden voor offertes, orders en leveringen van led-modules, balken, strips, voedingen en lenzen. Wijkt een ondertekend contract of een inkooporder af, dan geldt dat document.',
          ],
        },
        {
          h: 'Offertes en orders',
          p: [
            'Offertes zijn 30 dagen geldig tenzij anders vermeld en afhankelijk van voorraad en de op dat moment overeengekomen specificatie. Een order is bindend zodra wij die schriftelijk bevestigen.',
          ],
        },
        {
          h: 'Betaling',
          p: [
            'Standaard is 30% aanbetaling bij de order en het restant tegen kopie van het cognossement, per bankoverschrijving. Andere voorwaarden kunnen schriftelijk worden afgesproken voordat de productie begint.',
          ],
        },
        {
          h: 'Levering en risico',
          p: [
            'De levertijd loopt vanaf ontvangst van de aanbetaling en goedkeuring van het drukwerk of monster. Levering volgt de in de offerte genoemde Incoterms 2020-regel en het risico gaat over op het punt dat die regel bepaalt.',
          ],
        },
        {
          h: 'Garantie',
          p: [
            'Modules en balken hebben drie jaar garantie op materiaal- en fabricagefouten bij gebruik binnen de elektrische en thermische grenzen van de datasheet. Uitgesloten zijn schade door overspanning, omgekeerde polariteit, waterintreding na het openen van de afdichting en reparaties zonder onze instemming.',
          ],
        },
        {
          h: 'Aansprakelijkheid en recht',
          p: [
            'Onze aansprakelijkheid is beperkt tot reparatie, vervanging of terugbetaling van de betrokken goederen; gederfde winst en gevolgschade zijn uitgesloten. Op het contract is het daarin genoemde recht van toepassing; geschillen gaan eerst naar overleg en daarna naar het daar overeengekomen forum.',
          ],
        },
      ],
    },
  },

  tr: {
    privacy: {
      crumb: 'Gizlilik',
      h1: 'Gizlilik bildirimi',
      lead: 'Teklif isteğinizde hangi bilgileri aldığımız, neden sakladığımız ve silinmesini nasıl talep edebileceğiniz.',
      updated: 'Son güncelleme: 13 Aralık 2026',
      s: [
        {
          h: 'Hangi bilgileri topluyoruz',
          p: [
            'Bir talep gönderdiğinizde formda yazdığınız ad, firma, e-posta, ülke ve uygulama bilgilerini ve eklediğiniz dosyaları alırız. Sunucu ayrıca her ziyarette IP adresini, tarayıcıyı ve istenen sayfayı kaydeder; her web sunucusu gibi.',
          ],
        },
        {
          h: 'Neden saklıyoruz',
          p: [
            'Talebinizi yanıtlamak, fiyat teklifi hazırlamak ve siparişe dönüşürse yerine getirmek için. Teklifler aylar sonra yeniden açılabildiği ve vergi ile ihracat mevzuatı ticari yazışmanın saklanmasını gerektirdiği için kayıtları tutuyoruz.',
          ],
        },
        {
          h: 'Çerezler ve ölçüm',
          p: [
            'Site reklam veya siteler arası izleme çerezi kullanmaz, reklam pikseli çalıştırmaz. Arama yerel bir dizinde çalışır. Tek üçüncü taraf isteği, çerez kullanmayan ve sizi başka sitelerde izleyemeyen bir sayfa görüntüleme sayacıdır.',
          ],
        },
        {
          h: 'Kimler görür',
          p: [
            'Satış ekibimiz ve sevkiyat veya ödeme için gerektiğinde kurye, banka veya e-posta sağlayıcısı. İletişim verilerini satmaz veya kiralamayız; kimse kendi talebi olmadan e-posta listesine eklenmez.',
          ],
        },
        {
          h: 'Saklama süresi ve haklarınız',
          p: [
            `Talep kayıtları ticari ilişki sürdüğü sürece, sonrasında vergi mevzuatının öngördüğü süre boyunca saklanır. Kopya, düzeltme veya silme talebini ${CONTACT} adresine yazarak her zaman iletebilirsiniz; 30 gün içinde yanıtlıyoruz. AEA ve Birleşik Krallık'taki alıcılar yerel denetim otoritesine de şikâyet edebilir.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Koşullar',
      h1: 'Satış koşulları',
      lead: 'LEDLEONdan alım yaptığınızda teklif, sipariş, ödeme ve garanti nasıl işler.',
      updated: 'Son güncelleme: 13 Aralık 2026',
      s: [
        {
          h: 'Kapsam',
          p: [
            'Bu koşullar LED modül, bar, şerit, güç kaynağı ve lens tekliflerini, siparişlerini ve teslimatlarını kapsar. İmzalı sözleşme veya satın alma siparişi aksini öngörüyorsa o belge geçerlidir.',
          ],
        },
        {
          h: 'Teklifler ve siparişler',
          p: [
            'Teklifler aksi belirtilmedikçe 30 gün geçerlidir; stok ve o anda kararlaştırılan şartnameye bağlıdır. Sipariş, yazılı onayımızla bağlayıcı olur.',
          ],
        },
        {
          h: 'Ödeme',
          p: [
            'Standart koşul, siparişle %30 peşin ödeme ve kalan tutarın konşimento kopyası karşılığında banka havalesiyle ödenmesidir. Üretim başlamadan önce yazılı olarak başka koşullar kararlaştırılabilir.',
          ],
        },
        {
          h: 'Teslimat ve risk',
          p: [
            'Üretim süresi peşin ödemenin alınması ve tasarım veya numunenin onaylanmasıyla başlar. Teslimat teklifte belirtilen Incoterms 2020 kuralına göre yapılır ve risk o kuralın tanımladığı noktada geçer.',
          ],
        },
        {
          h: 'Garanti',
          p: [
            'Modüller ve barlar, veri sayfasındaki elektriksel ve termal sınırlar içinde çalıştırıldığında malzeme ve üretim hatalarına karşı üç yıl garantilidir. Aşırı gerilim, ters polarite, conta açıldıktan sonra su girişi ve onayımız olmadan yapılan onarımlar kapsam dışıdır.',
          ],
        },
        {
          h: 'Sorumluluk ve hukuk',
          p: [
            'Sorumluluğumuz ilgili malların onarımı, değişimi veya bedelinin iadesiyle sınırlıdır; kâr kaybı ve dolaylı zararlar kapsam dışıdır. Sözleşme, içinde belirtilen hukuka tabidir; uyuşmazlıklar önce görüşmeyle, sonra orada kararlaştırılan mercide çözülür.',
          ],
        },
      ],
    },
  },

  cs: {
    privacy: {
      crumb: 'Soukromí',
      h1: 'Zásady ochrany soukromí',
      lead: 'Co získáváme, když nám pošlete poptávku, proč to uchováváme a jak požádat o výmaz.',
      updated: 'Poslední aktualizace: 13. prosince 2026',
      s: [
        {
          h: 'Jaké údaje sbíráme',
          p: [
            'Když pošlete poptávku, obdržíme jméno, firmu, e-mail, zemi a popis použití, které vyplníte ve formuláři, a také přiložené soubory. Server zaznamenává i IP adresu, prohlížeč a požadovanou stránku při každé návštěvě, jako každý webový server.',
          ],
        },
        {
          h: 'Proč je uchováváme',
          p: [
            'Abychom odpověděli na poptávku, nacenili nabídku a splnili objednávku, pokud k ní dojde. Historii poptávek držíme proto, že nabídka se často znovu otevírá po měsících, a protože daňové a exportní předpisy ukládají uchovávat obchodní korespondenci.',
          ],
        },
        {
          h: 'Cookies a měření',
          p: [
            'Web nenastavuje reklamní ani mezistránkové cookies a nepoužívá reklamní pixely. Vyhledávání běží na místním indexu. Jediným požadavkem na třetí stranu je počítadlo zobrazení bez cookies, které vás nemůže sledovat na jiných webech.',
          ],
        },
        {
          h: 'Kdo je vidí',
          p: [
            'Náš obchodní tým a při potřebě zásilky či platby přepravce, banka nebo poskytovatel e-mailu. Kontaktní údaje neprodáváme ani nepronajímáme a nikdo se nedostane do rozesílky bez vlastní žádosti.',
          ],
        },
        {
          h: 'Doba uchování a vaše práva',
          p: [
            `Záznamy poptávek uchováváme po dobu trvání obchodního vztahu a poté po dobu stanovenou daňovými předpisy. Kopii, opravu nebo výmaz lze kdykoli vyžádat na ${CONTACT}; odpovídáme do 30 dnů. Kupující v EHP a Velké Británii se mohou obrátit i na místní dozorový úřad.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Podmínky',
      h1: 'Prodejní podmínky',
      lead: 'Jak fungují nabídky, objednávky, platba a záruka při nákupu u LEDLEON.',
      updated: 'Poslední aktualizace: 13. prosince 2026',
      s: [
        {
          h: 'Rozsah',
          p: [
            'Tyto podmínky se vztahují na nabídky, objednávky a dodávky LED modulů, lišt, pásků, zdrojů a čoček. Stanoví-li podepsaná smlouva nebo objednávka jinak, platí tento dokument.',
          ],
        },
        {
          h: 'Nabídky a objednávky',
          p: [
            'Nabídky platí 30 dní, není-li uvedeno jinak, a závisí na skladových zásobách a specifikaci dohodnuté v dané chvíli. Objednávka je závazná naším písemným potvrzením.',
          ],
        },
        {
          h: 'Platba',
          p: [
            'Standardem je 30% záloha s objednávkou a zbytek proti kopii náložního listu bankovním převodem. Jiné podmínky lze dohodnout písemně před zahájením výroby.',
          ],
        },
        {
          h: 'Dodání a riziko',
          p: [
            'Výrobní lhůta běží od přijetí zálohy a schválení podkladu nebo vzorku. Dodání se řídí pravidlem Incoterms 2020 uvedeným v nabídce a riziko přechází v bodě, který toto pravidlo určuje.',
          ],
        },
        {
          h: 'Záruka',
          p: [
            'Moduly a lišty mají tříletou záruku na vady materiálu a provedení při provozu v elektrických a tepelných mezích z datasheetu. Záruka se nevztahuje na poškození přepětím, obrácenou polaritou, vniknutím vody po otevření těsnění a opravami bez našeho souhlasu.',
          ],
        },
        {
          h: 'Odpovědnost a právo',
          p: [
            'Naše odpovědnost je omezena na opravu, výměnu nebo vrácení ceny příslušného zboží; ušlý zisk a nepřímé škody jsou vyloučeny. Smlouva se řídí právem v ní uvedeným, spory jdou nejprve k jednání a poté k tam dohodnutému fóru.',
          ],
        },
      ],
    },
  },


  id: {
    privacy: {
      crumb: 'Privasi',
      h1: 'Pemberitahuan privasi',
      lead: 'Data apa yang kami terima saat Anda mengirim permintaan, mengapa kami menyimpannya, dan cara meminta penghapusan.',
      updated: 'Terakhir diperbarui: 13 Desember 2026',
      s: [
        {
          h: 'Data yang kami kumpulkan',
          p: [
            'Saat Anda mengirim permintaan, kami menerima nama, perusahaan, email, negara, dan detail aplikasi yang Anda isi pada formulir, beserta berkas lampiran. Server juga mencatat alamat IP, peramban, dan halaman yang diminta pada setiap kunjungan, seperti server web pada umumnya.',
          ],
        },
        {
          h: 'Alasan penyimpanan',
          p: [
            'Untuk menjawab permintaan, menyusun harga, dan memenuhi pesanan jika terjadi. Riwayat permintaan disimpan karena penawaran sering dibuka kembali berbulan-bulan kemudian dan karena aturan pajak serta ekspor mewajibkan penyimpanan korespondensi dagang.',
          ],
        },
        {
          h: 'Cookie dan pengukuran',
          p: [
            'Situs tidak memasang cookie iklan atau lintas situs dan tidak menjalankan piksel iklan. Pencarian berjalan pada indeks lokal. Satu-satunya permintaan pihak ketiga adalah penghitung kunjungan tanpa cookie yang tidak dapat melacak Anda ke situs lain.',
          ],
        },
        {
          h: 'Siapa yang melihat',
          p: [
            'Tim penjualan kami dan, bila diperlukan untuk pengiriman atau pembayaran, kurir, bank, atau penyedia email. Kami tidak menjual atau menyewakan data kontak, dan tidak ada yang masuk daftar email tanpa memintanya.',
          ],
        },
        {
          h: 'Masa simpan dan hak Anda',
          p: [
            `Catatan permintaan disimpan selama hubungan dagang berlangsung dan setelahnya selama periode yang diwajibkan hukum pajak. Anda dapat meminta salinan, koreksi, atau penghapusan kapan saja dengan menulis ke ${CONTACT}; kami menjawab dalam 30 hari. Pembeli di EEA atau Inggris juga dapat mengadu ke otoritas pengawas setempat.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Ketentuan',
      h1: 'Ketentuan penjualan',
      lead: 'Cara kerja penawaran, pesanan, pembayaran, dan garansi saat Anda membeli dari LEDLEON.',
      updated: 'Terakhir diperbarui: 13 Desember 2026',
      s: [
        {
          h: 'Ruang lingkup',
          p: [
            'Ketentuan ini berlaku untuk penawaran, pesanan, dan pengiriman modul LED, bar, strip, catu daya, dan lensa. Bila kontrak yang ditandatangani atau pesanan pembelian menentukan lain, dokumen itu yang berlaku.',
          ],
        },
        {
          h: 'Penawaran dan pesanan',
          p: [
            'Penawaran berlaku 30 hari kecuali dinyatakan lain dan bergantung pada stok serta spesifikasi yang disepakati saat itu. Pesanan mengikat setelah kami mengonfirmasinya secara tertulis.',
          ],
        },
        {
          h: 'Pembayaran',
          p: [
            'Ketentuan standar adalah uang muka 30% saat pesanan dan sisanya terhadap salinan bill of lading, melalui transfer bank. Ketentuan lain dapat disepakati tertulis sebelum produksi dimulai.',
          ],
        },
        {
          h: 'Pengiriman dan risiko',
          p: [
            'Waktu produksi dihitung sejak uang muka diterima dan desain atau sampel disetujui. Pengiriman mengikuti aturan Incoterms 2020 yang tercantum dalam penawaran, dan risiko beralih pada titik yang ditentukan aturan tersebut.',
          ],
        },
        {
          h: 'Garansi',
          p: [
            'Modul dan bar bergaransi tiga tahun atas cacat bahan dan pengerjaan bila dioperasikan dalam batas listrik dan termal pada datasheet. Tidak mencakup kerusakan akibat tegangan lebih, polaritas terbalik, masuknya air setelah segel dibuka, dan perbaikan tanpa persetujuan kami.',
          ],
        },
        {
          h: 'Tanggung jawab dan hukum',
          p: [
            'Tanggung jawab kami terbatas pada perbaikan, penggantian, atau pengembalian dana barang terkait; keuntungan yang hilang dan kerugian tidak langsung dikecualikan. Kontrak tunduk pada hukum yang disebut di dalamnya, dan sengketa diselesaikan lebih dulu melalui perundingan, lalu ke forum yang disepakati di sana.',
          ],
        },
      ],
    },
  },

  hi: {
    privacy: {
      crumb: 'गोपनीयता',
      h1: 'गोपनीयता सूचना',
      lead: 'जब आप पूछताछ भेजते हैं तो हम क्या लेते हैं, क्यों रखते हैं, और हटाने का अनुरोध कैसे करें।',
      updated: 'अंतिम अद्यतन: 13 दिसंबर 2026',
      s: [
        {
          h: 'हम क्या एकत्र करते हैं',
          p: [
            'पूछताछ भेजने पर हमें फ़ॉर्म में लिखा नाम, कंपनी, ईमेल, देश और उपयोग का विवरण तथा संलग्न फ़ाइलें मिलती हैं। सर्वर हर विज़िट पर आईपी पता, ब्राउज़र और माँगा गया पेज भी दर्ज करता है, जैसे हर वेब सर्वर करता है।',
          ],
        },
        {
          h: 'क्यों रखते हैं',
          p: [
            'आपकी पूछताछ का उत्तर देने, कीमत बताने और ऑर्डर बनने पर उसे पूरा करने के लिए। पूछताछ का रिकॉर्ड इसलिए रखा जाता है कि कोटेशन पर महीनों बाद फिर बात होती है, और कर तथा निर्यात नियम वाणिज्यिक पत्राचार सुरक्षित रखने की माँग करते हैं।',
          ],
        },
        {
          h: 'कुकी और मापन',
          p: [
            'साइट विज्ञापन या क्रॉस-साइट कुकी नहीं रखती और विज्ञापन पिक्सेल नहीं चलाती। खोज स्थानीय इंडेक्स पर चलती है। तीसरे पक्ष से एकमात्र अनुरोध बिना कुकी वाला पेज-व्यू काउंटर है, जो आपको दूसरी साइट पर नहीं ट्रैक कर सकता।',
          ],
        },
        {
          h: 'कौन देखता है',
          p: [
            'हमारी सेल्स टीम और शिपमेंट या भुगतान के लिए ज़रूरत पड़ने पर कूरियर, बैंक या ईमेल सेवा। हम संपर्क डेटा न बेचते हैं न किराए पर देते हैं, और बिना माँगे किसी को मेलिंग सूची में नहीं जोड़ा जाता।',
          ],
        },
        {
          h: 'अवधि और आपके अधिकार',
          p: [
            `पूछताछ के रिकॉर्ड व्यापारिक संबंध के दौरान और उसके बाद कर कानून द्वारा तय अवधि तक रखे जाते हैं। प्रति, सुधार या विलोपन के लिए कभी भी ${CONTACT} पर लिखें; हम 30 दिन में उत्तर देते हैं। ईईए या ब्रिटेन के खरीदार स्थानीय पर्यवेक्षी प्राधिकरण से भी शिकायत कर सकते हैं।`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'शर्तें',
      h1: 'बिक्री की शर्तें',
      lead: 'LEDLEON से खरीदते समय कोटेशन, ऑर्डर, भुगतान और वारंटी कैसे काम करते हैं।',
      updated: 'अंतिम अद्यतन: 13 दिसंबर 2026',
      s: [
        {
          h: 'दायरा',
          p: [
            'ये शर्तें एलईडी मॉड्यूल, बार, स्ट्रिप, पावर सप्लाई और लेंस के कोटेशन, ऑर्डर और डिलीवरी पर लागू हैं। हस्ताक्षरित अनुबंध या खरीद आदेश में कुछ और लिखा हो तो वही दस्तावेज़ मान्य होगा।',
          ],
        },
        {
          h: 'कोटेशन और ऑर्डर',
          p: [
            'कोटेशन 30 दिन तक वैध रहते हैं, जब तक अन्यथा न कहा जाए, और स्टॉक तथा उस समय तय किए गए विनिर्देश पर निर्भर हैं। ऑर्डर हमारी लिखित पुष्टि पर बाध्यकारी होता है।',
          ],
        },
        {
          h: 'भुगतान',
          p: [
            'मानक शर्त ऑर्डर के साथ 30% अग्रिम और शेष बिल ऑफ लेडिंग की प्रति के बदले बैंक ट्रांसफर से है। उत्पादन शुरू होने से पहले लिखित रूप में अन्य शर्तें तय की जा सकती हैं।',
          ],
        },
        {
          h: 'डिलीवरी और जोखिम',
          p: [
            'उत्पादन अवधि अग्रिम प्राप्त होने और आर्टवर्क या नमूना स्वीकृत होने से गिनी जाती है। डिलीवरी कोटेशन में बताए गए Incoterms 2020 नियम के अनुसार होती है और जोखिम उसी नियम के निर्धारित बिंदु पर स्थानांतरित होता है।',
          ],
        },
        {
          h: 'वारंटी',
          p: [
            'मॉड्यूल और बार पर डेटाशीट की विद्युत और तापीय सीमा में संचालन पर सामग्री और निर्माण दोष के लिए तीन वर्ष की वारंटी है। अति-वोल्टेज, उलटी ध्रुवता, सील खोलने के बाद पानी घुसने और हमारी सहमति के बिना की गई मरम्मत से हुई क्षति शामिल नहीं है।',
          ],
        },
        {
          h: 'दायित्व और कानून',
          p: [
            'हमारा दायित्व संबंधित माल की मरम्मत, प्रतिस्थापन या राशि वापसी तक सीमित है; खोया लाभ और अप्रत्यक्ष हानि शामिल नहीं। अनुबंध उसमें उल्लिखित कानून के अधीन है, विवाद पहले बातचीत से और फिर वहाँ तय मंच पर ले जाए जाते हैं।',
          ],
        },
      ],
    },
  },

  ms: {
    privacy: {
      crumb: 'Privasi',
      h1: 'Notis privasi',
      lead: 'Apa yang kami terima apabila anda menghantar pertanyaan, mengapa kami menyimpannya, dan cara meminta pemadaman.',
      updated: 'Dikemas kini pada: 13 Disember 2026',
      s: [
        {
          h: 'Apa yang kami kumpulkan',
          p: [
            'Apabila anda menghantar pertanyaan, kami menerima nama, syarikat, e-mel, negara dan butiran penggunaan yang anda taip dalam borang, serta fail yang dilampirkan. Pelayan juga merekod alamat IP, pelayar dan halaman yang diminta pada setiap lawatan, seperti mana-mana pelayan web.',
          ],
        },
        {
          h: 'Mengapa kami simpan',
          p: [
            'Untuk menjawab pertanyaan anda, menyediakan sebut harga dan melaksanakan pesanan jika berlaku. Rekod pertanyaan disimpan kerana sebut harga sering dibuka semula berbulan-bulan kemudian dan kerana peraturan cukai serta eksport mewajibkan surat-menyurat komersial disimpan.',
          ],
        },
        {
          h: 'Kuki dan pengukuran',
          p: [
            'Laman tidak menetapkan kuki pengiklanan atau merentas laman dan tidak menjalankan piksel iklan. Carian berjalan pada indeks setempat. Satu-satunya permintaan pihak ketiga ialah pembilang lawatan tanpa kuki yang tidak dapat menjejaki anda ke laman lain.',
          ],
        },
        {
          h: 'Siapa yang melihat',
          p: [
            'Pasukan jualan kami dan, apabila perlu untuk penghantaran atau pembayaran, kurier, bank atau penyedia e-mel. Kami tidak menjual atau menyewa data hubungan, dan tiada sesiapa dimasukkan ke senarai e-mel tanpa memintanya.',
          ],
        },
        {
          h: 'Tempoh simpanan dan hak anda',
          p: [
            `Rekod pertanyaan disimpan selagi hubungan komersial aktif dan selepas itu selama tempoh yang dikehendaki undang-undang cukai. Anda boleh meminta salinan, pembetulan atau pemadaman pada bila-bila masa dengan menulis ke ${CONTACT}; kami menjawab dalam 30 hari. Pembeli di EEA atau UK juga boleh mengadu kepada pihak berkuasa penyeliaan tempatan.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Terma',
      h1: 'Terma jualan',
      lead: 'Bagaimana sebut harga, pesanan, pembayaran dan jaminan berfungsi apabila anda membeli daripada LEDLEON.',
      updated: 'Dikemas kini pada: 13 Disember 2026',
      s: [
        {
          h: 'Skop',
          p: [
            'Terma ini meliputi sebut harga, pesanan dan penghantaran modul LED, bar, jalur, bekalan kuasa dan kanta. Jika kontrak yang ditandatangani atau pesanan belian menyatakan sebaliknya, dokumen itu yang mengatasi.',
          ],
        },
        {
          h: 'Sebut harga dan pesanan',
          p: [
            'Sebut harga sah selama 30 hari melainkan dinyatakan sebaliknya, dan tertakluk kepada stok serta spesifikasi yang dipersetujui pada masa itu. Pesanan mengikat apabila kami mengesahkannya secara bertulis.',
          ],
        },
        {
          h: 'Pembayaran',
          p: [
            'Terma standard ialah deposit 30% bersama pesanan dan bakinya terhadap salinan bil muatan, melalui pindahan bank. Terma lain boleh dipersetujui secara bertulis sebelum pengeluaran bermula.',
          ],
        },
        {
          h: 'Penghantaran dan risiko',
          p: [
            'Masa pengeluaran dikira dari penerimaan deposit dan kelulusan seni atau sampel. Penghantaran mengikut peraturan Incoterms 2020 yang dinyatakan dalam sebut harga, dan risiko berpindah pada titik yang ditetapkan peraturan itu.',
          ],
        },
        {
          h: 'Jaminan',
          p: [
            'Modul dan bar membawa jaminan tiga tahun terhadap kecacatan bahan dan pembuatan apabila dikendalikan dalam had elektrik dan terma pada helaian data. Jaminan tidak meliputi kerosakan akibat voltan berlebihan, kekutuban terbalik, air masuk selepas kedap dibuka dan pembaikan tanpa persetujuan kami.',
          ],
        },
        {
          h: 'Liabiliti dan undang-undang',
          p: [
            'Liabiliti kami terhad kepada pembaikan, penggantian atau pemulangan wang bagi barang berkenaan; keuntungan yang hilang dan kerugian berbangkit dikecualikan. Kontrak ditadbir oleh undang-undang yang dinyatakan di dalamnya, dan pertikaian dibawa kepada rundingan dahulu, kemudian ke forum yang dipersetujui di sana.',
          ],
        },
      ],
    },
  },

  ro: {
    privacy: {
      crumb: 'Confidențialitate',
      h1: 'Notă de confidențialitate',
      lead: 'Ce primim când trimiteți o solicitare, de ce păstrăm datele și cum cereți ștergerea.',
      updated: 'Ultima actualizare: 13 decembrie 2026',
      s: [
        {
          h: 'Ce colectăm',
          p: [
            'Când trimiteți o solicitare primim numele, firma, e-mailul, țara și detaliile de aplicare completate în formular, plus fișierele atașate. Serverul înregistrează de asemenea adresa IP, browserul și pagina cerută la fiecare vizită, ca orice server web.',
          ],
        },
        {
          h: 'De ce le păstrăm',
          p: [
            'Pentru a răspunde solicitării, a întocmi o ofertă și a onora comanda dacă aceasta apare. Păstrăm istoricul pentru că o ofertă este reluată adesea după luni și pentru că reglementările fiscale și vamale impun păstrarea corespondenței comerciale.',
          ],
        },
        {
          h: 'Cookie-uri și măsurare',
          p: [
            'Site-ul nu setează cookie-uri publicitare sau între site-uri și nu folosește pixeli de publicitate. Căutarea rulează pe un index local. Singura cerere către terți este un contor de vizite fără cookie, care nu vă poate urmări pe alte site-uri.',
          ],
        },
        {
          h: 'Cine le vede',
          p: [
            'Echipa noastră de vânzări și, atunci când este necesar pentru o expediere sau o plată, curierul, banca sau furnizorul de e-mail. Nu vindem și nu închiriem date de contact și nimeni nu este adăugat pe o listă de e-mail fără să fi cerut.',
          ],
        },
        {
          h: 'Perioada de păstrare și drepturile',
          p: [
            `Solicitările se păstrează cât timp relația comercială este activă și apoi pe perioada cerută de legislația fiscală. Puteți cere o copie, o rectificare sau ștergerea oricând, scriind la ${CONTACT}; răspundem în 30 de zile. Cumpărătorii din SEE sau Regatul Unit pot sesiza și autoritatea de supraveghere locală.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Condiții',
      h1: 'Condiții de vânzare',
      lead: 'Cum funcționează ofertele, comenzile, plata și garanția când cumpărați de la LEDLEON.',
      updated: 'Ultima actualizare: 13 decembrie 2026',
      s: [
        {
          h: 'Domeniu',
          p: [
            'Aceste condiții acoperă ofertele, comenzile și livrările de module LED, bare, benzi, surse de alimentare și lentile. Dacă un contract semnat sau o comandă de achiziție prevede altfel, prevalează acel document.',
          ],
        },
        {
          h: 'Oferte și comenzi',
          p: [
            'Ofertele sunt valabile 30 de zile dacă nu se specifică altfel și depind de stoc și de specificația convenită la acel moment. Comanda devine obligatorie la confirmarea noastră scrisă.',
          ],
        },
        {
          h: 'Plată',
          p: [
            'Condiția standard este un avans de 30% la comandă și restul contra copiei documentului de transport, prin transfer bancar. Alte condiții pot fi convenite în scris înainte de începerea producției.',
          ],
        },
        {
          h: 'Livrare și risc',
          p: [
            'Termenul de producție curge de la primirea avansului și aprobarea machetei sau a eșantionului. Livrarea urmează regula Incoterms 2020 menționată în ofertă, iar riscul trece în punctul definit de acea regulă.',
          ],
        },
        {
          h: 'Garanție',
          p: [
            'Modulele și barele au garanție de trei ani pentru defecte de material și execuție, dacă sunt exploatate în limitele electrice și termice din fișa tehnică. Sunt excluse daunele din supratensiune, polaritate inversă, infiltrații după deschiderea etanșării și reparațiile făcute fără acordul nostru.',
          ],
        },
        {
          h: 'Răspundere și lege',
          p: [
            'Răspunderea noastră se limitează la repararea, înlocuirea sau rambursarea mărfii în cauză; profitul pierdut și daunele indirecte sunt excluse. Contractul este guvernat de legea menționată în el, iar litigiile trec mai întâi prin negociere, apoi prin forumul convenit acolo.',
          ],
        },
      ],
    },
  },

  he: {
    privacy: {
      crumb: 'פרטיות',
      h1: 'הודעת פרטיות',
      lead: 'איזה מידע אנו מקבלים כשאתם שולחים פנייה, מדוע אנו שומרים אותו וכיצד לבקש את מחיקתו.',
      updated: 'עודכן לאחרונה: 13 בדצמבר 2026',
      s: [
        {
          h: 'מה אנו אוספים',
          p: [
            'כשאתם שולחים פנייה אנו מקבלים את השם, החברה, כתובת הדוא״ל, המדינה ופרטי היישום שמילאתם בטופס, וכן קבצים שצירפתם. השרת רושם גם כתובת IP, דפדפן והעמוד המבוקש בכל ביקור, כמו כל שרת אינטרנט.',
          ],
        },
        {
          h: 'מדוע אנו שומרים',
          p: [
            'כדי להשיב לפנייה, לתמחר הצעה ולספק הזמנה אם תיווצר. אנו שומרים את היסטוריית הפניות משום שהצעת מחיר נפתחת מחדש פעמים רבות כעבור חודשים, ומשום שכללי המס והיצוא מחייבים שמירת התכתבות מסחרית.',
          ],
        },
        {
          h: 'קובצי Cookie ומדידה',
          p: [
            'האתר אינו מציב קובצי Cookie פרסומיים או חוצי-אתרים ואינו מפעיל פיקסלים פרסומיים. החיפוש פועל על אינדקס מקומי. הבקשה היחידה לצד שלישי היא מונה צפיות ללא Cookie, שאינו יכול לעקוב אחריכם לאתר אחר.',
          ],
        },
        {
          h: 'מי רואה',
          p: [
            'צוות המכירות שלנו, ובמקרה של משלוח או תשלום — חברת השילוח, הבנק או ספק הדוא״ל. איננו מוכרים או משכירים פרטי קשר, ואיש אינו מתווסף לרשימת תפוצה בלי שביקש.',
          ],
        },
        {
          h: 'תקופת שמירה וזכויותיכם',
          p: [
            `רשומות פנייה נשמרות כל עוד היחסים המסחריים פעילים, ולאחר מכן לתקופה שדורש דין המס. ניתן לבקש עותק, תיקון או מחיקה בכל עת בכתיבה אל ${CONTACT}; אנו משיבים בתוך 30 יום. קונים ב-EEA או בבריטניה רשאים גם לפנות לרשות הפיקוח המקומית.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'תנאים',
      h1: 'תנאי מכירה',
      lead: 'כיצד פועלים הצעות מחיר, הזמנות, תשלום, מועדי אספקה ואחריות כשאתם קונים מ-LEDLEON.',
      updated: 'עודכן לאחרונה: 13 בדצמבר 2026',
      s: [
        {
          h: 'תחולה',
          p: [
            'תנאים אלה חלים על הצעות מחיר, הזמנות ואספקה של מודולי LED, פסים, סרטים, ספקי כוח ועדשות. אם חוזה חתום או הזמנת רכש קובעים אחרת, גובר אותו מסמך.',
          ],
        },
        {
          h: 'הצעות והזמנות',
          p: [
            'הצעות מחיר תקפות 30 יום אלא אם צוין אחרת, והן כפופות למלאי ולמפרט שסוכם באותו מועד. הזמנה מחייבת עם אישורנו בכתב.',
          ],
        },
        {
          h: 'תשלום',
          p: [
            'התנאים הסטנדרטיים הם מקדמה של 30% עם ההזמנה והיתרה כנגד עותק משטר המטען, בהעברה בנקאית. ניתן להסכים על תנאים אחרים בכתב לפני תחילת הייצור.',
          ],
        },
        {
          h: 'אספקה וסיכון',
          p: [
            'זמן הייצור נספר מקבלת המקדמה ואישור הסקיצה או הדוגמה. האספקה לפי כלל Incoterms 2020 הנקוב בהצעה, והסיכון עובר בנקודה שאותו כלל מגדיר.',
          ],
        },
        {
          h: 'אחריות',
          p: [
            'המודולים והפסים באחריות שלוש שנים מפני פגמי חומר ועבודה, כאשר הם מופעלים בגבולות החשמליים והתרמיים שבדף הנתונים. האחריות אינה מכסה נזק מעודף מתח, קוטביות הפוכה, חדירת מים לאחר פתיחת האיטום ותיקונים שנעשו בלי הסכמתנו.',
          ],
        },
        {
          h: 'אחריות משפטית ודין',
          p: [
            'אחריותנו מוגבלת לתיקון, החלפה או החזר כספי של הטובין הנדונים; הפסד רווח ונזק עקיף אינם כלולים. החוזה כפוף לדין הנקוב בו, ומחלוקות עוברות תחילה למשא ומתן ואחר כך לערכאה שסוכמה בו.',
          ],
        },
      ],
    },
  },


  el: {
    privacy: {
      crumb: 'Απόρρητο',
      h1: 'Δήλωση απορρήτου',
      lead: 'Τι λαμβάνουμε όταν στέλνετε αίτημα, γιατί το τηρούμε και πώς ζητάτε τη διαγραφή του.',
      updated: 'Τελευταία ενημέρωση: 13 Δεκεμβρίου 2026',
      s: [
        {
          h: 'Τι συλλέγουμε',
          p: [
            'Όταν στέλνετε αίτημα λαμβάνουμε το όνομα, την εταιρεία, το email, τη χώρα και τα στοιχεία εφαρμογής που συμπληρώνετε στη φόρμα, καθώς και τα συνημμένα αρχεία. Ο διακομιστής καταγράφει επίσης τη διεύθυνση IP, το πρόγραμμα περιήγησης και τη σελίδα που ζητήθηκε σε κάθε επίσκεψη, όπως κάθε διακομιστής ιστού.',
          ],
        },
        {
          h: 'Γιατί τα τηρούμε',
          p: [
            'Για να απαντήσουμε στο αίτημά σας, να κοστολογήσουμε και να εκτελέσουμε την παραγγελία αν προκύψει. Κρατάμε το ιστορικό γιατί μια προσφορά συχνά ξανανοίγει μήνες αργότερα και γιατί οι φορολογικοί και εξαγωγικοί κανόνες απαιτούν τη διατήρηση εμπορικής αλληλογραφίας.',
          ],
        },
        {
          h: 'Cookies και μέτρηση',
          p: [
            'Ο ιστότοπος δεν ορίζει διαφημιστικά ή δια-ιστοτοπικά cookies και δεν εκτελεί διαφημιστικά pixel. Η αναζήτηση λειτουργεί σε τοπικό ευρετήριο. Το μόνο αίτημα προς τρίτο είναι μετρητής προβολών χωρίς cookie, που δεν μπορεί να σας παρακολουθήσει σε άλλον ιστότοπο.',
          ],
        },
        {
          h: 'Ποιοι τα βλέπουν',
          p: [
            'Η ομάδα πωλήσεών μας και, όταν χρειάζεται για αποστολή ή πληρωμή, η μεταφορική, η τράπεζα ή ο πάροχος email. Δεν πουλάμε ούτε νοικιάζουμε στοιχεία επικοινωνίας και κανείς δεν εγγράφεται σε λίστα αλληλογραφίας χωρίς να το ζητήσει.',
          ],
        },
        {
          h: 'Διάρκεια και δικαιώματα',
          p: [
            `Τα αρχεία αιτημάτων τηρούνται όσο διαρκεί η εμπορική σχέση και μετά για όσο απαιτεί η φορολογική νομοθεσία. Μπορείτε να ζητήσετε αντίγραφο, διόρθωση ή διαγραφή οποτεδήποτε στο ${CONTACT}· απαντάμε εντός 30 ημερών. Αγοραστές στον ΕΟΧ ή στο Ηνωμένο Βασίλειο μπορούν να προσφύγουν και στην εποπτική αρχή.`,
          ],
        },
      ],
    },
    terms: {
      crumb: 'Όροι',
      h1: 'Όροι πώλησης',
      lead: 'Πώς λειτουργούν οι προσφορές, οι παραγγελίες, η πληρωμή και η εγγύηση όταν αγοράζετε από τη LEDLEON.',
      updated: 'Τελευταία ενημέρωση: 13 Δεκεμβρίου 2026',
      s: [
        {
          h: 'Πεδίο εφαρμογής',
          p: [
            'Οι όροι καλύπτουν προσφορές, παραγγελίες και παραδόσεις μονάδων LED, μπαρών, ταινιών, τροφοδοτικών και φακών. Αν υπογεγραμμένη σύμβαση ή παραγγελία αγοράς ορίζει διαφορετικά, υπερισχύει εκείνο το έγγραφο.',
          ],
        },
        {
          h: 'Προσφορές και παραγγελίες',
          p: [
            'Οι προσφορές ισχύουν 30 ημέρες εκτός αν αναφέρεται άλλως και εξαρτώνται από το απόθεμα και τις προδιαγραφές που συμφωνήθηκαν τότε. Η παραγγελία δεσμεύει με τη γραπτή μας επιβεβαίωση.',
          ],
        },
        {
          h: 'Πληρωμή',
          p: [
            'Βασικός όρος είναι προκαταβολή 30% με την παραγγελία και το υπόλοιπο έναντι αντιγράφου της φορτωτικής, με τραπεζικό έμβασμα. Άλλοι όροι μπορούν να συμφωνηθούν γραπτώς πριν από την παραγωγή.',
          ],
        },
        {
          h: 'Παράδοση και κίνδυνος',
          p: [
            'Ο χρόνος παραγωγής μετρά από την παραλαβή της προκαταβολής και την έγκριση του σχεδίου ή του δείγματος. Η παράδοση ακολουθεί τον κανόνα Incoterms 2020 που αναφέρεται στην προσφορά και ο κίνδυνος μεταβιβάζεται στο σημείο που ορίζει ο κανόνας.',
          ],
        },
        {
          h: 'Εγγύηση',
          p: [
            'Οι μονάδες και οι μπάρες έχουν εγγύηση τριών ετών για ελαττώματα υλικών και κατασκευής, εφόσον λειτουργούν εντός των ηλεκτρικών και θερμικών ορίων του φύλλου δεδομένων. Εξαιρούνται ζημιές από υπέρταση, ανεστραμμένη πολικότητα, είσοδο νερού μετά το άνοιγμα της σφράγισης και επισκευές χωρίς τη συγκατάθεσή μας.',
          ],
        },
        {
          h: 'Ευθύνη και εφαρμοστέο δίκαιο',
          p: [
            'Η ευθύνη μας περιορίζεται σε επισκευή, αντικατάσταση ή επιστροφή χρημάτων για τα σχετικά εμπορεύματα· διαφυγόν κέρδος και έμμεσες ζημιές εξαιρούνται. Η σύμβαση διέπεται από το δίκαιο που αναφέρεται σε αυτήν και οι διαφορές πάνε πρώτα σε διαπραγμάτευση και μετά στο forum που συμφωνήθηκε εκεί.',
          ],
        },
      ],
    },
  },

  zh: {
    privacy: {
      crumb: '隐私',
      h1: '隐私说明',
      lead: '您提交询盘时我们会收到什么、为什么保留、保存多久，以及如何索取副本或要求删除。',
      updated: '最后更新：2026年12月13日',
      s: [
        {
          h: '我们收集什么',
          p: [
            '您提交询盘时，我们会收到表单中填写的姓名、公司、邮箱、国家和应用场景，以及您上传的附件。服务器还会像所有网站服务器一样，记录每次访问的 IP 地址、浏览器和所请求的页面。',
          ],
        },
        {
          h: '为什么保留',
          p: [
            '用于回复询盘、核算报价，并在成交后执行订单。询盘记录会继续保留，是因为报价常在数月后被重新翻出，且税务与出口合规要求留存商业往来函件。',
          ],
        },
        {
          h: 'Cookie 与统计',
          p: [
            '本站不设置广告或跨站 Cookie，也不投放广告像素。站内搜索基于本地索引运行。唯一的第三方请求是不使用 Cookie 的访问计数，它无法在其他网站上追踪您。',
          ],
        },
        {
          h: '谁会看到',
          p: [
            '我们的销售团队，以及为完成发货或收款所必需的承运商、银行或邮件服务商。我们不出售、不出租联系数据，也不会未经询问就把任何人加入邮件列表。',
          ],
        },
        {
          h: '保留期限与您的权利',
          p: [
            `询盘记录在业务关系存续期间保留，此后按税法要求的期限保留。您可随时致信 ${CONTACT} 索取副本、更正或删除，我们在 30 天内答复。欧洲经济区与英国的买家还可向当地监管机构投诉。`,
          ],
        },
      ],
    },
    terms: {
      crumb: '条款',
      h1: '销售条款',
      lead: '从 LEDLEON 采购时，报价、订单、付款、交期与质保如何执行，出现争议按什么规则处理。',
      updated: '最后更新：2026年12月13日',
      s: [
        {
          h: '适用范围',
          p: [
            '本条款适用于 LED 模组、灯条、灯带、电源与透镜的报价、订单和交付。若已签署的合同或采购订单另有约定，以该文件为准。',
          ],
        },
        {
          h: '报价与订单',
          p: [
            '报价除另有说明外 30 天内有效，并受库存与当时确认的规格约束。订单经我们书面确认后生效。',
          ],
        },
        {
          h: '付款',
          p: [
            '标准条件为下单支付 30% 定金，余款凭提单副本电汇支付。其他条件可在投产前书面约定。',
          ],
        },
        {
          h: '交期与风险',
          p: [
            '交期自收到定金并确认稿件或样品起算。交付按报价中注明的 Incoterms 2020 规则执行，风险在该规则规定的节点转移。',
          ],
        },
        {
          h: '质保',
          p: [
            '模组与灯条在规格书规定的电气与温度范围内使用时，对材料与工艺缺陷提供三年质保。超压、反接、开封后进水，以及未经我们同意的维修，不在质保范围内。',
          ],
        },
        {
          h: '责任与适用法律',
          p: [
            '我们的责任限于对相关货物进行维修、更换或退款，不承担利润损失与间接损失。合同适用其中载明的法律，争议先协商，再提交其中约定的机构。',
          ],
        },
      ],
    },
  },

  'zh-TW': {
    privacy: {
      crumb: '隱私',
      h1: '隱私說明',
      lead: '您送出詢價時我們會收到什麼、為何保留、保存多久，以及如何索取副本或要求刪除。',
      updated: '最後更新：2026年12月13日',
      s: [
        {
          h: '我們收集什麼',
          p: [
            '您送出詢價時，我們會收到表單中填寫的姓名、公司、電子郵件、國家與應用情境，以及您上傳的附件。伺服器也會像所有網站伺服器一樣，記錄每次造訪的 IP 位址、瀏覽器與所請求的頁面。',
          ],
        },
        {
          h: '為何保留',
          p: [
            '用於回覆詢價、核算報價，並在成交後執行訂單。詢價紀錄會繼續保留，是因為報價常在數月後被重新翻出，且稅務與出口合規要求留存商業往來函件。',
          ],
        },
        {
          h: 'Cookie 與統計',
          p: [
            '本站不設定廣告或跨站 Cookie，也不投放廣告像素。站內搜尋以本機索引運作。唯一的第三方請求是不使用 Cookie 的造訪計數，它無法在其他網站追蹤您。',
          ],
        },
        {
          h: '誰會看到',
          p: [
            '我們的業務團隊，以及為完成出貨或收款所必需的承運商、銀行或郵件服務商。我們不出售、不出租聯絡資料，也不會未經詢問就把任何人加入郵件清單。',
          ],
        },
        {
          h: '保留期限與您的權利',
          p: [
            `詢價紀錄在業務關係存續期間保留，之後依稅法要求的期限保留。您可隨時寫信至 ${CONTACT} 索取副本、更正或刪除，我們在 30 天內回覆。歐洲經濟區與英國的買家還可向當地監管機關申訴。`,
          ],
        },
      ],
    },
    terms: {
      crumb: '條款',
      h1: '銷售條款',
      lead: '向 LEDLEON 採購時，報價、訂單、付款、交期與保固如何執行，出現爭議按什麼規則處理。',
      updated: '最後更新：2026年12月13日',
      s: [
        {
          h: '適用範圍',
          p: [
            '本條款適用於 LED 模組、燈條、燈帶、電源與透鏡的報價、訂單與交付。若已簽署的合約或採購訂單另有約定，以該文件為準。',
          ],
        },
        {
          h: '報價與訂單',
          p: [
            '報價除另有說明外 30 天內有效，並受庫存與當時確認的規格約束。訂單經我們書面確認後生效。',
          ],
        },
        {
          h: '付款',
          p: [
            '標準條件為下單支付 30% 訂金，餘款憑提單副本電匯支付。其他條件可在投產前書面約定。',
          ],
        },
        {
          h: '交期與風險',
          p: [
            '交期自收到訂金並確認稿件或樣品起算。交付依報價中註明的 Incoterms 2020 規則執行，風險在該規則規定的節點移轉。',
          ],
        },
        {
          h: '保固',
          p: [
            '模組與燈條在規格書規定的電氣與溫度範圍內使用時，對材料與工藝瑕疵提供三年保固。過壓、反接、開封後進水，以及未經我們同意的維修，不在保固範圍內。',
          ],
        },
        {
          h: '責任與適用法律',
          p: [
            '我們的責任限於對相關貨物進行維修、更換或退款，不承擔利潤損失與間接損失。合約適用其中載明的法律，爭議先協商，再提交其中約定的機構。',
          ],
        },
      ],
    },
  },

};

/** One line under the clauses, in each language, pointing at the mailbox. */
export const LEGAL_FOOT: Record<Lang, string> = {
  en: 'Written in plain language on purpose. If a clause is unclear for your market, write to leon@ledleon.com and we will explain it before you order.',
  es: 'Redactado en lenguaje claro a propósito. Si alguna cláusula no encaja con su mercado, escriba a leon@ledleon.com y la explicamos antes de que pida.',
  pt: 'Escrito em linguagem clara de propósito. Se alguma cláusula não se adequar ao seu mercado, escreva para leon@ledleon.com e explicamos antes do pedido.',
  fr: "Rédigé volontairement en langage clair. Si une clause ne correspond pas à votre marché, écrivez à leon@ledleon.com : nous l'expliquerons avant votre commande.",
  de: 'Bewusst in klarer Sprache gehalten. Passt eine Klausel nicht zu Ihrem Markt, schreiben Sie an leon@ledleon.com — wir erklären sie vor der Bestellung.',
  ru: 'Написано простым языком намеренно. Если какой-то пункт не подходит для вашего рынка, напишите на leon@ledleon.com — объясним до заказа.',
  ar: 'كُتب هذا النص بلغة واضحة عن قصد. وإذا لم يناسب أي بند سوقكم، راسلونا على leon@ledleon.com لنشرحه قبل الطلب.',
  it: "Scritto di proposito in linguaggio chiaro. Se una clausola non si adatta al vostro mercato, scrivete a leon@ledleon.com: la spieghiamo prima dell'ordine.",
  ja: 'あえて平易な言葉で書いています。お取引先の市場に合わない条項があれば、leon@ledleon.com までご連絡ください。ご発注前に説明いたします。',
  ko: '일부러 쉬운 말로 적었습니다. 시장에 맞지 않는 조항이 있으면 leon@ledleon.com으로 알려 주십시오. 주문 전에 설명해 드립니다.',
  vi: 'Cố ý viết bằng ngôn ngữ dễ hiểu. Nếu điều khoản nào chưa phù hợp với thị trường của bạn, hãy viết tới leon@ledleon.com, chúng tôi sẽ giải thích trước khi bạn đặt hàng.',
  th: 'ตั้งใจเขียนด้วยภาษาที่เข้าใจง่าย หากข้อใดไม่เหมาะกับตลาดของคุณ เขียนมาที่ leon@ledleon.com เราจะอธิบายให้ก่อนสั่งซื้อ',
  pl: 'Celowo napisane prostym językiem. Jeśli któryś punkt nie pasuje do Waszego rynku, prosimy napisać na leon@ledleon.com — wyjaśnimy przed zamówieniem.',
  nl: 'Bewust in gewone taal geschreven. Past een bepaling niet bij uw markt, mail dan naar leon@ledleon.com; we leggen het uit vóór uw order.',
  tr: 'Bilinçli olarak sade bir dille yazıldı. Pazarınıza uymayan bir madde varsa leon@ledleon.com adresine yazın; siparişten önce açıklarız.',
  cs: 'Záměrně psáno srozumitelným jazykem. Pokud některý bod neodpovídá vašemu trhu, napište na leon@ledleon.com — vysvětlíme jej před objednávkou.',
  id: 'Sengaja ditulis dengan bahasa sederhana. Bila ada pasal yang tidak sesuai pasar Anda, tulis ke leon@ledleon.com; kami jelaskan sebelum Anda memesan.',
  hi: 'जानबूझकर सरल भाषा में लिखा गया है। यदि कोई शर्त आपके बाज़ार के अनुरूप न हो, leon@ledleon.com पर लिखें; ऑर्डर से पहले हम समझा देंगे।',
  ms: 'Sengaja ditulis dalam bahasa mudah. Jika ada fasal yang tidak sesuai dengan pasaran anda, tulis ke leon@ledleon.com; kami jelaskan sebelum anda membuat pesanan.',
  ro: 'Scris intenționat într-un limbaj clar. Dacă o clauză nu se potrivește pieței dumneavoastră, scrieți la leon@ledleon.com și o explicăm înainte de comandă.',
  he: 'נכתב במכוון בלשון פשוטה. אם סעיף אינו מתאים לשוק שלכם, כתבו אל leon@ledleon.com ונבהיר אותו לפני ההזמנה.',
  el: 'Γραμμένο επίτηδες σε απλή γλώσσα. Αν κάποιος όρος δεν ταιριάζει στην αγορά σας, γράψτε στο leon@ledleon.com και θα τον εξηγήσουμε πριν την παραγγελία.',
  zh: '刻意用平实的话写。若某条与您所在市场不符，请致信 leon@ledleon.com，我们会在下单前解释清楚。',
  'zh-TW': '刻意用平實的話寫。若某條與您所在市場不符，請寫信至 leon@ledleon.com，我們會在訂購前解釋清楚。',
};
