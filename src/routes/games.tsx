import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { GameCard } from "@/components/site/GameCard";
import { SectionHead } from "@/components/site/ui";
import { GAMES } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Juegos gratis en el navegador — FeliForge Studios" },
      { name: "description", content: "Los 13 juegos web de FeliForge Studios: acción, carreras, estrategia y más. Sin descargas y sin anuncios." },
      { property: "og:title", content: "Juegos — FeliForge Studios" },
      { property: "og:description", content: "Juegos web gratuitos que corren en el navegador, sin anuncios." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamesPage,
});

const GENRES = ["all", ...Array.from(new Set(GAMES.map((g) => g.genre)))];

function GamesPage() {
  const { t } = useLang();
  const [genre, setGenre] = useState("all");
  const list = GAMES.filter((g) => genre === "all" || g.genre === genre);
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-96" />
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <Link to="/" className="eyebrow mb-10 inline-flex items-center gap-2 hover:text-foreground">
          <ArrowLeft className="size-3" /> {t.back}
        </Link>
        <SectionHead eyebrow={t.catalogEyebrow} title={t.gamesPageTitle} text={t.gamesPageText} />
        <div className="mb-8 flex flex-wrap gap-2">
          {GENRES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              aria-pressed={genre === g}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-widest transition-colors",
                genre === g ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {g === "all" ? t.allGenres : g}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
