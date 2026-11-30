"use client";

import { useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { AudSection, ea } from "./Aud";

const FORMATS: { label: string; clip: string }[] = [
  { label: "Podcasts", clip: "wall-pod2" },
  { label: "Interviews", clip: "ed-interview" },
  { label: "Creator videos", clip: "studio-vlog" },
  { label: "Tutorials", clip: "wall-lecturer" },
  { label: "Team meetings", clip: "wall-webinar" },
  { label: "Courses", clip: "wall-teacher" },
];
const N = FORMATS.length;
const STEP = 436; // 416px card + 20px gap, as on the reference

const arrow = "grid size-9 cursor-pointer place-items-center rounded-full bg-[#2a2a2d] text-white transition-colors hover:bg-[#3a3a3e]";

/** The reference's card carousel: three copies of six cards so it loops, two 36px arrows slide it one card. */
export function AudioFormats() {
  const [i, setI] = useState(N + 2);
  const [anim, setAnim] = useState(true);

  const go = (d: number) => {
    setAnim(true);
    setI((x) => x + d);
  };
  const settle = () => {
    if (i >= 2 * N || i < N) {
      setAnim(false);
      setI((x) => (x >= 2 * N ? x - N : x + N));
    }
  };

  return (
    <AudSection id="ea-formats" title="Crisp and clean audio for every format" className="overflow-hidden min-[768px]:pb-[148px]">
      <div className="relative" style={{ marginLeft: "calc(50% - 50vw)", width: "100vw" }}>
        <div className="overflow-hidden">
          <ul
            className={`m-0 flex list-none gap-5 p-0 ${anim ? "transition-transform duration-500 ease-out motion-reduce:transition-none" : ""}`}
            style={{ transform: `translateX(calc(15vw - ${i * STEP}px))`, width: N * 3 * STEP }}
            onTransitionEnd={settle}
          >
            {Array.from({ length: N * 3 }, (_, k) => {
              const f = FORMATS[k % N];
              return (
                <li key={k} className="h-[300px] w-[416px] flex-none max-[480px]:h-[260px] max-[480px]:w-[320px]" aria-hidden={k < N || k >= 2 * N}>
                  <div className="group relative size-full overflow-hidden rounded-[20px] bg-[#1a1a1a]">
                    <ClipVideo {...ea(f.clip)} className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
                    <span className="absolute bottom-4 left-4 rounded-lg bg-black/45 px-3 py-1.5 text-base leading-6 text-white/90 backdrop-blur-md">{f.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-[18px]">
        <button type="button" aria-label="Previous format" onClick={() => go(-1)} className={arrow}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button type="button" aria-label="Next format" onClick={() => go(1)} className={arrow}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </AudSection>
  );
}
