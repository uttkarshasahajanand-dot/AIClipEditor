"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { MOMENTS, PLATFORMS } from "@/data/home";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CheckGlyph, HVideo, PlatformIcon } from "./primitives";

/**
 * A counter that ticks only while `ref`'s element is on screen and the visitor
 * has not asked for reduced motion. Returns [ref, tick, running].
 */
export function useTick(ms: number, threshold = 0.2) {
  const [ref, inView] = useInView<HTMLDivElement>(threshold);
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const running = inView && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [running, ms]);
  return { ref, tick, running, inView };
}

export type CapStyle = "karaoke" | "pop" | "minimal" | "outline";

export const CAP_STYLES: { id: CapStyle; label: string }[] = [
  { id: "karaoke", label: "Karaoke" },
  { id: "pop", label: "Pop" },
  { id: "minimal", label: "Minimal" },
  { id: "outline", label: "Outline" },
];

const WORDS = ["This", "one", "habit", "changed", "everything"];

function Caption({ style, active }: { style: CapStyle; active: number }) {
  const base: CSSProperties = { fontSize: "7.4cqw", lineHeight: 1.12 };
  return (
    <p aria-hidden="true" className="m-0 px-[6cqw] text-center" style={base}>
      {WORDS.map((w, i) => {
        const on = i === active;
        if (style === "karaoke")
          return (
            <span key={w} className={`mx-[0.12em] inline-block font-extrabold tracking-tight uppercase transition-colors duration-200 [text-shadow:0_2px_10px_rgb(0_0_0/0.7)] ${on ? "text-hm-lime" : "text-white"}`}>
              {w}
            </span>
          );
        if (style === "pop")
          return (
            <span key={w} className={`mx-[0.1em] inline-block rounded-[0.18em] px-[0.2em] font-black uppercase transition-[background-color,color,transform] duration-200 ${on ? "scale-110 bg-hm-lime text-black" : "text-white [text-shadow:0_2px_10px_rgb(0_0_0/0.8)]"}`}>
              {w}
            </span>
          );
        if (style === "minimal")
          return (
            <span key={w} className={`mx-[0.14em] inline-block rounded-md bg-black/45 px-[0.25em] font-semibold backdrop-blur-sm transition-colors duration-200 ${on ? "text-white" : "text-white/55"}`}>
              {w}
            </span>
          );
        return (
          <span
            key={w}
            className={`mx-[0.12em] inline-block font-black tracking-tight uppercase transition-colors duration-200 ${on ? "text-hm-lime" : "text-transparent"}`}
            style={on ? undefined : { WebkitTextStroke: "0.06em #fff" }}
          >
            {w}
          </span>
        );
      })}
    </p>
  );
}

/** A vertical clip with a caption style applied. Size comes from the parent's width. */
export function CaptionPhone({ style, active, name = "scene-presenter", pos = "50%", className = "" }: { style: CapStyle; active: number; name?: string; pos?: string; className?: string }) {
  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[18px] bg-black ${className}`} style={{ containerType: "inline-size" }}>
      <HVideo name={name} pos={pos} className="absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-[14%]">
        <Caption style={style} active={active} />
      </div>
    </div>
  );
}

/** Landscape source with a 9:16 crop box that follows the speaker, next to the vertical result. */
export function CropDemo({ compact = false }: { compact?: boolean }) {
  const { ref, tick } = useTick(2600);
  const stops = ["8%", "88%", "48%"];
  const stop = stops[tick % stops.length];
  const w = (9 / 16 / (16 / 9)) * 100;
  const left = (parseFloat(stop) / 100) * (100 - w);
  return (
    <div ref={ref} className={`grid items-center gap-4 ${compact ? "grid-cols-[1.6fr_1fr]" : "grid-cols-[1.9fr_1fr]"}`}>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        <HVideo name="auto-edit" className="absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-y-0 rounded-md border-2 border-hm-lime shadow-[0_0_0_999px_rgb(0_0_0/0.55)] transition-[left] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: `${left}%`, width: `${w}%` }}>
          <span className="absolute top-1.5 left-1.5 size-2 rounded-full bg-hm-lime hm-glow" />
        </div>
        <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-hm-ink/80">16:9 source</span>
      </div>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[150px] overflow-hidden rounded-2xl bg-black ring-1 ring-hm-lime/50">
        <HVideo name="auto-edit" pos={stop} className="absolute inset-0 [&_*]:transition-[object-position] [&_*]:duration-1000" />
        <span className="absolute top-1.5 left-1.5 rounded bg-hm-lime px-1.5 py-0.5 font-mono text-[10px] font-medium text-hm-bg">9:16</span>
      </div>
    </div>
  );
}

/** Noisy versus clean waveform. `clean` morphs the bars. */
export function WaveCompare({ clean }: { clean: boolean }) {
  const bars = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => {
        const voice = 28 + Math.abs(Math.sin(i * 0.42) * 38 + Math.sin(i * 1.3) * 18);
        const noise = 22 + ((i * 53) % 37) * 1.3;
        return { voice: Math.round(Math.min(100, voice)), dirty: Math.round(Math.min(100, Math.max(voice, noise) + ((i * 29) % 17))) };
      }),
    [],
  );
  return (
    <div className="relative">
      <div className="flex h-36 items-center gap-[3px] md:h-44" aria-hidden="true">
        {bars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-full transition-[height,background-color] duration-700 ${clean ? "bg-hm-lime" : "bg-hm-ink/35"}`}
            style={{ height: `${clean ? b.voice : b.dirty}%`, transitionDelay: `${clean ? i * 6 : 0}ms` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-full overflow-hidden">
        <div className="hm-scan h-full w-1/5 bg-gradient-to-r from-transparent via-hm-ink/10 to-transparent" />
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-hm-ink/50">
        <span>Noise floor: {clean ? "-62 dB" : "-31 dB"}</span>
        <span className={clean ? "text-hm-lime" : ""}>{clean ? "Enhanced voice" : "Original audio"}</span>
      </div>
    </div>
  );
}

/** Scored moments as a list, each row clickable. */
export function MomentList({ active, onPick, reveal }: { active: number; onPick?: (i: number) => void; reveal: number }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {MOMENTS.map((m, i) => {
        const on = i === active;
        const shown = i < reveal;
        return (
          <li key={m.title} className={`transition-[opacity,transform] duration-500 ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`} style={{ transitionDelay: `${i * 60}ms` }}>
            <button
              type="button"
              onClick={() => onPick?.(i)}
              aria-pressed={on}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-3 text-left ring-1 transition-colors duration-300 ${on ? "bg-hm-lime/12 ring-hm-lime/50" : "bg-hm-ink/[0.04] ring-hm-ink/10 hover:bg-hm-ink/[0.07]"}`}
            >
              <span className={`grid size-10 flex-none place-items-center rounded-lg font-mono text-[15px] font-medium ${on ? "bg-hm-lime text-hm-bg" : "bg-hm-ink/10 text-hm-ink"}`}>{m.score}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-medium text-hm-ink">{m.title}</span>
                <span className="block font-mono text-[11px] text-hm-ink/55">
                  {m.tag} / at {Math.round(m.at * 42)}:{String(Math.round((m.at * 42 * 60) % 60)).padStart(2, "0")}
                </span>
              </span>
              <span className="h-1 w-14 flex-none overflow-hidden rounded-full bg-hm-ink/10 max-[420px]:hidden">
                <span className="block h-full rounded-full bg-hm-lime" style={{ width: `${m.score}%` }} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** A talking-head clip that cuts to B-roll over the words that need it. */
export function BrollScene() {
  const { ref, tick } = useTick(2200);
  const showB = tick % 2 === 1;
  const lines = ["Speaker", "B-roll"];
  return (
    <div ref={ref} className="grid items-center gap-4 sm:grid-cols-[minmax(0,170px)_1fr]">
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[170px] overflow-hidden rounded-[18px] bg-black">
        <HVideo name="scene-presenter" className="absolute inset-0" />
        <div className={`absolute inset-0 transition-opacity duration-700 ${showB ? "opacity-100" : "opacity-0"}`}>
          <HVideo name="scene-island" className="absolute inset-0" />
        </div>
        <span className="absolute top-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-hm-lime">{showB ? "B-roll: coast" : "Speaker"}</span>
      </div>
      <div className="flex flex-col gap-2.5">
        {lines.map((l, li) => (
          <div key={l} className="flex items-center gap-3">
            <span className="w-14 flex-none font-mono text-[11px] text-hm-ink/55">{l}</span>
            <div className="relative h-9 flex-1 overflow-hidden rounded-lg bg-hm-ink/[0.06]">
              {[0, 1, 2].map((k) => (
                <span
                  key={k}
                  className={`absolute inset-y-1 rounded-md transition-colors duration-500 ${li === 0 ? "bg-hm-ink/20" : showB && k === 1 ? "bg-hm-lime" : "bg-hm-blue/40"}`}
                  style={{ left: `${k * 33 + (li === 1 ? 6 : 1)}%`, width: li === 1 ? "20%" : "30%" }}
                />
              ))}
              <span className="absolute inset-y-0 w-px bg-hm-ink transition-[left] duration-700" style={{ left: showB ? "55%" : "20%" }} />
            </div>
          </div>
        ))}
        <p className="m-0 font-mono text-[11px] text-hm-ink/55">Matching footage is placed over the words that need it.</p>
      </div>
    </div>
  );
}

/** Choose a platform; the frame, safe zones and notes change. */
export function PlatformPreview({ initial = 0, large = false }: { initial?: number; large?: boolean }) {
  const [sel, setSel] = useState(initial);
  const p = PLATFORMS[sel];
  const box = p.w / p.h;
  return (
    <div className={`grid gap-6 ${large ? "md:grid-cols-[1fr_1.1fr] md:gap-10" : "sm:grid-cols-[1fr_1fr]"} items-center`}>
      <div className="flex items-center justify-center py-2">
        <div className="relative w-full max-w-[250px] overflow-hidden rounded-[26px] bg-black ring-1 ring-hm-ink/20 transition-[aspect-ratio] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ aspectRatio: String(box) }}>
          <HVideo name="scene-vlogger" pos="50%" className="absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-x-3 top-3 h-[10%] rounded-lg border border-dashed border-hm-lime/70" />
          <div aria-hidden="true" className="absolute inset-x-3 bottom-3 h-[16%] rounded-lg border border-dashed border-hm-lime/70" />
          <span className="absolute top-[14%] right-3 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-hm-lime">{p.ratio}</span>
        </div>
      </div>
      <div>
        <div role="tablist" aria-label="Platform" className="flex flex-wrap gap-2">
          {PLATFORMS.map((pl, i) => (
            <button
              key={pl.id}
              type="button"
              role="tab"
              aria-selected={i === sel}
              onClick={() => setSel(i)}
              className={`flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium ring-1 transition-colors duration-300 ${i === sel ? "bg-hm-lime text-hm-bg ring-hm-lime" : "bg-hm-ink/[0.05] text-hm-ink ring-hm-ink/15 hover:bg-hm-ink/10"}`}
            >
              <PlatformIcon id={pl.id} className="size-4" />
              <span className="max-[480px]:hidden">{pl.name}</span>
              <span className="min-[481px]:hidden">{pl.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>
        <p className="m-0 mt-5 text-[22px] leading-tight font-medium text-hm-ink">{p.name}</p>
        <p className="m-0 mt-1 font-mono text-[12px] text-hm-lime">Best fit: {p.ratio}</p>
        <p className="m-0 mt-3 max-w-[30rem] text-[15px] leading-relaxed text-hm-ink/60">{p.note}</p>
        <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0 text-[14px] text-hm-ink/75">
          {["Right ratio selected for you", "Caption kept inside the safe zones", "Platform-ready file prepared"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <CheckGlyph className="size-4 text-hm-lime" />
              {t}
            </li>
          ))}
        </ul>
        <p className="m-0 mt-4 font-mono text-[11px] leading-relaxed text-hm-ink/55">Direct publishing connections are not live yet.</p>
      </div>
    </div>
  );
}
