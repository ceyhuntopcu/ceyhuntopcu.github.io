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

All copy lives in `src/content/` — no component changes needed:

- `profile.ts` — name, role, links, email
- `work.ts` — the work timeline
- `projects.ts` — projects
- `now.ts` — the "off hours" section (meant to change often)

## Deploy

Vercel builds every push: `main` goes to production, every pull request gets a
preview URL. GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, tests
and build on pushes and pull requests.

## Details worth knowing

- Light/dark theme follows the system, toggleable, persisted in `localStorage`.
- The background tint shifts with the visitor's time of day (dawn/day/dusk/night).
- There is a konami code. ↑ ↑ ↓ ↓ ← → ← → b a
