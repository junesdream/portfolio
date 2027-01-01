// Projekttexte wie vorgegeben. Bilder: public/bilder/<slug>.jpg
/** Ein Absatz (string) oder eine Liste (string[]). */
export type Block = string | string[];

/** Die Texte, die je Sprache verschieden sind. */
export type ProjectTexts = Pick<Project, "cardText" | "imageAlt" | "demoLabel" | "intro" | "whatItDoes" | "howItWorks" | "builtWith">;

export type Project = {
  slug: string;
  title: string;
  cardText: string;
  stack: string;
  /** Fehlt bei reinen Backend-Projekten: dann gibt es kein Bild. */
  imageAlt?: string;
  demo?: string;
  demoLabel?: string;
  code?: string;
  intro: string;
  whatItDoes: Block;
  howItWorks: Block;
  builtWith: string;
};

export const projects: Project[] = [
  {
    slug: "sorijigi",
    title: "SORIJIGI",
    cardText:
      "Prüft, ob Musik mit KI-Anteil veröffentlicht und monetarisiert werden darf. Der Agent vergleicht einen Track mit den Regeln der Plattformen und belegt jedes Ergebnis mit Zitaten.",
    stack: "FastAPI, LangGraph, LangChain, Next.js, OpenRouter, ChromaDB, SQLite",
    imageAlt: "SORIJIGI-Bericht mit einem Ergebnis pro Plattform",
    demo: "https://sorijigi.vercel.app",
    code: "https://github.com/junesdream/sorijigi",
    intro:
      "AI music rights and compliance agent. It checks tracks made with AI and human input against platform rules (YouTube, Spotify, Apple, Deezer) and AI tool licenses. Every finding comes with its source, and a human makes the final call. Audio check via upload is included.",
    whatItDoes:
      "Checks tracks made with AI and own work against YouTube's AI labeling and Content ID rules, and against Spotify, Apple and Deezer requirements. Every finding names its source, and a person releases the result. Not legal advice.",
    howItWorks:
      ["An LLM agent with LangGraph runs the check in steps, with checkpoints, resume after interruption, and human approval.", "RAG: Platform rules and tool licenses are stored in ChromaDB, and each statement links to its source.", "Audio upload: fingerprinting, melody recognition, stem separation, CLAP style hints, and AI music detection."],
    builtWith:
      "FastAPI, LangGraph, LangChain, Next.js (TypeScript), OpenRouter, ChromaDB, SQLite",
  },
  {
    slug: "repoguard",
    title: "RepoGuard",
    cardText:
      "Prüft Pull Requests auf Sicherheitslücken und Team-Regeln. Jeder Fund hat einen Beleg, und erst nach menschlicher Freigabe wird er auf GitHub kommentiert.",
    stack: "FastAPI, LangGraph, ChromaDB, Next.js, TypeScript",
    imageAlt: "RepoGuard: Funde in einem Pull Request mit Freigeben und Ablehnen",
    demo: "https://repoguard-livid.vercel.app",
    demoLabel: "Demo (Passwort nötig)",
    code: "https://github.com/junesdream/repoguard",
    intro:
      "RepoGuard ist ein Review-Assistent für GitHub-Pull-Requests. Du gibst eine PR-URL ein und bekommst einen Report mit belegten Findings. Erst nach deiner Freigabe landen sie als Inline-Kommentare im PR.",
    whatItDoes:
      ["Finds secrets and unsafe patterns (e.g. SQL injection, eval, shell=True).", "Checks the diff against team rules from CONTRIBUTING.md and AGENTS.md.", "Every finding has file, line, severity, reason, code quote and source."],
    howItWorks:
      "LangGraph workflow: load PR → load rules → scanners (detect-secrets, bandit) → LLM review → verify → human approval → post review. The LLM only judges where needed. Verify checks lines and quotes; unsupported findings are marked, not deleted.",
    builtWith:
      "Python, FastAPI, LangGraph, ChromaDB, bandit, detect-secrets, unidiff, Next.js (TypeScript), GitHub REST API, OpenRouter. Hosting: Render (backend), Vercel (frontend).",
  },
  {
    slug: "interview-coach",
    title: "Interview Coach",
    cardText:
      "Führt Übungsinterviews passend zu Rolle und Stellenanzeige. Am Ende bewertet eine KI die Antworten nach festen Kriterien.",
    stack: "FastAPI, Next.js, TypeScript, Supabase Auth",
    imageAlt: "Interview Coach: Einstellungen für ein Übungsinterview",
    demo: "https://interview-coach-murex.vercel.app",
    code: "https://github.com/junesdream/interview-coach",
    intro:
      "Interview Coach is a practice app for job interviews. It is built around the job you are applying for.",
    whatItDoes:
      "You upload a job ad and your CV. The app uses both to prepare tailored interview questions and gives AI feedback on your answers.",
    howItWorks:
      "A FastAPI backend handles the uploads and sends the job ad and CV to an LLM through OpenRouter. The Next.js frontend shows the questions and feedback. Users sign in with GitHub via Supabase.",
    builtWith:
      "FastAPI, Next.js, Supabase (GitHub login), OpenRouter (LLM), Render (API), Vercel (frontend)",
  },
  {
    slug: "nextrole",
    title: "NextRole",
    cardText:
      "Vergleicht den Lebenslauf mit Stellenanzeigen und zeigt mit Belegen, welche Skills fehlen. Daraus entsteht ein Lernplan.",
    stack: "FastAPI, Next.js, LangChain, Chroma",
    imageAlt: "NextRole: Lernplan mit Schritten und Belegen aus Stellenanzeigen",
    demo: "https://nextrole-xi.vercel.app",
    code: "https://github.com/junesdream/nextrole",
    intro:
      "NextRole helps you find out what you still need to learn for your dream IT job. I built it for my own job search.",
    whatItDoes:
      "It reads your CV, shows the missing skills for a target role and creates a learning plan with sources. You can also compare your CV with a job ad or ask a career chat.",
    howItWorks:
      "CV → skill extraction → ESCO matching (with embeddings) → skill gap → search in job ads (RAG) → learning plan",
    builtWith:
      "Next.js, React, FastAPI, LangChain, Chroma + BM25, OpenRouter",
  },
  {
    slug: "renardo-loop-agent",
    title: "Renardo Loop Agent",
    cardText:
      "Macht aus einer Beschreibung Techno-Loops als Code. Jeder Vorschlag wird geprüft und spielt erst nach Zustimmung.",
    stack: "LangGraph, RAG, FastAPI, SuperCollider, Next.js",
    imageAlt: "Renardo Loop Agent: Loop als Code mit Hörbeispiel",
    demo: "https://renardo-loop-agent.vercel.app/",
    code: "https://github.com/junesdream/renardo-loop-agent",
    intro:
      "Renardo Loop Agent is a coding agent that turns a text description into live music code. You describe a techno loop in plain language, and the agent builds it from instrument blocks in Renardo, a Python live-coding environment.",
    whatItDoes:
      "You describe a sound, for example \"techno loop with kick and hi-hat\". The agent writes Renardo code, checks it, and you run it to hear the result through SuperCollider. You can refine the loop with follow-up requests.",
    howItWorks:
      ["An LLM turns your description into Renardo code.", "A validation step checks the code before it runs.", "A human-in-the-loop step lets you approve or change the result.", "A RAG layer pulls relevant Renardo documentation into the prompt."],
    builtWith:
      "Python, LangGraph, Streamlit (frontend, being moved to FastAPI and Next.js), Renardo 1.0, SuperCollider, and an LLM via OpenRouter.",
  },
  {
    slug: "wallet-service",
    title: "Wallet Service",
    cardText:
      "Konto-App mit Spielgeld: einzahlen, abheben, Verlauf ansehen. Jeder Nutzer meldet sich an und sieht nur sein eigenes Wallet.",
    stack: "Java, Spring Boot, JWT, React, TypeScript",
    imageAlt: "Wallet Service: Kontostand mit Einzahlen und Abheben",
    demo: "https://wallet-service-rosy.vercel.app",
    code: "https://github.com/junesdream/wallet-service",
    intro:
      "Wallet Service ist ein Backend-Projekt mit Login und einem Guthabenkonto für jeden Nutzer. Dazu gibt es eine Web-Demo mit Spielgeld.",
    whatItDoes:
      ["Registrierung und Login.", "Jeder Nutzer hat ein eigenes Wallet.", "Einzahlen und Auszahlen, mit Verlauf."],
    howItWorks:
      "Das Backend prüft den Login mit JWT-Tokens. Passwörter werden mit BCrypt gespeichert. Die Daten liegen nur im Speicher, nach einem Neustart sind sie weg.",
    builtWith:
      "Java, Spring Boot, JWT, BCrypt, React, TypeScript. Frontend auf Vercel, Backend auf Render.",
  },
  {
    slug: "ticket-service",
    title: "Ticket-Service",
    cardText: "Backend-Projekt für Events mit begrenzter Platzzahl. Es gibt keine Oberfläche, nur eine API.",
    stack: "Java, Spring Boot, PostgreSQL, Docker",
    demo: "https://ticket-service-0go1.onrender.com/api/events",
    demoLabel: "Demo noch nicht geprüft",
    code: "https://github.com/junesdream/ticket-service",
    intro: "Backend-Projekt für Events mit begrenzter Platzzahl. Es gibt keine Oberfläche, nur eine API.",
    whatItDoes: ["Events anlegen und auflisten.", "Tickets buchen, mit Prüfung der Menge und der freien Plätze.", "400 bei ungültiger Eingabe, 404 bei unbekanntem Event, 409 bei ausgebuchten Plätzen."],
    howItWorks: "Bei gleichzeitigen Buchungen verhindert ein Locking, dass mehr Plätze verkauft werden als vorhanden. Ein Test mit 20 parallelen Buchungen auf 10 Plätze bestätigt das. Die Daten liegen in PostgreSQL und bleiben nach einem Neustart erhalten.",
    builtWith: "Java, Spring Boot, PostgreSQL, Docker. Deployt auf Render.",
  },
  {
    slug: "nexus-data-api",
    title: "Nexus Data API",
    cardText: "Backend-Projekt zum Verwalten von Projektdaten. Es gibt keine eigene Oberfläche, nur eine API mit interaktiver Dokumentation.",
    stack: "Python, FastAPI, Prisma, PostgreSQL (Neon), Docker, GitHub Actions",
    demo: "https://nexus-data-api.onrender.com/docs",
    demoLabel: "Demo noch nicht geprüft",
    code: "https://github.com/junesdream/nexus-data-api",
    intro: "Backend-Projekt zum Verwalten von Projektdaten. Es gibt keine eigene Oberfläche, nur eine API mit interaktiver Dokumentation.",
    whatItDoes: ["Projekte anlegen, auflisten, abrufen, ändern und löschen.", "Zugriff auf Projektdaten nur mit API-Schlüssel.", "401 bei fehlendem oder falschem Schlüssel, 404 bei unbekanntem Projekt, 409 bei doppeltem Namen, 422 bei ungültiger Eingabe."],
    howItWorks: "Der API-Schlüssel wird geprüft, bevor die Anfrage verarbeitet wird. Ohne gesetzten Schlüssel startet die App nicht, sie kann also nie ungeschützt laufen. Eindeutige Projektnamen stellt die Datenbank selbst sicher. Automatische Tests laufen bei jedem Push in GitHub Actions gegen eine echte PostgreSQL-Datenbank. Die Daten bleiben nach einem Neustart erhalten.",
    builtWith: "Python, FastAPI, Prisma, PostgreSQL (Neon), Docker, GitHub Actions. Deployt auf Render.",
  },
];
