"use client";

import { useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SweepWave, useSweep } from "./AudioHero";
import { AudSection, ea } from "./Aud";

/** The checklist used by the "Fix the sound" card and the "filler words" card: counts, a check each, and a Remove all button. */
export function Checklist({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [done, setDone] = useState(false);
  const rows: [number, string][] = compact ? [[6, "pauses"], [15, "filler words"]] : [[6, "pauses"], [15, "filler words"], [4, "bad takes"]];
  return (
    <div className={`rounded-xl border border-white/25 bg-[rgb(80_60_50/0.55)] p-3 text-left backdrop-blur-xl ${className}`}>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {rows.map(([n, l]) => (
          <li key={l} className="flex items-center gap-2 text-[13px] leading-5 text-white">
            <span aria-hidden="true" className={`grid size-4 place-items-center rounded-[4px] text-[10px] font-bold text-black transition-colors ${done ? "bg-white/30" : "bg-white"}`}>{done ? "" : "✓"}</span>
            <span className={`font-semibold transition-colors ${done ? "text-white/40" : "text-[#c8f560]"}`}>{done ? 0 : n}</span>
            <span className={done ? "text-white/40" : ""}>{l}</span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setDone((v) => !v)} aria-pressed={done} className="mt-2.5 h-8 w-full cursor-pointer rounded-lg bg-white text-[13px] font-medium text-black transition-colors hover:bg-white/85">
        {done ? "Restore all" : "Remove all"}
      </button>
      <p role="status" className="sr-only">{done ? "All flagged sections removed (demo)" : "Flagged sections ready to remove"}</p>
    </div>
  );
}

function EnhanceCard() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const sweep = useSweep(inView && !reduced, 4600);
  return (
    <div ref={ref} className="relative aspect-[590/400] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a]">
      <ClipVideo {...ea("wall-vlog")} className="size-full" />
      <div className="absolute inset-x-[5%] bottom-[7%] rounded-2xl border border-white/20 bg-black/30 px-4 py-3 backdrop-blur-xl">
        <SweepWave sweep={sweep} className="h-[44px]" />
      </div>
    </div>
  );
}

function CleanupCard() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const reduced = useReducedMotion();
  const struck = inView && !reduced;
  return (
    <div ref={ref} className="relative aspect-[590/400] w-full overflow-hidden rounded-[20px] bg-[#1a1a1a]">
      <ClipVideo {...ea("ap-talk")} className="size-full" />
      <p className="absolute top-[7%] right-[5%] m-0 w-[52%] rounded-xl bg-[#eeeaea]/90 p-3 text-[13px] leading-5 text-[#2b2523] max-[520px]:text-[11px] max-[520px]:leading-4">
        So, <span className={`transition-all duration-700 ${struck ? "line-through opacity-50" : ""}`}>ummm, like</span> I&apos;ve been really <span className="rounded bg-black/10 px-1 text-[10px]">0.6s</span> into podcasts lately, you
      </p>
      <Checklist className="absolute right-[5%] bottom-[7%] w-[46%] max-[520px]:w-[54%]" />
    </div>
  );
}

const cols: [string, string, React.ReactNode][] = [
  ["Speech Enhancement", "Recordings often happen anywhere — kitchen, car, runway. The voice returns to the front, and the setting stops competing with your words.", <EnhanceCard key="e" />],
  ["Speech Cleanup", "Restarts, dead air, and half-thoughts fill first takes; cutting them out manually is the slowest edit part. That pass is done for you.", <CleanupCard key="c" />],
];

export function AudioFix() {
  return (
    <AudSection id="ea-fix" className="min-[768px]:pb-[85px]" title="Fix the sound, tighten the delivery" text="Speech Enhancement and Speech Cleanup run on the same upload, finishing different parts of one job.">
      <ul className="m-0 grid w-full list-none grid-cols-1 gap-8 p-0 min-[768px]:grid-cols-2 min-[768px]:gap-5">
        {cols.map(([t, p, art]) => (
          <li key={t} className="flex flex-col gap-4">
            {art}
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
