import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { fieldClass, SiteFrame } from "@/components/site-frame";
import { Mark } from "@/components/mark";
import { buildAgenda, firstFree, type Slot } from "@/lib/agenda";
import { loadBookings, removeBooking, saveBooking, type Booking } from "@/lib/desk";
import { getService, modes, services, type Modus } from "@/lib/services";

export const Route = createFileRoute("/afspraak")({
  validateSearch: (search: Record<string, unknown>): { dienst?: string; modus?: Modus } => {
    const dienst = typeof search.dienst === "string" && getService(search.dienst) ? search.dienst : undefined;
    const modus = search.modus === "kantoor" || search.modus === "online" || search.modus === "locatie" ? search.modus : undefined;
    return { dienst, modus };
  },
  head: () => ({ meta: [{ title: "Afspraak — Yestaris" }] }),
  component: Afspraak,
});

function Afspraak() {
  const search = Route.useSearch();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [day, setDay] = useState("");
  const [picked, setPicked] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [modus, setModus] = useState<Modus>(search.modus ?? "kantoor");
  const [dienst, setDienst] = useState(search.dienst ?? services[0].slug);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<"" | "mail" | "local">("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const next = buildAgenda();
    setSlots(next);
    const open = firstFree(next);
    if (open) setDay(open.date);
    setBookings(loadBookings());
  }, []);

  const days = useMemo(() => {
    const seen = new Map<string, string>();
    for (const slot of slots) if (!seen.has(slot.date)) seen.set(slot.date, slot.label);
    return [...seen.entries()];
  }, [slots]);

  const daySlots = slots.filter((slot) => slot.date === day);
  const passes = modus !== "online";

  function read(event: React.FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    const nextName = String(data.get("naam") ?? "").trim();
    const nextEmail = String(data.get("email") ?? "").trim();
    const nextNote = String(data.get("toelichting") ?? "").trim();
    const nextDienst = String(data.get("dienst") ?? dienst);
    if (!picked || picked.taken) {
      setError("Kies een vrije plek in de agenda.");
      return null;
    }
    if (nextName.length < 2) {
      setError("Zet je naam erbij.");
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      setError("Dat e-mailadres lijkt niet compleet.");
      return null;
    }
    return { nextName, nextEmail, nextNote, nextDienst, nextWhen: `${picked.label} om ${picked.time}` };
  }

  function persist(fields: NonNullable<ReturnType<typeof read>>) {
    const saved = saveBooking({
      name: fields.nextName,
      email: fields.nextEmail,
      modus,
      dienst: fields.nextDienst,
      when: fields.nextWhen,
      note: fields.nextNote,
    });
    setBookings((current) => [saved, ...current].slice(0, 8));
    setNote("");
    setError("");
    return saved;
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = read(event);
    if (!fields) return;
    persist(fields);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value !== "mail") {
      setSent("local");
      return;
    }
    const where = modes.find((mode) => mode.id === modus)?.title ?? modus;
    const what = getService(fields.nextDienst)?.name ?? fields.nextDienst;
    const body = [
      `Naam: ${fields.nextName}`,
      `E-mail: ${fields.nextEmail}`,
      `Waar: ${where}`,
      `Dienst: ${what}`,
      `Wanneer: ${fields.nextWhen}`,
      `Passerend: nog niet benoemd`,
      "",
      fields.nextNote || "(geen toelichting)",
      "",
      "Voorbeeldagenda. Er is nog geen afspraak vastgelegd.",
    ].join("\n");
    window.location.href = `mailto:hallo@yestaris.nl?subject=${encodeURIComponent(`Afspraak — ${what}`)}&body=${encodeURIComponent(body)}`;
    setSent("mail");
  }

  return (
    <SiteFrame>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-12 md:px-8 md:py-20">
        <aside className="md:col-span-4">
          <p className="text-xs tracking-mark text-ink/50 uppercase">Afspraakmodule · demonstratie</p>
          <div className="mt-4 bg-ink p-6 text-paper">
            <Mark className="h-16 w-auto" />
            <h1 className="mt-6 text-4xl leading-none font-semibold text-paper">Nog niet benoemd</h1>
            <p className="mt-4 text-paper/75">
              {passes
                ? "Hier staat de notaris die deze akte tekent. Je ziet die naam voordat je een plek kiest. Die notaris is er nog niet."
                : "Dit is een gesprek, online. De akte wordt in dit gesprek niet gepasseerd."}
            </p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-paper/15 pt-3">
                <dt className="text-paper/50">Naam</dt>
                <dd>Nog niet benoemd</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-paper/15 pt-3">
                <dt className="text-paper/50">Standplaats</dt>
                <dd>Komt hier</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-paper/15 pt-3">
                <dt className="text-paper/50">Dit moment</dt>
                <dd>{picked ? `${picked.label} · ${picked.time}` : "Kies een plek"}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-4 text-sm text-ink/60">
            Voorbeeldagenda. Een plek kiezen bewaart niets bij een kantoor. Avond en zaterdag zijn roze en lime.
          </p>
        </aside>

        <div className="md:col-span-8">
          <h2 className="text-4xl leading-none font-semibold">Kies een plek</h2>
          <p className="mt-3 max-w-xl text-sm text-ink/70">
            Dit is een demonstratie. Er is nog geen agenda. Je kunt een conceptmail openen of de gegevens alleen op dit apparaat bewaren.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {modes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setModus(mode.id)}
                className={`min-h-11 px-3 text-sm ${modus === mode.id ? "bg-ink text-lime" : "border border-ink/15 bg-white"}`}
              >
                {mode.title}
              </button>
            ))}
          </div>

          <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {days.map(([date, label]) => (
              <button
                key={date}
                type="button"
                onClick={() => {
                  setDay(date);
                  setPicked(null);
                }}
                className={`min-h-14 shrink-0 px-4 text-left text-sm ${
                  date === day ? "bg-ink text-lime" : label.includes("za") ? "bg-lime" : "bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {daySlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                disabled={slot.taken}
                onClick={() => setPicked(slot)}
                className={`min-h-14 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 ${
                  picked?.id === slot.id ? "bg-ink text-lime" : slot.evening ? "bg-pink" : slot.saturday ? "bg-lime" : "bg-cyan"
                }`}
              >
                {slot.taken ? "Bezet" : slot.time}
              </button>
            ))}
          </div>

          <form onSubmit={submit} noValidate className="mt-8 border border-ink/10 bg-white p-5">
            <div className="grid gap-4">
              <label className="text-sm">
                <span className="mb-2 block text-ink/60">Naam</span>
                <input name="naam" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className={fieldClass} />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-ink/60">E-mail</span>
                <input name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className={fieldClass} />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-ink/60">Dienst</span>
                <select name="dienst" value={dienst} onChange={(event) => setDienst(event.target.value)} className={fieldClass}>
                  {services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-ink/60">Korte toelichting</span>
                <textarea name="toelichting" value={note} onChange={(event) => setNote(event.target.value)} rows={3} className={fieldClass} />
              </label>
            </div>
            {error ? <p className="mt-4 text-sm">{error}</p> : null}
            {sent === "mail" ? <p className="mt-4 text-sm">Je mail opent. Verstuur hem zelf. Er is nog geen afspraak.</p> : null}
            {sent === "local" ? <p className="mt-4 text-sm">Alleen op dit apparaat bewaard. Er is niets verstuurd.</p> : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" name="actie" value="mail" className="inline-flex min-h-11 items-center bg-ink px-5 text-sm text-lime">
                Zet in een e-mail
              </button>
              <button type="submit" name="actie" value="local" className="inline-flex min-h-11 items-center border border-ink/20 px-5 text-sm">
                Alleen hier bewaren
              </button>
            </div>
            {bookings.length > 0 ? (
              <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                {bookings.map((booking) => (
                  <li key={booking.id} className="flex items-start justify-between gap-4 py-4 text-sm">
                    <div>
                      <p className="font-medium">{booking.name}</p>
                      <p className="text-ink/60">
                        {modes.find((mode) => mode.id === booking.modus)?.title} · {getService(booking.dienst)?.name} · {booking.when}
                      </p>
                    </div>
                    <button type="button" className="min-h-11 text-ink/60 underline decoration-pink underline-offset-4" onClick={() => setBookings(removeBooking(booking.id))}>
                      Wis
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </form>
        </div>
      </section>
    </SiteFrame>
  );
}
