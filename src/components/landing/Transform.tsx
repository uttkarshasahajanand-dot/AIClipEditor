"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CLIPS, CROP_W } from "./Hero";
import { Eyebrow, Glow, H2 } from "./shared";
import { ease, seg, useScrollProgress } from "./hooks";

const PHASES = ["Scan", "Cut", "Caption", "Format"];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function useCompact() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(max-width: 1023px)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(max-width: 1023px)").matches,
    () => false,
  );
}

/** Plays 0 to 1, holds on the finished picture, then loops while `on` is true. */
function useAutoProgress(on: boolean, ms: number): [number, (v: number) => void] {
  const [p, setP] = useState(0);
  const cur = useRef(0);
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let from = cur.current;
    let t0 = performance.now();
    const tick = (t: number) => {
      const el = t - t0;
      let v = from + el / ms;
      if (v >= 1) {
        v = 1;
        if (el >= (1 - from) * ms + 1800) {
          from = 0;
          t0 = t;
          v = 0;
        }
      }
      if (Math.abs(v - cur.current) > 0.003 || v === 0 || v === 1) {
        cur.current = v;
        setP(v);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, ms]);
  const set = (v: number) => {
    cur.current = v;
    setP(v);
  };
  return [p, set];
}

function Stage({ p, compact }: { p: number; compact: boolean }) {
  const bars = useMemo(() => Array.from({ length: 90 }, (_, i) => Math.round(16 + Math.abs(Math.sin(i * 0.45) * 38 + Math.sin(i * 1.5) * 20))), []);
  const move = ease(seg(p, 0.26, 0.52));
  const scan = seg(p, 0.02, 0.3);
  const caps = seg(p, 0.52, 0.7);
  const fmt = seg(p, 0.72, 0.92);

  // source geometry in % of the stage
  const s = compact ? { l: 0, t: 3, w: 100 } : { l: lerp(15, 2, move), t: lerp(8, 27, move), w: lerp(70, 41, move) };
  const cardW = compact ? 23 : 12;

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] bg-lp-card/60 ring-1 ring-lp-ink/10" style={{ aspectRatio: compact ? "4 / 5" : "16 / 9" }}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_10%,rgb(255_255_255/0.06),transparent)]" />

      {/* the original */}
      <div className="absolute" style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%` }}>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-ink/15 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] md:rounded-2xl">
          <HVideo name="auto-edit" className="absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-y-0 w-[3px] bg-lp-blue2 shadow-[0_0_24px_6px_rgb(0_0_0/0.5)]" style={{ left: `${scan * 100}%`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 bg-lp-blue2/10" style={{ width: `${scan * 100}%`, opacity: 1 - seg(p, 0.3, 0.4) }} />
          {CLIPS.map((c, i) => {
            const show = seg(p, 0.1 + i * 0.05, 0.2 + i * 0.05) * (1 - seg(p, 0.55, 0.62));
            const left = (parseFloat(c.pos) / 100) * (100 - CROP_W);
            return <div key={i} aria-hidden="true" className="absolute inset-y-0 rounded-md border-2 border-lp-blue bg-lp-blue/15" style={{ left: `${left}%`, width: `${CROP_W}%`, opacity: show }}><span className="absolute top-1.5 left-1.5 rounded bg-lp-blue px-1 py-0.5 font-mono text-[9px] leading-none font-semibold text-lp-bg">{c.score}</span></div>;
          })}
          <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[9.5px] tracking-wide text-lp-ink backdrop-blur-sm md:top-3 md:left-3 md:text-[10.5px]">Original 16:9 / 42:18</span>
        </div>
        {/* timeline */}
        <div className="mt-2 hidden h-10 rounded-lg bg-lp-ink/[0.05] px-2 ring-1 ring-lp-ink/10 min-[640px]:block" style={{ opacity: 1 - move * 0.6 }}>
          <div className="relative flex h-full items-center gap-[2px]" aria-hidden="true">
            {bars.map((h, i) => <span key={i} className="flex-1 rounded-full" style={{ height: `${h}%`, background: i / bars.length < scan ? "rgb(255 255 255/0.08)" : "rgb(244 241 234 / 0.2)" }} />)}
          </div>
        </div>
      </div>

      {/* the clips */}
      {CLIPS.map((c, i) => {
        const left0 = s.l + (s.w * (parseFloat(c.pos) / 100) * (100 - CROP_W)) / 100;
        const w0 = (s.w * CROP_W) / 100;
        const endL = compact ? i * 25.6 + 0.4 : 46 + i * 13.2;
        const endT = compact ? 50 : 23;
        const t = ease(seg(p, 0.3 + i * 0.03, 0.56 + i * 0.03));
        const topStart = s.t + 0;
        const l = lerp(left0, endL, t);
        const top = lerp(topStart, endT, t);
        const w = lerp(w0, cardW, t);
        return (
          <div key={i} className="absolute" style={{ left: `${l}%`, top: `${top}%`, width: `${w}%`, opacity: seg(p, 0.28 + i * 0.03, 0.36 + i * 0.03), containerType: "inline-size" }}>
            <div className="relative aspect-[9/16] overflow-hidden rounded-[14px] bg-black ring-1 ring-lp-blue/60 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
              <HVideo name="auto-edit" pos={c.pos} seek={{ fraction: c.seek, token: 1 }} className="absolute inset-0" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
              <span className="absolute top-[3cqw] left-[3cqw] rounded bg-black/60 px-[2.5cqw] py-[1.4cqw] font-mono text-[7cqw] leading-none text-lp-sky">{c.score}</span>
              <p aria-hidden="true" className="absolute inset-x-[4cqw] bottom-[9cqw] m-0 text-center text-[8.5cqw] leading-[1.1] font-extrabold text-white uppercase" style={{ opacity: caps, transform: `translateY(${(1 - caps) * 8}px)` }}>
                {c.cap.map((w, k) => <span key={k} className={`mx-[0.6cqw] inline-block ${k === 1 ? "text-lp-sky" : ""}`}>{w}</span>)}
              </p>
            </div>
            <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px]" style={{ opacity: fmt, transform: `translateY(${(1 - fmt) * 10}px)` }}>
              <span className="grid size-6 place-items-center rounded-full bg-lp-ink/12"><PlatformIcon id={c.plat} className="size-3" /></span>
              <span className="hidden font-mono text-lp-ink/60 min-[480px]:inline">9:16</span>
              <span className="grid size-4 place-items-center rounded-full bg-lp-blue text-lp-bg"><svg viewBox="0 0 16 16" className="size-2.5" fill="none" aria-hidden="true"><path d="m3.5 8.4 3 3 6-6.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </div>
          </div>
        );
      })}

      {/* caption on the right while it is empty */}
      {!compact && (
        <div className="absolute top-[5%] right-[3%] w-[48%] text-right" style={{ opacity: seg(p, 0.5, 0.6) }}>
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-ink/50 uppercase">4 clips / one source</p>
        </div>
      )}
    </div>
  );
}

/**
 * The signature section. On large screens the page itself is the timeline: the
 * stage stays pinned while you scroll, and the original video is scanned, cut
 * into vertical clips, captioned and formatted. On phones and tablets it plays
 * by itself with a scrubber. Reduced motion shows the finished picture.
 */
export function Transform() {
  const wrap = useRef<HTMLDivElement>(null);
  const compact = useCompact();
  const reduced = useReducedMotion();
  const scroll = useScrollProgress(wrap);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [auto, setAuto] = useAutoProgress(compact && playing && visible && !reduced, 7000);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const p = reduced ? 1 : compact ? auto : scroll;
  const phase = p < 0.26 ? 0 : p < 0.52 ? 1 : p < 0.72 ? 2 : 3;

  return (
    <section id="transform" ref={wrap} className={`relative scroll-mt-0 bg-lp-bg text-lp-ink ${compact || reduced ? "py-20" : "h-[320vh]"}`}>
      <div className={compact || reduced ? "" : "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"}>
        <div id="reframe" className="mx-auto w-full max-w-[1240px] px-4 min-[1024px]:px-8">
          <div className="mb-6 flex flex-col gap-4 min-[1024px]:mb-7 min-[1024px]:flex-row min-[1024px]:items-end min-[1024px]:justify-between">
            <div>
              <Eyebrow>The transformation</Eyebrow>
              <h2 className={`${H2} !text-[clamp(2rem,4.6vw,3.8rem)]`}>Scan. Cut. Caption. <Glow>Format.</Glow></h2>
            </div>
            <ol className="m-0 flex list-none gap-1.5 p-0" aria-label="Stages">
              {PHASES.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] tracking-wide uppercase ring-1 transition-colors duration-500 ${i === phase ? "bg-lp-blue text-lp-bg ring-lp-blue" : i < phase ? "text-lp-ink/75 ring-lp-ink/25" : "text-lp-ink/55 ring-lp-ink/10"}`}>
                  <span>{i + 1}</span><span className="max-[420px]:hidden">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto" style={compact || reduced ? undefined : { width: "min(100%, calc((100svh - 230px) * 1.6))" }}>
            <Stage p={p} compact={compact} />
          </div>
          {compact && !reduced && (
            <div className="mt-4 flex items-center gap-3">
              <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause" : "Play"} className="grid size-11 flex-none cursor-pointer place-items-center rounded-full bg-lp-ink/10 ring-1 ring-lp-ink/15">
                {playing ? <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" /></svg> : <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M7 4.8a1 1 0 0 1 1.5-.86l10.4 6.7a1 1 0 0 1 0 1.72L8.5 19.06A1 1 0 0 1 7 18.2V4.8Z" /></svg>}
              </button>
              <input type="range" aria-label="Scrub the transformation" min={0} max={1} step={0.005} value={p} onChange={(e) => { setPlaying(false); setAuto(Number(e.target.value)); }} className="h-2 min-w-0 flex-1 cursor-pointer accent-[#D6C3A0]" />
            </div>
          )}
          <p className="m-0 mt-5 text-center text-[15px] text-lp-ink/55">{["The AI scans the whole recording and scores moments.", "The strongest moments are cut into vertical frames.", "Captions are placed and timed to the speech.", "Each clip is formatted for the platform it is headed to."][phase]}</p>
        </div>
      </div>
    </section>
  );
}
