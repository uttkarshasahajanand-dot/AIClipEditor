"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useState } from "react";
import { BrandClip } from "@/components/brand-templates/Brand";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Scaled, twPoster } from "./Tw";

const W = 1100;
const H = 695;

/** Transcript as words; the highlighted ones cycle so the transcript looks alive. */
const TRANSCRIPT =
  "when the dust settled after those eliminations two leaders stood out among the group nineteen was the most vocal in the queues and fourteen took charge during the votes but it's still anyone's game and with five hundred thousand dollars on the line anything can happen are you ready for the next phase who is that behind this door guards have a little something for each of you go ahead and open your box some of you might recognize this game from the blocks whoa did you guys play blocks yes we all got out together".split(" ");
const COLORS = ["#ffe14a", "#6ee77a"];

const RAIL: { label: string; d: string }[] = [
  { label: "Transitions", d: "M5 8h4M15 8h4M5 16h4M15 16h4M9 12h6" },
  { label: "AI hook", d: "M12 3v6M12 15v6M3 12h6M15 12h6" },
  { label: "B-Roll", d: "M4 6h16v12H4zM9 10l5 2-5 2z" },
  { label: "Upload", d: "M12 16V5M7 10l5-5 5 5M5 19h14" },
  { label: "Music", d: "M9 18V6l10-2v12M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" },
  { label: "Brand template", d: "M5 5h14v14H5zM9 9h6v6H9z" },
];

const CURSORS: { name: string; color: string; x: number; y: number; dx: number; dy: number; t: number }[] = [
  { name: "Anna", color: "#7c8cff", x: 196, y: 152, dx: 70, dy: 38, t: 11 },
  { name: "Tomas", color: "#ffc83d", x: 828, y: 28, dx: -46, dy: 26, t: 9 },
  { name: "Tanya", color: "#ff7aa8", x: 706, y: 306, dx: -60, dy: 54, t: 12 },
  { name: "James", color: "#4fe18a", x: 268, y: 366, dx: 54, dy: -22, t: 10 },
];

function Cursor({ c, still }: { c: (typeof CURSORS)[number]; still: boolean }) {
  return (
    <div className="pointer-events-none absolute z-20" style={{ left: c.x, top: c.y }}>
      <div
        className="flex items-start motion-reduce:animate-none"
        style={{ ["--dx" as string]: `${c.dx}px`, ["--dy" as string]: `${c.dy}px`, animation: still ? "none" : `tw-drift ${c.t}s ease-in-out infinite` }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 2 16 9l-6 2-2 6Z" fill={c.color} stroke="#0b0b0d" strokeWidth="1" strokeLinejoin="round" />
        </svg>
        <span className="mt-4 -ml-1 rounded-full px-3 py-1 text-[13px] leading-none font-medium text-black shadow-lg" style={{ background: c.name === "Anna" ? "#e6e8f4" : c.name === "Tomas" ? "#e9e9ec" : c.name === "Tanya" ? "#e9e9ec" : "#e9e9ec" }}>
          {c.name}
        </span>
      </div>
    </div>
  );
}

function Editor() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setTick((n) => n + 1), 700);
    return () => window.clearInterval(t);
  }, [inView, reduced]);
  const hot = (i: number) => (i + tick) % 7 === 0;

  return (
    <div ref={ref} className="relative size-full overflow-hidden rounded-[22px] border-[3px] border-[#2a2a2e] bg-[#0b0b0d] shadow-[0_30px_90px_rgb(0_0_0/0.6)]">
      {/* title bar */}
      <div className="flex h-[58px] items-center gap-4 border-b border-white/[0.07] px-6 text-[13px] text-white/80">
        <span aria-hidden="true" className="text-white/50">‹</span>
        <span className="font-medium text-white">Weekly podcast: episode 42 highlights</span>
        <span className="ml-auto flex items-center gap-4">
          <span aria-hidden="true" className="text-white/40">↶ ↷</span>
          <span className="rounded-md bg-white/10 px-3 py-1.5 text-xs">Save</span>
          <span className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-black">Export</span>
          <span className="flex items-center gap-1 text-xs"><span className="text-[#ffc83d]">✦</span>1,444</span>
          <span aria-hidden="true" className="size-8 rounded-full bg-[linear-gradient(135deg,#f59e0b,#ef4444)]" />
        </span>
      </div>
      {/* body */}
      <div className="flex h-[400px] border-b border-white/[0.07]">
        <div className="w-[404px] flex-none overflow-hidden border-r border-white/[0.07] p-5 text-[13px] leading-[26px] text-white/70">
          <p className="m-0 mb-1 flex items-center gap-2 text-xs text-white/50"><span className="size-3.5 rounded-[3px] border border-white/30" />Transcript only</p>
          <p className="m-0 mb-2 w-fit rounded-md bg-white/[0.07] px-2.5 py-0.5 text-xs text-white/60">+ Add a section</p>
          <p className="m-0">
            {TRANSCRIPT.map((w, i) => (
              <span key={i} className="transition-colors duration-500" style={{ color: hot(i) ? COLORS[i % 2] : undefined }}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col items-center gap-3 py-4">
          <div className="flex w-[330px] items-center gap-5 text-[11px] text-white/50">
            <span>▯ 9:16</span><span>Fit</span><span className="ml-auto">Tracker: Off</span>
          </div>
          <div className="h-[330px] w-[186px] flex-none overflow-hidden rounded-lg bg-black">
            <BrandClip n="podcast" text="it's normal to feel fear" look="yellow" size={9} perLine={3} where="bottom-[22%]" className="size-full" />
          </div>
          <p className="m-0 text-[10px] text-white/30">Live preview</p>
        </div>
        <ul className="m-0 flex w-[74px] flex-none list-none flex-col items-center gap-[18px] border-l border-white/[0.07] p-0 pt-4">
          {RAIL.map((r) => (
            <li key={r.label} className="flex flex-col items-center gap-1 text-[9px] text-white/50">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.d} /></svg>
              {r.label}
            </li>
          ))}
        </ul>
      </div>
      {/* timeline */}
      <div className="px-6 pt-3">
        <div className="mb-2 flex items-center gap-4 text-[11px] text-white/50">
          <span>Hide timeline</span>
          <span className="mx-auto flex items-center gap-4 text-white/80">▶ <span>00:02:00 / 00:58:03</span></span>
          <span className="h-1 w-24 rounded-full bg-white/20"><span className="block h-full w-1/2 rounded-full bg-white" /></span>
        </div>
        <div className="relative h-[150px]">
          <div className="flex justify-between pl-1 text-[10px] text-white/30" aria-hidden="true">{[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((n) => <span key={n}>{n}</span>)}</div>
          <div className="mt-2 ml-[8%] flex gap-[6%]" aria-hidden="true">
            <span className="rounded bg-[#2b2b30] px-2 py-1 text-[9px] text-white/60">AI B-Roll</span>
            <span className="rounded bg-[#ffd23f] px-2 py-1 text-[9px] font-semibold text-black">Say…</span>
            <span className="rounded bg-[#2b2b30] px-2 py-1 text-[9px] text-white/60">AI B-Roll</span>
          </div>
          <div className="mt-2 flex h-[54px] overflow-hidden rounded-md" aria-hidden="true">
            {["podcast", "wall-pod2", "ap-talk", "podcast", "wall-pod2", "ap-talk", "podcast", "wall-pod2", "podcast", "ap-talk"].map((n, i) => (
              <img key={i} src={twPoster(n)} alt="" className="h-full w-[10%] flex-none object-cover" />
            ))}
          </div>
          <div className="mt-2 flex h-[26px] items-end gap-[3px]" aria-hidden="true">
            {Array.from({ length: 90 }, (_, i) => <span key={i} className="w-[7px] flex-none rounded-sm bg-white/25" style={{ height: `${Math.round(30 + 60 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.4)))}%` }} />)}
          </div>
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[16%] w-px bg-white/80 motion-safe:animate-[tw-scrub_14s_linear_infinite]" />
        </div>
      </div>
      {CURSORS.map((c) => <Cursor key={c.name} c={c} still={reduced} />)}
    </div>
  );
}

/** The reference's 1100x695 editor picture, rebuilt live: real clip, moving collaborator cursors, a living transcript. */
export function TeamEditor() {
  return (
    <div className="mx-auto w-full max-w-[1100px]">
      <Scaled w={W} h={H} label="A video editor workspace with four teammates' cursors: Anna, Tomas, Tanya and James">
        <Editor />
      </Scaled>
    </div>
  );
}

export function TeamHeroInput() {
  return <DubInput ctaLabel="Get free clips" steps={["Reading your link", "Opening a team workspace (sample)", "Preparing clips (sample)"]} doneText="Demo only: this preview does not fetch your video or open a workspace. Try the team demos further down." />;
}
