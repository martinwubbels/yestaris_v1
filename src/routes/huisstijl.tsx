import { createFileRoute } from "@tanstack/react-router";
import { Mark } from "@/components/mark";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/huisstijl")({
  head: () => ({ meta: [{ title: "Huisstijl — Yestaris" }] }),
  component: Huisstijl,
});

const colors = [
  { name: "Donkerblauw", hex: "#0F172A", className: "bg-ink text-white" },
  { name: "Wit", hex: "#FFFFFF", className: "bg-white text-ink border border-ink/10" },
  { name: "Roze", hex: "#FF2D8A", className: "bg-pink text-ink" },
  { name: "Lime", hex: "#C6FF00", className: "bg-lime text-ink" },
  { name: "Cyaan", hex: "#00E5FF", className: "bg-cyan text-ink" },
];

function Huisstijl() {
  return (
    <SiteFrame>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-mark text-ink/50 uppercase">Huisstijl</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-none font-bold md:text-7xl">
          Yestaris. Notarieel geregeld.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/75">
          Het logo mag kleurrijk zijn. De site en documenten houden rust. Roze is het accent.
          Lime en cyaan zijn highlights, geen tekstkleur op wit.
        </p>

        <div className="mt-12 grid items-center gap-8 border border-ink/10 bg-white p-8 md:grid-cols-2 md:p-12">
          <Mark variant="lockup" className="mx-auto h-64 w-auto" />
          <div>
            <p className="text-sm text-ink/70">
              Het teken staat boven het woordmerk. Niet draaien, niet uitrekken.
              In kleur op licht. In donkerblauw als één kleur, voor aktes en drukwerk.
              Op een donker vlak het teken in wit, zonder het woordmerk.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="border border-ink/10 bg-white p-8">
            <img src="/brand/yestaris-lockup-mono.png" alt="Yestaris in donkerblauw" className="mx-auto h-48 w-auto" />
            <p className="mt-4 text-sm text-ink/60">Eén kleur, voor aktes en drukwerk.</p>
          </div>
          <div className="bg-ink p-8">
            <img src="/brand/yestaris-mark-wit.png" alt="" className="mx-auto h-32 w-auto" />
            <p className="mt-4 text-sm text-paper/70">Het teken in wit, op donker.</p>
          </div>
        </div>

        <h2 className="mt-16 text-3xl font-semibold">Kleur</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          {colors.map((color) => (
            <div key={color.hex} className={`min-h-36 p-4 ${color.className}`}>
              <p className="font-display text-xl font-semibold">{color.name}</p>
              <p className="mt-8 text-sm tabular-nums">{color.hex}</p>
            </div>
          ))}
        </div>
        <ul className="mt-6 max-w-2xl space-y-2 text-sm text-ink/75">
          <li>Tekst is donkerblauw op wit, of wit op donkerblauw.</li>
          <li>Knoppen zijn roze, met donkerblauwe tekst.</li>
          <li>Lime en cyaan niet als tekstkleur op wit, en niet alle drie tegelijk op een vlak.</li>
          <li>Geen schaduw of vervorming op het logo. Minimale hoogte digitaal: 40 px.</li>
        </ul>

        <h2 className="mt-16 text-3xl font-bold">Letter</h2>
        <p className="mt-4 text-5xl font-bold">Plus Jakarta Sans</p>
        <p className="mt-2 text-lg">Koppen Bold. Tussenkoppen SemiBold. Lopende tekst Regular. Anders Arial.</p>

        <h2 className="mt-16 text-3xl font-semibold">Dragers</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="border border-ink/10 bg-white p-6">
            <p className="text-xs tracking-mark text-ink/50 uppercase">Visitekaartje</p>
            <div className="mt-8 aspect-[1.75/1] bg-white">
              <div className="flex h-full flex-col justify-between border border-ink/10 p-5">
                <Mark variant="lockup" className="h-28 w-auto" />
                <p className="text-sm text-ink/70">Notarieel geregeld.</p>
              </div>
            </div>
            <div className="mt-3 aspect-[1.75/1] bg-white p-5 text-ink">
              <p className="text-xl font-semibold">hallo@yestaris.nl</p>
              <p className="mt-2 text-sm">Afspraak via de site</p>
              <div className="mt-6 grid h-2 grid-cols-3">
                <span className="bg-pink" />
                <span className="bg-lime" />
                <span className="bg-cyan" />
              </div>
            </div>
          </article>

          <article className="border border-ink/10 p-6">
            <p className="text-xs tracking-mark text-ink/50 uppercase">Briefpapier</p>
            <div className="mt-6 aspect-[1/1.3] border border-ink/15 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mark className="h-8 w-auto" />
                  <Mark variant="word" className="h-4 w-auto" />
                </div>
                <span className="text-xs text-ink/50">Notariskantoor</span>
              </div>
              <div className="mt-4 grid h-1 grid-cols-3">
                <span className="bg-pink" />
                <span className="bg-lime" />
                <span className="bg-cyan" />
              </div>
              <p className="mt-8 text-sm">Hallo,</p>
              <p className="mt-3 text-sm text-ink/70">
                Bijgaand de conceptakte. In de kantlijn staat wat elk artikel doet, in gewone taal.
              </p>
              <p className="mt-10 text-xs text-ink/50">Yestaris. Notarieel geregeld. · hallo@yestaris.nl</p>
            </div>
          </article>
        </div>

        <article className="mt-6 border border-ink/10 p-6">
          <p className="text-xs tracking-mark text-ink/50 uppercase">E-mailhandtekening</p>
          <div className="mt-4 flex items-center gap-4">
            <Mark className="h-12 w-auto" />
            <div className="text-sm">
              <Mark variant="word" className="h-5 w-auto" />
              <p className="mt-1">Notariskantoor</p>
              <p className="text-ink/70">hallo@yestaris.nl</p>
            </div>
          </div>
        </article>
      </section>
    </SiteFrame>
  );
}
