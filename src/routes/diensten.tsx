import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { getService, practices } from "@/lib/services";

export const Route = createFileRoute("/diensten")({
  head: () => ({ meta: [{ title: "Diensten — Yestaris" }] }),
  component: Diensten,
});

function Diensten() {
  return (
    <SiteFrame>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Diensten</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] font-semibold md:text-7xl">
          Wonen, samen,
          <br />
          <em className="text-pink italic">of een BV.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/75">
          Drie deuren. Daaronder de akte die je echt nodig hebt. Iedere dienst begint
          met een intake en eindigt met een afspraak.
        </p>
        <div className="mt-14 space-y-16">
          {practices.map((practice) => (
            <section key={practice.id}>
              <div className="relative mt-6 h-80 overflow-hidden">
                <img
                  src={practice.id === "wonen" ? "/moments/wonen.jpg" : practice.id === "samen" ? "/moments/samen.jpg" : "/moments/ondernemen.jpg"}
                  alt={practice.id === "wonen" ? "Twee mensen in een leeg huis" : practice.id === "samen" ? "Twee mensen die samen koken" : "Iemand aan een tafeltje in de stad"}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <h2 className="absolute bottom-5 left-5 text-4xl font-semibold text-paper">{practice.title}</h2>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {practice.slugs.map((slug) => {
                  const service = getService(slug);
                  if (!service) return null;
                  return (
                    <Link
                      key={slug}
                      to="/diensten/$slug"
                      params={{ slug }}
                      className="border border-ink/10 bg-paper p-6 hover:border-ink"
                    >
                      <span className={`mb-5 block h-1.5 w-10 ${practice.tone}`} />
                      <h3 className="text-3xl font-semibold">{service.name}</h3>
                      <p className="mt-3 text-ink/75">{service.line}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
