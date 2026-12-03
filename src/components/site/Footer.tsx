import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { images } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Brand } from "./Header";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="forge-glow pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">{t.footBlurb}</p>
            <p className="eyebrow mt-6 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              {t.status}
            </p>
          </div>
          <div>
            <p className="eyebrow">{t.navigate}</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {(["inicio", "juegos", "estudio", "apoyar"] as const).map((h, i) => (
                <li key={h}>
                  <Link to="/" hash={h} className="hover:text-foreground">
                    {[t.nav.home, t.nav.games, t.nav.studio, t.nav.support][i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">{t.projects}</p>
            <Link to="/games" className="mt-5 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              {t.nav.games} <ArrowUpRight className="size-3.5" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">{t.adFree}</p>
            <div className="mt-6 flex items-center gap-3">
              <img src={images.forgyLike} alt="" loading="lazy" width={48} height={48} className="size-12 rounded-full border border-border object-cover" />
              <span className="eyebrow">{t.madeBy}</span>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <span>© 2026 FeliForge Studios. {t.rights}</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="eyebrow flex items-center gap-2 hover:text-foreground">
            {t.backTop} <ArrowUp className="size-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
