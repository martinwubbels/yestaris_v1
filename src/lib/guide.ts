export type Offer = {
  price: string;
  extra: string;
  online: string;
  appear: string;
};

export const priceNote =
  "Prijsindicatie, geen offerte. Marktbeeld 2026, inclusief btw. Kadaster, belasting en KvK zitten er niet in, tenzij dat erbij staat. Een geopend kantoor noemt zijn eigen tarief voordat je start.";

export const offers: Record<string, Offer> = {
  huis: {
    price: "€650 – €1.200",
    extra: "Kadaster komt erbij, en bij een woning vaak overdrachtsbelasting. Soms geldt een vrijstelling.",
    online: "Intake, het koopcontract lezen en het concept van de akte bekijken.",
    appear: "De levering teken je bij de notaris. Dat kan op kantoor of op locatie, niet via dit formulier.",
  },
  hypotheek: {
    price: "€650 – €1.500",
    extra: "Het Kadaster schrijft het recht in. Die kosten staan los van het notaristarief.",
    online: "De lening en het concept doornemen. De bank beslist of je de hypotheek krijgt.",
    appear: "De hypotheekakte teken je bij de notaris, tegelijk met de levering of apart.",
  },
  samenwonen: {
    price: "€450 – €1.100",
    extra: "Een testament zit hier niet bij. Dat is een eigen akte.",
    online: "De afspraken verzamelen en het concept lezen.",
    appear: "De samenlevingsovereenkomst teken je bij de notaris als je haar notarieel wilt vastleggen.",
  },
  testament: {
    price: "€450 – €1.200 per persoon",
    extra: "Twee testamenten zijn twee aktes. Inschrijving in het testamentenregister hoort erbij.",
    online: "Intake en het concept. Een chatbot maakt geen testament.",
    appear: "Je verschijnt voor de notaris, op kantoor of bij jou. Anders is het testament niet geldig.",
  },
  schenken: {
    price: "Geen akte, of €400 – €900",
    extra: "Een gewone geldoverboeking kost geen notariskosten. Een akte voor een huis of een schenking op papier wel, plus kadaster als het een huis is.",
    online: "Uitleggen welke vorm past, en een concept als er een akte nodig is.",
    appear: "Alleen de akte (huis of schenking op papier) teken je bij de notaris.",
  },
  bv: {
    price: "€400 – €1.500",
    extra: "Een holding met een werk-BV is duurder. De KvK-inschrijving komt er apart bij.",
    online: "De structuur kiezen. Oprichten kan daarna via de wettelijke digitale route, met identificatie op afstand.",
    appear: "Die digitale route is de uitzondering. Anders teken je de oprichtingsakte bij de notaris.",
  },
};

export const guideSteps: Record<string, { ask: string; options: { id: string; label: string }[] }> = {
  onderwerp: {
    ask: "Waar gaat het over?",
    options: [
      { id: "huis", label: "Een huis" },
      { id: "samen", label: "Samen leven" },
      { id: "geven", label: "Nalaten of schenken" },
      { id: "bedrijf", label: "Een bedrijf" },
    ],
  },
  "huis-akte": {
    ask: "Wat moet er langs de notaris?",
    options: [
      { id: "levering", label: "Kopen of verkopen" },
      { id: "hypotheek", label: "Alleen de hypotheekakte" },
      { id: "allebei", label: "Huis én hypotheek" },
    ],
  },
  "samen-nodig": {
    ask: "Wat willen jullie vastleggen?",
    options: [
      { id: "nu", label: "Afspraken over huis en geld" },
      { id: "later", label: "Als een van ons overlijdt" },
      { id: "allebei", label: "Allebei" },
    ],
  },
  "geven-wanneer": {
    ask: "Wanneer moet het geregeld zijn?",
    options: [
      { id: "later", label: "Na overlijden" },
      { id: "nu", label: "Ik geef nu iets" },
      { id: "allebei", label: "Nu én later" },
    ],
  },
  "bv-vorm": {
    ask: "Hoe wil je starten?",
    options: [
      { id: "een", label: "Eén BV" },
      { id: "holding", label: "Holding en een werk-BV" },
      { id: "onzeker", label: "Dat weet ik nog niet" },
    ],
  },
};

export function following(step: string, option: string): string | "done" {
  if (step !== "onderwerp") return "done";
  if (option === "huis") return "huis-akte";
  if (option === "samen") return "samen-nodig";
  if (option === "geven") return "geven-wanneer";
  return "bv-vorm";
}

export function outcome(answers: Record<string, string>): { slugs: string[]; why: string } {
  if (answers.onderwerp === "huis") {
    if (answers["huis-akte"] === "hypotheek") {
      return { slugs: ["hypotheek"], why: "De bank beslist over de lening. De notaris maakt alleen de hypotheekakte." };
    }
    if (answers["huis-akte"] === "allebei") {
      return { slugs: ["huis", "hypotheek"], why: "Dat zijn twee aktes: de levering en de hypotheek. Ze kunnen op dezelfde dag." };
    }
    return { slugs: ["huis"], why: "De notaris regelt de levering. De makelaar doet de koop, de bank de lening." };
  }
  if (answers.onderwerp === "samen") {
    if (answers["samen-nodig"] === "later") {
      return { slugs: ["testament"], why: "Zonder huwelijk of partnerschap erft je partner niet vanzelf." };
    }
    if (answers["samen-nodig"] === "allebei") {
      return {
        slugs: ["samenwonen", "testament"],
        why: "Een samenlevingscontract maakt je niet elkaars erfgenaam. Daar is een testament voor.",
      };
    }
    return { slugs: ["samenwonen"], why: "Dit legt vast wie wat bezit, en wat er gebeurt als je uit elkaar gaat." };
  }
  if (answers.onderwerp === "geven") {
    if (answers["geven-wanneer"] === "nu") {
      return { slugs: ["schenken"], why: "Een gewone geldschenking kan zonder akte. Een huis of een schenking op papier niet." };
    }
    if (answers["geven-wanneer"] === "allebei") {
      return { slugs: ["schenken", "testament"], why: "Weggeven nu en nalaten later zijn twee verschillende aktes." };
    }
    return { slugs: ["testament"], why: "Een testament wijkt af van wat de wet standaard doet." };
  }
  if (answers["bv-vorm"] === "holding") {
    return { slugs: ["bv"], why: "Holding en werk-BV zijn twee oprichtingen. Eerst de structuur, dan de aktes." };
  }
  if (answers["bv-vorm"] === "onzeker") {
    return { slugs: ["bv"], why: "We beginnen bij de vraag of een BV, een holding, of nog even niets past." };
  }
  return { slugs: ["bv"], why: "Een BV bestaat pas na de notariële oprichtingsakte en de inschrijving bij de KvK." };
}
