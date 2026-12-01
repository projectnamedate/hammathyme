const SRC = "/work/interactive-playable/touch-grass/index.html";

// The game is its own Vite build in public/; touch, keys and gamepad work inside a same-origin iframe.
export function TouchGrassFrame() {
  return (
    <div>
      <iframe
        src={SRC}
        title="touch grass, a playable roguelite: tap go outside to start"
        allow="fullscreen; autoplay; gamepad"
        allowFullScreen
        className="block aspect-[3/4] w-full border border-[var(--ink-4)] bg-[#1b1d26] md:aspect-[16/10]"
      />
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
