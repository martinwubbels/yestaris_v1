import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { fieldClass, SiteFrame } from "@/components/site-frame";
import { loadDossier, saveDossier, type Dossier } from "@/lib/dossier-store";
import { offers } from "@/lib/guide";
import { getService } from "@/lib/services";

export const Route = createFileRoute("/dossier")({
  head: () => ({ meta: [{ title: "Dossier — Yestaris" }] }),
  component: DossierPage,
});

const stages = ["Keuze", "Gegevens", "Stukken", "Notaris", "Passeren"];

function DossierPage() {
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setDossier(loadDossier());
  }, []);

  function update(next: Dossier) {
    setDossier(saveDossier(next));
  }

  if (!dossier) return null;
  const services = dossier.slugs.map((slug) => getService(slug)).filter((item) => item != null);
  const docs = services.flatMap((service) => service.docs.map((doc) => ({ ...doc, service: service.name })));
  const ready = docs.length === 0 || docs.every((doc) => dossier.checks[`${doc.service}-${doc.id}`]);

  return (
    <SiteFrame>
      <section className="mx-auto max-w-lg px-5 py-10 md:py-16">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Voorbeeld · nog geen cliëntdossier</p>
        <h1 className="mt-3 text-4xl leading-none font-semibold">Binnenkort op één plek</h1>
        <p className="mt-4 text-sm text-ink/70">
          Dit is een demonstratie. Er is nog geen notarieel dossier. Wat je hier aanvinkt, blijft
          alleen in deze browser. Een notaris ziet het niet.
        </p>
        <ol className="mt-6 flex gap-2">
          {stages.map((label, index) => (
            <li key={label} className="flex-1">
              <button
                type="button"
                onClick={() => setStage(index)}
                className={`h-1.5 w-full ${index <= stage ? "bg-cyan" : "bg-ink/10"}`}
                aria-label={label}
              />
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm font-medium">{stages[stage]}</p>

        {stage === 0 ? (
          <div className="mt-6">
            {services.length === 0 ? (
              <p>Nog geen keuze. De hulp wijst de akte aan.</p>
            ) : (
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.slug} className="border border-ink/10 bg-white p-4">
                    <p className="text-xl font-semibold">{service.name}</p>
                    <p className="mt-1 text-sm text-ink/60">{offers[service.slug]?.price}</p>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/kies" className="mt-4 inline-flex min-h-12 items-center text-sm underline decoration-pink underline-offset-4">
              {services.length ? "Keuze aanpassen" : "Start de keuzehulp"}
            </Link>
          </div>
        ) : null}

        {stage === 1 ? (
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              update({ ...dossier, name: String(data.get("naam") ?? "").trim(), email: String(data.get("email") ?? "").trim() });
              setStage(2);
            }}
          >
            <p className="text-sm text-ink/70">Geen BSN, geen adres, geen kopie van je paspoort. Alleen hoe we je in dit concept noemen.</p>
            <label className="text-sm">
              <span className="mb-2 block text-ink/60">Naam</span>
              <input name="naam" defaultValue={dossier.name} autoComplete="name" className={fieldClass} />
            </label>
            <label className="text-sm">
              <span className="mb-2 block text-ink/60">E-mail</span>
              <input name="email" type="email" defaultValue={dossier.email} autoComplete="email" className={fieldClass} />
            </label>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center bg-ink px-5 text-sm text-lime">
              Bewaar en ga verder
            </button>
          </form>
        ) : null}

        {stage === 2 ? (
          <div className="mt-6">
            {docs.length === 0 ? <p className="text-sm">Kies eerst een akte.</p> : null}
            <ul className="space-y-3">
              {docs.map((doc) => {
                const key = `${doc.service}-${doc.id}`;
                return (
                  <li key={key}>
                    <label className="flex min-h-14 items-center gap-3 border border-ink/10 bg-white px-4">
                      <input
                        type="checkbox"
                        checked={Boolean(dossier.checks[key])}
                        onChange={(event) => update({ ...dossier, checks: { ...dossier.checks, [key]: event.target.checked } })}
                        className="size-5"
                      />
                      <span>
                        <span className="block font-medium">{doc.label}</span>
                        <span className="text-sm text-ink/50">{doc.service}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <label className="mt-4 block text-sm">
              <span className="mb-2 block text-ink/60">Bestandsnaam, het bestand zelf blijft hier</span>
              <input
                type="file"
                className="block w-full text-sm"
                onChange={(event) => {
                  const name = event.target.files?.[0]?.name;
                  if (!name) return;
                  update({ ...dossier, files: [name, ...dossier.files.filter((file) => file !== name)].slice(0, 8) });
                  event.target.value = "";
                }}
              />
            </label>
            {dossier.files.length > 0 ? (
              <ul className="mt-3 text-sm text-ink/70">
                {dossier.files.map((file) => (
                  <li key={file}>{file}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}

        {stage === 3 ? (
          <div className="mt-6 border border-ink/10 bg-white p-5">
            <h2 className="text-2xl font-semibold">Een mens leest mee</h2>
            <p className="mt-3 text-ink/75">
              De assistent wijst een akte aan. Een notaris maakt het concept en zegt of het klopt.
              Op dit concept is die notaris er nog niet. Het concept verschijnt hier dus niet.
            </p>
            <p className="mt-3 text-sm text-ink/60">{ready ? "Je stukkenlijst is afgevinkt." : "Zet eerst je stukken af."}</p>
            <Link to="/vraag" className="mt-4 inline-flex min-h-11 items-center text-sm underline decoration-cyan underline-offset-4">
              Stel een korte vraag
            </Link>
          </div>
        ) : null}

        {stage === 4 ? (
          <div className="mt-6 space-y-4">
            {services.map((service) => (
              <article key={service.slug} className="bg-ink p-5 text-paper">
                <h2 className="text-2xl font-semibold text-paper">{service.name}</h2>
                <p className="mt-3 text-paper/80">{offers[service.slug]?.appear}</p>
                <p className="mt-2 text-sm text-lime">{offers[service.slug]?.online}</p>
              </article>
            ))}
            <Link to="/afspraak" className="inline-flex min-h-12 w-full items-center justify-center bg-lime px-5 text-sm text-ink">
              Plan een gesprek
            </Link>
          </div>
        ) : null}

        {stage < 4 ? (
          <button type="button" onClick={() => setStage(stage + 1)} className="mt-8 inline-flex min-h-12 w-full items-center justify-center border border-ink/20 text-sm">
            Volgende
          </button>
        ) : null}
      </section>
    </SiteFrame>
  );
}
