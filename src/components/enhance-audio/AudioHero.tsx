"use client";

import { useEffect, useMemo, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { Scaled } from "@/components/team-workspace/Tw";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ea, glass } from "./Aud";

const W = 1020;
const H = 500;
const BARS = 56;

const bars = Array.from({ length: BARS }, (_, i) => Math.round(18 + 70 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31 + 1)) + (i % 5) * 3));

/** Waveform with a sweeping line: noisy and grey before it, clean and white after it. */
export function SweepWave({ sweep, className = "" }: { sweep: number; className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="flex size-full items-center justify-between">
        {bars.map((h, i) => {
          const done = i / BARS < sweep;
          return <span key={i} className={`w-[3px] flex-none rounded-full transition-colors duration-200 ${done ? "bg-white" : "bg-white/35"}`} style={{ height: `${done ? Math.max(12, h * 0.78) : Math.min(100, h * 1.15)}%` }} />;
        })}
      </div>
      <span className="absolute top-[-6px] bottom-[-6px] w-[3px] rounded-full bg-[#9be84a] shadow-[0_0_12px_#9be84a]" style={{ left: `${sweep * 100}%` }} />
      <span className="absolute -top-3 text-[#fff] transition-[left] duration-100" style={{ left: `calc(${sweep * 100}% + 10px)` }}>✦</span>
      <span className="absolute -bottom-3 text-[10px] text-white" style={{ left: `calc(${sweep * 100}% + 22px)` }}>✦</span>
    </div>
  );
}

/** A repeating 0 -> 1 -> 0 sweep, paused when off screen or with reduced motion. */
export function useSweep(run: boolean, ms = 4200) {
  const [t, setT] = useState(0.45);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const p = ((performance.now() - start) % ms) / ms;
      setT(0.08 + 0.84 * (p < 0.5 ? p * 2 : 2 - p * 2));
    }, 60);
    return () => window.clearInterval(id);
  }, [run, ms]);
  return t;
}

const STEPS = 3;

function Stage() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const sweep = useSweep(inView && !reduced);
  const [phase, setPhase] = useState(reduced ? 2 : 0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setPhase((p) => (p + 1) % (STEPS + 1)), 1700);
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  const mark = (on: number, text: string) => {
    const hot = phase >= on;
    const struck = phase >= on + 1;
    return <span className={`rounded px-0.5 transition-colors duration-300 ${hot ? "bg-[#f4b4b4] text-[#c0262d]" : ""} ${struck ? "line-through" : ""}`}>{text}</span>;
  };
  const clipSeed = useMemo(() => ea("ap-portrait"), []);

  return (
    <div ref={ref} className="relative size-full">
      <div className="absolute top-0 left-[109px] h-[500px] w-[800px] overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#7a5a3a,#d29a60)] shadow-[0_30px_90px_rgb(0_0_0/0.6)]">
        <ClipVideo {...clipSeed} className="size-full" active={playing} />
        <div className="absolute inset-x-0 bottom-0 flex h-16 items-center gap-4 bg-gradient-to-t from-black/50 to-transparent px-5">
          <button type="button" aria-label={playing ? "Pause preview" : "Play preview"} aria-pressed={playing} onClick={() => setPlaying((v) => !v)} className="grid size-7 cursor-pointer place-items-center text-white">
            {playing ? <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" /></svg> : <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 4.500 19 12 7 19.500Z" /></svg>}
          </button>
          <span className="h-[3px] flex-1 rounded-full bg-white/30"><span className="block h-full w-[8%] rounded-full bg-white motion-safe:animate-[ea-progress_14s_linear_infinite]" /></span>
        </div>
      </div>

      <div className={`${glass} absolute top-[58px] left-0 h-[141px] w-[326px] p-4`}>
        <p className="m-0 flex items-center gap-2 text-[15px] leading-5 text-white/90">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
          Speech enhancement
        </p>
        <div className="mt-3 rounded-lg bg-black/25 p-3">
          <SweepWave sweep={sweep} className="h-[46px]" />
        </div>
      </div>

      <div className={`${glass} absolute top-[149px] left-[668px] h-[200px] w-[352px] p-4`}>
        <p className="m-0 flex items-center gap-2 text-[15px] leading-5 text-white/90">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h6M18 14l2 2-4 4" /></svg>
          Speech cleanup
        </p>
        <p className="m-0 mt-3 rounded-xl bg-[#eeeaea] p-3 text-[14px] leading-6 text-[#2b2523]">
          So, {mark(1, "ummm,")} I think we should probably start with the story. <span className="rounded bg-black/10 px-1 text-[11px] text-black/60">0.15s</span> Because, {mark(2, "you know,")} that&apos;s really where everything changed for me.
        </p>
        <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" className="absolute top-[98px] left-[94px] drop-shadow motion-safe:animate-[ea-cursor_6.8s_ease-in-out_infinite]"><path d="M3 2 16 9l-6 2-2 6Z" fill="#1b1b1b" stroke="#fff" strokeWidth="1" strokeLinejoin="round" /></svg>
      </div>
    </div>
  );
}

/** The reference's hero picture, rebuilt live: a real clip in a player with two glass panels whose waveform sweep and transcript marks animate. Simulated, nothing is processed. */
export function AudioHeroVisual() {
  return (
    <div className="mx-auto w-full max-w-[1020px]">
      <Scaled w={W} h={H} label="A video player with two panels: a speech enhancement waveform and a speech cleanup transcript">
        <Stage />
      </Scaled>
      <p className="m-0 mt-5 text-center text-xs leading-4 text-white/35">Sample footage. The sweep and the transcript marks are a scripted illustration: nothing is processed.</p>
    </div>
  );
}

export function AudioHeroInput() {
  return <DubInput ctaLabel="Enhance audio" steps={["Reading your link", "Choosing enhancement settings (sample)", "Preparing a sample preview"]} doneText="Demo only: this preview does not fetch your video or change any audio. Hear the original and enhanced samples further down." />;
}
