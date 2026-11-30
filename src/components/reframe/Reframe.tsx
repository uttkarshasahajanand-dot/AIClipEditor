"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Block } from "@/components/ai-broll/BrollBlocks";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const rv = (n: string) => ({ name: n, srcUrl: `/ai-reframe/videos/${n}.mp4`, posterUrl: `/ai-reframe/posters/${n}.jpg` });
export const poster = (n: string) => `/ai-reframe/posters/${n}.jpg`;

/* ---------- Scripted crop paths, gliding crop windows and canvas crops ---------- */

export type Key = { t: number; cx: number; cy: number };

/** Keyframes (t from 0 to 1 across one loop of the clip) joined with an ease, so the window never jumps. */
export function sample(path: Key[], f: number) {
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (f >= a.t && f <= b.t) {
      const u = (f - a.t) / Math.max(1e-6, b.t - a.t);
      const e = u * u * (3 - 2 * u);
      return { cx: a.cx + (b.cx - a.cx) * e, cy: a.cy + (b.cy - a.cy) * e };
    }
  }
  const l = path[path.length - 1];
  return { cx: l.cx, cy: l.cy };
}

/**
 * Runs `tick` every frame while `run` is true, with the clip inside `root`
 * and how far through its loop it is. The caller writes to the DOM or a canvas
 * directly, so nothing re-renders. Nothing is detected: the crop paths passed
 * in by the callers are written by hand for each clip.
 */
export function useFrameLoop(root: RefObject<HTMLElement | null>, run: boolean, tick: (v: HTMLVideoElement, f: number, dt: number) => void) {
  const cb = useRef(tick);
  useEffect(() => {
    cb.current = tick;
  });
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const v = root.current?.querySelector("video");
      if (!v || v.readyState < 2 || !v.videoWidth || !v.duration) return;
      cb.current(v, (v.currentTime % v.duration) / v.duration, dt);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [root, run]);
}

/** A crop of the source clip centred on (cx, cy), `hf` of its height tall and shaped like the target canvas. Returns the crop as fractions of the source. */
export function drawCrop(c: HTMLCanvasElement, v: HTMLVideoElement, cx: number, cy: number, hf: number) {
  const ctx = c.getContext("2d");
  const vw = v.videoWidth;
  const vh = v.videoHeight;
  let ch = hf * vh;
  let cw = (ch * c.width) / c.height;
  if (cw > vw) {
    cw = vw;
    ch = (cw * c.height) / c.width;
  }
  const sx = Math.min(Math.max(cx * vw - cw / 2, 0), vw - cw);
  const sy = Math.min(Math.max(cy * vh - ch / 2, 0), vh - ch);
  ctx?.drawImage(v, sx, sy, cw, ch, 0, 0, c.width, c.height);
  return { x: sx / vw, y: sy / vh, w: cw / vw, h: ch / vh };
}

/** Glides a value toward its target (frame-rate independent), so crop windows ease instead of snapping. */
function glide(cur: number, target: number, dt: number, speed = 5) {
  return cur + (target - cur) * (1 - Math.exp(-speed * dt));
}

const chip = "rounded-full bg-[#1c1c1c] px-3 py-1 text-xs leading-4 font-medium text-white/80";

/* ---------- Hero: before and after ---------- */

const W = 1054;
const H = 650;
const HERO_PATH: Key[] = [
  { t: 0, cx: 0.86, cy: 0.5 },
  { t: 0.35, cx: 0.86, cy: 0.5 },
  { t: 0.55, cx: 0.6, cy: 0.5 },
  { t: 0.75, cx: 0.6, cy: 0.5 },
  { t: 0.92, cx: 0.86, cy: 0.5 },
  { t: 1, cx: 0.86, cy: 0.5 },
];

/**
 * Hero picture, measured on the reference at 1440px: a 530x302 "Before" card
 * (a dark rounded frame around a landscape clip with a yellow crop frame), an
 * "AI Reframe" pill with dashed arrows, and a 310x544 "After" card at the
 * right, the two centred on each other, each with a pill under it. The pair
 * is one 1054px picture that scales with the page (on phones the cards are
 * 177x101 and 103x181). Here the Before clip is a two-person podcast: the After
 * card stacks a fixed crop of the left speaker over a window that glides to
 * whoever the script says is the focus. The window path is scripted; nothing
 * is detected.
 */
export function ReframeHero() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const box = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLCanvasElement>(null);
  const bot = useRef<HTMLCanvasElement>(null);
  const cur = useRef({ cx: HERO_PATH[0].cx, cy: 0.5 });
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useFrameLoop(before, inView && !reduced, (v, f, dt) => {
    const p = sample(HERO_PATH, f);
    cur.current.cx = glide(cur.current.cx, p.cx, dt, 6);
    if (top.current) drawCrop(top.current, v, 0.44, 0.4, 0.62);
    if (bot.current && frame.current) {
      const r = drawCrop(bot.current, v, cur.current.cx, 0.5, 1);
      frame.current.style.left = `${r.x * 100}%`;
      frame.current.style.width = `${r.w * 100}%`;
    }
  });

  return (
    <div ref={ref} className="mx-auto w-full max-w-[1054px]">
      <div ref={box} role="img" aria-label="Before and after: a landscape podcast clip becomes a vertical clip that follows the speaker" className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {/* Before */}
          <div className="absolute top-[122px] left-0 h-[302px] w-[530px] rounded-[20px] border border-white/10 bg-[#0b0b0d] p-2 shadow-[0_20px_60px_rgb(0_0_0/0.5)]">
            <div ref={before} className="relative size-full overflow-hidden rounded-[12px] bg-black">
              <ClipVideo {...rv("ed-pod")} className="size-full" />
              <div ref={frame} className="pointer-events-none absolute inset-y-0 rounded-[3px] border-2 border-[#f5c518] shadow-[0_0_0_999px_rgb(0_0_0/0.45)]" style={{ left: "50%", width: "50%" }} />
            </div>
          </div>
          <span className="absolute top-[444px] left-[238px] rounded-full bg-[#1c1c1c] px-4 py-1.5 text-[14px] leading-5 font-medium text-white">Before</span>

          {/* AI Reframe pill and dashed arrows */}
          <div className="absolute top-[255px] left-[544px] flex h-9 w-[190px] items-center justify-between" aria-hidden="true">
            <span className="h-px w-5 border-t border-dashed border-white/40" />
            <span className="rounded-lg border border-[#a8d63a]/70 bg-[#18181a] px-4 py-2 text-[13px] leading-none font-medium text-white shadow-[0_0_18px_rgb(168_214_58/0.25)]">AI Reframe</span>
            <span className="h-px w-5 border-t border-dashed border-white/40" />
          </div>

          {/* After */}
          <div className="absolute top-0 left-[744px] h-[544px] w-[310px] rounded-[20px] border border-white/10 bg-[#0b0b0d] p-2 shadow-[0_20px_60px_rgb(0_0_0/0.5)]">
            <div className="relative size-full overflow-hidden rounded-[12px] bg-black">
              {reduced ? (
                // eslint-disable-next-line @next/next/no-img-element -- plain file in /public
                <img src={poster("ed-pod")} alt="" className="size-full object-cover object-[85%_50%]" />
              ) : (
                <>
                  <canvas ref={top} width={294} height={190} className="absolute top-0 left-0 block h-[190px] w-full" />
                  <canvas ref={bot} width={294} height={330} className="absolute bottom-0 left-0 block h-[330px] w-full" />
                  <span aria-hidden="true" className="absolute top-[188px] right-0 left-0 h-1 bg-black" />
                </>
              )}
            </div>
          </div>
          <span className="absolute top-[564px] left-[880px] rounded-full bg-[#1c1c1c] px-4 py-1.5 text-[14px] leading-5 font-medium text-white">After</span>
        </div>
      </div>
    </div>
  );
}

export function HeroInput() {
  return (
    <DubInput
      ctaLabel="Resize video now"
      steps={["Reading your link", "Choosing a layout (sample)", "Reframing (sample)"]}
      doneText="Demo only: this preview does not fetch, analyse or reframe your video. The before and after picture below is a scripted demonstration on sample footage."
    />
  );
}

/* ---------- Block 1: reframe any video ---------- */

const STACK_PATH: Key[] = [
  { t: 0, cx: 0.86, cy: 0.5 },
  { t: 0.45, cx: 0.86, cy: 0.5 },
  { t: 0.7, cx: 0.6, cy: 0.5 },
  { t: 1, cx: 0.86, cy: 0.5 },
];

function StackVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const src = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLCanvasElement>(null);
  const bot = useRef<HTMLCanvasElement>(null);
  const cur = useRef({ cx: STACK_PATH[0].cx });
  useFrameLoop(src, inView && !reduced, (v, f, dt) => {
    const p = sample(STACK_PATH, f);
    cur.current.cx = glide(cur.current.cx, p.cx, dt, 6);
    if (top.current) drawCrop(top.current, v, 0.44, 0.38, 0.6);
    if (bot.current) drawCrop(bot.current, v, cur.current.cx, 0.5, 1);
  });
  return (
    <div ref={ref} className="absolute inset-0">
      <div ref={src} className="absolute top-[26%] left-0 aspect-video w-[64%] overflow-hidden rounded-xl border border-white/10 bg-black">
        <ClipVideo {...rv("wall-pod2")} className="size-full" />
      </div>
      <span aria-hidden="true" className="absolute top-[47%] left-[58%] z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-[#2b2b2d] text-white shadow-lg ring-1 ring-white/15">
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 10h12m-4-4 4 4-4 4" />
        </svg>
      </span>
      <div className="absolute top-0 right-0 aspect-[9/14] h-[88%] overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_20px_60px_rgb(0_0_0/0.5)]">
        {reduced ? (
          // eslint-disable-next-line @next/next/no-img-element -- plain file in /public
          <img src={poster("wall-pod2")} alt="" className="size-full object-cover object-[80%_50%]" />
        ) : (
          <>
            <canvas ref={top} width={260} height={150} className="absolute top-0 left-0 block h-[38%] w-full" />
            <canvas ref={bot} width={260} height={240} className="absolute bottom-0 left-0 block h-[62%] w-full" />
          </>
        )}
      </div>
    </div>
  );
}

export function ReframeBlock() {
  return (
    <Block title="Reframe any video content in 5 mins" text="Skip manual editing. Our reframing is designed to detect your video genre and apply a crop tailored to your content for a professional finish. The picture is a scripted demonstration on sample footage.">
      <StackVisual />
    </Block>
  );
}

/* ---------- Block 2: always focus on what matters ---------- */

const SLIDES: { clip: string; path: Key[]; box: number }[] = [
  { clip: "wildlife", box: 0.46, path: [{ t: 0, cx: 0.62, cy: 0.42 }, { t: 0.3, cx: 0.5, cy: 0.46 }, { t: 0.5, cx: 0.38, cy: 0.5 }, { t: 0.9, cx: 0.36, cy: 0.48 }, { t: 1, cx: 0.55, cy: 0.44 }] },
  { clip: "surf", box: 0.3, path: [{ t: 0, cx: 0.23, cy: 0.54 }, { t: 0.5, cx: 0.34, cy: 0.52 }, { t: 1, cx: 0.46, cy: 0.5 }] },
  { clip: "soccer", box: 0.4, path: [{ t: 0, cx: 0.42, cy: 0.55 }, { t: 0.5, cx: 0.52, cy: 0.55 }, { t: 1, cx: 0.7, cy: 0.5 }] },
];

function TrackVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const [i, setI] = useState(0);
  const src = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLCanvasElement>(null);
  const cur = useRef({ cx: SLIDES[0].path[0].cx, cy: SLIDES[0].path[0].cy });
  const slide = SLIDES[i];

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % SLIDES.length), 7000);
    return () => window.clearInterval(t);
  }, [inView, reduced, i]);

  useFrameLoop(src, inView && !reduced, (v, f, dt) => {
    const p = sample(slide.path, f);
    cur.current.cx = glide(cur.current.cx, p.cx, dt, 7);
    cur.current.cy = glide(cur.current.cy, p.cy, dt, 7);
    const hf = slide.box * 1.6;
    if (out.current) drawCrop(out.current, v, cur.current.cx, cur.current.cy, Math.min(1, hf));
    if (box.current) {
      const bw = slide.box * (9 / 16) * 0.9;
      const bh = slide.box;
      box.current.style.left = `${(cur.current.cx - bw / 2) * 100}%`;
      box.current.style.top = `${(cur.current.cy - bh / 2) * 100}%`;
      box.current.style.width = `${bw * 100}%`;
      box.current.style.height = `${bh * 100}%`;
    }
  });

  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute top-[22%] left-0 w-[64%]">
        <div ref={src} key={slide.clip} className="animate-fade-in relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black motion-reduce:animate-none">
          <ClipVideo {...rv(slide.clip)} className="size-full" />
          <div ref={box} aria-hidden="true" className="pointer-events-none absolute rounded-[6px] border-2 border-[#6ee77a]/80 bg-[#6ee77a]/10 shadow-[0_0_14px_rgb(110_231_122/0.35)]" style={{ left: "40%", top: "30%", width: "15%", height: "40%" }} />
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <span className={chip}>16:9</span>
        </div>
      </div>
      <div role="tablist" aria-label="Example clips" className="absolute top-[40%] left-[66%] flex flex-col gap-1.5 max-[420px]:left-[64%]">
        {SLIDES.map((s, k) => (
          <button key={s.clip} type="button" role="tab" aria-selected={k === i} aria-label={`Example ${k + 1}`} onClick={() => setI(k)} className={`size-1.5 cursor-pointer rounded-full transition-colors ${k === i ? "bg-white" : "bg-white/30 hover:bg-white/60"}`} />
        ))}
      </div>
      <div className="absolute top-0 right-0 flex h-full w-[32%] flex-col items-center">
        <div className="aspect-[9/16] w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_20px_60px_rgb(0_0_0/0.5)]" style={{ maxHeight: "86%" }}>
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element -- plain file in /public
            <img src={poster(slide.clip)} alt="" className="size-full object-cover" />
          ) : (
            <canvas ref={out} width={240} height={427} className="block size-full" />
          )}
        </div>
        <span className={`${chip} mt-3`}>9:16</span>
      </div>
    </div>
  );
}

export function TrackBlock() {
  return (
    <Block title="Always focus on what matters most" text="The reframing is designed to track moving speakers and objects and keep the most important elements centered. In this demonstration the box follows a path written by hand for each sample clip: nothing is detected.">
      <TrackVisual />
    </Block>
  );
}
