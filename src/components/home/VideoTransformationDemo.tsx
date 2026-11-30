"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { poster, vid } from "@/data/home";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Em, Eyebrow } from "./primitives";

const EXAMPLES = [
  { id: "podcast", label: "Podcast", name: "auto-edit", pos: "24%", words: ["Here", "is", "the", "part", "that", "matters"] },
  { id: "sports", label: "Sports", name: "clipanything-card", pos: "50%", words: ["What", "a", "shot", "from", "downtown"] },
  { id: "talk", label: "Talk", name: "scene-speaker", pos: "50%", words: ["They", "never", "saw", "it", "coming"] },
];

type Mode = "original" | "compare" | "ai";

/** Two copies of one clip kept in step, so the original and its crop show the same frame. */
function SyncedPair({ name, pos, captions, words }: { name: string; pos: string; captions: boolean; words: string[] }) {
  const [wrap, inView] = useInView<HTMLDivElement>(0.25);
  const reduced = useReducedMotion();
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const va = a.current;
    const vb = b.current;
    if (!va || !vb) return;
    va.muted = vb.muted = true;
    if (!inView || reduced) {
      va.pause();
      vb.pause();
      return;
    }
    if (!va.getAttribute("src")) va.src = vid(name);
    if (!vb.getAttribute("src")) vb.src = vid(name);
    const sync = () => {
      if (Math.abs(vb.currentTime - va.currentTime) > 0.25) vb.currentTime = va.currentTime;
    };
    va.addEventListener("timeupdate", sync);
    void va.play().catch(() => {});
    void vb.play().catch(() => {});
    return () => {
      va.removeEventListener("timeupdate", sync);
      va.pause();
      vb.pause();
    };
  }, [inView, reduced, name]);

  useEffect(() => {
    if (!inView || reduced || !captions) return;
    const id = window.setInterval(() => setWord((w) => w + 1), 480);
    return () => window.clearInterval(id);
  }, [inView, reduced, captions]);

  return (
    <div ref={wrap} className="absolute inset-0">
      <video ref={a} poster={poster(name)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover" />
      {/* AI layer, revealed to the right of the handle */}
      <div className="absolute inset-0 bg-black [clip-path:inset(0_0_0_var(--tv-pos))] transition-[clip-path] duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-data-[drag=true]/tv:duration-0">
        <img src={poster(name)} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-2xl" />
        <div className="absolute inset-y-0 left-1/2 aspect-[9/16] -translate-x-1/2 overflow-hidden bg-black shadow-[0_0_60px_rgb(0_0_0/0.6)]" style={{ containerType: "inline-size" }}>
          <video ref={b} poster={poster(name)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover" style={{ objectPosition: pos }} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <p aria-hidden="true" className={`absolute inset-x-0 bottom-[12%] m-0 px-[6cqw] text-center transition-opacity duration-500 ${captions ? "opacity-100" : "opacity-0"}`} style={{ fontSize: "7.6cqw", lineHeight: 1.12 }}>
            {words.map((w, i) => (
              <span key={w} className={`mx-[0.12em] inline-block font-extrabold tracking-tight uppercase transition-colors duration-200 [text-shadow:0_2px_10px_rgb(0_0_0/0.7)] ${i === word % words.length ? "text-hm-lime" : "text-white"}`}>
                {w}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

export function VideoTransformationDemo() {
  const [ex, setEx] = useState(0);
  const [pos, setPos] = useState(50);
  const [captions, setCaptions] = useState(true);
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const example = EXAMPLES[ex];

  const mode: Mode = pos >= 98 ? "original" : pos <= 2 ? "ai" : "compare";

  const move = useCallback((clientX: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    move(e.clientX);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <section id="reframe" className="scroll-mt-16 bg-black py-20 text-hm-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="grid gap-6 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-8">
            <Eyebrow>Before / after</Eyebrow>
            <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
              Landscape in. <Em className="text-hm-lime">Vertical out.</Em>
            </h2>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-hm-ink/60 min-[1024px]:col-span-4">Drag the handle to compare the original recording with the AI clip. The frame stays on the speaker.</p>
        </div>

        <div className="mx-auto mt-10 max-w-[1100px] min-[1024px]:mt-14">
          <div
            ref={stage}
            onPointerDown={onDown}
            onPointerMove={(e) => dragging && move(e.clientX)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            data-drag={dragging}
            style={{ ["--tv-pos" as string]: `${pos}%` }}
            className="group/tv relative aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-[22px] bg-hm-card ring-1 ring-hm-ink/15 select-none min-[640px]:aspect-video md:rounded-[30px]"
          >
            <div className="absolute inset-0">
              <SyncedPair key={example.id} name={example.name} pos={example.pos} captions={captions} words={example.words} />
            </div>

            <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[11px] text-hm-ink backdrop-blur-sm">Original 16:9</span>
            <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-hm-lime px-3 py-1.5 font-mono text-[11px] font-medium text-hm-bg">AI clip 9:16</span>

            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-hm-lime" style={{ left: `${pos}%`, transition: dragging ? "none" : "left .7s cubic-bezier(.22,1,.36,1)" }}>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare original and AI clip"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                aria-orientation="horizontal"
                onKeyDown={onKey}
                className="pointer-events-auto absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-hm-lime text-hm-bg shadow-[0_8px_30px_rgb(0_0_0/0.5)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-hm-ink"
              >
                <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
                  <path d="m9 7-5 5 5 5M15 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between">
            <div className="inline-flex self-start rounded-full bg-hm-ink/10 p-1" role="group" aria-label="View">
              {(
                [
                  ["original", "Original", 100],
                  ["compare", "Compare", 50],
                  ["ai", "AI clip", 0],
                ] as const
              ).map(([id, label, v]) => (
                <button key={id} type="button" aria-pressed={mode === id} onClick={() => setPos(v)} className={`h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium transition-colors duration-300 ${mode === id ? "bg-hm-ink text-hm-bg" : "text-hm-ink/70 hover:text-hm-ink"}`}>
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Example">
                {EXAMPLES.map((e, i) => (
                  <button key={e.id} type="button" aria-pressed={i === ex} onClick={() => setEx(i)} className={`h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium ring-1 transition-colors duration-300 ${i === ex ? "bg-hm-lime text-hm-bg ring-hm-lime" : "text-hm-ink ring-hm-ink/20 hover:bg-hm-ink/10"}`}>
                    {e.label}
                  </button>
                ))}
              </div>
              <button type="button" role="switch" aria-checked={captions} onClick={() => setCaptions((c) => !c)} className="flex h-10 cursor-pointer items-center gap-2.5 rounded-full px-1 pr-3 text-[14px] text-hm-ink/80">
                <span className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${captions ? "bg-hm-lime" : "bg-hm-ink/25"}`}>
                  <span className={`absolute top-1 left-1 size-4 rounded-full bg-hm-bg transition-transform duration-300 ${captions ? "translate-x-5" : ""}`} />
                </span>
                Captions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
