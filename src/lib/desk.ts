export type Booking = {
  id: string;
  name: string;
  email: string;
  modus: string;
  dienst: string;
  when: string;
  note: string;
  createdAt: string;
};

const KEY = "yestaris.afspraken";

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Booking[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooking(input: Omit<Booking, "id" | "createdAt">) {
  const next: Booking = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const all = [next, ...loadBookings()].slice(0, 8);
  localStorage.setItem(KEY, JSON.stringify(all));
  return next;
}

export function removeBooking(id: string) {
  const all = loadBookings().filter((item) => item.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}
