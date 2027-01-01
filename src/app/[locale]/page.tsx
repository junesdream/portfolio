import { existsSync } from "node:fs";
import path from "node:path";
import { use, type ReactNode, type SVGProps } from "react";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { useTranslations, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { buttonClass, LinkButton } from "@/components/LinkButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contact } from "@/data/contact";
import { localizedProjects } from "@/data/localize";
import type { Project } from "@/data/projects";
import { skills } from "@/data/skills";
import { Link } from "@/i18n/navigation";
import { box, lift } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

const container = "mx-auto max-w-[1120px] px-6";
const h2 = "text-[34px] leading-[1.15] font-semibold";
const link = "text-primary underline hover:text-primary-hover";
// lucide-react enthält keine Markenlogos.
function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Platzhalter in eckigen Klammern werden nicht verlinkt.
const contactRows = [
  { label: "email", Icon: Mail, text: contact.email, href: contact.email.includes("@") ? `mailto:${contact.email}` : null },
  { label: "linkedin", Icon: LinkedInIcon, text: contact.linkedin, href: contact.linkedin.startsWith("https://") ? contact.linkedin : null },
  { label: "phone", Icon: Phone, text: contact.phone, href: contact.phone.startsWith("[") ? null : `tel:${contact.phone.replace(/[^+\d]/g, "")}` },
] as const;

// Deckend statt halb durchsichtig, damit der Regen nicht durchscheint.
const disabledSolid = "relative z-10 disabled:opacity-100 border-border bg-muted text-muted-foreground";

function CardLinks({ project }: { project: Project }) {
  const t = useTranslations("projects");

  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
      <Link href={`/projects/${project.slug}`} className={link}>{t("more")}</Link>
      {project.demo && <a href={project.demo} className={link}>{project.demoLabel ?? "Demo"}</a>}
      {project.code && <a href={project.code} className={link}>Code</a>}
    </p>
  );
}

function Featured({ project, lead }: { project: Project; lead: boolean }) {
  const t = useTranslations("projects");

  return (
    <div className={`${container} ${lead ? "py-9 sm:py-18" : "py-13 sm:py-22"}`}>
      <Card role="article" className={cn(box, lift, "flex-row flex-wrap items-center gap-x-14 gap-y-10 p-8")}>
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className={h2}>{project.title}</h2>
        <p className="mt-4 text-copy">{project.cardText}</p>
        <p className="mt-4 text-[15px] text-muted-foreground">
          <strong className="font-semibold">{t("stack")}</strong> {project.stack}
        </p>
        <div className="mt-6">
          <CardLinks project={project} />
        </div>
      </div>
      <Image
        src={`/bilder/${project.slug}.jpg`}
        alt={project.imageAlt ?? ""}
        width={1120}
        height={945}
        sizes="(max-width: 768px) 100vw, 560px"
        className="h-auto w-full max-w-[560px] min-w-0 flex-[1_1_320px] rounded-lg border"
      />
      </Card>
    </div>
  );
}

const bold = (chunks: ReactNode) => <strong className="font-semibold">{chunks}</strong>;

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();
  const [lead, second, ...others] = localizedProjects(locale);
  // Wird beim Build geprüft: nach dem Ablegen von public/cv.pdf neu bauen.
  const hasCv = existsSync(path.join(process.cwd(), "public", "cv.pdf"));

  return (
    <>
      <section className={`${container} pt-13 pb-18 sm:pt-22 sm:pb-32`}>
        <p className="mb-4 text-[19px] font-semibold text-primary">{contact.name}</p>
        <h1 className="max-w-[820px] text-[38px] leading-[1.08] font-semibold tracking-tight sm:text-[56px] dark:text-white dark:[text-shadow:0_0_12px_rgb(255_255_255/0.18)]">{t("hero.title")}</h1>
        <div className="mt-6 space-y-5 text-copy text-[length:min(33px,8.4vw)] leading-[1.5] break-words sm:text-[40px] sm:leading-[1.5] sm:tracking-tight lg:text-[length:min(40px,calc((100vw-64px)/27.5))]">
          {/* Feste Umbrüche (\n in den Texten) erst ab lg; schmaler bricht der Text frei um. */}
          <p lang={locale} className="text-left hyphens-none lg:whitespace-pre-line">{t.rich("hero.p1", { b: bold })}</p>
          <p lang={locale} className="text-left hyphens-none lg:whitespace-pre-line">{t.rich("hero.p2", { b: bold })}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {hasCv ? (
            <LinkButton href="/cv.pdf" primary download>{t("hero.cv")}</LinkButton>
          ) : (
            <Button disabled title={t("hero.cvPending")} className={cn(buttonClass(true), disabledSolid)}>{t("hero.cv")}</Button>
          )}
          <LinkButton href={contact.github}>GitHub</LinkButton>
        </div>
      </section>

      <section id="ueber-mich">
        <div className={`${container} pt-9 pb-13 sm:pt-18 sm:pb-22`}>
          <h2 className={`${h2} text-primary`}>{t("about.title")}</h2>
          <div className="mt-4 space-y-5 text-copy text-[22px] leading-[1.5] sm:text-[26px] sm:leading-[1.5]">
            {(["about.p1", "about.p2", "about.p3"] as const).map((key) => (
              <p key={key} lang={locale} className="text-left hyphens-none">{t(key)}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className={`${container} py-9 sm:py-18`}>
          <h2 className={`${h2} mb-8 text-primary`}>{t("nav.skills")}</h2>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {skills.map(({ group, groupDe, entries }) => (
              <Card key={group} className={cn(box, lift, "min-w-0 flex-[1_1_260px] bg-muted p-6")}>
                <h3 className="text-xl leading-[1.55] font-semibold">{locale === "de" ? groupDe : group}</h3>
                <p className="mt-2.5 text-copy">{entries.join(" · ")}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="projekte" className="bg-muted">
        <Featured project={lead} lead />
      </section>
      <section>
        <Featured project={second} lead={false} />
      </section>
      <section className={`${container} py-13 sm:py-22`}>
        <h2 className="mb-7 text-[28px] leading-[1.2] font-semibold text-primary">{t("projects.others")}</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-10">
          {others.map((project) => (
            <Card key={project.slug} role="article" className={cn(box, lift, "min-w-0 flex-[1_1_340px] gap-3.5 bg-muted p-5 lg:flex-[1_1_400px]")}>
              {project.imageAlt && (
                <div className="relative aspect-8/5 shrink-0 overflow-hidden rounded-md border">
                  <Image
                    src={`/bilder/${project.slug}.jpg`}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover object-left-top"
                  />
                </div>
              )}
              <h3 className="text-[22px] leading-tight font-semibold">{project.title}</h3>
              <p className="text-copy">{project.cardText}</p>
              <p className="text-[15px]">
                <strong className="font-semibold">{t("projects.stack")}</strong> {project.stack}
              </p>
              <div className="text-base">
                <CardLinks project={project} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="kontakt" className="bg-contact text-contact-foreground">
        <div className={`${container} py-7 sm:py-16`}>
          <h2 className={`${h2} dark:text-primary`}>{t("contact.title")}</h2>
          <ul className="mt-5 space-y-3 text-lg font-semibold">
            {contactRows.map(({ label, Icon, text, href }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon role="img" aria-label={t(`contact.${label}`)} className="size-5 shrink-0" />
                {href ? (
                  <a
                    href={href}
                    className="min-w-0 break-all no-underline"
                    {...(label === "linkedin" && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
