import { createServerFn } from "@tanstack/react-start";
import { services, serviceSlugs } from "@/lib/services";

export type IntakeQuestion = {
  id: string;
  label: string;
  options: string[];
};

export type IntakeDraft = {
  serviceSlug: string;
  summary: string;
  questions: IntakeQuestion[];
};

const catalog = services
  .map((service) => `${service.slug}: ${service.name} — ${service.line}`)
  .join("\n");

export const draftIntake = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const description =
      input && typeof input === "object" && "description" in input
        ? String((input as { description?: unknown }).description ?? "")
        : "";
    const text = description.trim();
    if (text.length < 12) {
      throw new Error("Schrijf een korte beschrijving, een zin of drie.");
    }
    return { description: text.slice(0, 800) };
  })
  .handler(async ({ data }): Promise<{ ok: true; draft: IntakeDraft } | { ok: false; error: string }> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "De AI-intake is hier niet beschikbaar. Kies zelf een dienst." };

    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.2,
          max_tokens: 600,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "Je bent de intake van notariskantoor Yestaris. Je geeft geen juridisch advies en noemt geen tarieven. " +
                "Kies precies één dienst en stel hoogstens vijf vervolgvragen in gewoon Nederlands. " +
                "Antwoord alleen met JSON: {\"serviceSlug\":string,\"summary\":string,\"questions\":[{\"id\":string,\"label\":string,\"options\":string[]}]}. " +
                "options bevat 2 tot 4 korte keuzes. serviceSlug moet een van deze slugs zijn:\n" +
                catalog,
            },
            { role: "user", content: data.description },
          ],
        }),
      });
      if (!res.ok) return { ok: false, error: "De intake reageerde niet. Kies zelf een dienst." };
      const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const draft = parseDraft(body.choices?.[0]?.message?.content ?? "");
      if (!draft) return { ok: false, error: "De beschrijving was niet om te zetten. Kies zelf een dienst." };
      return { ok: true, draft };
    } catch {
      return { ok: false, error: "De intake is nu niet bereikbaar. Kies zelf een dienst." };
    }
  });

function parseDraft(raw: string): IntakeDraft | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const record = data as { serviceSlug?: unknown; summary?: unknown; questions?: unknown };
  const serviceSlug = String(record.serviceSlug ?? "");
  if (!serviceSlugs.includes(serviceSlug)) return null;
  const summary = String(record.summary ?? "").trim().slice(0, 280);
  if (!summary) return null;
  if (!Array.isArray(record.questions)) return null;
  const questions: IntakeQuestion[] = [];
  for (const item of record.questions.slice(0, 5)) {
    if (!item || typeof item !== "object") continue;
    const row = item as { id?: unknown; label?: unknown; options?: unknown };
    const label = String(row.label ?? "").trim().slice(0, 160);
    const options = Array.isArray(row.options)
      ? row.options.map((option) => String(option).trim().slice(0, 80)).filter(Boolean).slice(0, 4)
      : [];
    if (!label || options.length < 2) continue;
    questions.push({ id: String(row.id ?? `q${questions.length + 1}`).slice(0, 40), label, options });
  }
  if (questions.length === 0) return null;
  return { serviceSlug, summary, questions };
}
