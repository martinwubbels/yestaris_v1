import { useEffect, useRef } from "react";

function organic(time: number, phase: number) {
  const count = 12;
  const points: [number, number][] = [];
  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;
    const radius =
      68 +
      Math.sin(angle * 2 + time * 0.35 + phase) * 12 +
      Math.sin(angle * 3 - time * 0.22 + phase * 1.3) * 6;
    points.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
  }
  let path = "";
  for (let index = 0; index < count; index += 1) {
    const previous = points[(index - 1 + count) % count];
    const current = points[index];
    const next = points[(index + 1) % count];
    const after = points[(index + 2) % count];
    const controlStart = [current[0] + (next[0] - previous[0]) / 6, current[1] + (next[1] - previous[1]) / 6];
    const controlEnd = [next[0] - (after[0] - current[0]) / 6, next[1] - (after[1] - current[1]) / 6];
    path += index === 0 ? `M${current[0].toFixed(1)},${current[1].toFixed(1)}` : "";
    path += `C${controlStart[0].toFixed(1)},${controlStart[1].toFixed(1)},${controlEnd[0].toFixed(1)},${controlEnd[1].toFixed(1)},${next[0].toFixed(1)},${next[1].toFixed(1)}`;
  }
  return `${path}Z`;
}

const blobs = [
  { ink: "pink", color: "#ff2d8a", size: 220, phase: 0.4, speedX: 0.11, speedY: 0.08, left: "6%", top: "8%" },
  { ink: "cyan", color: "#00e5ff", size: 260, phase: 2.2, speedX: 0.08, speedY: 0.12, left: "58%", top: "36%" },
  { ink: "lime", color: "#c6ff00", size: 190, phase: 4.1, speedX: 0.13, speedY: 0.09, left: "22%", top: "62%" },
] as const;

export function BlobField() {
  const box = useRef<HTMLDivElement>(null);
  const nodes = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let frame = 0;
    let running = false;
    const loop = (now: number) => {
      if (!running) return;
      const width = root.clientWidth;
      const height = root.clientHeight;
      const time = now / 1000;
      blobs.forEach((blob, index) => {
        const node = nodes.current[index];
        const path = node?.querySelector("path");
        if (!node || !path) return;
        const spanX = Math.max(width - blob.size * 0.45, 80);
        const spanY = Math.max(height - blob.size * 0.45, 80);
        const x = (Math.sin(time * blob.speedX + blob.phase) * 0.5 + 0.5) * spanX - blob.size * 0.2;
        const y = (Math.cos(time * blob.speedY + blob.phase * 1.35) * 0.5 + 0.5) * spanY - blob.size * 0.15;
        const volume = 0.72 + (Math.sin(time * 0.16 + blob.phase) * 0.5 + 0.5) * 0.5;
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        node.style.transform = `scale(${volume})`;
        node.style.zIndex = String(1 + Math.round(Math.sin(time * 0.11 + blob.phase) + 1));
        path.setAttribute("d", organic(time, blob.phase));
      });
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting) {
        running = false;
      }
    });
    observer.observe(root);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {blobs.map((blob, index) => (
        <div
          key={blob.ink}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          className="absolute"
          style={{ width: blob.size, left: blob.left, top: blob.top, color: blob.color, zIndex: index + 1, transformOrigin: "center" }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
            <path fill="currentColor" transform="translate(100 100)" d={organic(0, blob.phase)} />
          </svg>
        </div>
      ))}
    </div>
  );
}
