"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useState } from "react";
import { PLATFORMS, PlatformIcon } from "@/components/calendar/Platforms";
import { LogoMark } from "@/components/ui/Logo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Scaled, twPoster } from "./Tw";

const STEPS: { label: string; code: string; on: string[] }[] = [
  { label: "Send video URL", code: 'POST /v1/projects  { "videoUrl": "https://…/episode-42" }', on: ["entry", "cms"] },
  { label: "Process video", code: 'GET /v1/projects/prj_42  →  { "status": "processing" }', on: ["forge"] },
  { label: "Generate clips", code: 'GET /v1/projects/prj_42  →  { "status": "done", "clips": 8 }', on: ["review"] },
  { label: "Retrieve results", code: "GET /v1/projects/prj_42/clips  →  [ { id, title, url } ]", on: ["adobe", "cms"] },
  { label: "Share with team", code: 'POST /v1/shares  { "team": "your-team", "clips": 8 }', on: ["share", "social", "cal"] },
];

const box = "absolute flex items-center justify-center rounded-lg border bg-[#16161a] text-center text-white transition-[box-shadow,border-color] duration-500";
const lbl = "absolute text-[9px] leading-3 text-white/60";

function Flow({ on }: { on: string[] }) {
  const lit = (k: string) => (on.includes(k) ? "border-white shadow-[0_0_24px_rgb(255_255_255/0.28)]" : "border-white/20");
  const line = (k: string[]) => (k.some((x) => on.includes(x)) ? "#fff" : "rgb(255 255 255 / 0.28)");
  const dash = "tw-flow-line motion-safe:animate-[tw-flow_0.9s_linear_infinite]";
  return (
    <div className="relative h-[402px] w-[646px]">
      <svg className="absolute inset-0" width="646" height="402" viewBox="0 0 646 402" fill="none" strokeWidth="1.4" strokeDasharray="5 3" aria-hidden="true">
        <defs><marker id="tw-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="context-stroke" /></marker></defs>
        <path className={dash} d="M14 64H66" stroke={line(["entry"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M166 56H284" stroke={line(["cms", "adobe"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M448 54H556V112" stroke={line(["adobe", "social"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M116 84V198" stroke={line(["cms", "forge"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M196 232H262" stroke={line(["forge", "review"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M376 232H412V84" stroke={line(["review", "adobe"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M116 262V312H322V282" stroke={line(["share"])} markerEnd="url(#tw-arrow)" />
        <path className={dash} d="M322 312H420V334" stroke={line(["cal", "share"])} markerEnd="url(#tw-arrow)" />
      </svg>
      <span className={`${lbl} top-[26px] left-[10px]`}>Video created &amp; stored</span>
      <div className={`${box} ${lit("cms")} top-[42px] left-[70px] h-[44px] w-[96px] text-[12px] font-semibold`}>CMS/MAM</div>
      <span className={`${lbl} top-[22px] left-[182px] w-[90px] text-center`}>Automatic archiving of clips</span>
      <div className={`${box} ${lit("adobe")} top-[28px] left-[290px] h-[56px] w-[158px] text-[12px] leading-4 font-semibold`}>Adobe Premiere Pro or DaVinci Resolve</div>
      <span className={`${lbl} top-[88px] left-[560px]`}>Post to social</span>
      <div className={`absolute top-[112px] left-[484px] grid w-[150px] grid-cols-4 gap-2 transition-opacity duration-500 ${on.includes("social") ? "opacity-100" : "opacity-60"}`}>
        {PLATFORMS.map((p) => (
          <span key={p.id} className="grid size-8 place-items-center rounded-full bg-[#1d1d20] ring-1 ring-white/15"><PlatformIcon id={p.id} size={16} /></span>
        ))}
      </div>
      <span className={`${lbl} top-[132px] left-[12px] w-[96px] text-right`}>Automatic API ingestion</span>
      <div className={`${box} ${lit("forge")} top-[200px] left-[44px] h-[64px] w-[152px] gap-2 rounded-xl text-[15px] font-semibold`}>
        <LogoMark className="size-6" />ClipForge
      </div>
      <div className={`absolute top-[148px] left-[270px] flex h-[62px] items-end justify-center transition-opacity duration-500 ${on.includes("review") ? "opacity-100" : "opacity-60"}`} aria-hidden="true">
        {["wall-pod2", "podcast", "ap-talk"].map((n, i) => (
          <img key={n} src={twPoster(n)} alt="" className="-ml-5 h-[62px] w-[38px] rounded-md border-2 border-[#111113] object-cover first:ml-0" style={{ transform: `rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -4 : 0}px)` }} />
        ))}
      </div>
      <div className={`${box} ${lit("review")} top-[212px] left-[264px] h-[56px] w-[112px] text-[12px] leading-4 font-semibold`}>Review generated clips</div>
      <span className={`${lbl} top-[298px] left-[160px] ${on.includes("share") ? "text-white" : ""}`}>Share with team</span>
      <div className={`absolute top-[336px] left-[380px] h-[58px] w-[260px] overflow-hidden rounded-lg border bg-[#16161a] p-2 transition-[box-shadow,border-color] duration-500 ${lit("cal")}`} aria-hidden="true">
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }, (_, i) => (
            <span key={i} className={`h-2.5 rounded-[2px] ${[2, 5, 9, 12, 16, 19].includes(i) ? "bg-[#6a2cff]/80" : "bg-white/10"}`} />
          ))}
        </div>
      </div>
      <span className={`${lbl} top-[340px] left-[250px] w-[124px] text-right`}>Post using ClipForge&apos;s social calendar</span>
    </div>
  );
}

/** The reference's workflow picture, redrawn live; the numbered steps below it walk through an illustrative request flow. There is no API in this preview. */
export function ApiFlow() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || reduced || !auto) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % STEPS.length), 2600);
    return () => window.clearInterval(t);
  }, [inView, reduced, auto]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[646px]">
      <Scaled w={646} h={402} label="Workflow: a CMS sends video to ClipForge through the API, clips are reviewed, archived to Premiere or DaVinci, shared with the team and posted to social">
        <Flow on={STEPS[i].on} />
      </Scaled>
      <ol className="m-0 mt-3 flex list-none flex-wrap justify-center gap-1.5 p-0" aria-label="Workflow steps">
        {STEPS.map((s, k) => (
          <li key={s.label}>
            <button type="button" aria-current={i === k ? "step" : undefined} onClick={() => { setAuto(false); setI(k); }} className={`cursor-pointer rounded-full px-3 py-1.5 text-xs leading-4 transition-colors ${i === k ? "bg-white text-black" : "bg-white/[0.07] text-white/70 hover:bg-white/15"}`}>
              {k + 1}. {s.label}
            </button>
          </li>
        ))}
      </ol>
      <p className="m-0 mt-2 overflow-x-auto rounded-lg bg-black/50 px-3 py-2 font-mono text-[11px] leading-5 whitespace-nowrap text-[#9be7b0]" role="status">
        <span className="text-white/35"># illustrative, no real API · </span>
        {STEPS[i].code}
      </p>
    </div>
  );
}
