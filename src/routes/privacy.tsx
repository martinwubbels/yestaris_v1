import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy — Yestaris" }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteFrame>
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Privacy</p>
        <h1 className="mt-4 text-5xl leading-none font-semibold md:text-6xl">
          Wat deze conceptsite bewaart.
        </h1>
        <div className="mt-10 space-y-8 text-ink/80">
          <p>
            Yestaris is nog geen geopend kantoor. Er is geen dossier, geen klantadministratie
            en geen mailserver achter deze site.
          </p>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Afspraak</h2>
            <p className="mt-2">
              Naam, e-mail, gekozen dienst en je toelichting blijven in de opslag van deze
              browser. Deze site verstuurt ze niet. De knop “Zet in een e-mail” opent alleen
              jouw eigen mailprogramma, met de tekst al ingevuld. Jij verstuurt die mail zelf,
              of je laat het. Op de afspraakpagina kun je de lokale notitie weer wissen.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Intake</h2>
            <p className="mt-2">
              Alleen de vrije beschrijving, maximaal 800 tekens, gaat van deze site naar de API
              van xAI (model Grok). Dat gebeurt alleen om vervolgvragen voor te stellen. Hetzelfde
              geldt voor een korte vraag aan de assistent. Deze
              site bewaart die tekst niet in een dossier en stuurt de latere antwoorden en
              bestandsnamen niet mee. Bestanden zelf worden niet opgeslagen.
            </p>
            <p className="mt-2">
              Wat xAI met die aanvraag doet en hoe lang die daar blijft, bepaalt xAI. Er is nog
              geen verwerkersovereenkomst van een notariskantoor, omdat dat kantoor er nog niet
              is. Vul daarom geen namen, adressen, bedragen of andere vertrouwelijke gegevens in.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Wat we niet doen</h2>
            <p className="mt-2">
              Geen account, geen identiteitsbewijs bewaren, geen adviesdossier. Voor een echt
              kantoor hoort hier een volledige privacyverklaring, met bewaartermijn en beveiliging.
              Die is er pas als er een notaris en een administratie zijn.
            </p>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
