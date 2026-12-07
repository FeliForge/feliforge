# FeliForge Studios

FeliForge Studios is a multilingual portfolio and web-game catalog built with React, TanStack Start, Vite and TypeScript.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Project structure

- `src/components/site/` — reusable portfolio sections and game cards.
- `src/components/ui/` — shared UI primitives.
- `src/content/data.json` — games, projects, skills and editorial content.
- `src/content/site.ts` — shared content exports, translations and asset URL helpers.
- `src/routes/` — TanStack Router pages.
- `src/lib/` — shared utilities and application helpers.
- `public/assets/` — static images and files served directly by Vite.
- `public/assets/game-previews/` — canonical SVG previews for the game catalog.
- `docs/` — maintenance notes and asset conventions.

## Game artwork

Game IDs in `src/content/data.json` must match the SVG filenames in `public/assets/game-previews/`. For example, game ID `vital-smash` uses `public/assets/game-previews/vital-smash.svg`.

The `gameArt(id)` helper in `src/content/site.ts` creates the root-relative URL. Use it in every component that displays game artwork. This avoids stale Lovable CDN URLs and keeps the homepage, catalog and preview page in sync.

See [docs/ASSETS.md](docs/ASSETS.md) for the full convention.

## Deployment

The project is configured for Vite/TanStack Start. Connect the repository to Vercel and use the package scripts above; do not move public images into `src/assets` unless they are intentionally imported and bundled by Vite.
