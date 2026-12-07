# Asset maintenance

## Static public assets

Files under `public/` are copied to the deployment output and served from the domain root. Reference them with root-relative paths such as `/assets/feliforge-logo.jpg`.

## Game SVGs

- Canonical location: `public/assets/game-previews/`.
- Naming rule: `<game-id>.svg`.
- The game ID is the `id` property in `src/content/data.json`.
- Resolve URLs through `gameArt(id)` in `src/content/site.ts`.
- Both `GameCard` and `/game-previews` use that helper.
- Keep the SVG viewBox responsive (the existing catalog expects a landscape preview).

When adding a game:
1. Add its metadata to `GAMES` in `src/content/data.json`.
2. Add `public/assets/game-previews/<id>.svg` using the exact same ID.
3. Confirm the image loads in the home page, `/games` and `/game-previews`.
4. Run `npm run lint`, `npm test` and `npm run build`.

Do not use `/__l5e/assets-v1/...` links in production code. Those are environment-specific asset URLs and are not part of this repository's public static file structure.

## Mascot and brand images

Brand and mascot files live in `public/assets/`. Their public URLs are recorded in the small JSON manifests under `src/assets/`; keep those URLs synchronized with the exact filenames in `public/assets/`.
