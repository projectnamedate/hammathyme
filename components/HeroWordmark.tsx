"use client";

import type { CSSProperties } from "react";
import { WORDMARK_LETTERS } from "./Wordmark";

function fireHermes(e: React.MouseEvent) {
  e.preventDefault();
  e.stopPropagation();
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("hammer:hermes"));
  }
}

/**
 * Hero variant of the wordmark with a letter-by-letter mask reveal.
 * Used only on the entry hall — every other place uses <Wordmark>.
 *
 * The reveal is CSS (`.kw-hero` in globals.css), not JS: it starts at first
 * paint and the server HTML never ships the letters hidden, so the mark shows
 * with slow or no hydration and under reduced motion.
 */
export function HeroWordmark({
  ariaLabel = "hammer · creative technologist",
  baseDelay = 0.65,
}: {
  ariaLabel?: string;
  baseDelay?: number;
}) {
  return (
    <span
      className="kw kw-hero text-[clamp(96px,18vw,260px)] leading-[0.84]"
      aria-label={ariaLabel}
      style={{ "--kw-delay": `${baseDelay}s` } as CSSProperties}
    >
      <span className="kw-word" aria-hidden>
        {WORDMARK_LETTERS.map((letter, index) => (
          <span className="kw-letter-mask" key={`${letter}-${index}`}>
            <span className="kw-letter" style={{ "--i": index } as CSSProperties}>
              {letter}
            </span>
          </span>
        ))}
      </span>
      <button
        type="button"
        className="dot-trigger inline-block cursor-pointer"
        onClick={fireHermes}
        aria-label="open status bar"
      >
        <span className="dot" aria-hidden />
      </button>
    </span>
  );
}
