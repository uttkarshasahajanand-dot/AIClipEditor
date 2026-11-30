"use client";

import { useEffect, useRef, useState } from "react";
import { Block } from "@/components/ai-broll/BrollBlocks";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { rv } from "./Reframe";

/* ---------- The genre row ---------- */

const GENRES: { label: string; clip: string; square?: boolean }[] = [
  { label: "Interview", clip: "ed-interview" },
  { label: "Podcasts", clip: "podcast" },
  { label: "Gaming", clip: "gaming" },
  { label: "Speech", clip: "wall-lecturer" },
  { label: "Webinar", clip: "wall-webinar", square: true },
  { label: "TV show", clip: "talk-show" },
  { label: "Sports", clip: "basketball" },
  { label: "Ads", clip: "laughing" },
  { label: "Education", clip: "wall-teacher" },
  { label: "Vlog", clip: "studio-vlog" },
];

/**
 * "The only AI reframe tool built for everyone, all video types and social
 * platforms": ten clips in a row that drifts right at about 61px/s, as measured
 * on the reference: 200x357 verticals and one 354x354 square (Webinar), each
 * under a 14px genre pill, 40px apart. Every clip is a different real stock
 * clip; the reference names real creators, these are labelled as samples.
 */
export function GenreSection() {
  return (
    <section aria-labelledby="genre-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-6 min-[768px]:gap-14">
        <h2 id="genre-title" className="m-0 max-w-[920px] text-center text-2xl leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
          The only AI reframe tool built for everyone, all video types and social platforms
        </h2>
      </div>
      <div className="mt-10 overflow-hidden min-[768px]:mt-14" role="group" aria-label="Sample clips by genre">
        <div className="rf-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="m-0 flex shrink-0 list-none p-0">
              {GENRES.map((g) => (
                <li key={g.label} className={`flex-none pr-10 ${g.square ? "w-[394px]" : "w-[240px]"}`}>
                  <div className="flex flex-col items-center gap-4">
                    <span className="rounded-full bg-[#1c1c1c] px-4 py-1.5 text-sm leading-5 font-medium text-white">{g.label}</span>
                    <div className={`relative overflow-hidden rounded-xl bg-[#18181b] ${g.square ? "h-[354px] w-[354px]" : "h-[357px] w-[200px]"}`}>
                      <ClipVideo {...rv(g.clip)} className="size-full" />
                      <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-1 text-[11px] leading-none font-medium text-white backdrop-blur-sm">Sample clip</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Dynamic layouts: grey wireframes that rearrange ---------- */

type R = { x: number; y: number; w: number; h: number };
const SCENES: { name: string; r: R[] }[] = [
  { name: "Speaker focus", r: [{ x: 4, y: 10, w: 18, h: 58 }, { x: 32, y: 0, w: 46, h: 74 }, { x: 84, y: 0, w: 14, h: 32 }, { x: 84, y: 36, w: 14, h: 32 }, { x: 84, y: 72, w: 14, h: 28 }] },
  { name: "Split screen", r: [{ x: 6, y: 36, w: 16, h: 28 }, { x: 30, y: 4, w: 50, h: 40 }, { x: 30, y: 50, w: 50, h: 40 }, { x: 86, y: 0, w: 12, h: 24 }, { x: 86, y: 30, w: 12, h: 24 }] },
  { name: "Screen share", r: [{ x: 4, y: 4, w: 56, h: 62 }, { x: 66, y: 4, w: 30, h: 30 }, { x: 66, y: 38, w: 30, h: 28 }, { x: 4, y: 72, w: 28, h: 26 }, { x: 36, y: 72, w: 28, h: 26 }] },
];

function LayoutVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % SCENES.length), 3000);
    return () => window.clearInterval(t);
  }, [inView, reduced, i]);
  const scene = SCENES[i];
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute inset-x-0 top-0 h-[86%]">
        {scene.r.map((r, k) => (
          <span
            key={k}
            aria-hidden="true"
            className={`absolute rounded-lg transition-[left,top,width,height] duration-700 ease-in-out motion-reduce:transition-none ${k === 4 ? "border border-dashed border-white/40 bg-[#2a2a2c]/70" : "bg-[#2a2a2c]"}`}
            style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3">
        <span className="rounded-full bg-[#1c1c1c] px-3 py-1 text-xs leading-4 font-medium text-white/80" aria-live="polite">
          {scene.name}
        </span>
        <div role="tablist" aria-label="Layouts" className="flex gap-1.5">
          {SCENES.map((s, k) => (
            <button key={s.name} type="button" role="tab" aria-selected={k === i} aria-label={s.name} onClick={() => setI(k)} className={`size-1.5 cursor-pointer rounded-full transition-colors ${k === i ? "bg-white" : "bg-white/30 hover:bg-white/60"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function LayoutsBlock() {
  return (
    <Block title="Dynamic layouts that fit any platform" text="The layouts are designed to switch to fit your video and platform, making it look more professional and dynamic. The boxes here rearrange on a timer to show the idea; no layout is chosen for you in this preview.">
      <LayoutVisual />
    </Block>
  );
}

/* ---------- Manual reframe: a crop frame you can drag and resize ---------- */

const RATIOS = { "9:16": 444, "1:1": 250, "16:9": 141 } as const;
type Ratio = keyof typeof RATIOS;
type Box = { x: number; y: number; w: number; h: number };
const START: Box = { x: 0.1, y: 0.12, w: 0.74, h: 0.74 };
const MIN = 0.22;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

type Drag = { mode: "move" | "nw" | "ne" | "sw" | "se"; sx: number; sy: number; start: Box };

function ManualVisual() {
  const panel = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<Ratio>("9:16");
  const [box, setBox] = useState<Box>(START);
  const [show, setShow] = useState(true);
  const [drag, setDrag] = useState<Drag | null>(null);

  const s = 1 / Math.max(box.w, box.h);
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;

  const begin = (mode: Drag["mode"]) => (e: React.PointerEvent) => {
    e.stopPropagation();
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* synthetic pointer */
    }
    setDrag({ mode, sx: e.clientX, sy: e.clientY, start: box });
  };
  const move = (e: React.PointerEvent) => {
    if (!drag || !panel.current) return;
    const r = panel.current.getBoundingClientRect();
    const dx = (e.clientX - drag.sx) / r.width;
    const dy = (e.clientY - drag.sy) / r.height;
    const b = drag.start;
    if (drag.mode === "move") {
      setBox({ ...b, x: clamp(b.x + dx, 0, 1 - b.w), y: clamp(b.y + dy, 0, 1 - b.h) });
      return;
    }
    let { x, y, w, h } = b;
    if (drag.mode.includes("e")) w = clamp(b.w + dx, MIN, 1 - b.x);
    if (drag.mode.includes("s")) h = clamp(b.h + dy, MIN, 1 - b.y);
    if (drag.mode.includes("w")) {
      const nx = clamp(b.x + dx, 0, b.x + b.w - MIN);
      w = b.w + (b.x - nx);
      x = nx;
    }
    if (drag.mode.includes("n")) {
      const ny = clamp(b.y + dy, 0, b.y + b.h - MIN);
      h = b.h + (b.y - ny);
      y = ny;
    }
    setBox({ x, y, w, h });
  };
  const handle = (m: "nw" | "ne" | "sw" | "se", pos: string, cur: string) => (
    <span key={m} onPointerDown={begin(m)} role="presentation" className={`absolute size-3.5 ${pos} ${cur} touch-none rounded-full border-2 border-[#2b6dff] bg-white`} />
  );

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
      <div className="relative w-[250px] transition-[height] duration-500 ease-in-out motion-reduce:transition-none" style={{ height: RATIOS[ratio] }}>
        <div className="flex size-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_20px_60px_rgb(0_0_0/0.55)]">
          <div className="relative min-h-0 flex-[46]">
            <ClipVideo {...rv("ap-talk")} className="size-full" />
          </div>
          <div className="h-px flex-none bg-black" />
          <div ref={panel} className="relative min-h-0 flex-[54] overflow-hidden bg-[#111]">
            <div className={`absolute inset-0 origin-top-left ${drag ? "" : "transition-transform duration-200 ease-out"} motion-reduce:transition-none`} style={{ transform: `translate(${-(cx * s - 0.5) * 100}%, ${-(cy * s - 0.5) * 100}%) scale(${s})` }}>
              <ClipVideo {...rv("ap-desk")} className="size-full" />
            </div>
          </div>
        </div>
        {/* The crop frame sits over the lower panel; its handles may reach past the card edge. */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0" style={{ top: "47%" }}>
          {show && (
            <div
              onPointerMove={move}
              onPointerUp={() => setDrag(null)}
              onPointerCancel={() => setDrag(null)}
              onPointerDown={begin("move")}
              role="group"
              aria-label="Crop frame: drag to move, drag a corner to resize"
              className="pointer-events-auto absolute cursor-move touch-none border-[1.5px] border-white"
              style={{ left: `${box.x * 100}%`, top: `${box.y * 100}%`, width: `${box.w * 100}%`, height: `${box.h * 100}%` }}
            >
              {handle("nw", "-top-[7px] -left-[7px]", "cursor-nwse-resize")}
              {handle("ne", "-top-[7px] -right-[7px]", "cursor-nesw-resize")}
              {handle("sw", "-bottom-[7px] -left-[7px]", "cursor-nesw-resize")}
              {handle("se", "-right-[7px] -bottom-[7px]", "cursor-nwse-resize")}
            </div>
          )}
        </div>
        <button type="button" aria-pressed={show} onClick={() => setShow((v) => !v)} className="absolute top-[47%] right-2 z-10 mt-2 flex h-6 cursor-pointer items-center gap-1 rounded-md bg-black/70 px-2 text-[11px] leading-4 font-medium text-white backdrop-blur-sm hover:bg-black/90">
          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 1.500v9a1 1 0 0 0 1 1h9M1.500 4h9a1 1 0 0 1 1 1v9" />
          </svg>
          Crop
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div role="group" aria-label="Aspect ratio" className="flex gap-1.5">
          {(Object.keys(RATIOS) as Ratio[]).map((r) => (
            <button key={r} type="button" aria-pressed={ratio === r} onClick={() => setRatio(r)} className={`h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${ratio === r ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
              {r}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => { setBox(START); setShow(true); }} className="h-8 cursor-pointer rounded-lg px-3 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          Reset
        </button>
      </div>
    </div>
  );
}

export function ManualBlock() {
  return (
    <Block title="Customize your video with powerful manual reframe" text="Take full control of your video. Easily customize frames, switch layouts, and create videos just the way you want. Drag the frame over the lower clip, or pull a corner to resize it: the clip follows. A demonstration on sample footage.">
      <ManualVisual />
    </Block>
  );
}
