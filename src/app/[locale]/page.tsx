import { use } from "react";
import Image from "next/image";
import { useTranslations, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { buttonClass, LinkButton } from "@/components/LinkButton";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/contact";
import { projects, type Project } from "@/data/projects";
import { skills } from "@/data/skills";
import { Link } from "@/i18n/navigation";

const container = "mx-auto max-w-[1120px] px-6";
const h2 = "text-[34px] leading-[1.15] font-semibold";
const link = "text-primary underline hover:text-primary-hover";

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
    <div className={`${container} flex flex-wrap items-center gap-x-14 gap-y-10 ${lead ? "py-9 sm:py-18" : "py-13 sm:py-22"}`}>
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className={h2}>{project.title}</h2>
        <p className="mt-4">{project.cardText}</p>
        <p className="mt-4 text-[15px] text-muted-foreground">
          <strong className="font-semibold">{t("stack")}</strong> {project.stack}
        </p>
        <div className="mt-6">
          <CardLinks project={project} />
        </div>
      </div>
      <Image
        src={`/bilder/${project.slug}.jpg`}
        alt={project.imageAlt}
        width={1120}
        height={945}
        sizes="(max-width: 768px) 100vw, 560px"
        className="h-auto w-full max-w-[560px] min-w-0 flex-[1_1_320px] rounded-lg border"
      />
    </div>
  );
}

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();
  const [lead, second, ...others] = projects;

  return (
    <>
      <section className={`${container} py-13 sm:py-22`}>
        <p className="mb-4 text-[19px] font-semibold text-primary">{contact.name}</p>
        <h1 className="max-w-[820px] text-[38px] leading-[1.08] font-semibold tracking-tight sm:text-[56px]">{t("hero.title")}</h1>
        <p className="mt-6 max-w-[600px] text-[19px] text-muted-foreground">{t("hero.text")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {contact.cv ? (
            <LinkButton href={contact.cv} primary>{t("hero.cv")}</LinkButton>
          ) : (
            <Button disabled title={t("hero.cvPending")} className={buttonClass(true)}>{t("hero.cv")}</Button>
          )}
          <LinkButton href={contact.github}>GitHub</LinkButton>
        </div>
      </section>

      <section id="ueber-mich" className="border-t">
        <div className={`${container} flex flex-wrap items-center gap-x-16 gap-y-9 py-13 sm:py-22`}>
          <div className="relative grid aspect-4/5 w-[300px] flex-[0_1_300px] place-items-center overflow-hidden rounded-lg bg-muted text-[15px] text-muted-foreground">
            {contact.photo ? (
              <Image src={contact.photo} alt={contact.name} fill sizes="300px" className="object-cover" />
            ) : (
              t("about.photo")
            )}
          </div>
          <div className="max-w-[620px] min-w-0 flex-[1_1_320px] space-y-4 text-lg">
            <h2 className={h2}>{t("about.title")}</h2>
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
        </div>
      </section>

      <section id="skills" className="border-t">
        <div className={`${container} py-9 sm:py-18`}>
          <h2 className={`${h2} mb-8`}>{t("nav.skills")}</h2>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {skills.map(({ group, entries }) => (
              <div key={group} className="min-w-0 flex-[1_1_260px]">
                <h3 className="text-xl font-semibold">{group}</h3>
                <p className="mt-2.5 text-muted-foreground">{entries.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projekte" className="bg-muted">
        <Featured project={lead} lead />
      </section>
      <section className="border-b">
        <Featured project={second} lead={false} />
      </section>
      <section className={`${container} py-13 sm:py-22`}>
        <h2 className="mb-7 text-[28px] leading-tight font-semibold">{t("projects.others")}</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-10">
          {others.map((project) => (
            <article key={project.slug} className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 lg:flex-[1_1_400px]">
              <div className="relative aspect-8/5 overflow-hidden rounded-md border">
                <Image
                  src={`/bilder/${project.slug}.jpg`}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-left-top"
                />
              </div>
              <h3 className="text-[22px] leading-tight font-semibold">{project.title}</h3>
              <p className="text-muted-foreground">{project.cardText}</p>
              <p className="text-[15px]">
                <strong className="font-semibold">{t("projects.stack")}</strong> {project.stack}
              </p>
              <div className="text-base">
                <CardLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="kontakt" className="bg-contact text-contact-foreground">
        <div className={`${container} py-7 sm:py-16`}>
          <h2 className={h2}>{t("contact.title")}</h2>
          <p className="mt-3.5 text-lg">{t("contact.intro")}</p>
          <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-lg font-semibold">
            {contact.email.includes("@") ? (
              <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
            ) : (
              <span>{contact.email}</span>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
