"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Style = { id: string; name: string; hit: number; sound: string; draw: (g: CanvasRenderingContext2D, t: number, brand: string) => void };
type Engine = { STYLES: Style[]; DUR: number };
type Props = { base: string; poster: string; posterAlt: string };
type State = "poster" | "loading" | "live";

const FONTS: [string, string, string?][] = [
  ["Limelight", "Limelight-Regular.ttf"],
  ["Inter Tight", "InterTight.ttf", "100 900"],
  ["Jost", "Jost.ttf", "100 900"],
  ["League Gothic", "LeagueGothic.ttf"],
  ["Bricolage Grotesque", "BricolageGrotesque.ttf", "200 800"],
  ["Orbitron", "Orbitron.ttf", "400 900"],
  ["Share Tech Mono", "ShareTechMono-Regular.ttf"],
];

// the engine, seven fonts and six stings (~2.4 MB) load only when the visitor opens the machine.
export function StingMachine({ base, poster, posterAlt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engine = useRef<Engine | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const raf = useRef(0);
  const [state, setState] = useState<State>("poster");
  const [brand, setBrand] = useState("Nordlys");
  const [styleId, setStyleId] = useState("art-deco");
  const [status, setStatus] = useState("");
  const [styles, setStyles] = useState<{ id: string; name: string }[]>([]);
  const brandRef = useRef(brand);
  const styleRef = useRef(styleId);
  useEffect(() => {
    brandRef.current = brand;
    styleRef.current = styleId;
  }, [brand, styleId]);

  const style = useCallback(() => engine.current?.STYLES.find((s) => s.id === styleRef.current) ?? engine.current?.STYLES[0], []);

  const draw = useCallback(
    (t: number) => {
      const g = canvasRef.current?.getContext("2d");
      const s = style();
      if (!g || !s || !engine.current) return;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      g.shadowBlur = 0;
      g.shadowOffsetX = 0;
      g.shadowOffsetY = 0;
      g.setLineDash([]);
      s.draw(g, Math.max(0, Math.min(engine.current.DUR, t)), brandRef.current.trim() || "Brand");
    },
    [style],
  );

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    audio.current?.pause();
  }, []);

  const still = useCallback(() => {
    const s = style();
    if (s) draw(s.hit + 2.2);
  }, [draw, style]);

  useEffect(() => {
    if (state !== "loading") return;
    let cancelled = false;
    (async () => {
      await Promise.all(
        FONTS.map(async ([family, file, weight]) => {
          const face = new FontFace(family, `url(${base}/fonts/${file})`, weight ? { weight } : {});
          document.fonts.add(await face.load());
        }),
      );
      const mod = (await import(/* webpackIgnore: true */ `${base}/styles.js`)) as Engine;
      if (cancelled) return;
      engine.current = mod;
      setStyles(mod.STYLES.map((s) => ({ id: s.id, name: s.name })));
      audio.current = new Audio();
      audio.current.preload = "auto";
      setState("live");
    })().catch(() => !cancelled && setStatus("the machine didn't load; the still above is one of its stings"));
    return () => {
      cancelled = true;
    };
  }, [state, base]);

  useEffect(() => {
    if (state === "live") still();
  }, [state, styleId, brand, still]);

  useEffect(() => stop, [stop]);

  const play = () => {
    const s = style();
    const a = audio.current;
    if (!s || !a || !engine.current) return;
    stop();
    a.src = `${base}/${s.sound}`;
    a.currentTime = 0;
    const t0 = performance.now();
    const dur = engine.current.DUR;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      a.play().catch(() => {});
      still();
      return;
    }
    a.play().catch(() => {});
    const tick = () => {
      const t = a.readyState > 2 && !a.paused ? a.currentTime : (performance.now() - t0) / 1000;
      draw(t);
      if (t < dur) raf.current = requestAnimationFrame(tick);
    };
    tick();
  };

  const download = async () => {
    const s = style();
    const cv = canvasRef.current;
    if (!s || !cv || !engine.current) return;
    stop();
    const mime = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].find(
      (m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m),
    );
    if (!mime) {
      setStatus("this browser can't record video; try chrome or safari");
      return;
    }
    const ac = new AudioContext();
    const buf = await ac.decodeAudioData(await (await fetch(`${base}/${s.sound}`)).arrayBuffer());
    const dest = ac.createMediaStreamDestination();
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.connect(dest);
    src.connect(ac.destination);
    const rec = new MediaRecorder(new MediaStream([...cv.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]), {
      mimeType: mime,
      videoBitsPerSecond: 12e6,
    });
    const parts: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
    const done = new Promise((r) => (rec.onstop = r));
    setStatus("recording six seconds…");
    rec.start();
    const start = ac.currentTime + 0.05;
    src.start(start);
    const dur = engine.current.DUR;
    const tick = () => {
      const t = ac.currentTime - start;
      draw(t);
      if (t < dur) raf.current = requestAnimationFrame(tick);
      else rec.stop();
    };
    tick();
    await done;
    await ac.close();
    const ext = mime.startsWith("video/mp4") ? "mp4" : "webm";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(parts, { type: mime.split(";")[0] }));
    a.download = `${(brandRef.current.trim().replace(/[^\w-]+/g, "-") || "brand").toLowerCase()}-${s.id}.${ext}`;
    a.click();
    setStatus(`saved as .${ext}`);
  };

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--ink-0)]">
        {state === "live" ? (
          <canvas ref={canvasRef} width={1920} height={1080} className="block h-full w-full" aria-label={`${brand} sting preview`} />
        ) : (
          <>
            <Image src={poster} alt={posterAlt} fill sizes="(min-width: 768px) 75vw, 100vw" className="object-cover" priority />
            <button
              type="button"
              onClick={() => setState("loading")}
              disabled={state === "loading"}
              data-cursor="link"
              className="absolute bottom-4 left-4 border border-[var(--cream-0)] bg-[rgba(31,7,7,0.55)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--cream-0)] backdrop-blur-sm transition-colors hover:border-[var(--cinnamon)] hover:text-[var(--cinnamon)] disabled:opacity-70"
            >
              {state === "loading" ? "warming up…" : "open the machine"}
            </button>
          </>
        )}
      </div>

      {state === "live" ? (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex min-w-0 flex-1 basis-56 flex-col gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--cinnamon)]">brand</span>
              <input
                value={brand}
                maxLength={22}
                onChange={(e) => {
                  stop();
                  setBrand(e.target.value);
                }}
                autoComplete="off"
                className="min-w-0 border border-[var(--ink-3)] bg-[var(--cream-0)] px-3 py-2.5 font-display text-[20px] text-[var(--ink-0)] outline-none focus-visible:border-[var(--cinnamon)]"
              />
            </label>
            <Button onClick={play}>play</Button>
            <Button onClick={download}>download</Button>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="style">
            {styles.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={styleId === s.id}
                onClick={() => {
                  stop();
                  setStyleId(s.id);
                }}
                className={`min-h-[44px] border px-3 py-2.5 font-mono text-[11px] lowercase tracking-[0.08em] transition-colors ${styleId === s.id ? "border-[var(--ink-0)] bg-[var(--ink-0)] text-[var(--cream-0)]" : "border-[var(--ink-4)] text-[var(--ink-1)] hover:border-[var(--cinnamon)] hover:text-[var(--cinnamon)]"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {status ? <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-2)]" role="status">{status}</p> : null}
    </div>
  );
}

function Button({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-[44px] border border-[var(--ink-0)] bg-[var(--ink-0)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--cream-0)] transition-colors hover:border-[var(--cinnamon)] hover:bg-[var(--cinnamon)] hover:text-[var(--ink-0)]"
    >
      {children}
    </button>
  );
}
