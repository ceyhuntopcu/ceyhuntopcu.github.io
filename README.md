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

- `profile.ts` — name, pronunciation, intro, links, email
- `work.ts` — the work timeline (monitor panel and résumé)
- `projects.ts` — the corkboard polaroids and résumé projects
- `room.ts` — what each object in the room says, and its pin position
- `now.ts` — the "off hours" line on the résumé

## Deploy

Vercel builds every push: `main` goes to production, every pull request gets a
preview URL. GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, tests
and build on pushes and pull requests.

## Details worth knowing

- The home page is a cozy isometric room. Each object opens a section.
- The room is lit by the real time in Montréal (night, golden hour, day), and
  it snows past the window from November to March.
- The room art is generated: edit `scripts/room-svg.py`, then run
  `python3 scripts/room-svg.py src/scene/room.svg`. Pin positions it prints
  go in `src/content/room.ts`.
- `/resume/` is the plain, one-page version.
