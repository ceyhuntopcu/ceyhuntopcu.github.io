# ceyhuntopcu.github.io

Personal website — React + TypeScript + Vite + Tailwind CSS v4, hosted on
Vercel.

## Develop

```sh
npm install
npm run dev        # local dev server
npm test           # vitest unit tests
npm run typecheck  # tsc
npm run build      # production build into dist/
```

## Edit content

The portfolio uses `src/content/`:

- `profile.ts` — name, pronunciation, links and email
- `experience.ts` — company cards, role summaries and engineering stories
- `projects.ts` — project metadata, source links, videos and posters
- `demos.ts` — project viewer order, captions, chapters and project notes
- `work.ts`, `skills.ts` and `now.ts` — résumé details

The introduction is in `src/ui/Home.tsx`. The work simulations are in
`src/ui/WorkExamples.tsx` and project samples in `src/ui/ProjectSamples.tsx`.
Both use local sample data. Videos live under `public/clips/`; artwork,
covers and timeline strips live under `public/portfolio/`.

## Deploy

Vercel builds every push: `main` goes to production, every pull request gets a
preview URL. GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, tests
and build on pushes and pull requests.

## Details worth knowing

- The landing page opens on experience. Side projects can be linked directly
  with `/#projects/art-library`, `/#projects/ledger` and `/#projects/yata`.
- `/resume/` is the plain résumé. `/cv/` is the printable CV.
- The previous room scene is not imported by the portfolio.
