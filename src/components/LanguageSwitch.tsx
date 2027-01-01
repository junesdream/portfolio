"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Bleibt beim Wechseln auf derselben Seite.
export function LanguageSwitch() {
  const t = useTranslations("nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t("language")} className="flex items-center gap-2 text-base max-sm:gap-1 max-sm:text-[15px]">
      {routing.locales.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && <span aria-hidden className="text-muted-foreground">|</span>}
          <Link
            href={pathname}
            locale={locale}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            className="py-3 uppercase hover:text-primary aria-current:font-semibold aria-current:text-primary"
          >
            {locale}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
