import { cn } from "@/lib/utils";

// "RD" = Rainbow Dev. Verlauf für Buchstaben und Rahmen.
export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "logo-frame inline-grid shrink-0 place-items-center",
        small ? "size-6 rounded-md text-[11px]" : "size-9 rounded-[9px] text-[15px]",
      )}
    >
      <span className="logo-rainbow leading-none font-bold tracking-tight">RD</span>
    </span>
  );
}
