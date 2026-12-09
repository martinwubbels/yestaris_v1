import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { offers, priceNote } from "@/lib/guide";
import { getService, practiceFor, serviceFaqs, services } from "@/lib/services";

export const Route = createFileRoute("/diensten_/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.service.name} — Yestaris` : "Dienst — Yestaris" }],
  }),
  notFoundComponent: Missing,
  component: DienstPage,
});

function DienstPage() {
  const { service } = Route.useLoaderData();
  const practice = practiceFor(service.slug);
  const tone = practice?.tone ?? "bg-pink";
  const index = services.findIndex((item) => item.slug === service.slug);
  const next = services[(index + 1) % services.length];
  const faqs = serviceFaqs[service.slug] ?? [];

  return (
    <SiteFrame>
      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <div className="md:col-span-7">
          <p className={`inline-block px-2 py-1 text-xs tracking-mark text-ink uppercase ${tone}`}>
            {practice?.title ?? "Dienst"}
          </p>
          <h1 className="mt-4 text-5xl leading-none font-semibold md:text-6xl">{service.name}</h1>
          <p className="mt-6 text-lg text-ink/75">{service.line}</p>
          <p className="mt-4 text-ink/70">{service.forWhom}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/intake"
              search={{ dienst: service.slug }}
              className="inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime"
            >
              Start de intake
            </Link>
            <Link
              to="/afspraak"
              search={{ dienst: service.slug }}
              className="inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm"
            >
              Bekijk de afspraakmodule
            </Link>
          </div>
          {offers[service.slug] ? (
            <div className="mt-8 border border-ink/10 bg-white p-5">
              <p className="font-display text-3xl">{offers[service.slug].price}</p>
              <p className="mt-2 text-sm text-ink/70">{offers[service.slug].extra}</p>
              <p className="mt-4 text-sm"><span className="font-medium">Online. </span>{offers[service.slug].online}</p>
              <p className="mt-2 text-sm"><span className="font-medium">Bij de notaris. </span>{offers[service.slug].appear}</p>
              <p className="mt-3 text-xs text-ink/50">{priceNote}</p>
            </div>
          ) : null}
        </div>
        <ol className="md:col-span-5">
          {service.steps.map((step, stepIndex) => (
            <li key={step} className="border-t border-ink/10 py-4">
              <p className="text-xs tracking-mark text-pink">0{stepIndex + 1}</p>
              <p className="mt-1 text-xl font-semibold">{step}</p>
            </li>
          ))}
        </ol>
        <p className="text-sm md:col-span-12">
          <Link to="/diensten/$slug" params={{ slug: next.slug }} className="underline decoration-cyan underline-offset-4">
            Volgende: {next.name}
          </Link>
        </p>
        {faqs.length > 0 ? (
          <section className="md:col-span-12">
            <h2 className="text-3xl font-semibold">Voor je begint</h2>
            <p className="mt-3 max-w-xl text-sm text-ink/60">Oriëntatie, geen advies. Bedragen hierboven zijn een indicatie, geen offerte.</p>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((item) => (
                <div key={item.q} className="grid gap-2 py-5 md:grid-cols-12">
                  <dt className="font-display text-lg font-semibold md:col-span-4">{item.q}</dt>
                  <dd className="text-ink/75 md:col-span-8">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </article>
    </SiteFrame>
  );
}

function Missing() {
  return (
    <SiteFrame>
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h1 className="text-5xl font-semibold">Die dienst staat er niet bij.</h1>
        <Link to="/diensten" className="mt-6 inline-flex min-h-11 items-center underline decoration-pink underline-offset-4">
          Alle diensten
        </Link>
      </div>
    </SiteFrame>
  );
}
