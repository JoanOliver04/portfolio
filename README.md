# Joan V. Oliver Rosell — Portfolio

![Joan V. Oliver Rosell — Full-Stack Developer](public/og.png)

Personal portfolio of a full-stack developer based in Valencia, Spain, focused on
data-informed products — TypeScript, Python and applied AI.

**Live portfolio** · [English](https://joan-portfolio-alpha.vercel.app/en) · [Español](https://joan-portfolio-alpha.vercel.app/es)

**Open to my first full-time software role.**
[LinkedIn](https://www.linkedin.com/in/joanvoliver) ·
[GitHub](https://github.com/JoanOliver04) ·
[joanoliverrosell@gmail.com](mailto:joanoliverrosell@gmail.com)

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS

Bilingual (English/Spanish) · light/dark themes · accessible · SEO and Open Graph
ready · no server, no database, no environment variables.

---

## Featured work

The **Projects** section opens with Lexora and Planora, two products I use every
day, followed by the data and applied AI case studies. Each project has a
screenshot gallery and engineering highlights.

| Project | What it is | Stack |
| --- | --- | --- |
| [Lexora](https://lexora-one-alpha.vercel.app/en) | Language study app for creating and importing flashcard decks, practising freely and scheduling reviews with FSRS | Next.js · Supabase · FSRS |
| [Planora](https://github.com/JoanOliver04/planora) | Planner in production for tasks, habits, schedules, events and Focus, with mobile Web Push — built from scratch and still updated | Next.js · Supabase · PWA |
| [Mini-Game Hub](https://github.com/JoanOliver04/minigame-hub) | 37 offline-capable browser games, 36 with private friend rooms, and 8 solo duels with move-by-move replay | Next.js · TypeScript · Firebase |
| [Data Fuel](https://github.com/JoanOliver04/Data_Fuel) | Find the cheapest fill-up by **total cost** (fuel + the drive), with explainable ML price forecasts — 690 tests, 86% coverage | FastAPI · React · scikit-learn · SHAP |
| [FitPrompt](https://github.com/JoanOliver04/FitPrompt) | Conversational AI coach that turns a real user profile into training and nutrition plans — team project, 2 developers | Next.js · Prisma · Groq / Llama 3.3 · Stripe |
| [Data Detective](https://github.com/JoanOliver04/Data_Detective) | Quasi-experimental measurement of how mass events move Valencia's air quality — 123 tests, 90% coverage, CI | Python · pandas · Streamlit |
| [Book Piece](https://github.com/JoanOliver04/book-piece-showcase) | Marketplace and reading companion for books, comics and manga | Angular · PHP · MySQL |
| [Brain Craft](https://github.com/JoanOliver04/brain-craft-showcase) | Trivia quiz reimagined as a turn-based RPG | Vanilla JS · Firebase |

---

Lexora opens with its public homepage. Its 14 screenshots show the daily queue,
deck and concept libraries, and review screens on desktop and mobile in light
and dark themes. The Brighton demo covers vocabulary, grammar and listening.
[Try it in English](https://lexora-one-alpha.vercel.app/en/demo) or
[in Spanish](https://lexora-one-alpha.vercel.app/es/demo).

The Planora gallery opens with the welcome screen, followed by the weekly agenda.
On desktop the agenda shows all
seven days. On mobile it shows the selected day. Tasks and events can be added
directly to a date, and Month opens at the same point in the calendar. The 14
screenshots also cover Today, tasks, Focus, statistics, reminders and settings.
The card links to the app and its interactive, account-free demo in the current
portfolio language. [Try it in English](https://planora-lake-one.vercel.app/en/demo)
or [in Spanish](https://planora-lake-one.vercel.app/es/demo).

On 25 November 2026, the [published Planora build](https://github.com/JoanOliver04/planora/actions/runs/45652356307)
passed 731 unit and component tests, 170 browser tests and a separate performance
test. The browser matrix skipped four cases by design. The same run passed
Lighthouse and CodeQL. [Current Planora CI](https://github.com/JoanOliver04/planora/actions/workflows/ci.yml)
tracks subsequent changes.

## Developer Tools

[Media Batch Converter](https://github.com/JoanOliver04/media-batch-converter)
is a local batch converter for images, audio, video, and documents. The
**Developer Tools** entry links to the [Windows x64 release](https://github.com/JoanOliver04/media-batch-converter/releases/tag/v0.4.1)
and offers a direct ZIP download. Seven screenshots show how to choose files,
configure the encoders and inspect the savings for each output.

---

## Engineering notes

The portfolio itself is built with the same care as the projects it presents:

- **Typed bilingual content.** Every string lives in `src/content/` as data, not
  markup. English is authored first and the Spanish dictionary is type-checked
  against it (`const es: Dictionary`), so the two languages can never fall out
  of sync.
- **Static-first.** No server code, no database, no environment variables — the
  whole site prerenders at build time and hosts for free on Vercel (and is
  exportable to any static host).
- **Accessible by default.** Semantic landmarks, skip link, keyboard-navigable
  galleries, visible focus states and `prefers-reduced-motion` support.
- **Design tokens.** The palette is defined once as CSS variables in
  `src/app/globals.css` (light and dark) and surfaced to Tailwind, so themes
  stay consistent without per-component color logic.
- **Honest content.** Metrics shown on the site are only those documented in
  each project's own repository.

---

## Running locally

Requires **Node.js ≥ 20**.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. `npm run build` produces the production build;
`npm run lint` runs ESLint. Development and production builds generate WebP
previews from the gallery screenshots. The full-size viewer uses the originals.

Run `npm test` for the content checks. For the browser regressions, install the
engines with `npx playwright-core install chromium webkit`, start a production
build with `npm start -- -p 4781`, then run `npm run test:browser` in another
terminal. Set `PORTFOLIO_URL` to test a deployment.

---

## Structure

```
src/
├── app/          Root layout, page, global styles, SEO/OG metadata
├── components/   Sections, project cards and galleries, UI primitives
├── content/      All copy — typed, bilingual (EN/ES)
├── i18n/         Language provider + persistence
└── hooks/ lib/ types/
```

---

## License

© Joan V. Oliver Rosell. All rights reserved. This is a personal site, not a
template — but the code is public and readable if it's useful as a reference.
