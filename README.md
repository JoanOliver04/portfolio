# Joan V. Oliver Rosell — Portfolio

![Joan Oliver — Junior full-stack developer](public/joan-oliver-en.png)

I’m a junior full-stack developer based in Alzira, Valencia. I work with
TypeScript and Python. I built Lexora to practise English and Planora to
organise my week, and I use both every day.

**Live portfolio** · [English](https://joan-portfolio-alpha.vercel.app/en) · [Español](https://joan-portfolio-alpha.vercel.app/es)

**Open to my first full-time software role.**
[LinkedIn](https://www.linkedin.com/in/joanvoliver) ·
[GitHub](https://github.com/JoanOliver04) ·
[joanoliverrosell@gmail.com](mailto:joanoliverrosell@gmail.com)

**Stack** Next.js 15 (App Router) · TypeScript · Tailwind CSS

Bilingual (English/Spanish) · light/dark themes · accessible · SEO and Open Graph
ready · no server, no database, no environment variables.

---

## Projects

Try the vocabulary card on the homepage or open any of the nine case studies
directly. Each one pairs an engineering question with a guided tour, a full
gallery and a link to the project or its public showcase.

| Project | What it is | Stack |
| --- | --- | --- |
| [Lexora](https://lexora-one-alpha.vercel.app/en) | Language study app for creating and importing flashcard decks, practising freely and scheduling reviews with FSRS | Next.js · Supabase · FSRS |
| [Planora](https://github.com/JoanOliver04/planora) | Planner in production for tasks, habits, schedules, events and Focus, with mobile Web Push — built from scratch and still updated | Next.js · Supabase · PWA |
| [Data Fuel](https://github.com/JoanOliver04/Data_Fuel) | Find the cheapest fill-up by **total cost** (fuel and the drive), with explainable ML price forecasts — 690 tests, 86% coverage | FastAPI · React · scikit-learn · SHAP |
| [FitPrompt](https://github.com/JoanOliver04/FitPrompt) | Conversational AI coach that turns a real user profile into training and nutrition plans — team project, 2 developers | Next.js · Prisma · Groq / Llama 3.3 · Stripe |
| [Data Detective](https://github.com/JoanOliver04/Data_Detective) | Compares traffic and air quality across major events in Valencia — 123 tests, 90% coverage, CI | Python · pandas · Streamlit |
| [Mini-Game Hub](https://github.com/JoanOliver04/minigame-hub) | 37 offline-capable browser games, 36 with private friend rooms, and 8 solo duels with move-by-move replay | Next.js · TypeScript · Firebase |
| [Book Piece](https://github.com/JoanOliver04/book-piece-showcase) | Marketplace and reading companion for books, comics and manga | Angular · PHP · MySQL |
| [Brain Craft](https://github.com/JoanOliver04/brain-craft-showcase) | Trivia quiz reimagined as a turn-based RPG | Vanilla JS · Firebase |
| [Media Batch Converter](https://github.com/JoanOliver04/media-batch-converter) | Batch conversion of images, audio, video and documents with a per-file size comparison | Windows · FFmpeg |

### Try it

- [Lexora](https://joan-portfolio-alpha.vercel.app/en#lexora) follows a review
  in the verbs deck. Its 18 screenshots include study sessions and statistics.
  [Try the Brighton lesson](https://lexora-one-alpha.vercel.app/en/demo) without an account.
- [Planora](https://joan-portfolio-alpha.vercel.app/en#planora) shows how a
  Focus session survives a closed tab. [Open the demo](https://planora-lake-one.vercel.app/en/demo).
- [Data Fuel](https://joan-portfolio-alpha.vercel.app/en#data-fuel) lets you
  change the distance to a fuel station and see when the cheaper price stops
  saving you money.
- [FitPrompt](https://joan-portfolio-alpha.vercel.app/en#fitprompt) explains
  how calculated nutrition targets inform the meal plan suggested by AI.

## How the portfolio works

- Next.js prerenders English and Spanish pages. Language changes preserve the
  current project. Each language has its own CV, metadata and social preview.
- The system theme is the default. You can override it with the theme button.
  The two palettes and motion preferences live in `src/app/globals.css`.
- Project links use URL fragments. The selected case is readable without
  JavaScript, and only its interactive gallery mounts. The browser’s Back
  button closes the viewer and restores the control that opened it.
- `src/content/cases.ts` pairs each engineering question with three real
  screenshots. The index uses separate mobile and desktop thumbnails.
- Run `node scripts/generate-brand.mjs` to regenerate the app icons and social
  previews after changing the monogram, portrait or social artwork.

## Running locally

Requires **Node.js ≥ 20**.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. `npm run build` produces the production build.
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
├── components/   Sections, case studies and galleries, UI primitives
├── content/      Typed project data and translations (EN/ES)
├── i18n/         Language provider + persistence
└── lib/ types/
```

---

## Updating the web CV

The static pages at `/es/cv` and `/en/cv` use the public PDFs in `public/cv/`
as their editorial source. Keep the existing download paths. When replacing
either PDF, update the corresponding text in `src/content/cv.ts` in the same
change. Check shared names and dates in `experience.ts`, project IDs and
repository/demo URLs in `projectIndex.ts` and its source files, and contact
details in `site.ts`. Use only the public versions. Check visible text, PDF
metadata and embedded links for private details before publishing.

Run the browser checks above, compare both routes with their PDFs, preview
printing in both themes and verify the downloads against the originals.
The web pages do not read or fetch the PDFs at runtime.

## License

© Joan V. Oliver Rosell. All rights reserved. This repository contains my personal
portfolio. Lato is distributed under the [SIL Open Font License](src/app/fonts/OFL.txt).
