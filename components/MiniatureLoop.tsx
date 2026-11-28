"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; srcSmall: string; poster: string; label: string; className?: string };

// A muted loop fetched only once the page has loaded, its entrance has played (~1 s) and the player
// is in view, so the text and poster paint first; phones get the 720p file. Under reduced motion it holds on the poster with controls.
export function MiniatureLoop({ src, srcSmall, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const start = () => {
      video.src = window.matchMedia("(max-width: 768px)").matches ? srcSmall : src;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.preload = "metadata";
        video.controls = true;
        return;
      }
      video.play().catch(() => {
        video.controls = true;
      });
    };
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        observer.disconnect();
        start();
      },
      { threshold: 0.25 },
    );
    let timer = 0;
    const watch = () => {
      timer = window.setTimeout(() => observer.observe(video), 1500);
    };
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("load", watch);
    };
  }, [src, srcSmall]);

  return (
    <video
      ref={ref}
      aria-label={label}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
