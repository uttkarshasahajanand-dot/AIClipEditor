"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon } from "@/components/studio/ui";
import { PLATFORMS as HOME_PLATFORMS } from "@/data/home";
import type { AspectKey } from "@/lib/captions";
import type { Clip } from "@/lib/studio/types";
import { Note, Reveal } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Share of a 16:9 frame that a 9:16 crop covers. */
const CROP = (9 / 16) / (16 / 9);

const view = (base: Clip, aspect: AspectKey, focusX: number): Clip => ({ ...base, aspect, focusX, layout: "fill", captionsOn: false });

/** Hero visual: the landscape source with its crop window, and the vertical result beside it. */
export function ReframeHero() {
  const clips = useSampleClips();
  const base = clips[5];
  const [auto, setAuto] = useState(true);
  const [x, setX] = useState(0.5);
  useEffect(() => {
    if (!auto) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setX(0.5 + 0.34 * Math.sin((performance.now() - t0) / 1700)), 90);
    return () => window.clearInterval(id);
  }, [auto]);
  const left = x * (1 - CROP) * 100;
  return (
    <div className={`${CARD} p-3 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] md:p-5`}>
      <div className="grid items-center gap-4 min-[800px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,230px)] md:gap-6">
        <div>
          <p className="m-0 mb-2 font-mono text-[11px] text-lp-muted">Source / 16:9</p>
          <div className="relative overflow-hidden rounded-xl ring-1 ring-lp-line">
            <ClipPlayer clip={view(base, "16:9", 0.5)} autoPlay controls={false} rounded="rounded-none" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 rounded-md border-2 border-lp-blue shadow-[0_0_0_999px_rgb(0_0_0/0.55)] transition-[left] duration-100 ease-linear" style={{ left: `${left}%`, width: `${CROP * 100}%` }}>
              <span className="absolute top-2 left-2 rounded bg-lp-blue px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold text-lp-bg">9:16</span>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="hidden text-lp-muted min-[800px]:block"><Icon name="chevR" className="size-7" /></div>
        <div>
          <p className="m-0 mb-2 font-mono text-[11px] text-lp-muted">Result / 9:16</p>
          <div className="mx-auto w-[min(60vw,230px)]"><ClipPlayer clip={view(base, "9:16", x)} autoPlay controls={false} /></div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-lp-bg px-4 py-3 ring-1 ring-lp-line">
        <button type="button" role="switch" aria-checked={auto} onClick={() => setAuto((v) => !v)} className="flex cursor-pointer items-center gap-3 rounded-md text-[14px] text-lp-text2 outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2">
          <span className={`relative h-7 w-12 flex-none rounded-full transition-colors ${auto ? "bg-lp-blue" : "bg-lp-ink/20"}`}><span className={`absolute top-1 left-1 size-5 rounded-full transition-transform ${auto ? "translate-x-5 bg-lp-bg" : "bg-lp-ink"}`} /></span>
          Follow the speaker (simulated)
        </button>
        <label className="flex min-w-[200px] flex-1 items-center gap-3 text-[13px] text-lp-muted min-[560px]:max-w-[320px]">Manual<input aria-label="Subject position" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => { setAuto(false); setX(Number(e.target.value)); }} className="h-2 flex-1 cursor-pointer accent-[#D6C3A0]" /></label>
      </div>
    </div>
  );
}

/** 16:9, 9:16 and 1:1 side by side from the same moment. */
export function Triptych() {
  const clips = useSampleClips();
  const base = clips[5];
  const items: { a: AspectKey; w: string; note: string }[] = [
    { a: "16:9", w: "min(100%, 440px)", note: "Landscape: the original frame for YouTube and the web." },
    { a: "9:16", w: "min(100%, 200px)", note: "Portrait: full-screen for Reels, TikTok and Shorts." },
    { a: "1:1", w: "min(100%, 260px)", note: "Square: sits well in feeds on LinkedIn and Facebook." },
  ];
  return (
    <div className="grid items-end gap-6 min-[900px]:grid-cols-[auto_auto_auto] min-[900px]:justify-center md:gap-10">
      {items.map((it, i) => (
        <Reveal key={it.a} delay={i * 90}>
          <figure className="m-0 mx-auto" style={{ width: it.w }}>
            <div className={`${CARD} overflow-hidden p-1.5`}><ClipPlayer clip={view(base, it.a, 0.5)} autoPlay controls={false} /></div>
            <figcaption className="mt-3 text-center"><span className="font-mono text-[13px] text-lp-ink">{it.a}</span><span className="mx-auto mt-1 block max-w-[16rem] text-[13px] leading-snug text-lp-muted">{it.note}</span></figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/** Drag the crop window on the source and watch three shapes follow. */
export function PositionLab() {
  const clips = useSampleClips();
  const base = clips[5];
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0.3);
  const move = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    const center = (e.clientX - r.left) / r.width;
    setX(clamp((center - CROP / 2) / (1 - CROP)));
  };
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 0.03 : e.key === "ArrowLeft" ? -0.03 : 0;
    if (d) { e.preventDefault(); setX((v) => clamp(v + d)); }
  };
  return (
    <div className="grid items-start gap-6 min-[1024px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className={`${CARD} p-3 md:p-4`}>
        <div ref={box} className="relative overflow-hidden rounded-xl ring-1 ring-lp-line">
          <ClipPlayer clip={view(base, "16:9", 0.5)} autoPlay controls={false} rounded="rounded-none" />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Crop position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(x * 100)}
            onPointerDown={(e) => { move(e); try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer is gone; the click already positioned the crop */ } }}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e)}
            onKeyDown={key}
            className="absolute inset-0 cursor-grab touch-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-inset"
          >
            <div aria-hidden="true" className="absolute inset-y-0 rounded-md border-2 border-lp-blue shadow-[0_0_0_999px_rgb(0_0_0/0.55)]" style={{ left: `${x * (1 - CROP) * 100}%`, width: `${CROP * 100}%` }}>
              <span className="absolute top-2 left-1/2 -translate-x-1/2 rounded bg-lp-blue px-2 py-0.5 font-mono text-[10px] font-semibold text-lp-bg">Drag me</span>
            </div>
          </div>
        </div>
        <Note className="mt-3">Drag the frame, or focus it and use the arrow keys.</Note>
      </div>
      <div className="grid grid-cols-3 items-end gap-3 min-[1024px]:grid-cols-1 min-[1024px]:justify-items-center">
        {([["9:16", "min(100%, 170px)"], ["1:1", "min(100%, 210px)"], ["4:5", "min(100%, 190px)"]] as [AspectKey, string][]).map(([a, w]) => (
          <figure key={a} className="m-0 w-full" style={{ maxWidth: w }}>
            <div className={`${CARD} overflow-hidden p-1`}><ClipPlayer clip={view(base, a, x)} autoPlay controls={false} /></div>
            <figcaption className="mt-1.5 text-center font-mono text-[11px] text-lp-muted">{a}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Three small diagrams for how the framing works. */
export function FramingSteps() {
  const items = [
    { t: "Locate the subject", d: "Find where the speaker sits in each stretch of the video.", fig: (<div className="relative h-full"><span className="absolute top-[22%] left-[30%] h-[56%] w-[22%] rounded-md border border-dashed border-lp-sky" /><span className="absolute top-[28%] left-[37%] size-3 rounded-full bg-lp-ink/80" /></div>) },
    { t: "Place the crop", d: "Put the vertical window over the subject, keeping a little room around them.", fig: (<div className="relative h-full"><span className="absolute inset-y-0 left-[26%] w-[32%] rounded-sm border-2 border-lp-blue bg-lp-blue/10" /><span className="absolute top-[28%] left-[37%] size-3 rounded-full bg-lp-ink/80" /></div>) },
    { t: "Follow as they move", d: "Slide the window smoothly when the speaker moves, instead of jumping between positions.", fig: (<svg viewBox="0 0 100 40" className="size-full" fill="none" aria-hidden="true"><path d="M6 28 C 28 28, 30 10, 50 12 S 78 30, 94 14" stroke="#D6C3A0" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" /><circle cx="94" cy="14" r="3.5" fill="#D6C3A0" /></svg>) },
  ];
  return (
    <div className="grid gap-3 min-[768px]:grid-cols-3">
      {items.map((s, i) => (
        <Reveal key={s.t} delay={i * 80}>
          <div className={`${CARD} h-full p-6`}>
            <div className="h-24 overflow-hidden rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">{s.fig}</div>
            <p className="m-0 mt-5 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky">STEP {i + 1}</p>
            <h3 className="m-0 mt-1.5 text-[17px] font-semibold tracking-tight">{s.t}</h3>
            <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{s.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** A table of platforms and the shape each one prefers. */
export function FormatTable() {
  return (
    <div className={`${CARD} divide-y divide-lp-line overflow-hidden`}>
      {HOME_PLATFORMS.map((p) => (
        <div key={p.id} className="grid items-center gap-3 px-5 py-4 min-[700px]:grid-cols-[220px_150px_1fr] min-[700px]:px-7">
          <span className="flex items-center gap-3 text-[15px] font-medium"><PlatformIcon id={p.id} className="size-5 text-lp-text2" />{p.name}</span>
          <span className="flex items-center gap-3 font-mono text-[12.5px] text-lp-text2"><span aria-hidden="true" className="block rounded-[3px] border border-lp-sky bg-lp-ink/5" style={{ width: 22, height: Math.round((22 * p.h) / p.w), maxHeight: 34 }} />{p.ratio}</span>
          <span className="text-[14px] leading-snug text-lp-muted">{p.note}</span>
        </div>
      ))}
    </div>
  );
}
