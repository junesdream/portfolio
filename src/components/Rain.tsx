import { drops } from "@/data/rain";

export function Rain() {
  return (
    <div aria-hidden className="rain pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {drops.map(([left, chars, opacity, duration, delay], index) => (
        <span
          key={left}
          // Am Handy nur jede dritte Spalte, wie im Entwurf.
          className={index % 3 ? "drop max-sm:hidden" : "drop"}
          style={{ left: `${left}%`, opacity, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        >
          {[...chars].join("\n")}
        </span>
      ))}
    </div>
  );
}
