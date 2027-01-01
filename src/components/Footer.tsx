import { useTranslations } from "next-intl";
import { contact } from "@/data/contact";
import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations("footer");
  const link = "text-primary underline hover:text-primary-hover";

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-x-8 gap-y-3 px-6 py-7 text-[15px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <Logo small />
          {contact.name}, {contact.city}
        </span>
        <span className="flex flex-wrap gap-6">
          <a href={contact.github} className={link}>GitHub</a>
          {/* Noch keine Seiten vorhanden, deshalb ohne Link. */}
          <span>{t("imprint")}</span>
          <span>{t("privacy")}</span>
        </span>
      </div>
    </footer>
  );
}
