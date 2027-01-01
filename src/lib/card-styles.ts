// Gemeinsame Kastenoptik für Skills und Projekte.
/** Dünner Rand, leichter Schatten. */
export const box = "gap-0 rounded-lg border text-[17px] ring-0 shadow-[0_1px_2px_rgb(0_0_0/0.04)]";

/** Hover dezent: 2px anheben, Schatten vertiefen, nicht skalieren. */
export const lift = [
  "transition-[translate,box-shadow,border-color] duration-200 motion-reduce:transition-none",
  "hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_20px_rgb(0_0_0/0.08)] dark:hover:shadow-[0_8px_20px_rgb(0_0_0/0.6)]",
].join(" ");
