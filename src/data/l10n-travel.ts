import type { BudgetPack } from "@/components/l10n-budget";

/**
 * 여행 예산 계산기 — 독일어·스페인어·일본어 설정 (2026-12-13).
 *
 * 각 언어는 출발 국가와 통화가 다르다: 독일·스페인은 유로, 일본은 엔.
 * 목적지 기본값도 그 나라 여행자가 실제로 떠나는 곳으로 잡았다.
 * 제휴 링크는 work/affiliate-catalog.json 의 Travelpayouts(marker 820906)이다.
 */

export type TravelL10n = {
  code: "de" | "es" | "ja";
  lang: string;
  ogLocale: string;
  basePath: string;
  siteName: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  updated: string;
  readTitle: string;
  readBody: string[];
  faqTitle: string;
  faq: [string, string][];
  affTitle: string;
  affNote: string;
  aff: { label: string; href: string; note: string }[];
  nextTitle: string;
  next: { label: string; href: string; note: string }[];
  footerNav: { label: string; href: string }[];
  footerLegal: string[];
  pack: BudgetPack;
};

const TP = {
  flights: "https://tp.media/r?campaign_id=100&marker=820906&p=4114&sub_id=catalog-aviasales&trs=615785&u=https%3A%2F%2Fwww.aviasales.com%2F",
  esim: "https://tp.media/r?campaign_id=102&marker=820906&p=2762&sub_id=drimsim-esim&trs=615785&u=https%3A%2F%2Fdrimsim.com%2F",
  luggage: "https://tp.media/r?campaign_id=209&marker=820906&p=5867&sub_id=radicalstorage-luggage&trs=615785&u=https%3A%2F%2Fradicalstorage.com%2F",
  transfer: "https://tp.media/r?campaign_id=1&marker=820906&p=647&sub_id=kiwitaxi-transfer&trs=615785&u=https%3A%2F%2Fwww.kiwitaxi.com%2F",
};

const de: TravelL10n = {
  code: "de",
  lang: "de",
  ogLocale: "de_DE",
  basePath: "/de",
  siteName: "BIZAITO Trip",
  title: "Reisebudget berechnen (kostenloser Rechner in Euro)",
  description:
    "Reisekosten schätzen: Anreise, Unterkunft, Verpflegung und Aktivitäten in Euro. Sofort berechnet, Beträge änderbar, ohne Anmeldung.",
  eyebrow: "Kostenloses Werkzeug · ohne Anmeldung",
  h1: "Reisebudget berechnen, bevor Sie buchen",
  lead:
    "Ein Reisebudget besteht aus fünf Zeilen: Anreise, Unterkunft, Verpflegung, Transfers vor Ort und Aktivitäten. Wählen Sie ein Ziel, ersetzen Sie unsere Schätzwerte durch Ihre eigenen Preise, und Sie erhalten die Summe pro Person.",
  updated: "Zuletzt geprüft am 13. Dezember 2026.",
  readTitle: "Wie das Ergebnis zu lesen ist",
  readBody: [
    "Der Rechner trennt die Zeilen, damit sofort sichtbar wird, welcher Posten das Budget bestimmt. Ein fernes Ziel belastet vor allem den Flug; ein nahes Ziel belastet Unterkunft und Verpflegung. Die Zeile „Sonstiges“ mit 8 % deckt kleine Ausgaben: Gepäckaufbewahrung, Kurtaxe, Trinkgelder, Unvorhergesehenes.",
    "Die Vorgabewerte sind Größenordnungen für Reisende aus Deutschland. Sie enthalten keine Reiseversicherung, keine Auslandskartengebühren und keine persönlichen Anschaffungen – drei Posten, die am Ende oft dazukommen.",
  ],
  faqTitle: "Häufige Fragen",
  faq: [
    [
      "Sollte ich den Flug zuerst buchen?",
      "Wenn möglich, ja. Der Flugpreis bestimmt die Summe und schwankt stark je nach Datum. Buchen Sie zuerst Anreise und Unterkunft und passen Sie danach die täglichen Ausgaben an das an, was übrig bleibt.",
    ],
    [
      "Sind die vorgeschlagenen Beträge aktuell?",
      "Es sind Größenordnungen, keine garantierten Tarife. Preise ändern sich wöchentlich nach Saison und Verfügbarkeit. Jeder Betrag ist änderbar, und die Schätzung hängt allein von Ihren Eingaben ab.",
    ],
    [
      "Sind meine Eingaben privat?",
      "Ja. Die Berechnung läuft im Browser; es wird kein Wert an einen Server gesendet, und es gibt kein Konto und keine E-Mail-Abfrage.",
    ],
  ],
  affTitle: "Für die Buchung nach der Schätzung",
  affNote: "Affiliate-Links: Bei einer Buchung nach dem Klick können wir eine Provision erhalten, ohne Aufpreis für Sie.",
  aff: [
    { label: "Flüge vergleichen", href: TP.flights, note: "Preise für die Daten prüfen, bevor Sie das Budget fixieren." },
    { label: "eSIM für unterwegs", href: TP.esim, note: "Datenvolumen statt Roaming, vor der Abreise installiert." },
    { label: "Transfer vom Flughafen", href: TP.transfer, note: "Feste Preise statt Taxi am Ankunftstag." },
    { label: "Gepäckaufbewahrung", href: TP.luggage, note: "Wenn Sie vor dem Check-in ankommen." },
  ],
  nextTitle: "Weiterlesen",
  next: [
    { label: "eSIM im Ausland: der Vergleich", href: "https://bestpickjournal.com/de/ratgeber/esim-ausland-vergleich/", note: "Vier Wege ins Netz und ihre tatsächlichen Kosten." },
    { label: "Reisebudget: die fünf Posten", href: "https://bestpickjournal.com/de/ratgeber/reisebudget-planen/", note: "Was eine Reise teuer macht – und was nicht." },
    { label: "Heizkosten-Rechner", href: "https://neostools.com/de/rechner/heizkosten", note: "Was zu Hause Geld spart, während Sie unterwegs sind." },
  ],
  footerNav: [
    { label: "Startseite", href: "/de/" },
    { label: "Ratgeber", href: "https://bestpickjournal.com/de/" },
    { label: "Impressum", href: "https://bestpickjournal.com/de/impressum/" },
    { label: "Datenschutz", href: "/privacy/" },
    { label: "Nutzungsbedingungen", href: "/terms/" },
  ],
  footerLegal: [
    "BIZAITO Trip ist ein Dienst von BIZAITO · Vertreten durch Kwangho You (유광호) · Handelsregisternummer 496-11-03655 · Anmeldung für den Fernabsatz 2026-Seoul-Gangseo-3410 · 25, Geumnanghwa-ro 23-gil, Gangseo-gu, Seoul, Südkorea · Kontakt: support@travel.bizaito.com",
    "Die Schätzung ist unverbindlich. Sie ersetzt weder ein Angebot noch eine Buchung und enthält keine Versicherung, Kartengebühren oder persönliche Ausgaben.",
  ],
  pack: {
    locale: "de-DE",
    currency: "EUR",
    unit: "€",
    presets: [
      { id: "deutschland", label: "Deutschland (außer Großstädte)", flight: 90, room: 85, food: 40, transport: 9, activity: 16 },
      { id: "spanien", label: "Spanien", flight: 160, room: 80, food: 36, transport: 8, activity: 15 },
      { id: "italien", label: "Italien", flight: 170, room: 90, food: 40, transport: 9, activity: 18 },
      { id: "portugal", label: "Portugal", flight: 180, room: 75, food: 32, transport: 7, activity: 14 },
      { id: "griechenland", label: "Griechenland", flight: 230, room: 85, food: 36, transport: 9, activity: 17 },
      { id: "tuerkei", label: "Türkei", flight: 240, room: 65, food: 28, transport: 7, activity: 14 },
      { id: "japan", label: "Japan", flight: 950, room: 105, food: 45, transport: 14, activity: 20 },
      { id: "thailand", label: "Thailand", flight: 820, room: 55, food: 24, transport: 7, activity: 14 },
      { id: "usa", label: "USA", flight: 780, room: 155, food: 60, transport: 16, activity: 28 },
    ],
    labels: {
      destination: "Reiseziel",
      nights: "Nächte",
      nightsUnit: "Nacht/Nächte",
      travellers: "Reisende",
      travellersUnit: "Pers.",
      comfort: "Komfortniveau",
      levels: [
        { id: "sparsam", label: "Sparsam", factor: 0.75 },
        { id: "mittel", label: "Ausgewogen", factor: 1 },
        { id: "komfort", label: "Komfort", factor: 1.45 },
      ],
      edit: "Vorgabewerte ändern",
      hint: "Die Werte unten sind Größenordnungen für Reisende aus Deutschland. Ersetzen Sie sie durch Ihre eigenen Preise – das macht die Schätzung brauchbar.",
      flight: "Flug hin und zurück / Person",
      room: "Zimmer / Nacht (2 Pers.)",
      food: "Verpflegung / Person / Tag",
      transport: "Transfers vor Ort / Pers. / Tag",
      activity: "Aktivitäten / Pers. / Tag",
      resultLabel: "Geschätztes Gesamtbudget",
      perPerson: "pro Person",
      perNight: "pro Nacht vor Ort",
      note: "Unverbindliche Schätzung: ohne Reiseversicherung, ohne Auslandskartengebühren und ohne persönliche Anschaffungen. Reale Preise hängen von Saison und Buchungszeitpunkt ab.",
      lines: {
        transport: "Anreise hin und zurück",
        lodging: "Unterkunft",
        room: "Zimmer",
        rooms: "Zimmer",
        night: "Nacht",
        nights: "Nächten",
        meals: "Verpflegung",
        local: "Transfers vor Ort",
        activities: "Aktivitäten und Eintritte",
        misc: "Sonstiges und Unvorhergesehenes (8 %)",
      },
    },
  },
};

const es: TravelL10n = {
  code: "es",
  lang: "es",
  ogLocale: "es_ES",
  basePath: "/es",
  siteName: "BIZAITO Trip",
  title: "Calculadora de presupuesto de viaje (gratis, en euros)",
  description:
    "Estimar el coste de un viaje: transporte, alojamiento, comidas y actividades en euros. Cálculo inmediato, importes modificables, sin registro.",
  eyebrow: "Herramienta gratuita · sin registro",
  h1: "Calcular el presupuesto de un viaje antes de reservar",
  lead:
    "Un presupuesto de viaje se decide en cinco líneas: transporte, alojamiento, comidas, traslados en destino y actividades. Elija un destino, cambie nuestras estimaciones por sus precios reales y obtendrá el total por persona.",
  updated: "Última revisión: 13 de diciembre de 2026.",
  readTitle: "Cómo se lee el resultado",
  readBody: [
    "La calculadora separa las líneas para que se vea de inmediato qué partida manda en el presupuesto. Un destino lejano pesa sobre todo en el vuelo; uno cercano, en alojamiento y comidas. La línea «varios» del 8 % cubre gastos pequeños: consigna, tasa turística, propinas e imprevistos.",
    "Los importes por defecto son órdenes de magnitud para viajeros que salen de España. No incluyen seguro de viaje, comisiones de tarjeta en el extranjero ni compras personales: tres partidas que suelen aparecer al final.",
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    [
      "¿Conviene reservar el vuelo primero?",
      "Cuando sea posible, sí. El precio del vuelo condiciona el total y varía mucho según la fecha. Reserve primero transporte y alojamiento y ajuste después el gasto diario a lo que quede.",
    ],
    [
      "¿Los importes propuestos están actualizados?",
      "Son órdenes de magnitud, no tarifas garantizadas. Los precios cambian cada semana según temporada y disponibilidad. Cada importe se puede editar y la estimación depende solo de lo que usted escriba.",
    ],
    [
      "¿Mis datos son privados?",
      "Sí. El cálculo se hace en el navegador; no se envía ningún valor a un servidor y no hay cuenta ni correo electrónico.",
    ],
  ],
  affTitle: "Para reservar después de la estimación",
  affNote: "Enlaces de afiliado: si reserva tras el clic podemos recibir una comisión, sin coste añadido para usted.",
  aff: [
    { label: "Comparar vuelos", href: TP.flights, note: "Comprobar precios para las fechas antes de fijar el presupuesto." },
    { label: "eSIM para el viaje", href: TP.esim, note: "Datos en lugar de itinerancia, instalada antes de salir." },
    { label: "Traslado desde el aeropuerto", href: TP.transfer, note: "Precio cerrado en lugar de taxi al llegar." },
    { label: "Consigna de equipaje", href: TP.luggage, note: "Si llega antes de la hora de entrada." },
  ],
  nextTitle: "Para seguir leyendo",
  next: [
    { label: "eSIM para viajar: la comparativa", href: "https://bestpickjournal.com/es/guias/esim-para-viajar/", note: "Cuatro formas de conectarse y su coste real." },
    { label: "Presupuesto: las cinco partidas", href: "https://bestpickjournal.com/es/guias/presupuesto-de-viaje/", note: "Qué encarece un viaje y qué no." },
    { label: "Calculadora de calefacción", href: "https://neostools.com/es/calculadora/calefaccion", note: "Lo que ahorra en casa mientras viaja." },
  ],
  footerNav: [
    { label: "Inicio", href: "/es/" },
    { label: "Guías", href: "https://bestpickjournal.com/es/" },
    { label: "Aviso legal", href: "https://bestpickjournal.com/es/aviso-legal/" },
    { label: "Privacidad", href: "/privacy/" },
    { label: "Términos", href: "/terms/" },
  ],
  footerLegal: [
    "BIZAITO Trip es un servicio de BIZAITO · Representante: Kwangho You (유광호) · Número de empresa 496-11-03655 · Declaración de venta a distancia 2026-Seoul-Gangseo-3410 · 25, Geumnanghwa-ro 23-gil, Gangseo-gu, Seúl, Corea del Sur · Contacto: support@travel.bizaito.com",
    "La estimación es orientativa. No sustituye una oferta ni una reserva e incluye seguro, comisiones de tarjeta ni gastos personales.",
  ],
  pack: {
    locale: "es-ES",
    currency: "EUR",
    unit: "€",
    presets: [
      { id: "espana", label: "España (sin grandes ciudades)", flight: 70, room: 75, food: 38, transport: 8, activity: 15 },
      { id: "portugal", label: "Portugal", flight: 110, room: 70, food: 32, transport: 7, activity: 14 },
      { id: "italia", label: "Italia", flight: 150, room: 85, food: 38, transport: 9, activity: 18 },
      { id: "francia", label: "Francia", flight: 140, room: 90, food: 40, transport: 9, activity: 17 },
      { id: "grecia", label: "Grecia", flight: 200, room: 80, food: 35, transport: 8, activity: 16 },
      { id: "marruecos", label: "Marruecos", flight: 180, room: 55, food: 24, transport: 6, activity: 12 },
      { id: "japon", label: "Japón", flight: 900, room: 100, food: 42, transport: 14, activity: 20 },
      { id: "tailandia", label: "Tailandia", flight: 800, room: 50, food: 22, transport: 7, activity: 13 },
      { id: "eeuu", label: "Estados Unidos", flight: 750, room: 150, food: 58, transport: 16, activity: 26 },
    ],
    labels: {
      destination: "Destino",
      nights: "Noches",
      nightsUnit: "noche/noches",
      travellers: "Viajeros",
      travellersUnit: "pers.",
      comfort: "Nivel de confort",
      levels: [
        { id: "economico", label: "Económico", factor: 0.75 },
        { id: "medio", label: "Equilibrado", factor: 1 },
        { id: "confort", label: "Confort", factor: 1.45 },
      ],
      edit: "Cambiar los importes propuestos",
      hint: "Los valores de abajo son órdenes de magnitud para viajeros que salen de España. Sustitúyalos por sus precios reales: es lo que hace útil la estimación.",
      flight: "Vuelo ida y vuelta / persona",
      room: "Habitación / noche (2 pers.)",
      food: "Comidas / persona / día",
      transport: "Traslados en destino / pers. / día",
      activity: "Actividades / pers. / día",
      resultLabel: "Presupuesto total estimado",
      perPerson: "por persona",
      perNight: "por noche en destino",
      note: "Estimación orientativa: sin seguro de viaje, sin comisiones de tarjeta y sin compras personales. Los precios reales dependen de la temporada y del momento de reserva.",
      lines: {
        transport: "Transporte ida y vuelta",
        lodging: "Alojamiento",
        room: "habitación",
        rooms: "habitaciones",
        night: "noche",
        nights: "noches",
        meals: "Comidas",
        local: "Traslados en destino",
        activities: "Actividades y entradas",
        misc: "Varios e imprevistos (8 %)",
      },
    },
  },
};

const ja: TravelL10n = {
  code: "ja",
  lang: "ja",
  ogLocale: "ja_JP",
  basePath: "/ja",
  siteName: "BIZAITO Trip",
  title: "旅行予算の計算機（無料・日本円）",
  description:
    "旅行の総額を円で見積もる計算機。交通費・宿泊費・食事代・現地移動・観光を分けて計算。登録不要、入力はブラウザ内だけで完結します。",
  eyebrow: "無料ツール · 登録不要",
  h1: "予約の前に、旅行の総額を計算する",
  lead:
    "旅行の予算は5つの費目で決まります。往復の交通費、宿泊費、食事代、現地の移動費、観光・体験費です。行き先を選び、表示される目安を自分の金額に置き換えると、1人あたりの総額が出ます。",
  updated: "最終確認：2026年12月13日。",
  readTitle: "結果の読み方",
  readBody: [
    "計算機は費目を分けて表示するので、どこが予算を押し上げているかがすぐに分かります。遠い行き先は交通費が、近い行き先は宿泊と食事が重くなります。8％の「その他」は、手荷物預かり、宿泊税、チップ、急な出費のための枠です。",
    "初期値は日本から出発する旅行者の目安です。海外旅行保険、海外でのカード手数料、お土産代は含んでいません。旅の終盤で追加されやすい3つです。",
  ],
  faqTitle: "よくある質問",
  faq: [
    [
      "航空券を先に予約したほうがいいですか",
      "可能なら先に。航空券の価格が総額を左右し、日程で大きく変わります。まず交通と宿泊を押さえ、残った金額に合わせて現地の1日予算を調整するのが安全です。",
    ],
    [
      "表示される金額は最新ですか",
      "目安であり、保証された料金ではありません。価格は季節と空席状況で毎週変わります。各項目は書き換えられ、見積もりは入力した数字だけで決まります。",
    ],
    [
      "入力した数字は送信されますか",
      "いいえ。計算はすべてブラウザ内で行われ、サーバーには送信しません。アカウントもメールアドレスも不要です。",
    ],
  ],
  affTitle: "見積もりのあとで予約するとき",
  affNote: "アフィリエイトリンクです。クリック後に予約すると当サイトに手数料が入ることがありますが、利用者の負担は増えません。",
  aff: [
    { label: "航空券を比較する", href: TP.flights, note: "予算を固める前に、日程の実勢価格を確認。" },
    { label: "旅行用eSIM", href: TP.esim, note: "ローミングの代わりに、出発前に設定できるデータ回線。" },
    { label: "空港送迎", href: TP.transfer, note: "到着日にタクシーをつかまえる代わりに、料金を先に確定。" },
    { label: "手荷物預かり", href: TP.luggage, note: "チェックイン前に到着したときに便利です。" },
  ],
  nextTitle: "次に読む",
  next: [
    { label: "海外eSIMの比較", href: "https://bestpickjournal.com/ja/guide/kaigai-esim-hikaku/", note: "4つの方法と実際のコスト。" },
    { label: "旅行予算の5つの費目", href: "https://bestpickjournal.com/ja/guide/ryokou-yosan/", note: "旅を高くするもの、しないもの。" },
    { label: "電気代の計算機", href: "https://neostools.com/ja/keisan/denkihi", note: "旅の間に自宅でできる節約。" },
  ],
  footerNav: [
    { label: "ホーム", href: "/ja/" },
    { label: "ガイド", href: "https://bestpickjournal.com/ja/" },
    { label: "特定商取引法", href: "https://bestpickjournal.com/ja/tokushoho/" },
    { label: "プライバシー", href: "/privacy/" },
    { label: "利用規約", href: "/terms/" },
  ],
  footerLegal: [
    "BIZAITO Trip は BIZAITO のサービスです · 代表者：Kwangho You（유광호）· 事業者番号 496-11-03655 · 通信販売届出 2026-Seoul-Gangseo-3410 · 韓国 ソウル市江西区 クムナンファ路23キル25 · 連絡先：support@travel.bizaito.com",
    "見積もりは目安です。提案や予約の代わりではなく、保険・カード手数料・個人的な買い物は含みません。",
  ],
  pack: {
    locale: "ja-JP",
    currency: "JPY",
    unit: "円",
    presets: [
      { id: "kanto", label: "国内（関東・近県）", flight: 12000, room: 11000, food: 6000, transport: 1500, activity: 2500 },
      { id: "kansai", label: "国内（京都・大阪）", flight: 20000, room: 13000, food: 7000, transport: 1600, activity: 3000 },
      { id: "okinawa", label: "国内（沖縄）", flight: 35000, room: 15000, food: 7000, transport: 2500, activity: 4000 },
      { id: "korea", label: "韓国（ソウル）", flight: 35000, room: 12000, food: 6000, transport: 1200, activity: 2500 },
      { id: "taiwan", label: "台湾（台北）", flight: 40000, room: 12000, food: 5500, transport: 1000, activity: 2500 },
      { id: "thai", label: "タイ（バンコク）", flight: 65000, room: 7000, food: 3500, transport: 800, activity: 2500 },
      { id: "hawaii", label: "ハワイ", flight: 130000, room: 30000, food: 9000, transport: 2500, activity: 5000 },
      { id: "europe", label: "ヨーロッパ（フランス）", flight: 140000, room: 18000, food: 8000, transport: 2000, activity: 4000 },
      { id: "australia", label: "オーストラリア", flight: 120000, room: 17000, food: 8000, transport: 2000, activity: 4500 },
    ],
    labels: {
      destination: "目的地",
      nights: "泊数",
      nightsUnit: "泊",
      travellers: "人数",
      travellersUnit: "人",
      comfort: "滞在スタイル",
      levels: [
        { id: "konomi", label: "節約", factor: 0.75 },
        { id: "hyoujun", label: "標準", factor: 1 },
        { id: "yutori", label: "ゆとり", factor: 1.45 },
      ],
      edit: "目安の金額を変更する",
      hint: "下の金額は日本から出発する旅行者の目安です。実際の価格に置き換えてください。そこが見積もりの役に立つ所以です。",
      flight: "往復の交通費 / 1人",
      room: "宿泊費 / 1泊（2人1室）",
      food: "食事代 / 1人1日",
      transport: "現地移動 / 1人1日",
      activity: "観光・体験 / 1人1日",
      resultLabel: "推定総額",
      perPerson: "1人あたり",
      perNight: "現地1泊あたり",
      note: "目安の見積もりです。海外旅行保険、カード手数料、個人的な買い物は含みません。実際の価格は季節と予約時期で変わります。",
      lines: {
        transport: "往復の交通費",
        lodging: "宿泊費",
        room: "室",
        rooms: "室",
        night: "泊",
        nights: "泊",
        meals: "食事代",
        local: "現地移動",
        activities: "観光・体験費",
        misc: "その他・予備費（8％）",
      },
    },
  },
};

export const travelL10n: Record<"de" | "es" | "ja", TravelL10n> = { de, es, ja };
