export type Modus = "kantoor" | "online" | "locatie";

export type Service = {
  slug: string;
  name: string;
  line: string;
  forWhom: string;
  steps: string[];
  questions: { id: string; label: string; options: string[] }[];
  docs: { id: string; label: string; pattern: string }[];
};

export const modes: { id: Modus; title: string; text: string }[] = [
  {
    id: "kantoor",
    title: "Op kantoor",
    text: "Een tafel, de stukken, en tijd om ze in gewone taal door te nemen.",
  },
  {
    id: "online",
    title: "Online",
    text: "Intake, vragen en dossier zonder dat je er een middag voor vrijneemt.",
  },
  {
    id: "locatie",
    title: "Op locatie",
    text: "Bespreken bij jou, op het werk, of bij de sleuteloverdracht. Passeren alleen als de wet dat toestaat.",
  },
];

export const services: Service[] = [
  {
    slug: "huis",
    name: "Huis kopen of verkopen",
    line: "Van koopcontract tot levering, zonder dat de akte een verrassing is.",
    forWhom: "Voor een eerste huis, een volgende stap, of een verkoop die gewoon rond moet.",
    steps: ["Koopcontract lezen", "Hypotheek en ontbindende voorwaarden", "Conceptakte", "Passeren"],
    questions: [
      { id: "rol", label: "Koop of verkoop je?", options: ["Ik koop", "Ik verkoop", "Allebei"] },
      { id: "bouw", label: "Wat voor huis?", options: ["Bestaande bouw", "Nieuwbouw", "Appartement"] },
      { id: "geld", label: "Hoe wordt het betaald?", options: ["Hypotheek", "Eigen geld", "Deels allebei", "Nog niet rond"] },
      { id: "wanneer", label: "Is er al een datum?", options: ["Ja, binnen een maand", "Ja, later", "Nog niet"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs", pattern: "paspoort|identit|id-kaart|rijbewijs" },
      { id: "koop", label: "Getekend koopcontract", pattern: "koop|contract" },
    ],
  },
  {
    slug: "samenwonen",
    name: "Samenwonen",
    line: "Afspraken over geld, spullen en het huis, voordat het vanzelfsprekend voelt.",
    forWhom: "Voor stellen die gaan huren, kopen of gewoon iets willen vastleggen.",
    steps: ["Wat jullie willen", "Concept samenlevingsovereenkomst", "Bespreken", "Tekenen"],
    questions: [
      { id: "wonen", label: "Hoe wonen jullie?", options: ["Huren", "Kopen", "Nog zoekend"] },
      { id: "kinderen", label: "Zijn er kinderen?", options: ["Nee", "Ja, van ons samen", "Ja, uit een eerdere relatie"] },
      { id: "geld", label: "Wat moet erin?", options: ["Alleen het huis", "Ook spaargeld en spullen", "We weten het nog niet"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs van beiden", pattern: "paspoort|identit|id" },
    ],
  },
  {
    slug: "bv",
    name: "BV starten",
    line: "Oprichten zonder een map vol jargon. Holding of niet, dat bespreken we eerst.",
    forWhom: "Voor wie een eenmanszaak omzet of meteen als BV begint.",
    steps: ["Structuur kiezen", "Conceptakte", "Oprichting", "Inschrijving KvK"],
    questions: [
      { id: "start", label: "Wat start je?", options: ["Nieuwe BV", "Eenmanszaak omzetten", "Holding én werk-BV"] },
      { id: "mensen", label: "Hoeveel oprichters?", options: ["Alleen ik", "Met een compagnon", "Meer dan twee"] },
      { id: "wanneer", label: "Wanneer moet het staan?", options: ["Deze maand", "Dit kwartaal", "Geen haast"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs oprichter(s)", pattern: "paspoort|identit|id" },
      { id: "plan", label: "Korte omschrijving van de activiteiten", pattern: "plan|omschrijving|activit" },
    ],
  },
  {
    slug: "testament",
    name: "Testament",
    line: "Regelen wie wat krijgt, in taal die je familie later ook begrijpt.",
    forWhom: "Alleen of samen. Ook als je nog jong bent en gewoon iets wilt vastleggen.",
    steps: ["Wensen", "Concept", "Bespreken", "Passeren"],
    questions: [
      { id: "wie", label: "Voor wie is het testament?", options: ["Alleen ik", "Samen met mijn partner"] },
      { id: "kinderen", label: "Zijn er kinderen?", options: ["Nee", "Ja"] },
      { id: "leven", label: "Ook een levenstestament?", options: ["Ja", "Nee", "Leg uit wat dat is"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs", pattern: "paspoort|identit|id" },
    ],
  },
  {
    slug: "hypotheek",
    name: "Hypotheekakte",
    line: "De akte die bij de lening hoort, afgestemd op de levering van het huis.",
    forWhom: "Bij een aankoop of als je oversluit en de akte opnieuw moet.",
    steps: ["Offerte en stukken", "Concept hypotheekakte", "Afstemmen met de bank", "Passeren"],
    questions: [
      { id: "soort", label: "Wat speelt er?", options: ["Aankoop", "Oversluiten", "Verhoging"] },
      { id: "eerste", label: "Eerste hypotheek?", options: ["Ja", "Nee"] },
      { id: "bank", label: "Is de geldverstrekker bekend?", options: ["Ja", "Nog niet"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs", pattern: "paspoort|identit|id" },
      { id: "offerte", label: "Hypotheekofferte", pattern: "hypotheek|offerte|bank" },
    ],
  },
  {
    slug: "schenken",
    name: "Schenken",
    line: "Geld of een huis doorgeven, met de vrijstelling scherp en de akte kort.",
    forWhom: "Ouders, grootouders, of iemand die eenmalig iets wil vastleggen.",
    steps: ["Bedrag en ontvanger", "Vrijstelling", "Conceptakte", "Tekenen"],
    questions: [
      { id: "wat", label: "Wat schenk je?", options: ["Geld", "Een huis", "Iets anders"] },
      { id: "aan", label: "Aan wie?", options: ["Een kind", "Een kleinkind", "Iemand anders"] },
      { id: "ritme", label: "Eenmalig of vaker?", options: ["Eenmalig", "Jaarlijks"] },
    ],
    docs: [
      { id: "id", label: "Identiteitsbewijs schenker en ontvanger", pattern: "paspoort|identit|id" },
    ],
  },
];

export const practices: { id: string; title: string; line: string; tone: string; slugs: string[] }[] = [
  {
    id: "wonen",
    title: "Wonen",
    line: "Kopen, verkopen, en de akte bij de hypotheek.",
    tone: "bg-pink",
    slugs: ["huis", "hypotheek"],
  },
  {
    id: "samen",
    title: "Samen",
    line: "Samenwonen, een testament, of iets schenken.",
    tone: "bg-cyan",
    slugs: ["samenwonen", "testament", "schenken"],
  },
  {
    id: "ondernemen",
    title: "Ondernemen",
    line: "Een BV oprichten. Holding of niet, dat bespreken we eerst.",
    tone: "bg-lime",
    slugs: ["bv"],
  },
];

export function practiceFor(slug: string | undefined) {
  if (!slug) return undefined;
  return practices.find((practice) => practice.slugs.includes(slug));
}

export function getService(slug: string | undefined) {
  if (!slug) return undefined;
  return services.find((service) => service.slug === slug);
}

export const serviceSlugs = services.map((service) => service.slug);

export const serviceFaqs: Record<string, { q: string; a: string }[]> = {
  huis: [
    {
      q: "Wanneer schakel je de notaris in?",
      a: "Zodra het koopcontract rond is, of eerder als je wilt dat iemand meekijkt. De levering zelf loopt via de notaris.",
    },
    {
      q: "Wat doet de notaris, en wat niet?",
      a: "De notaris maakt de akte, controleert wie eigenaar wordt en zorgt dat het geld op de juiste dag loopt. De makelaar begeleidt de koop. De bank beslist over de lening.",
    },
    {
      q: "Wat kost het?",
      a: "Dat hangt af van de akte en het Kadaster. Het bedrag hoor je voordat je start. Deze site noemt geen tarieven.",
    },
  ],
  hypotheek: [
    {
      q: "Wat regelt de notaris?",
      a: "De hypotheekakte: het recht van de geldverstrekker op het huis, afgestemd op de levering.",
    },
    {
      q: "Wat regelt de bank?",
      a: "Of je de lening krijgt, voor welk bedrag, en onder welke voorwaarden. Dat is geen beslissing van de notaris.",
    },
    {
      q: "Is een online gesprek hetzelfde als passeren?",
      a: "Nee. Online is het voorgesprek en de voorbereiding. De akte teken je op de manier die de wet voor die akte vraagt.",
    },
  ],
  samenwonen: [
    {
      q: "Wat leg je vast?",
      a: "Wie wat bezit, hoe jullie kosten delen, en wat er gebeurt als je uit elkaar gaat.",
    },
    {
      q: "En als een van beiden overlijdt?",
      a: "Een samenlevingscontract maakt je niet elkaars erfgenaam. Daar is een testament voor.",
    },
    {
      q: "Wanneer heeft het zin?",
      a: "Zodra je samen een huis hebt, of als geld en spullen door elkaar lopen.",
    },
  ],
  testament: [
    {
      q: "Partner",
      a: "Ben je niet getrouwd en heb je geen geregistreerd partnerschap, dan erft je partner niet vanzelf. Een testament kan dat wel vastleggen.",
    },
    {
      q: "Kinderen",
      a: "De wet heeft een standaardverdeling. Een testament wijkt daarvan af als je dat wilt, ook bij kinderen uit een eerdere relatie, of als je een voogd wilt noemen.",
    },
    {
      q: "Executeur",
      a: "Je kunt iemand aanwijzen die de nalatenschap afhandelt. Dat heet executele. Zonder die aanwijzing moeten de erfgenamen het samen doen.",
    },
    {
      q: "Erfbelasting",
      a: "Een testament verandert niet de belastingwet, maar wel wie wat krijgt, en daarmee soms de rekening. We rekenen het hier niet uit.",
    },
  ],
  schenken: [
    {
      q: "Wanneer is een notariële akte nodig?",
      a: "Bij een huis of ander registergoed wel. Bij een gewone geldschenking meestal niet: je maakt het bedrag over. Dat kun je onderhands op papier vastleggen, bijvoorbeeld in een korte verklaring. Een notariële akte is daarvoor niet verplicht.",
    },
    {
      q: "En een schenking op papier?",
      a: "Dat is iets anders. Je schenkt een bedrag, maar betaalt het niet uit. Het wordt een schuld van de schenker aan de ontvanger. Die vorm hoort in een notariële akte. Zonder akte is ze in de regel niet geldig.",
    },
    {
      q: "Valt elke schenking onder een vrijstelling?",
      a: "Nee. Een vrijstelling is een belastingregel, geen automatisme. Of je erin valt, hangt af van de relatie en het bedrag in dat jaar. Niet elke schenking is vrijgesteld. We rekenen het hier niet uit.",
    },
  ],
  bv: [
    {
      q: "Met of zonder holding?",
      a: "Dat hangt af van of je risico en winst wilt splitsen. Daar beginnen we, niet bij de statuten.",
    },
    {
      q: "Kan het online?",
      a: "Een BV oprichten kan via een wettelijke digitale route. Een online intake is die oprichting niet. Welke route past, leggen we vooraf uit.",
    },
    {
      q: "Hoe lang duurt het, en wat kost het?",
      a: "Als de structuur duidelijk is, volgen de akte en de inschrijving bij de KvK. Doorlooptijd en kosten hoor je voor je begint. Deze site noemt geen tarieven.",
    },
  ],
};
