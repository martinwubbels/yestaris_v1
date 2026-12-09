import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { buildAgenda, firstFree } from "@/lib/agenda";

export function AgendaTeaser() {
  const [line, setLine] = useState("");

  useEffect(() => {
    const next = firstFree(buildAgenda());
    if (next) setLine(`${next.label} om ${next.time}`);
  }, []);

  if (!line) return null;

  return (
    <p className="mt-6 text-sm">
      Eerstvolgende vrije plek in de voorbeeldagenda: {line}.{" "}
      <Link to="/afspraak" className="underline decoration-pink underline-offset-4">
        Bekijk wie er zou passeren
      </Link>
    </p>
  );
}
