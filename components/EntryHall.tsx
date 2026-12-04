"use client";

import { HeroWordmark } from "@/components/HeroWordmark";
import { ViewLink } from "@/components/ViewLink";

export function EntryHall() {
  return (
    <main className="relative flex h-[100svh] w-screen items-center justify-center overflow-hidden">
      <h1 className="sr-only">hammer creative technologist</h1>
      <div className="flex flex-col items-center gap-10">
        <HeroWordmark ariaLabel="hammer · creative technologist" baseDelay={0.55} />

        <div className="hero-fade-up flex flex-col items-center gap-3" style={{ animationDelay: "1.5s" }}>
          <span aria-hidden className="block h-px w-10 bg-[var(--ink-3)]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--ink-2)]">
            creative technologist
          </span>
        </div>

        <div className="hero-fade-up" style={{ animationDelay: "2s" }}>
          <ViewLink
            href="/work"
            data-cursor="link"
            data-cursor-label="enter →"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-[var(--ink-1)] transition-colors hover:text-[var(--cinnamon)]"
          >
            <span className="block h-px w-12 bg-[var(--ink-2)] transition-[width,background] duration-500 group-hover:w-20 group-hover:bg-[var(--cinnamon)]" />
            enter the gallery
          </ViewLink>
        </div>
      </div>
    </main>
  );
}
