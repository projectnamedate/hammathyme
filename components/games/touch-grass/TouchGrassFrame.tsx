"use client";

import Image from "next/image";
import { useState } from "react";

const SRC = "/work/interactive-playable/touch-grass/index.html";
const POSTER = "/work/interactive-playable/touch-grass-poster-v01.jpg";

// The game is its own Vite build in public/; touch, keys and gamepad work inside a same-origin iframe.
// It loads only on "play" so three.js and the music stay off the page until someone wants them.
export function TouchGrassFrame() {
  const [playing, setPlaying] = useState(false);
  const box = "relative block aspect-[3/4] w-full border border-[var(--ink-4)] bg-[#1b1d26] md:aspect-[16/10]";
  return (
    <div>
      {playing ? (
        <iframe
          src={SRC}
          title="touch grass, a playable roguelite: tap go outside to start"
          allow="fullscreen; autoplay; gamepad"
          className={box}
        />
      ) : (
        <div className={`${box} overflow-hidden`}>
          <Image
            src={POSTER}
            alt="touch grass: a kid in an orange hoodie kneels on a lawn beside a glowing sprout while a streak notification closes in"
            fill
            sizes="(min-width: 768px) 75vw, 100vw"
            className="object-cover"
            priority
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            data-cursor="link"
            className="absolute bottom-4 left-4 border border-[var(--cream-0)] bg-[rgba(31,7,7,0.55)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--cream-0)] backdrop-blur-sm transition-colors hover:border-[var(--cinnamon)] hover:text-[var(--cinnamon)]"
          >
            play
          </button>
        </div>
      )}
      <a
        href={SRC}
        target="_blank"
        rel="noreferrer"
        data-cursor="link"
        data-cursor-label="open"
        className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-2)] underline decoration-[var(--ink-3)] underline-offset-4 hover:text-[var(--cinnamon)]"
      >
        play full window
      </a>
    </div>
  );
}
