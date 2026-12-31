import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["de", "en"],
  defaultLocale: "de",
  localePrefix: "as-needed",
  // Deutsch zuerst: Deutsch liegt unter "/", Englisch unter /en, unabhängig von der Browsersprache.
  localeDetection: false,
});
