import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHead({ eyebrow, title, text, aside }: { eyebrow: string; title: string; text?: string; aside?: ReactNode }) {
  return (
    <div className="mb-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div className="min-w-0">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
        {text ? <p className="mt-4 max-w-xl text-muted-foreground">{text}</p> : null}
      </div>
      {aside}
    </div>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-widest text-muted-foreground", className)}>
      {children}
    </span>
  );
}

export function Dots({ value }: { value: number }) {
  return (
    <span className="flex gap-1" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={cn("size-1.5 rounded-full", i <= value ? "bg-primary" : "bg-muted-foreground/30")} />
      ))}
    </span>
  );
}

const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";
export const btnPrimary = cn(btn, "bg-primary text-primary-foreground hover:bg-primary/90");
export const btnGhost = cn(btn, "border border-border text-foreground hover:border-primary/60 hover:bg-accent");

export function PlayLink({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(btnPrimary, className)}>
      {label} <ArrowUpRight className="size-4" />
    </a>
  );
}
