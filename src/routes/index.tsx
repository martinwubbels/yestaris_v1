import { createFileRoute, Link } from "@tanstack/react-router";
import { AgendaTeaser } from "@/components/agenda-teaser";
import { Mark } from "@/components/mark";
import { SiteFrame } from "@/components/site-frame";
import { offers } from "@/lib/guide";
import { getService, modes, practices, services } from "@/lib/services";

export const Route = createFileRoute("/")({
  component: Home,
});

const doorPhoto = {
  wonen: { src: "/moments/wonen.jpg", alt: "Twee mensen in een leeg huis, met een sleutel" },
  samen: { src: "/moments/samen.jpg", alt: "Twee mensen die samen koken" },
  ondernemen: { src: "/moments/ondernemen.jpg", alt: "Iemand aan een tafeltje in de stad, met een laptop" },
} as const;

const accent = { wonen: "bg-pink", samen: "bg-cyan", ondernemen: "bg-lime" } as const;

function Home() {
  return (
    <SiteFrame>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <div className="md:col-span-7">
          <p className="text-sm font-semibold">Yestaris. Notarieel geregeld.</p>
          <h1 className="mt-4 flex flex-col items-start gap-2 text-5xl leading-none font-bold md:text-7xl">
            <span className="bg-pink px-3 py-1">Op kantoor.</span>
            <span className="bg-cyan px-3 py-1">Online.</span>
            <span className="bg-lime px-3 py-1">Bij jou.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/80">
            Zonder concessies aan juridische kwaliteit. Je bereidt online voor.
            Passeren doe je op kantoor, online waar dat mag, of bij jou.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/kies" className="inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime">
              Ontdek welke akte kan passen
            </Link>
            <Link to="/afspraak" className="inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm">
              Bekijk de afspraakmodule
            </Link>
          </div>
          <AgendaTeaser />
        </div>
        <div className="relative mx-auto h-80 w-full max-w-md md:col-span-5">
          <div className="absolute inset-x-8 top-6 z-10">
            <Mark variant="lockup" className="mx-auto h-56 w-auto" />
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <img
          src="/moments/hero.jpg"
          alt="Iemand bij een raam, met een huissleutel"
          className="h-80 w-full object-cover md:h-full md:min-h-[28rem]"
        />
        <div className="relative flex flex-col justify-center bg-ink px-5 py-14 text-paper md:px-12">
          <h2 className="relative text-4xl leading-tight font-bold text-paper md:text-5xl">
            Voor de keuzes
            <br />
            die ertoe doen.
            <br />
            <em className="text-lime italic">Niet in aktetaal.</em>
          </h2>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {practices.map((practice) => {
            const photo = doorPhoto[practice.id as keyof typeof doorPhoto];
            return (
              <article key={practice.id} className="relative min-h-[32rem] overflow-hidden">
                <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="relative flex min-h-[32rem] flex-col justify-end p-6 text-paper">
                  <span className={`mb-4 block h-1 w-12 ${accent[practice.id as keyof typeof accent]}`} />
                  <h3 className="text-4xl font-semibold text-paper">{practice.title}</h3>
                  <p className="mt-1 text-paper/80">Alles over {practice.title.toLowerCase()}.</p>
                  <ul className="mt-3">
                    {practice.slugs.map((slug) => {
                      const service = getService(slug);
                      if (!service) return null;
                      return (
                        <li key={slug}>
                          <Link
                            to="/diensten/$slug"
                            params={{ slug }}
                            className="inline-flex min-h-11 items-center text-sm underline decoration-paper/40 underline-offset-4"
                          >
                            {service.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <h2 className="max-w-3xl text-4xl leading-tight font-bold md:text-5xl">Zeg wat er speelt.</h2>
        <p className="mt-4 max-w-xl text-lg text-ink/75">
          Je ziet welke akte het is, wat het ongeveer kost, en wat je online kunt voorbereiden.
          Voor de akte zelf zeg je wanneer je moet verschijnen.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { href: "/kies" as const, tone: "bg-pink", title: "Kies", text: "Een paar vragen. Geen definitief advies." },
            { href: "/kies" as const, tone: "bg-cyan", title: "Prijs", text: "Een indicatie, geen offerte." },
            { href: "/dossier" as const, tone: "bg-lime", title: "Dossier", text: "Binnenkort: documenten en voortgang op één plek." },
          ].map((item) => (
            <Link key={item.title} to={item.href} className={`min-h-28 p-5 ${item.tone}`}>
              <span className="block text-2xl font-semibold">{item.title}</span>
              <span className="mt-2 block text-sm">{item.text}</span>
            </Link>
          ))}
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                to="/diensten/$slug"
                params={{ slug: service.slug }}
                className="flex min-h-14 items-baseline justify-between gap-3 border border-ink/10 bg-white px-4 py-3"
              >
                <span className="font-medium">{service.name}</span>
                <span className="text-sm text-ink/60">{offers[service.slug]?.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <h2 className="text-4xl leading-tight font-semibold md:text-5xl">Waar spreken we af?</h2>
        <ul className="mt-6 border-t border-ink/10">
          {modes.map((mode) => (
            <li key={mode.id} className="border-b border-ink/10">
              <Link to="/afspraak" search={{ modus: mode.id }} className="flex min-h-20 items-baseline justify-between gap-6 py-5">
                <span className="text-2xl font-semibold">{mode.title}</span>
                <span className="max-w-sm text-right text-sm text-ink/70">{mode.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <h2 className="text-4xl leading-tight font-bold text-paper md:text-5xl">
            We luisteren.
            <br />
            <em className="text-cyan italic">Jij praat, wij schrijven.</em>
          </h2>
          <div>
            <p className="text-lg text-paper/80">
              Dit is nog een concept, geen geopend notariskantoor. Je ziet wel wat er speelt, wat het kost,
              en wanneer je echt voor iemand moet verschijnen.
            </p>
            <Link to="/over" className="mt-6 inline-flex min-h-11 items-center bg-pink px-5 text-sm text-ink">
              Lees wat dit concept is
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
