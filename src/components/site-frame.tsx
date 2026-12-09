import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Mark } from "@/components/mark";
import { BlobField } from "@/components/shape";

const links = [
  { href: "/kies", label: "Kies" },
  { href: "/diensten", label: "Diensten" },
  { href: "/dossier", label: "Dossier" },
] as const;

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-svh bg-paper text-ink">
      <BlobField />
      <div className="relative z-10">
      <div className="grid h-1.5 grid-cols-3" aria-hidden="true">
        <span className="bg-pink" />
        <span className="bg-lime" />
        <span className="bg-cyan" />
      </div>
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-pink focus:px-4 focus:py-2 focus:text-ink"
      >
        Naar inhoud
      </a>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
            <Mark className="h-9 w-auto" />
            <Mark variant="word" className="h-5 w-auto" />
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`inline-flex min-h-11 items-center px-3 text-sm ${
                  pathname.startsWith(link.href) ? "text-pink" : "text-ink/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:hallo@yestaris.nl"
              className="mr-2 hidden min-h-11 items-center px-3 text-sm text-ink/70 lg:inline-flex"
            >
              hallo@yestaris.nl
            </a>
            <Link
              to="/afspraak"
              className="ml-2 inline-flex min-h-11 items-center bg-ink px-4 text-sm text-lime"
            >
              Afspraakmodule
            </Link>
          </nav>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open ? (
          <div className="flex flex-col border-t border-ink/10 px-5 py-3 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center text-base"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/afspraak"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center bg-ink px-4 text-lime"
            >
              Afspraakmodule
            </Link>
          </div>
        ) : null}
      </header>
      <main id="inhoud">{children}</main>
      <footer className="mt-8 border-t border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3 md:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark className="h-9 w-auto" />
              <Mark variant="word" className="h-5 w-auto" />
            </div>
            <p className="mt-3 max-w-xs text-sm text-ink/70">
              Yestaris. Notarieel geregeld.
            </p>
          </div>
          <div className="text-sm">
            <p className="text-xs tracking-mark text-ink/50 uppercase">Werken</p>
            <p className="mt-3">Op kantoor</p>
            <p>Online intake</p>
            <p>Bespreken op locatie. Passeren als de wet dat toestaat.</p>
          </div>
          <div className="text-sm">
            <p className="text-xs tracking-mark text-ink/50 uppercase">Contact</p>
            <a className="mt-3 inline-flex min-h-11 items-center" href="mailto:hallo@yestaris.nl">
              hallo@yestaris.nl
            </a>
            <div>
              <Link to="/afspraak" className="inline-flex min-h-11 items-center">
                Bekijk de afspraakmodule
              </Link>
            </div>
            <div>
              <Link to="/intake" className="inline-flex min-h-11 items-center text-ink/60">
                Intake
              </Link>
            </div>
            <div>
              <Link to="/over" className="inline-flex min-h-11 items-center">
                Over Yestaris
              </Link>
            </div>
            <div>
              <Link to="/privacy" className="inline-flex min-h-11 items-center">
                Privacy
              </Link>
            </div>
          </div>
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-8 text-xs text-ink/50 md:px-8">
          Concept · nog geen geopend notariskantoor · geen juridisch advies via deze site
        </p>
        <div className="grid h-1.5 grid-cols-3" aria-hidden="true">
          <span className="bg-pink" />
          <span className="bg-lime" />
          <span className="bg-cyan" />
        </div>
      </footer>
      </div>
    </div>
  );
}

export const fieldClass =
  "w-full min-h-11 border border-ink/15 bg-paper px-3 py-3 text-ink outline-none";
