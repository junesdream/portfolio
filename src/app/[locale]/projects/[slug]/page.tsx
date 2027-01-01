import type { Metadata } from "next";
import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { LinkButton } from "@/components/LinkButton";
import { Card } from "@/components/ui/card";
import { localizedProjects } from "@/data/localize";
import { projects, type Block } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { box, lift } from "@/lib/card-styles";
import { cn } from "@/lib/utils";

// Nur die Slugs aus projects.ts; alles andere ist 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = localizedProjects(locale).find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.intro } : {};
}

function Section({ title, content }: { title: string; content: Block }) {
  return (
    <div>
      <h2 className="mb-2.5 text-sm leading-[1.55] font-semibold tracking-[0.04em] text-primary uppercase">{title}</h2>
      {Array.isArray(content) ? (
        <ul className="list-disc pl-5 text-lg leading-relaxed text-copy">
          {content.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : (
        <p className="text-lg text-copy">{content}</p>
      )}
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("projects");
  const project = localizedProjects(locale).find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-[1120px] px-6 pt-12 pb-20">
      <p className="mb-5 text-base">
        <Link href="/#projekte" className="text-primary underline hover:text-primary-hover">{t("all")}</Link>
      </p>
      <Card role="article" className={cn(box, lift, "block bg-background p-6 sm:p-8")}>
        <h1 className="text-[38px] leading-[1.08] font-semibold tracking-tight sm:text-[52px]">{project.title}</h1>
        {/* Wie im Entwurf: der erste Satz des Intros unter dem Titel. */}
        <p className="mt-4 max-w-[640px] text-xl text-copy">{project.intro.split(/(?<=\.)\s/)[0]}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.demo && <LinkButton href={project.demo} primary>{project.demoLabel ?? "Demo"}</LinkButton>}
          {project.code && <LinkButton href={project.code}>Code</LinkButton>}
        </div>
        {project.imageAlt && (
          <div className="mt-12 flex justify-center rounded-lg bg-muted px-6 py-10">
            <Image
              src={`/bilder/${project.slug}.jpg`}
              alt={project.imageAlt}
              width={1280}
              height={960}
              sizes="(max-width: 768px) 100vw, 640px"
              className="h-auto w-full max-w-[640px] rounded-md"
            />
          </div>
        )}
        <div className="mt-14 flex flex-col gap-7">
          <p className="text-lg text-copy">{project.intro}</p>
          <Section title={t("whatItDoes")} content={project.whatItDoes} />
          <Section title={t("howItWorks")} content={project.howItWorks} />
          <Section title={t("builtWith")} content={project.builtWith} />
        </div>
      </Card>
    </div>
  );
}
