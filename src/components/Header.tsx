"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { contact } from "@/data/contact";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const items = [
  { href: "/", key: "home" },
  { href: "/#ueber-mich", key: "about" },
  { href: "/#skills", key: "skills" },
  { href: "/#projekte", key: "projects" },
  { href: "/#kontakt", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const active = pathname.startsWith("/projects/") ? "projects" : pathname === "/" ? "home" : null;

  return (
    <header className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-1 px-6 py-5">
      <Link href="/" className="inline-flex items-center gap-3 text-[19px] font-semibold">
        <Logo />
        {contact.name}
      </Link>
      <nav aria-label={t("label")} className="order-last flex w-full flex-wrap gap-x-7 text-base lg:order-none lg:ml-auto lg:w-auto">
        {items.map(({ href, key }) => (
          <Link
            key={key}
            href={href}
            aria-current={active === key ? "page" : undefined}
            className="py-3 hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
          >
            {t(key)}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
