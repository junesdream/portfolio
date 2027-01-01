# Portfolio

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, next-intl.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Routen: `/` und `/projects/<slug>` (Deutsch), `/en` und `/en/projects/<slug>` (Englisch). Umschalter DE | EN im Header.

| Was | Wo |
|---|---|
| Projekttexte, Links, Reihenfolge | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| E-Mail | `src/data/contact.ts` |
| Hero, Über mich, Oberflächentexte | `messages/de.json`, `messages/en.json` |
| CV | `public/cv.pdf` ablegen und neu bauen; ohne Datei ist der Button deaktiviert |
| Projektbilder | `public/bilder/<slug>.jpg` |

Englische Projekttexte: `src/data/projects.en.ts`; fehlende Texte erscheinen als „Coming soon“.

Offen: englische Texte prüfen (dann `notice` in `en.json` leeren), Impressum, Datenschutz.
