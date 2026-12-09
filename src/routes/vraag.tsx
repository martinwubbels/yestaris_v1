import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { fieldClass, SiteFrame } from "@/components/site-frame";
import { askGuide } from "@/lib/ask.functions";

export const Route = createFileRoute("/vraag")({
  head: () => ({ meta: [{ title: "Vraag — Yestaris" }] }),
  component: Vraag,
});

function Vraag() {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = String(new FormData(event.currentTarget).get("vraag") ?? "").trim();
    setBusy(true);
    setError("");
    setAnswer("");
    try {
      const result = await askGuide({ data: { question } });
      if (!result.ok) setError(result.error);
      else setAnswer(result.answer);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "De vraag lukte niet.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteFrame>
      <section className="mx-auto max-w-lg px-5 py-10 md:py-16">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Assistent · geen advies</p>
        <h1 className="mt-3 text-4xl leading-none font-semibold">Een korte vraag.</h1>
        <p className="mt-4 border border-ink/15 bg-white px-4 py-3 text-sm text-ink/80">
          Dit is een demonstratie. Vul geen namen, adressen of bedragen in. Je vraag gaat naar
          een AI-model van xAI. De assistent legt een proces uit. Een notaris beslist.
        </p>
        <form onSubmit={submit} className="mt-6">
          <label className="text-sm" htmlFor="vraag">
            <span className="mb-2 block text-ink/60">Bijvoorbeeld: moet ik voor een testament langskomen?</span>
            <textarea id="vraag" name="vraag" required minLength={8} maxLength={400} rows={4} className={fieldClass} />
          </label>
          <button type="submit" disabled={busy} className="mt-4 inline-flex min-h-12 items-center bg-ink px-5 text-sm text-lime disabled:opacity-50">
            {busy ? "Bezig…" : "Vraag het"}
          </button>
        </form>
        {error ? <p className="mt-4 text-sm">{error}</p> : null}
        {answer ? <p className="mt-6 border-t border-ink/10 pt-4 text-lg">{answer}</p> : null}
      </section>
    </SiteFrame>
  );
}
