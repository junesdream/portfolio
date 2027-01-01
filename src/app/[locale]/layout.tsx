import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { Rain } from "@/components/Rain";
import { Footer } from "@/components/Footer";
import { routing } from "@/i18n/routing";
import "../globals.css";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

// Läuft vor dem ersten Zeichnen und verhindert ein Aufblitzen. Standard ist dunkel.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const hero = await getTranslations({ locale, namespace: "hero" });
  // Ohne die <b>-Markierungen der Hero-Texte.
  const plain = (key: "p1" | "p2") => hero.markup(key, { b: (chunks) => chunks });
  return { title: { default: t("title"), template: "%s – Joon Suk" }, description: `${plain("p1")} ${plain("p2")}`.replace(/\s+/g, " ") };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <html lang={locale} className={`dark ${instrument.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider>
          <Rain />
          <div>
            <Header />
            {/* Solange en.json noch deutsche Texte enthält. */}
            {t("notice") && (
              <p lang="en" className="relative mx-auto w-[calc(100%-48px)] max-w-[1072px] rounded-md border border-primary px-4 py-2 text-sm">
                {t("notice")}
              </p>
            )}
            <main>{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
