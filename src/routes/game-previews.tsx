import { createFileRoute } from "@tanstack/react-router";
import { GAMES, gameArt } from "@/content/site";

export const Route = createFileRoute("/game-previews")({
  component: GamePreviewsPage,
});

function GamePreviewsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Game previews — SVG assets</h1>
        <p className="text-sm text-muted-foreground">
          Preview of the same SVG files used by the game cards ({GAMES.length} games).
        </p>
      </header>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => (
          <article key={game.id} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide">{game.name.en}</h2>
            <img src={gameArt(game.id)} alt={game.name.en} loading="lazy" width={800} height={500} className="aspect-[16/10] w-full rounded-lg object-cover" />
            <a href={gameArt(game.id)} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline-offset-4 hover:underline">
              Open SVG file
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
