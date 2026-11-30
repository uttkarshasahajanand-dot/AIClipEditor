"use client";

import { useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Eyebrow, H2 } from "./shared";

function Slider({ label, value, min, max, unit = "", onChange }: { label: string; value: number; min: number; max: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between text-[14px]"><span className="text-lp-paper-ink/70">{label}</span><span className="font-mono text-[15px] font-semibold">{value}{unit}</span></span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
    </label>
  );
}

/** Time estimate with both assumptions visible and editable. It is an illustration, not a measurement. */
function Hours() {
  const [videos, setVideos] = useState(4);
  const [clips, setClips] = useState(6);
  const [manual, setManual] = useState(25);
  const [review, setReview] = useState(4);
  const total = videos * clips;
  const by = (total * manual) / 60;
  const cf = (total * review) / 60;
  return (
    <div className="rounded-[28px] bg-lp-paper-ink p-5 text-lp-ink md:p-8">
      <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-ink/50 uppercase">Estimate your time</p>
      <div className="mt-5 grid gap-5 min-[560px]:grid-cols-2">
        <div className="[&_span]:!text-lp-ink/70"><Slider label="Long videos a month" value={videos} min={1} max={20} onChange={setVideos} /></div>
        <div className="[&_span]:!text-lp-ink/70"><Slider label="Clips from each" value={clips} min={2} max={12} onChange={setClips} /></div>
      </div>
      <p className="m-0 mt-7 font-lp text-[clamp(3.2rem,8vw,5rem)] leading-none font-semibold tracking-[-0.05em]" aria-live="polite"><span className="bg-lp-blue hover:bg-lp-blue2 bg-clip-text text-transparent">{Math.max(0, by - cf).toFixed(1)} h</span><span className="ml-2 font-sans text-[15px] font-normal tracking-normal text-lp-ink/55">back every month</span></p>
      <div className="mt-5 flex flex-col gap-3">
        {[["By hand", by, "bg-lp-ink/35"], ["With ClipForge", cf, "bg-lp-blue"]].map(([l, h, c]) => (
          <div key={String(l)}>
            <div className="mb-1 flex justify-between text-[12.5px] text-lp-ink/60"><span>{l as string}</span><span className="font-mono">{(h as number).toFixed(1)} h</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-lp-ink/10"><div className={`h-full rounded-full transition-[width] duration-500 ${c}`} style={{ width: `${by ? ((h as number) / by) * 100 : 0}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-5 min-[560px]:grid-cols-2">
        <div className="[&_span]:!text-lp-ink/70"><Slider label="Min to edit a clip by hand" value={manual} min={5} max={60} onChange={setManual} /></div>
        <div className="[&_span]:!text-lp-ink/70"><Slider label="Min to review one in ClipForge" value={review} min={1} max={20} onChange={setReview} /></div>
      </div>
      <p className="m-0 mt-5 font-mono text-[11px] leading-relaxed text-lp-ink/55">An illustration from the numbers above, not a measured result. Set the two assumptions to match how you work.</p>
    </div>
  );
}

const MOMENTS = [
  { video: "scene-vlogger", pos: "50%", t: "0:42", score: 96, tag: "Hook", title: "The mistake almost everyone makes on day one", cap: "THE MISTAKE EVERYONE MAKES" },
  { video: "podcast", pos: "30%", t: "7:18", score: 91, tag: "Story", title: "How a bad first draft became the business", cap: "A BAD FIRST DRAFT" },
  { video: "gaming", pos: "50%", t: "19:04", score: 88, tag: "Insight", title: "Why most advice about this is backwards", cap: "ADVICE IS BACKWARDS" },
  { video: "ed-interview", pos: "40%", t: "31:50", score: 85, tag: "Takeaway", title: "The one rule that changed how I work", cap: "THE ONE RULE" },
];

function Moments() {
  const [i, setI] = useState(0);
  const m = MOMENTS[i];
  return (
    <div className="grid items-center gap-5 min-[560px]:grid-cols-[1fr_190px]">
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {MOMENTS.map((x, k) => (
          <li key={x.t}>
            <button type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3.5 text-left ring-1 transition-[background-color,box-shadow] duration-300 ${k === i ? "bg-lp-paper-ink text-lp-ink ring-lp-paper-ink" : "bg-lp-paper-ink/[0.05] ring-lp-paper-ink/10 hover:bg-lp-paper-ink/10"}`}>
              <span className={`grid size-10 flex-none place-items-center rounded-lg font-mono text-[14px] font-semibold ${k === i ? "bg-lp-blue text-lp-bg" : "bg-lp-paper-ink/10"}`}>{x.score}</span>
              <span className="min-w-0"><span className="block truncate text-[14px] font-medium">{x.title}</span><span className={`block font-mono text-[11px] ${k === i ? "text-lp-ink/50" : "text-lp-paper-ink/50"}`}>{x.tag} / at {x.t}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[190px] overflow-hidden rounded-2xl bg-black shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]" style={{ containerType: "inline-size" }}>
        <HVideo key={m.video} name={m.video} pos={m.pos} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <p className="absolute inset-x-[5cqw] bottom-[12cqw] m-0 text-center text-[9cqw] leading-tight font-black text-white">{m.cap}</p>
      </div>
    </div>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const PLAN: [number, string][] = [[0, "instagram"], [1, "tiktok"], [1, "youtube"], [2, "linkedin"], [3, "instagram"], [3, "tiktok"], [4, "youtube"], [5, "facebook"], [6, "tiktok"]];

function Week() {
  const [n, setN] = useState(0);
  const [busy, setBusy] = useState(false);
  const fill = () => {
    if (busy) return;
    setBusy(true);
    setN(0);
    let k = 0;
    const id = window.setInterval(() => {
      k++;
      setN(k);
      if (k >= PLAN.length) {
        window.clearInterval(id);
        setBusy(false);
      }
    }, 260);
  };
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5 md:gap-2">
        {DAYS.map((d, di) => (
          <div key={d} className="min-h-[150px] rounded-xl bg-lp-paper-ink/[0.05] p-1.5 ring-1 ring-lp-paper-ink/10 md:min-h-[190px] md:p-2.5">
            <p className="m-0 mb-2 font-mono text-[10px] tracking-wide text-lp-paper-ink/50 uppercase">{d}</p>
            <div className="flex flex-col gap-1.5">
              {PLAN.map(([day, p], k) => day === di && k < n ? <span key={k} className="hm-rise flex items-center justify-center rounded-md bg-lp-paper-ink py-1.5 text-lp-ink" style={{ animationDuration: "0.4s" }}><PlatformIcon id={p} className="size-3.5" /></span> : null)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={fill} disabled={busy} className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-lp-paper-ink px-5 text-[14px] font-semibold text-lp-ink transition-[transform,opacity] active:scale-[0.97] disabled:opacity-60">{n >= PLAN.length ? "Fill it again" : "Fill my week"}</button>
        <p className="m-0 font-mono text-[11.5px] text-lp-paper-ink/50">{n} of {PLAN.length} posts planned (demo)</p>
      </div>
    </div>
  );
}

function Story({ eyebrow, title, text, flip, children }: { eyebrow: string; title: string; text: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-14 min-[1024px]:grid-cols-2 min-[1024px]:gap-20 min-[1024px]:py-20 ${flip ? "min-[1024px]:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h3 className="m-0 font-lp text-[clamp(2rem,4.2vw,3.5rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance">{title}</h3>
        <p className="m-0 mt-5 max-w-[30rem] text-[17px] leading-relaxed text-lp-paper-ink/65">{text}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Stories() {
  return (
    <section id="teams" className="relative scroll-mt-20 bg-lp-paper py-12 text-lp-paper-ink md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full h-28 bg-gradient-to-b from-lp-bg to-lp-paper" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full z-10 h-28 bg-gradient-to-b from-lp-paper to-lp-bg2" />
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="max-w-[48rem] pt-8"><Eyebrow light>Why creators switch</Eyebrow><h2 className={H2}>Less scrubbing. More of your best material in the world.</h2></div>
        <Story eyebrow="Time" title="Get the hours back" text="Finding the good part of a long recording is the slowest step. Move the sliders and set your own assumptions to see what that is worth to you."><Hours /></Story>
        <Story flip eyebrow="Discovery" title="Your best moments, surfaced" text="Instead of scrubbing a timeline, scan a ranked list. Pick a moment and see the vertical clip it becomes."><Moments /></Story>
        <Story eyebrow="Consistency" title="A full week of posts from one sitting" text="One long recording covers a week of content. Plan it across platforms in a single pass, then adjust any day."><Week /></Story>
      </div>
    </section>
  );
}
