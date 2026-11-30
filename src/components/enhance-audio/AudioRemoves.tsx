"use client";

import { useEffect, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Checklist } from "./AudioFix";
import { SweepWave, useSweep } from "./AudioHero";
import { AudSection, ea } from "./Aud";

/** 0..n-1 then n (all done), one step per `ms`, only while on screen. */
function useSteps(n: number, ms: number) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [i, setI] = useState(reduced ? n : 0);
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setI((x) => (x >= n + 1 ? 0 : x + 1)), ms);
    return () => window.clearInterval(t);
  }, [inView, reduced, n, ms]);
  return { ref, i };
}

const frame = "relative h-[260px] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a] max-[480px]:h-[240px]";

function NoiseArt() {
  const reduced = useReducedMotion();
  const { ref, i } = useSteps(4, 1100);
  const [wref, inView] = useInView<HTMLDivElement>(0.2);
  const sweep = useSweep(inView && !reduced, 4200);
  const chips = ["Traffic", "Fan", "Wind", "Ambience"];
  return (
    <div ref={ref} className={frame}>
      <div ref={wref} className="absolute inset-0">
        <div className="absolute top-3 left-1/2 h-[170px] w-[104px] -translate-x-1/2 overflow-hidden rounded-xl">
          <ClipVideo {...ea("laughing")} className="size-full" />
        </div>
        <ul className="absolute top-4 left-4 m-0 flex list-none flex-col gap-1.5 p-0">
          {chips.map((c, k) => (
            <li key={c} className={`rounded-full bg-white/10 px-2.5 py-1 text-[11px] leading-none text-white/80 transition-all duration-500 ${i > k ? "line-through opacity-30" : ""}`}>{c}</li>
          ))}
        </ul>
        <div className="absolute inset-x-4 bottom-3 rounded-xl border border-white/15 bg-black/35 px-3 py-2 backdrop-blur-md">
          <SweepWave sweep={sweep} className="h-[34px]" />
        </div>
      </div>
    </div>
  );
}

function FillerArt() {
  const { ref, i } = useSteps(4, 1000);
  const words = ["um", "uh", "you know", "like"];
  return (
    <div ref={ref} className={frame}>
      <ClipVideo {...ea("ed-pod")} className="size-full" />
      <ul className="absolute top-4 left-4 m-0 flex list-none flex-wrap gap-1.5 p-0">
        {words.map((w, k) => (
          <li key={w} className={`rounded-md bg-[#eeeaea]/90 px-2 py-1 text-[11px] leading-none text-[#2b2523] transition-all duration-500 ${i > k ? "line-through opacity-40" : ""}`}>{w}</li>
        ))}
        <li className={`rounded-md bg-[#ff9a3d] px-2 py-1 text-[11px] leading-none font-semibold text-black transition-opacity duration-500 ${i > 4 ? "opacity-30" : ""}`}>0.6s</li>
      </ul>
      <Checklist compact className="absolute top-[28%] right-4 w-[52%] max-[480px]:w-[58%]" />
    </div>
  );
}

function TakesArt() {
  const { ref, i } = useSteps(2, 1500);
  return (
    <div ref={ref} className={frame}>
      <div className="absolute top-3 left-1/2 h-[236px] w-[132px] -translate-x-1/2 overflow-hidden rounded-xl max-[480px]:h-[216px]">
        <ClipVideo {...ea("ap-desk")} className="size-full" />
      </div>
      <p className="absolute top-4 right-3 m-0 w-[46%] rounded-xl bg-[#eeeaea]/92 p-2.5 text-[12px] leading-[18px] text-[#2b2523] max-[480px]:w-[44%] max-[480px]:text-[10px] max-[480px]:leading-[14px]">
        <span className={`rounded px-0.5 transition-all duration-500 ${i >= 1 ? "bg-[#f4b4b4] text-[#c0262d]" : ""} ${i >= 2 ? "line-through opacity-60" : ""}`}>So the idea is... umm, actually,</span> The easiest way to create great clips is to find the…
      </p>
    </div>
  );
}

const cards: [string, string, React.ReactNode][] = [
  ["Remove background noise", "A waterfall, traffic, the fan behind you. Stripped out without thinning the voice on top.", <NoiseArt key="n" />],
  ["Remove filler words and pauses", "“You know”, “like”, stutter repeats, and the dead air between sentences.", <FillerArt key="f" />],
  ["Remove bad takes", "Retakes, restarts, and self-corrections — flagged wherever a sentence gets started over.", <TakesArt key="b" />],
];

export function WhatItRemoves() {
  return (
    <AudSection id="ea-removes" className="min-[768px]:pb-[100px]" title="What it removes">
      <ul className="m-0 grid w-full list-none grid-cols-1 gap-8 p-0 min-[768px]:grid-cols-3 min-[768px]:gap-5">
        {cards.map(([t, p, art]) => (
          <li key={t} className="group flex flex-col gap-4">
            <div className="transition-transform duration-300 group-hover:-translate-y-1">{art}</div>
            <div className="flex flex-col gap-1.5 px-1">
              <h3 className="m-0 text-xl leading-7 font-semibold text-white">{t}</h3>
              <p className="m-0 text-sm leading-[22px] text-white/50 min-[768px]:text-base min-[768px]:leading-6">{p}</p>
            </div>
          </li>
        ))}
      </ul>
    </AudSection>
  );
}
