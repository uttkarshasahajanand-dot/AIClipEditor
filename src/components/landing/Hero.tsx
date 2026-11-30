"use client";

import { useMemo, useRef, useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Cta, GhostLink, Glow, useStartHref } from "./shared";
import { useLoop, usePointer } from "./hooks";

export const CROP_W = (9 / 16 / (16 / 9)) * 100;

export const CLIPS = [
  { pos: "6%", seek: 0.08, at: 0.1, score: 94, cap: ["Nobody", "told", "me", "this"], plat: "tiktok", title: "The hook" },
  { pos: "94%", seek: 0.36, at: 0.32, score: 91, cap: ["That", "changed", "everything"], plat: "instagram", title: "The pivot" },
  { pos: "50%", seek: 0.62, at: 0.55, score: 88, cap: ["Here", "is", "the", "rule"], plat: "youtube", title: "The rule" },
  { pos: "26%", seek: 0.84, at: 0.78, score: 86, cap: ["Do", "this", "instead"], plat: "facebook", title: "The fix" },
];

function Clip({ i, active, onPick, className = "", style }: { i: number; active: boolean; onPick: (i: number) => void; className?: string; style?: React.CSSProperties }) {
  const c = CLIPS[i];
  return (
    <button
      type="button"
      onMouseEnter={() => onPick(i)}
      onFocus={() => onPick(i)}
      onClick={() => onPick(i)}
      aria-pressed={active}
      aria-label={`Clip ${i + 1}: ${c.title}, score ${c.score}`}
      className={`group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[18px] bg-black text-left ring-1 transition-[box-shadow,transform] duration-500 ${active ? "scale-[1.04] shadow-[0_30px_70px_-20px_rgb(0_0_0/0.5)] ring-2 ring-lp-blue" : "ring-lp-ink/15 hover:ring-lp-ink/40"} ${className}`}
      style={{ containerType: "inline-size", ...style }}
    >
      <HVideo name="auto-edit" pos={c.pos} seek={{ fraction: c.seek, token: 1 }} className="absolute inset-0" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      <span className="absolute top-[3cqw] left-[3cqw] rounded-md bg-black/60 px-[2.5cqw] py-[1.4cqw] font-mono text-[6.5cqw] leading-none text-lp-sky backdrop-blur-sm">{c.score}</span>
      <span className="absolute top-[3cqw] right-[3cqw] grid size-[13cqw] place-items-center rounded-full bg-black/60 text-lp-ink backdrop-blur-sm"><PlatformIcon id={c.plat} className="size-[6.5cqw]" /></span>
      <span aria-hidden="true" className="absolute inset-x-[4cqw] bottom-[9cqw] text-center text-[8cqw] leading-[1.1] font-extrabold tracking-tight text-white uppercase">
        {c.cap.map((w, k) => <span key={k} className={`mx-[0.6cqw] inline-block transition-colors duration-200 ${active && k === 1 ? "text-lp-sky" : ""}`}>{w}</span>)}
      </span>
    </button>
  );
}

function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const ptr = usePointer(ref);
  const reduced = useReducedMotion();
  const loop = useLoop(ref, 2800, CLIPS.length);
  const [manual, setManual] = useState<number | null>(null);
  const active = manual ?? loop;
  const bars = useMemo(() => Array.from({ length: 80 }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 0.5) * 36 + Math.sin(i * 1.6) * 20))), []);
  const cropLeft = (parseFloat(CLIPS[active].pos) / 100) * (100 - CROP_W);
  const px = (d: number) => ({ transform: `translate3d(${ptr.x * d}px, ${ptr.y * d * 0.7}px, 0)`, transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)" });

  const source = (
    <div className="relative">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-lp-ink/15 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9)]">
        <HVideo name="auto-edit" className="absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-y-0 rounded-md border-2 border-lp-blue shadow-[0_0_0_999px_rgb(0_0_0/0.45)] transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: `${cropLeft}%`, width: `${CROP_W}%` }}>
          <span className="absolute top-2 left-2 rounded bg-lp-blue px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold text-lp-bg">9:16 / clip {active + 1}</span>
        </div>
        {!reduced && <div aria-hidden="true" className="lp-scan pointer-events-none absolute inset-y-0 left-0 w-[16%] bg-gradient-to-r from-transparent via-lp-blue2/25 to-transparent" />}
        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10.5px] tracking-wide text-lp-ink backdrop-blur-sm">interview-full.mp4 / 42:18</span>
        <span className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10.5px] tracking-wide text-lp-sky backdrop-blur-sm"><span className="lp-pulse size-1.5 rounded-full bg-lp-blue2" />Scanning</span>
      </div>
      <div className="relative mt-3 h-16 rounded-2xl bg-lp-ink/[0.05] px-3 pt-6 pb-2 ring-1 ring-lp-ink/10">
        <div className="relative h-full">
          <div className="absolute inset-0 flex items-center gap-[2px]" aria-hidden="true">{bars.map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>
          {CLIPS.map((c, i) => (
            <button key={i} type="button" aria-label={`Show clip ${i + 1}`} onClick={() => setManual(i)} className={`absolute inset-y-0 w-[11%] -translate-x-1/2 cursor-pointer rounded-md transition-[background-color,box-shadow] duration-500 ${i === active ? "bg-lp-blue/45 shadow-[inset_0_0_0_1.5px_var(--lp-blue)]" : "bg-lp-blue/15 hover:bg-lp-blue/30"}`} style={{ left: `${(c.at + 0.05) * 100}%` }}>
              <span className={`absolute -top-5 left-1/2 -translate-x-1/2 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] leading-none ${i === active ? "bg-lp-blue text-lp-bg" : "bg-lp-ink/15"}`}>{c.score}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative mx-auto mt-14 w-full max-w-[1240px] md:mt-20">
      {/* desktop: clips float around the source */}
      <div className="relative hidden h-[640px] min-[1024px]:block">
        <div className="absolute top-[10%] left-1/2 w-[52%] -translate-x-1/2" style={px(-6)}>{source}</div>
        {[
          { i: 0, cls: "left-[2%] top-[4%] w-[17%] [--r:-6deg]", d: 24, delay: "0s" },
          { i: 1, cls: "left-[9%] bottom-[-2%] w-[15%] [--r:4deg]", d: 38, delay: "1.2s" },
          { i: 2, cls: "right-[9%] top-[-1%] w-[15.5%] [--r:5deg]", d: 30, delay: "0.6s" },
          { i: 3, cls: "right-[1%] bottom-[2%] w-[17%] [--r:-4deg]", d: 44, delay: "1.8s" },
        ].map((s) => (
          <div key={s.i} className={`absolute ${s.cls}`} style={px(s.d)}>
            <div className="lp-float" style={{ animationDelay: s.delay, animationPlayState: active === s.i ? "paused" : "running" }}>
              <Clip i={s.i} active={active === s.i} onPick={setManual} />
            </div>
          </div>
        ))}
      </div>
      {/* mobile and tablet: source with a row of clips below */}
      <div className="min-[1024px]:hidden">
        {source}
        <div className="mt-4 grid grid-cols-4 gap-2 min-[560px]:gap-3">
          {CLIPS.map((_, i) => <Clip key={i} i={i} active={active === i} onPick={setManual} />)}
        </div>
      </div>
      <p className="m-0 mt-6 text-center font-mono text-[11px] text-lp-ink/55">Illustration on licensed sample footage. The studio demo below runs the real interface.</p>
    </div>
  );
}

export function Hero() {
  const start = useStartHref();
  const reduced = useReducedMotion();
  const go = (e: React.MouseEvent) => {
    const el = document.getElementById("transform");
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  return (
    <section id="get-started" className="relative isolate overflow-hidden bg-lp-bg pt-32 pb-20 text-lp-ink md:pt-40 md:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="lp-pulse absolute -top-40 -left-32 size-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.08),transparent)]" />
        <div className="absolute -top-24 -right-40 size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.04),transparent)]" />
        <div className="lp-grain absolute inset-0 [mask-image:radial-gradient(80%_60%_at_50%_0%,#000,transparent)]" />
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <p className="lp-rise m-0 mb-6 inline-flex items-center gap-2.5 rounded-full bg-lp-ink/[0.06] py-2 pr-4 pl-3 font-mono text-[11.5px] tracking-[0.14em] text-lp-ink/70 uppercase ring-1 ring-lp-ink/10">
          <span className="lp-pulse size-2 rounded-full bg-lp-blue" />Long video to short clips
        </p>
        <h1 className="m-0 font-lp text-[clamp(3rem,10.4vw,9rem)] leading-[0.88] font-semibold tracking-[-0.06em]">
          <span className="lp-rise block">One long video.</span>
          <span className="lp-rise block" style={{ animationDelay: "120ms" }}><Glow>A feed of clips.</Glow></span>
        </h1>
        <div className="lp-rise mt-10 grid gap-8 min-[1024px]:grid-cols-[minmax(0,1fr)_auto] min-[1024px]:items-end" style={{ animationDelay: "260ms" }}>
          <div className="max-w-[40rem]">
            <p className="m-0 text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.5] text-lp-ink/65">Upload a podcast, interview or stream. ClipForge finds the moments worth watching, cuts them into captioned vertical clips and lines them up for every platform.</p>
            <div className="mt-8 flex flex-col gap-3 min-[520px]:flex-row min-[520px]:items-center">
              <Cta href={start} size="lg">Start creating</Cta>
              <GhostLink href="#transform" onClick={go} className="h-14">See one video become clips</GhostLink>
            </div>
          </div>
          <div className="flex flex-col gap-3 min-[1024px]:items-end">
            <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-ink/55 uppercase">Prepares clips for</p>
            <div className="flex items-center gap-5 text-lp-ink/70">
              {["youtube", "instagram", "tiktok", "facebook", "linkedin"].map((p) => <PlatformIcon key={p} id={p} className="size-5" />)}
            </div>
            <p className="m-0 font-mono text-[11px] text-lp-ink/55">9:16 / 1:1 / 4:5 / 16:9</p>
          </div>
        </div>
        <Stage />
      </div>
    </section>
  );
}
