"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { contact } from "@/data/contact";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const items = [
  { href: "/", key: "home" },
  { href: "/#ueber-mich", key: "about" },
  { href: "/#skills", key: "skills" },
  { href: "/#projekte", key: "projects" },
  { href: "/#kontakt", key: "contact" },
] as const;

// Reihenfolge im mobilen Menü.
const menuItems = (["home", "projects", "about", "skills", "contact"] as const).map((key) => items.find((item) => item.key === key)!);

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const active = pathname.startsWith("/projects/") ? "projects" : pathname === "/" ? "home" : null;

  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLink = (item: (typeof items)[number], className: string) => (
    <Link
      key={item.key}
      href={item.href}
      aria-current={active === item.key ? "page" : undefined}
      onClick={() => setOpen(false)}
      className={`${className} hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary`}
    >
      {t(item.key)}
    </Link>
  );

  return (
    <header className="relative z-20 mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-1 px-6 py-5 max-sm:gap-x-2 max-sm:px-4">
      <Link href="/" className="inline-flex items-center gap-3 text-[19px] font-semibold whitespace-nowrap max-sm:gap-2 max-sm:text-[17px]">
        <Logo />
        {contact.name}
      </Link>
      <nav aria-label={t("label")} className="order-last hidden w-full flex-wrap gap-x-7 text-base md:flex lg:order-none lg:ml-auto lg:w-auto">
        {items.map((item) => navLink(item, "py-3"))}
      </nav>
      <div className="flex items-center gap-2 max-sm:gap-0">
        <LanguageSwitch />
        <ThemeToggle />
        <Button
          ref={menuButton}
          variant="ghost"
          size="icon"
          onClick={() => setOpen(!open)}
          aria-label={t("openMenu")}
          title={t("openMenu")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="size-11 max-sm:size-10 md:hidden"
        >
          <Menu aria-hidden className="size-6" />
        </Button>
      </div>
      {/* Liegt über der Seite, damit sich beim Schließen nichts verschiebt. */}
      <nav
        id="mobile-menu"
        aria-label={t("label")}
        hidden={!open}
        className="absolute inset-x-0 top-full border-y bg-background px-6 py-2 text-lg md:hidden"
      >
        {menuItems.map((item) => navLink(item, "block py-3"))}
      </nav>
    </header>
  );
}
