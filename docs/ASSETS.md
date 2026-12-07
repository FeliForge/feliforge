# Asset maintenance

## Bundled application images

Brand and mascot images used by React live in `src/assets/` and must be
imported from TypeScript. Vite then fingerprints each file and includes it in
the client and server build outputs. Do not reference these images through
manually typed `/assets/...` URLs or the old `.asset.json` manifests.

Current brand assets:
- `src/assets/feliforge-logo.jpg`
- `src/assets/forgy-neutral.png`
- `src/assets/Mascote Forja Pensativa com Martelo F.png`
- `src/assets/forgy-like.png`

## Game SVGs

- Canonical location: `src/assets/games/<game-id>.svg`.
- Naming rule: `<game-id>.svg`.
- The game ID is the `id` property in `src/content/data.json`.
- `gameArt(id)` in `src/content/site.ts` resolves the bundled URL through
  Vite's `import.meta.glob`.
- Both `GameCard` and the `/game-previews` route must use that same helper.

When adding a game:
1. Add its metadata to `GAMES` in `src/content/data.json`.
2. Add `src/assets/games/<id>.svg` using the exact same ID.
3. Confirm images load on the home page, `/games`, and `/game-previews`.
4. Run `npm run lint`, `npm test`, and `npm run build`.

## Public directory

Files under `public/` remain available for static compatibility, but React
components should prefer imported assets from `src/assets/`. Never use
Lovable-only `/__l5e/...` URLs in production code.
