export type Slot = {
  id: string;
  date: string;
  label: string;
  time: string;
  evening: boolean;
  saturday: boolean;
  taken: boolean;
};

function hash(value: string) {
  let n = 0;
  for (const char of value) n = (n * 33 + char.charCodeAt(0)) % 997;
  return n;
}

export function buildAgenda(from = new Date()): Slot[] {
  const slots: Slot[] = [];
  for (let offset = 1; offset <= 16; offset += 1) {
    const day = new Date(from);
    day.setHours(12, 0, 0, 0);
    day.setDate(day.getDate() + offset);
    const weekday = day.getDay();
    if (weekday === 0) continue;
    const times =
      weekday === 6 ? ["10:00", "13:00"] : weekday === 2 || weekday === 4 ? ["10:00", "13:30", "16:00", "19:30"] : ["10:00", "13:30", "16:00"];
    const date = day.toISOString().slice(0, 10);
    const label = day.toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" });
    for (const time of times) {
      const id = `${date}-${time}`;
      slots.push({
        id,
        date,
        label,
        time,
        evening: time >= "18:00",
        saturday: weekday === 6,
        taken: hash(id) % 5 === 0,
      });
    }
  }
  return slots;
}

export function firstFree(slots: Slot[]) {
  return slots.find((slot) => !slot.taken);
}
