"use client";

import { useContext, useEffect, useRef } from "react";
import { ClipVideo, PlaybackGate } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

const RATIOS = [
  { label: "9:16", r: 9 / 16 },
  { label: "1:1", r: 1 },
  { label: "16:9", r: 16 / 9 },
];
const HOLD = 2600;

type Props = {
  src: string;
  poster: string;
  /** Size of the area the output shape fits into, in px of the 1000x600 slide canvas. */
  out?: { w: number; h: number };
  className?: string;
};

/**
 * Reframe demo on real footage. The left panel is the original landscape clip
 * with a crop frame that glides between 9:16, 1:1 and 16:9 and drifts across the
 * picture to follow the subject; the right panel is the live crop of that same
 * clip, drawn from the playing video, so it never freezes while the shape
 * changes. The crop path is scripted for the demo; nothing tracks the subject.
 * The frame and the canvas are updated straight from an animation loop (no
 * React renders), which runs only while the stage is visible and its slide is
 * the active one.
 */
export function ReframeStage({ src, poster, out = { w: 300, h: 420 }, className = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [inViewRef, inView] = useInView<HTMLDivElement>(0.2);
  const gate = useContext(PlaybackGate);
  const reduced = useReducedMotion();
  const run = inView && gate && !reduced;

  useEffect(() => {
    if (!run) return;
    const el = root.current;
    const fr = frame.current;
    const lab = tag.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !fr || !lab || !cv || !ctx) return;
    let cur = RATIOS[0].r;
    let raf = 0;
    let shown = "";
    const t0 = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const v = el.querySelector("video");
      if (!v || v.readyState < 2 || !v.videoWidth) return;
      const t = now - t0;
      const target = RATIOS[Math.floor(t / HOLD) % RATIOS.length];
      cur += (target.r - cur) * 0.09;
      if (target.label !== shown) {
        shown = target.label;
        lab.textContent = target.label;
      }
      const vw = v.videoWidth;
      const vh = v.videoHeight;
      const cropW = Math.min(vw, vh * cur);
      const cx = (0.4 + 0.15 * Math.sin(t / 3400)) * vw;
      const sx = Math.min(Math.max(cx - cropW / 2, 0), vw - cropW);
      fr.style.left = `${(sx / vw) * 100}%`;
      fr.style.width = `${(cropW / vw) * 100}%`;

      /* Fit the output shape inside its box and draw the crop into it. */
      const fit = cur <= out.w / out.h ? { w: out.h * cur, h: out.h } : { w: out.w, h: out.w / cur };
      const pw = Math.round(fit.w * 1.4);
      const ph = Math.round(fit.h * 1.4);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      cv.style.width = `${fit.w}px`;
      cv.style.height = `${fit.h}px`;
      ctx.drawImage(v, sx, 0, cropW, vh, 0, 0, pw, ph);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, out.w, out.h]);

  return (
    <div ref={inViewRef} className={`absolute inset-0 ${className}`}>
      <div ref={root} className="absolute inset-0">
        <div className="absolute overflow-hidden rounded-[14px] bg-black ring-1 ring-white/10" style={{ left: 60, top: 150, width: 520, height: 293 }}>
          <ClipVideo name="reframe-stage" srcUrl={src} posterUrl={poster} className="size-full" />
          <div ref={frame} aria-hidden="true" className="absolute inset-y-0 left-[30%] w-[32%] rounded-[8px] border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.55)]">
            <span ref={tag} className="absolute top-2 left-2 rounded bg-white px-1.5 py-0.5 text-[12px] leading-none font-semibold text-black">
              9:16
            </span>
          </div>
        </div>
        <span className="absolute rounded-full bg-black/55 px-3 py-1 text-[14px] font-medium text-white" style={{ left: 252, top: 458 }}>
          Original
        </span>
        <div className="absolute flex items-center justify-center" style={{ left: 640, top: 90, width: out.w, height: out.h }}>
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element -- plain file in /public
            <img src={poster} alt="" className="h-full w-[236px] rounded-[10px] object-cover" />
          ) : (
            <canvas ref={canvas} aria-hidden="true" className="rounded-[10px] bg-black ring-1 ring-white/10" width={1} height={1} />
          )}
        </div>
        <span className="absolute rounded-full bg-black/55 px-3 py-1 text-[14px] font-medium text-white" style={{ left: 740, top: 528 }}>
          Reframed
        </span>
      </div>
    </div>
  );
}
