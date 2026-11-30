"use client";

import { useState } from "react";
import { Em, Eyebrow } from "./primitives";

const POINTS = [
  ["Get the hours back", "Stop scrubbing through a long recording to find the good part. ClipForge proposes the moments and you approve them."],
  ["Post more, from what you already have", "One interview, talk or stream becomes a stack of clips, each with captions and the right frame for its platform."],
  ["Keep the workflow in one place", "Cut, caption, reframe, schedule and track status without hopping between five tools."],
];

function Slider({ label, value, min, max, unit, onChange }: { label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between text-[14px]"><span className="text-hm-ink/75">{label}</span><span className="font-mono text-[15px] text-hm-lime">{value}{unit}</span></span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#c8ff3a]" />
    </label>
  );
}

/** A transparent estimate, not a claim: the maths and both assumptions are on screen and editable. */
export function Benefits() {
  const [videos, setVideos] = useState(4);
  const [clips, setClips] = useState(6);
  const [manual, setManual] = useState(25);
  const [review, setReview] = useState(4);
  const total = videos * clips;
  const manualH = (total * manual) / 60;
  const cfH = (total * review) / 60;
  const saved = Math.max(0, manualH - cfH);
  const pct = manualH ? Math.round((saved / manualH) * 100) : 0;
  return (
    <section id="benefits" className="scroll-mt-16 bg-hm-bg py-20 text-hm-ink md:py-32">
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-4 min-[1024px]:grid-cols-[1fr_minmax(0,560px)] min-[1024px]:gap-16 min-[1024px]:px-8">
        <div>
          <Eyebrow>Why it pays off</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">Less scrubbing. <Em className="text-hm-lime">More publishing.</Em></h2>
          <ol className="m-0 mt-10 flex list-none flex-col gap-8 p-0">
            {POINTS.map(([h, t], i) => (
              <li key={h} className="flex gap-5">
                <span className="font-display text-[44px] leading-none text-hm-lime/80">0{i + 1}</span>
                <div><h3 className="m-0 text-[20px] font-semibold tracking-tight">{h}</h3><p className="m-0 mt-2 max-w-[30rem] text-[15.5px] leading-relaxed text-hm-ink/60">{t}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-[28px] bg-hm-card p-5 ring-1 ring-hm-ink/10 md:p-8">
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-hm-ink/55 uppercase">Estimate your time saved</p>
          <div className="mt-6 flex flex-col gap-6">
            <Slider label="Long videos a month" value={videos} min={1} max={20} unit="" onChange={setVideos} />
            <Slider label="Clips you want from each" value={clips} min={2} max={12} unit="" onChange={setClips} />
          </div>
          <div className="mt-8 rounded-2xl bg-hm-bg p-5 ring-1 ring-hm-ink/10">
            <p className="m-0 font-display text-[clamp(3rem,7vw,4.5rem)] leading-none text-hm-lime" aria-live="polite">{saved.toFixed(1)}<span className="ml-2 font-sans text-[16px] text-hm-ink/55">hours back a month</span></p>
            <div className="mt-5 flex flex-col gap-3">
              {[["By hand", manualH, "bg-hm-ink/35"], ["With ClipForge", cfH, "bg-hm-lime"]].map(([l, h, c]) => (
                <div key={String(l)}>
                  <div className="mb-1 flex justify-between text-[12.5px] text-hm-ink/60"><span>{l as string}</span><span className="font-mono">{(h as number).toFixed(1)} h</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-hm-ink/10"><div className={`h-full rounded-full transition-[width] duration-500 ${c}`} style={{ width: `${manualH ? ((h as number) / manualH) * 100 : 0}%` }} /></div>
                </div>
              ))}
            </div>
            <p className="m-0 mt-4 text-[13px] text-hm-ink/55">{total} clips a month, about {pct}% less time.</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <Slider label="Minutes to edit a clip by hand" value={manual} min={5} max={60} unit=" min" onChange={setManual} />
            <Slider label="Minutes to review one in ClipForge" value={review} min={1} max={20} unit=" min" onChange={setReview} />
          </div>
          <p className="m-0 mt-5 font-mono text-[11px] leading-relaxed text-hm-ink/55">An illustration from the numbers above, not a measured result. Change the two assumptions to match how you work.</p>
        </div>
      </div>
    </section>
  );
}
