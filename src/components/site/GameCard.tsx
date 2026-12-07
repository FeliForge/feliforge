import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gameArt, type Game } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Dots, Tag } from "./ui";

export function GameCard({ game }: { game: Game }) {
  const { lang, t } = useLang();
  const name = game.name[lang];
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <a
      href={game.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-background">
        {imageFailed ? (
          <div className="flex size-full items-center justify-center bg-card px-6 text-center font-display text-lg font-semibold text-muted-foreground">
            {name}
          </div>
        ) : (
          <img
            src={gameArt(game.id)}
            alt={`${name} — ${game.genre}`}
            loading="lazy"
            width={640}
            height={400}
            onError={() => setImageFailed(true)}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-widest">
          {game.genre}
        </span>
        {game.updated ? (
          <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-widest text-primary-foreground">
            {t.updated}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h3 className="truncate font-display text-lg font-semibold">{name}</h3>
          <Dots value={game.difficulty} />
        </div>
        <p className="mt-3 flex-1 text-sm text-muted-foreground">{game.description[lang]}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {game.tags.slice(0, 2).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm text-primary">
            {t.playShort} <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </a>
  );
}
