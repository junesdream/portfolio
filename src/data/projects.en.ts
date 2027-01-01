// Englische Projekttexte (noch nicht geprüft). Fehlt ein Text, zeigt /en "Coming soon".
import type { ProjectTexts } from "./projects";

export const projectsEn: Record<string, Partial<ProjectTexts>> = {
  sorijigi: {
    cardText:
      "Checks whether music made with AI may be released and monetised. The agent compares a track with the platforms' rules and backs every result with quotes.",
    imageAlt: "SORIJIGI report with one result per platform",
  },
  repoguard: {
    cardText:
      "Checks pull requests for security gaps and team rules. Every finding has evidence, and it is only commented on GitHub after human approval.",
    imageAlt: "RepoGuard: findings in a pull request with approve and reject",
    demoLabel: "Demo (password required)",
    intro:
      "RepoGuard is a review assistant for GitHub pull requests. You enter a PR URL and get a report with evidence-backed findings. Only after your approval are they posted as inline comments on the PR.",
  },
  "interview-coach": {
    cardText:
      "Runs practice interviews tailored to the role and the job ad. At the end, an AI rates the answers against fixed criteria.",
    imageAlt: "Interview Coach: settings for a practice interview",
  },
  nextrole: {
    cardText:
      "Compares your CV with job ads and shows, with evidence, which skills are missing. The result is a learning plan.",
    imageAlt: "NextRole: learning plan with steps and evidence from job ads",
  },
  "renardo-loop-agent": {
    cardText:
      "Turns a description into techno loops as code. Every suggestion is checked and only plays after approval.",
    imageAlt: "Renardo Loop Agent: loop as code with an audio example",
  },
  "wallet-service": {
    cardText:
      "Account app with play money: deposit, withdraw, view the history. Every user signs in and sees only their own wallet.",
    imageAlt: "Wallet Service: balance with deposit and withdraw",
    intro:
      "Wallet Service is a backend project with login and a balance account for every user. It comes with a web demo that uses play money.",
    whatItDoes: ["Registration and login.", "Every user has their own wallet.", "Deposits and withdrawals, with history."],
    howItWorks:
      "The backend verifies the login with JWT tokens. Passwords are stored with BCrypt. The data is kept in memory only and is gone after a restart.",
    builtWith: "Java, Spring Boot, JWT, BCrypt, React, TypeScript. Frontend on Vercel, backend on Render.",
  },
  "ticket-service": {
    cardText: "Backend project for events with a limited number of seats. There is no user interface, only an API.",
    demoLabel: "Demo not yet checked",
    intro: "Backend project for events with a limited number of seats. There is no user interface, only an API.",
    whatItDoes: ["Create and list events.", "Book tickets, with checks on the amount and the free seats.", "400 for invalid input, 404 for an unknown event, 409 when the seats are sold out."],
    howItWorks: "When bookings happen at the same time, locking prevents more seats from being sold than there are. A test with 20 parallel bookings for 10 seats confirms this. The data is stored in PostgreSQL and is kept after a restart.",
    builtWith: "Java, Spring Boot, PostgreSQL, Docker. Deployed on Render.",
  },
  "nexus-data-api": {
    cardText: "Backend project for managing project data. There is no user interface of its own, only an API with interactive documentation.",
    demoLabel: "Demo not yet checked",
    intro: "Backend project for managing project data. There is no user interface of its own, only an API with interactive documentation.",
    whatItDoes: ["Create, list, retrieve, update and delete projects.", "Access to project data only with an API key.", "401 for a missing or wrong key, 404 for an unknown project, 409 for a duplicate name, 422 for invalid input."],
    howItWorks: "The API key is checked before the request is processed. Without a configured key the app does not start, so it can never run unprotected. The database itself ensures that project names are unique. Automated tests run on every push in GitHub Actions against a real PostgreSQL database. The data is kept after a restart.",
    builtWith: "Python, FastAPI, Prisma, PostgreSQL (Neon), Docker, GitHub Actions. Deployed on Render.",
  },
};
