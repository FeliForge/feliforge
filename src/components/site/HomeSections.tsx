import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, Copy, Hammer } from "lucide-react";
import {
  GAMES,
  PIX_KEY,
  PIX_OPTIONS,
  PROJECTS,
  SKILLS,
  STORY,
  featuredGame,
  gameArt,
  images,
  updatedGames,
} from "@/content/site";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { GameCard } from "./GameCard";
import { Dots, PlayLink, SectionHead, Tag, btnGhost } from "./ui";

const Section = ({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={cn("scroll-mt-20 border-t border-border", className)}>
    <div className="mx-auto max-w-7xl px-6 py-24">{children}</div>
  </section>
);

export function Hero() {
  const { t } = useLang();
  const stats = [GAMES.length, 0, 3];
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="forge-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-primary" /> {t.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-6xl font-semibold leading-[0.95] tracking-tight md:text-7xl xl:text-[5.5rem]">
            {t.heroA}
            <br />
            <span className="text-primary">{t.heroB}</span> {t.heroC}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.heroText}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/games" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              {t.play} <ArrowUpRight className="size-4" />
            </Link>
            <a href="#estudio" className={btnGhost}>
              {t.meetStudio} <ArrowDown className="size-4" />
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((n, i) => (
              <div key={i}>
                <dt className="sr-only">{t.stats[i]}</dt>
                <dd className="font-display text-4xl font-semibold">{n}</dd>
                <p className="mt-1 text-xs text-muted-foreground">{t.stats[i]}</p>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-glow">
            <button
              type="button"
              onClick={() => { window.location.href = "https://feliforge.netlify.app"; }}
              aria-label="Entrar al juego de Forgy"
              title="¡Haz clic para jugar con Forgy!"
              className="block w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <img
                src={images.forgyNeutral}
                alt="Forgy, la mascota oficial de FeliForge Studios"
                width={800}
                height={830}
                fetchPriority="high"
                className="aspect-square w-full object-cover"
              />
            </button>
            <div className="flex items-center justify-between border-t border-border px-5 py-4">
              <span className="eyebrow">{t.mascot}</span>
              <span className="eyebrow flex items-center gap-2 text-primary">
                <span className="size-1.5 rounded-full bg-primary" /> {t.online}
              </span>
            </div>
          </div>
          <span className="eyebrow absolute -left-4 top-12 rounded-full border border-border bg-background px-3 py-1.5">Three.js</span>
          <span className="eyebrow absolute -right-4 top-1/3 flex items-center gap-1 rounded-full border border-primary/40 bg-background px-3 py-1.5 text-primary">
            <Hammer className="size-3" /> Forge
          </span>
          <span className="eyebrow absolute -left-2 bottom-24 rounded-full border border-border bg-background px-3 py-1.5">Vite</span>
        </div>
      </div>
      <Ticker />
    </section>
  );
}

function Ticker() {
  const { t } = useLang();
  const items = [...t.ticker, ...t.ticker];
  return (
    <div className="relative overflow-hidden border-y border-border bg-background py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {[...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-12 font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
            {w} <span className="text-primary">+</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Featured() {
  const { lang, t } = useLang();
  const g = featuredGame();
  return (
    <Section id="destacado">
      <SectionHead eyebrow={t.featuredEyebrow} title={t.featuredTitle} />
      <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[1.15fr_1fr]">
        <div className="relative bg-background">
          <img src={gameArt(g.id)} alt={`${g.name[lang]} — ${g.genre}`} loading="lazy" width={800} height={500} className="size-full min-h-72 object-cover" />
          <span className="absolute left-5 top-5 rounded-full bg-primary px-3 py-1 font-mono text-[0.62rem] uppercase tracking-widest text-primary-foreground">
            {t.featuredBadge}
          </span>
        </div>
        <div className="flex flex-col justify-center p-8 md:p-10">
          <p className="eyebrow">{t.featuredLabel}</p>
          <h3 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">{g.name[lang]}</h3>
          <p className="mt-4 text-muted-foreground">{g.description[lang]}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {g.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <div className="eyebrow mt-6 flex items-center gap-4 border-t border-border pt-5">
            <span className="flex items-center gap-2">
              {t.difficulty} <Dots value={g.difficulty} />
            </span>
            <span className="h-3 w-px bg-border" />
            <span>{g.genre}</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <PlayLink href={g.url} label={t.play} />
            <Link to="/games" className={btnGhost}>
              {t.seeCatalog}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Catalog() {
  const { t } = useLang();
  return (
    <Section id="juegos">
      <SectionHead
        eyebrow={t.catalogEyebrow}
        title={t.catalogTitle}
        text={t.catalogText}
        aside={
          <Link to="/games" className={btnGhost}>
            {t.seeAll(GAMES.length)} <ArrowUpRight className="size-4" />
          </Link>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {updatedGames().map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </div>
    </Section>
  );
}

export function Studio() {
  const { lang, t } = useLang();
  const story = STORY[lang];
  return (
    <Section id="estudio">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
        <figure className="relative mx-auto w-full max-w-md">
          <div className="pointer-events-none absolute -inset-16 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-background">
            <img src={images.forgyThinking} alt={t.thinking} loading="lazy" width={800} height={830} className="aspect-square w-full object-cover" />
            <figcaption className="eyebrow border-t border-border px-5 py-4">{t.thinking}</figcaption>
          </div>
        </figure>
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-muted-foreground" /> {t.studioEyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">{t.studioTitle}</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            {story.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <blockquote className="mt-10 border-l-2 border-primary pl-5">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{t.quoteLead}</p>
            <p className="mt-3 font-display text-2xl font-medium">“{story.quote}”</p>
            <footer className="eyebrow mt-3">{t.founder}</footer>
          </blockquote>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  const { lang, t } = useLang();
  return (
    <Section id="habilidades">
      <SectionHead eyebrow={t.skillsEyebrow} title={t.skillsTitle} text={t.skillsText} />
      <ul className="border-t border-border">
        {SKILLS.map((s) => (
          <li key={s.mod} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-border py-6">
            <div className="min-w-0">
              <span className="font-mono text-sm">{s.mod}</span>
              <span className="ml-4 text-sm text-muted-foreground">{s.comment[lang]}</span>
            </div>
            <div className="flex items-center gap-8">
              <div className="hidden h-0.5 w-56 rounded-full bg-muted sm:block" role="img" aria-label={`${t.level} ${s.level}/5`}>
                <div className="h-full rounded-full bg-primary" style={{ width: `${s.level * 20}%` }} />
              </div>
              <span className="font-mono text-xs text-muted-foreground">{s.level}/5</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Roadmap() {
  const { lang, t } = useLang();
  return (
    <Section id="camino">
      <SectionHead eyebrow={t.roadEyebrow} title={t.roadTitle} />
      <div className="grid gap-5 md:grid-cols-3">
        {STORY[lang].roadmap.map((r, i) => (
          <article
            key={r.title}
            className={cn("flex flex-col rounded-2xl border bg-card p-7", r.active ? "border-primary shadow-glow" : "border-border")}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <Tag className={r.active ? "border-primary text-primary" : ""}>{r.stage}</Tag>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold">{r.title}</h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            <div className={cn("mt-8 h-px", r.active ? "bg-linear-to-r from-primary to-transparent" : "bg-border")} />
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ProjectIndex() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<"all" | "game" | "site">("all");
  const list = PROJECTS.filter((p) => filter === "all" || p.kind === filter);
  return (
    <Section id="proyectos">
      <SectionHead eyebrow={t.indexEyebrow} title={t.indexTitle} text={t.indexText} />
      <div className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex gap-2">
          {(["all", "game", "site"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-widest transition-colors",
                filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {t.filters[f]}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-muted-foreground">{list.length}</span>
      </div>
      <ol>
        {list.map((p, i) => (
          <li key={p.name.en + i} className="border-b border-border">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 py-6"
            >
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-medium transition-colors group-hover:text-primary">{p.name[lang]}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{p.blurb[lang]}</span>
                <span className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </span>
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">{p.host}</span>
            </a>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Support() {
  const { t } = useLang();
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = PIX_OPTIONS[idx] ?? PIX_OPTIONS[0]!;
  const copy = async () => {
    await navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="apoyar" className="relative scroll-mt-20 overflow-hidden border-t border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow={t.supportEyebrow} title={t.supportTitle} text={t.supportText} />
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
            <img src={images.forgyLike} alt="Forgy" loading="lazy" width={56} height={56} className="size-14 rounded-xl object-cover" />
            <div>
              <p className="text-sm">{t.thanks}</p>
              <p className="eyebrow mt-1">{t.approves}</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{t.clean}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <div className="flex justify-between">
            <span className="eyebrow">{t.amount}</span>
            <span className="eyebrow text-primary">PIX</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {PIX_OPTIONS.map((o, i) => (
              <button
                key={o.label}
                type="button"
                onClick={() => setIdx(i)}
                aria-pressed={i === idx}
                className={cn(
                  "rounded-xl border py-3 font-mono text-sm transition-colors",
                  i === idx ? "border-primary bg-accent text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex justify-center rounded-2xl bg-qr p-4">
            <img src={current.src} alt={`QR PIX — ${current.label}`} width={220} height={220} loading="lazy" className="size-52" />
          </div>
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
            <div className="min-w-0">
              <p className="eyebrow">{t.pixKey}</p>
              <p className="mt-1 truncate font-mono text-sm">{PIX_KEY}</p>
            </div>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? t.copied : t.copyPix}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
