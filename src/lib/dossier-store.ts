const KEY = "yestaris.dossier";

export type Dossier = {
  slugs: string[];
  name: string;
  email: string;
  files: string[];
  checks: Record<string, boolean>;
};

const empty: Dossier = { slugs: [], name: "", email: "", files: [], checks: {} };

export function loadDossier(): Dossier {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Dossier>;
    return {
      slugs: Array.isArray(parsed.slugs) ? parsed.slugs.filter((slug) => typeof slug === "string") : [],
      name: typeof parsed.name === "string" ? parsed.name : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      files: Array.isArray(parsed.files) ? parsed.files.filter((file) => typeof file === "string").slice(0, 12) : [],
      checks: parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {},
    };
  } catch {
    return empty;
  }
}

export function saveDossier(next: Dossier) {
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
