import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { fieldClass, SiteFrame } from "@/components/site-frame";
import { draftIntake, type IntakeQuestion } from "@/lib/intake.functions";
import { getService, services } from "@/lib/services";

export const Route = createFileRoute("/intake")({
  validateSearch: (search: Record<string, unknown>): { dienst?: string } => ({
    dienst: typeof search.dienst === "string" && getService(search.dienst) ? search.dienst : undefined,
  }),
  head: () => ({ meta: [{ title: "Intake — Yestaris" }] }),
  component: Intake,
});

type FileRow = { name: string; size: number };

function Intake() {
  const preset = Route.useSearch().dienst;
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const [slug, setSlug] = useState(preset ?? "");
  const [questions, setQuestions] = useState<IntakeQuestion[]>(preset ? (getService(preset)?.questions ?? []) : []);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<FileRow[]>([]);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const service = getService(slug);
  const docs = service?.docs ?? [];

  const feedback = useMemo(() => {
    return docs.map((doc) => {
      const pattern = new RegExp(doc.pattern, "i");
      const found = files.some((file) => pattern.test(file.name)) || checked[doc.id];
      return { ...doc, found };
    });
  }, [docs, files, checked]);

  async function analyse(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get("situatie") ?? "").trim();
    setDescription(text);
    setBusy(true);
    setError("");
    try {
      const result = await draftIntake({ data: { description: text } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSlug(result.draft.serviceSlug);
      setSummary(result.draft.summary);
      setQuestions(result.draft.questions);
      setAnswers({});
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "De intake lukte niet.");
    } finally {
      setBusy(false);
    }
  }

  function chooseService(next: string) {
    const picked = getService(next);
    setSlug(next);
    setSummary("");
    setQuestions(picked?.questions ?? []);
    setAnswers({});
    setChecked({});
  }

  return (
    <SiteFrame>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Digitale intake · alleen een demonstratie</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-none font-semibold md:text-6xl">
          Vertel het in een paar zinnen.
        </h1>
        <p className="mt-5 max-w-xl text-ink/75">
          Beschrijf wat je wilt regelen. We zetten er de juiste vragen onder, of je kiest zelf een dienst.
          Dit is geen advies en geen dossier bij de notaris.
        </p>

        <form onSubmit={analyse} className="mt-10 max-w-3xl">
          <p className="mb-4 border border-ink/15 bg-white px-4 py-3 text-sm text-ink/80">
            Dit is een demonstratie. Vul geen namen, adressen, financiële gegevens of andere
            vertrouwelijke informatie in. Je beschrijving wordt verwerkt door een AI-model van xAI
            om vervolgvragen voor te stellen.
          </p>
          <label className="text-sm" htmlFor="situatie">
            <span className="mb-2 block text-ink/60">Jouw situatie</span>
            <textarea
              id="situatie"
              name="situatie"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={5}
              maxLength={800}
              placeholder="We kopen ons eerste huis in Utrecht, de hypotheek is bijna rond."
              className={fieldClass}
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="mt-4 inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime disabled:opacity-50"
          >
            {busy ? "Bezig…" : "Maak de vragen"}
          </button>
          {error ? <p className="mt-3 text-sm">{error}</p> : null}
        </form>

        <div className="mt-8 flex flex-wrap gap-2">
          {services.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => chooseService(item.slug)}
              className={`min-h-11 border px-3 text-sm ${slug === item.slug ? "border-ink bg-ink text-lime" : "border-ink/15"}`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {summary ? <p className="mt-8 max-w-2xl border-l-4 border-lime pl-4 text-lg">{summary}</p> : null}

        {questions.length > 0 ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <fieldset className="space-y-6">
              <legend className="font-display text-2xl font-semibold">Vragen</legend>
              {questions.map((question) => (
                <div key={question.id}>
                  <p className="text-sm">{question.label}</p>
                  <div className="mt-2 grid gap-2">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswers((current) => ({ ...current, [question.id]: option }))}
                        className={`min-h-11 border px-3 text-left text-sm ${
                          answers[question.id] === option ? "border-ink bg-ink text-lime" : "border-ink/15"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>

            <div>
              <h2 className="font-display text-2xl font-semibold">Stukken</h2>
              <p className="mt-2 text-sm text-ink/70">
                Sleep nog niets naar een kluis. We kijken alleen naar de bestandsnaam en wat je zelf aanvinkt.
              </p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                className="mt-4 block w-full text-sm"
                onChange={(event) => {
                  const list = [...(event.target.files ?? [])].map((file) => ({ name: file.name, size: file.size }));
                  setFiles(list);
                }}
              />
              {files.length > 0 ? (
                <ul className="mt-3 text-sm text-ink/70">
                  {files.map((file) => (
                    <li key={file.name}>{file.name}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {feedback.map((doc) => (
                  <li key={doc.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <label className="inline-flex min-h-11 items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked[doc.id] ?? false}
                        onChange={(event) => setChecked((current) => ({ ...current, [doc.id]: event.target.checked }))}
                      />
                      {doc.label}
                    </label>
                    <span className={doc.found ? "bg-lime px-2 py-1 text-ink" : "text-ink/50"}>
                      {doc.found ? "binnen" : "nog nodig"}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                {feedback.every((doc) => doc.found)
                  ? "Dit is genoeg om een afspraak te maken."
                  : "Wat nog ontbreekt, neem je mee of stuur je voor de afspraak."}
              </p>
              {service ? (
                <Link
                  to="/afspraak"
                  search={{ dienst: service.slug, modus: "online" }}
                  className="mt-6 inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime"
                >
                  Plan de afspraak
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
    </SiteFrame>
  );
}
