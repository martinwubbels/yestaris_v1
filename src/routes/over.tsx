import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/over")({
  head: () => ({ meta: [{ title: "Over Yestaris" }] }),
  component: Over,
});

function Over() {
  return (
    <SiteFrame>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Over Yestaris</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-none font-bold md:text-7xl">
          Nog een concept. Geen geopend kantoor.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/75">
          Yestaris maakt notariële zaken makkelijker, zonder concessies aan juridische kwaliteit.
          Er werkt hier nog geen notaris, en er is nog geen vestiging. Namen, foto’s
          en een adres komen erbij zodra het kantoor echt opent.
        </p>

        <div className="mt-14 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-3">
          <article>
            <h2 className="text-2xl font-semibold">Op kantoor</h2>
            <p className="mt-3 text-ink/75">
              De akte en het gesprek aan tafel, als je de stukken wilt zien en iemand tegenover je wilt.
            </p>
          </article>
          <article>
            <h2 className="text-2xl font-semibold">Online</h2>
            <p className="mt-3 text-ink/75">
              Intake en uitleg op afstand. Dat is geen digitaal passeren. Een akte teken je alleen zo
              als de wet die route voor die akte toestaat.
            </p>
          </article>
          <article>
            <h2 className="text-2xl font-semibold">Bij jou</h2>
            <p className="mt-3 text-ink/75">
              Bespreken of passeren op een plek die jou uitkomt, als dat voor de akte mag.
            </p>
          </article>
        </div>

        <section className="mt-16 max-w-2xl">
          <h2 className="text-3xl font-semibold">Wat deze site wel en niet doet</h2>
          <ul className="mt-6 space-y-4 text-ink/80">
            <li>De intake is een prototype. Kies je zelf een dienst, dan blijft dat in de browser. Alleen als je een beschrijving laat omzetten, gaat die tekst naar xAI om vragen voor te stellen.</li>
            <li>Een afspraak wordt hier niet vastgelegd en niet door ons gemaild. Je kunt een conceptmail in je eigen mailprogramma openen en die zelf versturen, of de notitie alleen op dit apparaat bewaren.</li>
            <li>Niets op deze site is advies, een opdracht, of een afspraak met een notaris.</li>
            <li>
              Een BV oprichten kan later via een wettelijke digitale route. De intake op deze site is die route niet.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/intake" className="inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime">
              Vertel wat je wilt regelen
            </Link>
            <Link to="/privacy" className="inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm">
              Privacy
            </Link>
          </div>
        </section>
      </section>
    </SiteFrame>
  );
}
