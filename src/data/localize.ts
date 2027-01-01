import { projects, type Project } from "./projects";
import { projectsEn } from "./projects.en";

// Felder, die im Original schon englisch sind und unter /en unverändert gelten.
const alreadyEnglish: Record<string, (keyof Project)[]> = {
  sorijigi: ["intro", "whatItDoes", "howItWorks", "builtWith"],
  repoguard: ["whatItDoes", "howItWorks", "builtWith"],
  "interview-coach": ["intro", "whatItDoes", "howItWorks", "builtWith"],
  nextrole: ["intro", "whatItDoes", "howItWorks", "builtWith"],
  "renardo-loop-agent": ["intro", "whatItDoes", "howItWorks", "builtWith"],
};

const translatable = ["cardText", "imageAlt", "demoLabel", "intro", "whatItDoes", "howItWorks", "builtWith"] as const;

export function localize(project: Project, locale: string): Project {
  if (locale !== "en") return project;

  const result: Record<string, unknown> = { ...project };
  for (const key of translatable) {
    if (project[key] === undefined) continue;
    const original = alreadyEnglish[project.slug]?.includes(key) ? project[key] : undefined;
    result[key] = projectsEn[project.slug]?.[key] ?? original ?? "Coming soon";
  }
  return result as Project;
}

export const localizedProjects = (locale: string) => projects.map((project) => localize(project, locale));
