"use client";

import { useEffect, useMemo, useState } from "react";
import { MOMENTS } from "@/data/home";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { HVideo } from "./primitives";

/** A 9:16 crop of a 16:9 frame is this wide, in percent of the frame. */
const CROP_W = (9 / 16 / (16 / 9)) * 100;

const CARDS = [
  { moment: 2, pos: "10%", seek: 0.12, words: ["That", "was", "the", "turning", "point"] },
  { moment: 0, pos: "92%", seek: 0.55, words: ["Nobody", "saw", "this", "coming", "yet"] },
  { moment: 4, pos: "52%", seek: 0.8, words: ["Here", "is", "what", "we'd", "change"] },
];

const PHASES = ["Transcribing audio", "Scoring 5 moments", "3 clips ready"];

/** Deterministic waveform so server and client render the same bars. */
function useBars(n: number) {
  return useMemo(() => Array.from({ length: n }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 0.55) * 34 + Math.sin(i * 1.7) * 22 + Math.cos(i * 0.21) * 14))), [n]);
}

/**
 * The hero's product picture: a source recording with a timeline, the moments
 * the AI scored, and the vertical clips cut from them. One 16:9 clip is shown
 * three ways, so the 9:16 crop outlined on the source is exactly the frame
 * shown in the matching clip. The scripted loop only runs while the picture is
 * on screen; clicking a clip takes over, and reduced motion keeps it still.
 * It is an illustration on sample footage, not live output.
 */
export function HeroProductDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const reduced = useReducedMotion();
  const bars = useBars(96);
  const [tick, setTick] = useState(0);
  const [manual, setManual] = useState<number | null>(null);
  const [phase, setPhase] = useState(0);

  const auto = inView && !reduced;

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 560);
    return () => window.clearInterval(id);
  }, [auto]);

  useEffect(() => {
    if (!auto) return;
    const a = window.setTimeout(() => setPhase(1), 1500);
    const b = window.setTimeout(() => setPhase(2), 3000);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [auto]);

  useEffect(() => {
    if (manual === null) return;
    const id = window.setTimeout(() => setManual(null), 9000);
    return () => window.clearTimeout(id);
  }, [manual]);

  const shownPhase = reduced ? 2 : phase;
  const ready = shownPhase === 2;
  const active = manual ?? (ready ? Math.floor(tick / 5) % CARDS.length : 0);
  const word = reduced ? 1 : tick % 5;
  const card = CARDS[active];
  const moment = MOMENTS[card.moment];
  const cropLeft = (parseFloat(card.pos) / 100) * (100 - CROP_W);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="hm-glow pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_30%,rgb(214_195_160/0.14),transparent_70%)]" />
      <div className="overflow-hidden rounded-[24px] border border-hm-ink/12 bg-hm-card/90 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)] backdrop-blur-xl md:rounded-[30px]">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-hm-ink/10 px-4 py-3 md:px-5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-hm-ink/20" />
            <span className="size-2.5 rounded-full bg-hm-ink/20" />
            <span className="size-2.5 rounded-full bg-hm-ink/20" />
          </div>
          <p className="m-0 min-w-0 flex-1 truncate font-mono text-[11.5px] text-hm-ink/50">Project / founder-interview.mp4</p>
          <p className="m-0 flex flex-none items-center gap-2 rounded-full bg-hm-ink/[0.07] py-1 pr-3 pl-2 font-mono text-[11px] text-hm-ink/80" aria-live="polite">
            <span className={`size-1.5 rounded-full ${ready ? "bg-hm-lime" : "hm-glow bg-hm-blue"}`} />
            {PHASES[shownPhase]}
          </p>
        </div>

        <div className="grid gap-4 p-3 md:p-4 lg:grid-cols-[1.3fr_1fr] lg:gap-5 lg:p-5">
          {/* source + timeline */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">
              <span>Source recording</span>
              <span>16:9 / 42:18</span>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              <HVideo name="auto-edit" className="absolute inset-0" />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 rounded-lg border-2 border-hm-lime shadow-[0_0_0_999px_rgb(0_0_0/0.5)] transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: `${cropLeft}%`, width: `${CROP_W}%` }}
              >
                <span className="absolute top-2 left-2 rounded-md bg-hm-lime px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-hm-bg">9:16 / clip {active + 1}</span>
              </div>
            </div>

            <div className="relative rounded-2xl bg-hm-bg/60 px-3 pt-8 pb-3 ring-1 ring-hm-ink/10">
              <div className="relative h-16 md:h-20">
                <div className="absolute inset-0 flex items-center gap-[2px]" aria-hidden="true">
                  {bars.map((h, i) => (
                    <span key={i} className="flex-1 rounded-full bg-hm-ink/20" style={{ height: `${h}%` }} />
                  ))}
                </div>
                {MOMENTS.map((m, i) => {
                  const idx = CARDS.findIndex((c) => c.moment === i);
                  const picked = idx >= 0;
                  const on = idx === active;
                  return (
                    <button
                      key={m.title}
                      type="button"
                      disabled={!picked}
                      aria-label={picked ? `Show clip ${idx + 1}: ${m.title}, score ${m.score}` : `${m.title}, score ${m.score}`}
                      onClick={() => picked && setManual(idx)}
                      className={`absolute inset-y-0 w-[7%] -translate-x-1/2 rounded-md transition-[background-color,box-shadow] duration-500 ${picked ? "cursor-pointer" : "cursor-default"} ${on ? "bg-hm-lime/35 shadow-[inset_0_0_0_1.5px_var(--hm-lime)]" : picked ? "bg-hm-lime/15 hover:bg-hm-lime/25" : "bg-hm-ink/[0.06]"}`}
                      style={{ left: `${m.at * 100}%` }}
                    >
                      <span className={`absolute -top-6 left-1/2 -translate-x-1/2 rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${on ? "bg-hm-lime text-hm-bg" : picked ? "bg-hm-ink/15 text-hm-ink" : "bg-hm-ink/[0.07] text-hm-ink/55"}`}>{m.score}</span>
                    </button>
                  );
                })}
                <div aria-hidden="true" className="pointer-events-none absolute inset-y-[-6px] w-px bg-hm-ink transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: `${moment.at * 100}%` }}>
                  <span className="absolute -top-0.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-hm-ink" />
                </div>
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-hm-ink/55" aria-hidden="true">
                <span>0:00</span>
                <span>10:30</span>
                <span>21:00</span>
                <span>31:30</span>
                <span>42:18</span>
              </div>
            </div>
          </div>

          {/* clips */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">
              <span>Clips cut by AI</span>
              <span>3 of 5 moments</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 md:gap-3">
              {CARDS.map((c, i) => {
                const on = i === active;
                return (
                  <button
                    key={c.moment}
                    type="button"
                    aria-pressed={on}
                    aria-label={`Clip ${i + 1}: ${MOMENTS[c.moment].title}`}
                    onClick={() => setManual(i)}
                    className={`group relative aspect-[9/16] min-w-0 cursor-pointer overflow-hidden rounded-xl bg-black text-left transition-[transform,opacity,box-shadow] duration-500 md:rounded-2xl ${on ? "scale-100 opacity-100 shadow-[0_0_0_2px_var(--hm-lime),0_20px_50px_-12px_rgb(214_195_160/0.35)]" : "scale-[0.94] opacity-60 hover:opacity-90"}`}
                  >
                    <HVideo name="auto-edit" pos={c.pos} seek={{ fraction: c.seek, token: 1 }} className="absolute inset-0" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                    <span className="absolute top-2 left-2 rounded-md bg-black/55 px-1.5 py-1 font-mono text-[10px] leading-none text-hm-lime backdrop-blur-sm">{MOMENTS[c.moment].score}</span>
                    <p aria-hidden="true" className="absolute inset-x-1.5 bottom-3 m-0 text-center text-[11px] leading-tight font-extrabold tracking-tight text-white uppercase md:text-[13px]">
                      {c.words.map((w, wi) => (
                        <span key={w} className={`mx-[1.5px] inline-block transition-colors duration-200 ${on && wi === word ? "text-hm-lime" : ""}`}>
                          {w}
                        </span>
                      ))}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-hm-bg/60 p-4 ring-1 ring-hm-ink/10">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="m-0 font-mono text-[10.5px] tracking-wide text-hm-lime uppercase">{moment.tag}</p>
                  <p className="m-0 mt-1 text-[15px] leading-snug font-medium text-hm-ink">{moment.title}</p>
                </div>
                <p className="m-0 flex-none font-mono text-[26px] leading-none font-medium tracking-tight text-hm-ink">
                  {moment.score}
                  <span className="text-[11px] text-hm-ink/55">/100</span>
                </p>
              </div>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-hm-ink/10">
                <div className="h-full rounded-full bg-hm-lime transition-[width] duration-700 ease-out" style={{ width: `${moment.score}%` }} />
              </div>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
                {["Reframed 9:16", "Captions on", "Hook kept"].map((t) => (
                  <li key={t} className="rounded-full bg-hm-ink/[0.07] px-2.5 py-1 text-[11.5px] text-hm-ink/70">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="m-0 border-t border-hm-ink/10 px-5 py-2.5 text-center font-mono text-[10.5px] text-hm-ink/55">Interface preview on sample footage: a scripted illustration, not live output.</p>
      </div>
    </div>
  );
}
