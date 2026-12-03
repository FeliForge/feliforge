import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { images, type Lang } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LANGS: Lang[] = ["es", "pt", "en"];

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <img src={images.mark} alt="FeliForge Studios" width={40} height={43} className="h-10 w-auto" />
      <span className="font-display text-lg font-semibold tracking-tight">
        FeliForge <span className="text-muted-foreground">Studios</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { hash: "inicio", label: t.nav.home },
    { hash: "juegos", label: t.nav.games },
    { hash: "estudio", label: t.nav.studio },
    { hash: "habilidades", label: t.nav.skills },
    { hash: "apoyar", label: t.nav.support },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex">
          {links.map((l) => (
            <Link key={l.hash} to="/" hash={l.hash} className="transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden rounded-full border border-border p-1 sm:flex">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={cn(
                  "rounded-full px-2.5 py-1 font-mono text-[0.65rem] uppercase transition-colors",
                  lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <Link
            to="/games"
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            {t.play} <ArrowUpRight className="size-4" />
          </Link>
          <button
            type="button"
            className="rounded-full border border-border p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-border px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.hash} to="/" hash={l.hash} onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-2">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn("rounded-full border px-3 py-1 font-mono text-xs uppercase", lang === l ? "border-primary text-primary" : "border-border text-muted-foreground")}
              >
                {l}
              </button>
            ))}
            <Link to="/games" onClick={() => setOpen(false)} className="ml-auto rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              {t.play}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
