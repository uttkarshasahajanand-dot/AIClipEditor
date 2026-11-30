"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Tag, Thumb } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { useLoop } from "@/components/landing/hooks";
import { Note, Reveal } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { Icon } from "@/components/studio/ui";

const FRAMES: [string, string][] = [["wall-webinar", "10%"], ["wall-webinar", "60%"], ["scene-presenter", "30%"], ["scene-presenter", "70%"], ["ed-interview", "30%"], ["ed-interview", "70%"], ["scene-speaker", "30%"], ["scene-speaker", "70%"]];
const SPANS: { frames: number[]; clip: [string, string]; label: string }[] = [
  { frames: [1], clip: ["wall-webinar", "60%"], label: "The question" },
  { frames: [4, 5], clip: ["ed-interview", "50%"], label: "The answer" },
  { frames: [7], clip: ["scene-speaker", "70%"], label: "The takeaway" },
];

/** Hero visual: a long recording as a strip of frames. Three stretches light up and each becomes a vertical clip. */
export function FrameStrip() {
  const root = useRef<HTMLDivElement>(null);
  const auto = useLoop(root, 3200, SPANS.length);
  const [pick, setPick] = useState<number | null>(null);
  const on = pick ?? auto;
  return (
    <div ref={root} className={`${CARD} p-4 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.95)] md:p-8`}>
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] text-lp-muted"><span>One long recording</span><Tag kind="mockup">Illustration</Tag></div>
      <div className="grid grid-cols-4 gap-1.5 min-[900px]:grid-cols-8">
        {FRAMES.map(([n, p], k) => {
          const hit = SPANS[on].frames.includes(k);
          const any = SPANS.some((s) => s.frames.includes(k));
          return (
            <div key={k} className={`relative overflow-hidden rounded-lg ring-1 transition-[box-shadow,transform] duration-700 ${hit ? "z-10 -translate-y-1 scale-[1.04] ring-2 ring-lp-blue" : "ring-lp-line"}`}>
              <Thumb name={n} pos={p} ratio="16 / 10" className={`w-full !rounded-none !ring-0 transition-opacity duration-700 ${hit ? "opacity-100" : any ? "opacity-55" : "opacity-35"}`} />
            </div>
          );
        })}
      </div>
      <p aria-hidden="true" className="m-0 mt-5 mb-4 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase"><span className="h-px w-10 bg-lp-line" />becomes<span className="h-px w-10 bg-lp-line" /></p>
      <ul className="m-0 mx-auto flex max-w-[520px] list-none items-end justify-center gap-3 p-0 md:gap-5">
        {SPANS.map((s, i) => (
          <li key={s.label} className="w-[30%]">
            <button type="button" aria-pressed={on === i} onClick={() => setPick(i)} className={`group block w-full cursor-pointer text-left outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on === i ? "-translate-y-2" : "hover:-translate-y-1"}`}>
              <span className={`relative block overflow-hidden rounded-xl ring-1 transition-shadow duration-500 ${on === i ? "ring-2 ring-lp-blue shadow-[0_26px_50px_-20px_rgb(0_0_0/0.95)]" : "ring-lp-line"}`}>
                <Thumb name={s.clip[0]} pos={s.clip[1]} className="w-full !rounded-none !ring-0" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute inset-x-2 bottom-2 text-[10.5px] leading-tight font-extrabold text-white uppercase md:text-[12px]">{s.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const VALUES: { icon: string; t: string; d: string }[] = [
  { icon: "info", t: "Honest demos", d: "If something is simulated, we say so, right where you are looking. A preview you can trust beats a polished one you cannot." },
  { icon: "user", t: "You stay in control", d: "AI suggests, you decide. Every clip can be trimmed, restyled and reverted, and nothing goes out without your say." },
  { icon: "grid", t: "Clarity over clutter", d: "One workflow from upload to scheduled post, with the next step always easy to find." },
  { icon: "film", t: "Respect for the footage", d: "A clip should keep the meaning of the moment it came from, so cuts start and end where a thought does." },
  { icon: "sound", t: "Made to be watched on mute", d: "Captions are part of the clip from the start, because most short video is seen without sound." },
  { icon: "check", t: "Accessible by default", d: "Keyboard-friendly controls, clear focus, readable contrast and motion that respects your settings." },
];

/** Six value cards. A soft light follows the pointer across each one. */
export function ValueCards() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <ul className="m-0 grid list-none gap-3 p-0 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {VALUES.map((v, i) => (
        <li key={v.t}>
          <Reveal delay={(i % 3) * 70} className="h-full">
            <div onPointerMove={move} className="group relative h-full overflow-hidden rounded-2xl bg-lp-card p-6 ring-1 ring-lp-line transition-colors duration-300 hover:bg-lp-card2 md:p-7">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgb(214 195 160 / 0.13), transparent 70%)" }} />
              <span className="relative grid size-11 place-items-center rounded-xl bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors duration-300 group-hover:bg-lp-blue group-hover:text-lp-bg"><Icon name={v.icon} className="size-5" /></span>
              <h3 className="relative m-0 mt-5 text-[19px] font-semibold tracking-tight">{v.t}</h3>
              <p className="relative m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{v.d}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

const bars = (n: number, seed: number) => Array.from({ length: n }, (_, i) => Math.round(16 + Math.abs(Math.sin(i * 0.5 + seed) * 40 + Math.sin(i * 1.3 + seed) * 18)));

const PROBLEMS: { t: string; d: string; v: ReactNode }[] = [
  { t: "The good parts are buried", d: "A long recording holds a few moments worth sharing. Finding them means watching it all again.", v: <span className="relative flex h-14 w-full max-w-[220px] items-center gap-[2px]">{bars(40, 2).map((h, i) => <span key={i} className={`flex-1 rounded-full ${[9, 24].includes(i) ? "bg-lp-blue2" : "bg-lp-ink/22"}`} style={{ height: `${h}%` }} />)}</span> },
  { t: "Every feed wants a different shape", d: "Vertical, square, portrait and landscape each need their own crop, and the speaker has to stay in frame.", v: <span className="flex items-end gap-2.5">{[["9 / 16", 26], ["1 / 1", 44], ["4 / 5", 36], ["16 / 9", 66]].map(([r, w]) => <span key={String(r)} className="block rounded-md bg-lp-ink/15 ring-1 ring-lp-ink/25" style={{ aspectRatio: String(r), width: Number(w) }} />)}</span> },
  { t: "Posting needs a plan", d: "Clips only help if they go out steadily, with the right caption on the right platform.", v: <span className="grid w-full max-w-[220px] grid-cols-7 gap-1">{Array.from({ length: 14 }, (_, i) => <span key={i} className={`h-7 rounded ${[1, 4, 8, 11].includes(i) ? "bg-lp-blue2/35 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} />)}</span> },
];

/** The three problems ClipForge is built around, each with a small drawing. */
export function Problems() {
  return (
    <div className="grid gap-3 min-[900px]:grid-cols-3">
      {PROBLEMS.map((p, i) => (
        <Reveal key={p.t} delay={i * 80} className="h-full">
          <div className={`${CARD} flex h-full flex-col gap-6 p-6 transition-colors duration-300 hover:bg-lp-card2 md:p-7`}>
            <div className="flex h-[88px] items-center justify-center rounded-xl bg-lp-bg ring-1 ring-lp-line">{p.v}</div>
            <div><p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky">0{i + 1}</p><h3 className="m-0 mt-1.5 text-[19px] font-semibold tracking-tight">{p.t}</h3><p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{p.d}</p></div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

const PLATS = ["instagram", "youtube", "tiktok", "facebook", "linkedin"];
const NAMES = ["Reels", "Shorts", "TikTok", "Facebook", "LinkedIn"];
const CLIPS: [string, string][] = [["scene-vlogger", "50%"], ["scene-presenter", "50%"], ["podcast", "30%"], ["scene-sofa-trio", "50%"], ["ed-interview", "40%"]];

/** One recording at the top, five clips below, each connected to the feed it is for. Hover or focus a clip. */
export function JourneyFan() {
  const [on, setOn] = useState(2);
  const x = (i: number) => 10 + i * 20;
  return (
    <div className={`${CARD} p-5 md:p-10`}>
      <div className="mx-auto w-full max-w-[300px]">
        <div className="relative aspect-video overflow-hidden rounded-xl ring-1 ring-lp-line"><Thumb name="wall-webinar" pos="40%" ratio="16 / 9" className="absolute inset-0 size-full !rounded-none !ring-0" /><span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-0.5 font-mono text-[10px] text-white">One long video</span></div>
      </div>
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" className="block h-14 w-full md:h-20">
        {PLATS.map((p, i) => <path key={p} d={`M50 0 C 50 12, ${x(i)} 10, ${x(i)} 24`} fill="none" stroke="#D6C3A0" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeOpacity={on === i ? 0.95 : 0.25} strokeDasharray={on === i ? "none" : "3 5"} style={{ transition: "stroke-opacity 0.4s" }} />)}
      </svg>
      <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0 md:gap-4">
        {PLATS.map((p, i) => (
          <li key={p}>
            <button type="button" aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} className={`group block w-full cursor-pointer text-center outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on === i ? "-translate-y-2" : ""}`}>
              <span className={`relative block overflow-hidden rounded-xl ring-1 transition-shadow duration-500 ${on === i ? "ring-2 ring-lp-blue shadow-[0_24px_44px_-20px_rgb(0_0_0/0.95)]" : "ring-lp-line"}`}><Thumb name={CLIPS[i][0]} pos={CLIPS[i][1]} className="w-full !rounded-none !ring-0" /><span className={`absolute inset-0 transition-colors duration-500 ${on === i ? "bg-transparent" : "bg-black/45"}`} /></span>
              <span className={`mt-2.5 flex items-center justify-center gap-1.5 text-[11px] transition-colors md:text-[13px] ${on === i ? "text-lp-ink" : "text-lp-muted"}`}><PlatformIcon id={p} className="size-3.5" /><span className="hidden min-[560px]:inline">{NAMES[i]}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <Note className="mt-6 text-center">An illustration on sample footage. In the demo, clip-finding and publishing are simulated, and nothing is posted.</Note>
    </div>
  );
}
