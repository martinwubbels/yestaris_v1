import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFrame } from "@/components/site-frame";
import { loadDossier, saveDossier } from "@/lib/dossier-store";
import { following, guideSteps, offers, outcome, priceNote } from "@/lib/guide";
import { getService } from "@/lib/services";

export const Route = createFileRoute("/kies")({
  head: () => ({ meta: [{ title: "Welke akte kan passen — Yestaris" }] }),
  component: Kies,
});

function Kies() {
  const [path, setPath] = useState<string[]>(["onderwerp"]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const stepId = path[path.length - 1];
  const done = stepId === "done";
  const result = done ? outcome(answers) : null;

  function pick(option: string) {
    const current = path[path.length - 1];
    const nextAnswers = { ...answers, [current]: option };
    setAnswers(nextAnswers);
    setPath([...path, following(current, option)]);
  }

  function openDossier() {
    if (!result) return;
    const current = loadDossier();
    saveDossier({ ...current, slugs: result.slugs });
  }

  return (
    <SiteFrame>
      <section className="mx-auto max-w-lg px-5 py-10 md:py-16">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Keuzehulp</p>
        <div className="mt-4 flex gap-1" aria-hidden>
          {Array.from({ length: Math.min(path.length, 3) }).map((_, index) => (
            <span key={index} className={`h-1.5 flex-1 ${index < path.length - (done ? 0 : 1) || done ? "bg-pink" : "bg-ink/10"}`} />
          ))}
        </div>

        {!done ? (
          <div className="mt-8">
            <h1 className="text-4xl leading-none font-semibold">{guideSteps[stepId].ask}</h1>
            <div className="mt-6 grid gap-3">
              {guideSteps[stepId].options.map((option, index) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => pick(option.id)}
                  className={`min-h-14 px-4 text-left text-lg font-semibold ${["bg-pink", "bg-cyan", "bg-lime"][index % 3]}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {path.length > 1 ? (
              <button
                type="button"
                className="mt-6 min-h-11 text-sm underline decoration-ink/30 underline-offset-4"
                onClick={() => setPath(path.slice(0, -1))}
              >
                Terug
              </button>
            ) : null}
          </div>
        ) : (
          <div className="mt-8">
            <h1 className="text-4xl leading-none font-semibold">Dit kan passen.</h1>
            <p className="mt-4 text-ink/75">{result?.why} De notaris beoordeelt uiteindelijk welke akte en afspraken nodig zijn.</p>
            <ul className="mt-6 space-y-4">
              {result?.slugs.map((slug) => {
                const service = getService(slug);
                const offer = offers[slug];
                if (!service || !offer) return null;
                return (
                  <li key={slug} className="border border-ink/10 bg-white p-4">
                    <h2 className="text-2xl font-semibold">{service.name}</h2>
                    <p className="mt-3 font-display text-3xl">{offer.price}</p>
                    <p className="mt-1 text-sm text-ink/60">{offer.extra}</p>
                    <p className="mt-4 text-sm"><span className="font-medium">Online. </span>{offer.online}</p>
                    <p className="mt-2 text-sm"><span className="font-medium">Bij de notaris. </span>{offer.appear}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs text-ink/50">{priceNote}</p>
            <div className="mt-6 grid gap-3">
              <Link to="/dossier" onClick={openDossier} className="inline-flex min-h-12 items-center justify-center bg-ink px-5 text-sm text-lime">
                Bekijk het voorbeeld-dossier
              </Link>
              <Link to="/vraag" className="inline-flex min-h-12 items-center justify-center border border-ink/20 px-5 text-sm">
                Stel een korte vraag
              </Link>
            </div>
            <button type="button" className="mt-6 min-h-11 text-sm underline decoration-ink/30 underline-offset-4" onClick={() => { setPath(["onderwerp"]); setAnswers({}); }}>
              Opnieuw
            </button>
          </div>
        )}
      </section>
    </SiteFrame>
  );
}
