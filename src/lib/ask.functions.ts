import { createServerFn } from "@tanstack/react-start";

export const askGuide = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const question =
      input && typeof input === "object" && "question" in input
        ? String((input as { question?: unknown }).question ?? "")
        : "";
    const text = question.trim();
    if (text.length < 8) throw new Error("Stel een iets langere vraag.");
    return { question: text.slice(0, 400) };
  })
  .handler(async ({ data }): Promise<{ ok: true; answer: string } | { ok: false; error: string }> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "De assistent is hier niet beschikbaar." };
    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.2,
          max_tokens: 280,
          messages: [
            {
              role: "system",
              content:
                "Je bent de gids van Yestaris, een concept-notariskantoor in Nederland. " +
                "Je geeft geen juridisch advies, geen oordeel over iemands zaak en geen definitief tarief. " +
                "Antwoord in hoogstens 70 woorden, gewoon Nederlands, zonder markdown. " +
                "Zeg wat er online mag: intake, uitleg, stukken, concept lezen, een gesprek. " +
                "Zeg wanneer iemand voor de notaris moet verschijnen: bij het passeren van een akte. " +
                "Uitzondering: een BV kan via de wettelijke digitale oprichting. " +
                "Een gewone geldschenking heeft meestal geen notariële akte nodig. Een huis of een schenking op papier wel. " +
                "Als de vraag een echte zaak lijkt, met namen of bedragen, weiger dan en vraag die weg te laten. " +
                "Sluit af met: een notaris beslist, deze assistent niet.",
            },
            { role: "user", content: data.question },
          ],
        }),
      });
      if (!res.ok) return { ok: false, error: "De assistent reageerde niet." };
      const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const answer = String(body.choices?.[0]?.message?.content ?? "").trim().slice(0, 700);
      if (!answer) return { ok: false, error: "Geen antwoord. Probeer het korter." };
      return { ok: true, answer };
    } catch {
      return { ok: false, error: "De assistent is nu niet bereikbaar." };
    }
  });
