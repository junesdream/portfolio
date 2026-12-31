# Portfolio

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, next-intl.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Routen: `/` und `/projects/<slug>` (Deutsch), `/en` als Platzhalter für Englisch.

| Was | Wo |
|---|---|
| Projekttexte, Links, Reihenfolge | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| E-Mail, CV, Foto | `src/data/contact.ts` |
| Hero, Über mich, Oberflächentexte | `messages/de.json`, `messages/en.json` |
| Projektbilder | `public/bilder/<slug>.jpg` |

Offen: englische Übersetzung (dabei `notice` in `en.json` leeren), Impressum, Datenschutz.
