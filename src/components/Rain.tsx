import { drops } from "@/data/rain";

export function Rain() {
  return (
    <div aria-hidden className="rain pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {drops.map(([left, height, opacity, duration, delay], index) => (
        <span
          key={left}
          // Am Handy nur jeder dritte Tropfen, wie im Entwurf.
          className={index % 3 ? "drop max-sm:hidden" : "drop"}
          style={{ left: `${left}%`, height, opacity, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
