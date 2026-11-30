"use client";

import Link from "next/link";
import { useMemo, useRef, type ReactNode } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Eyebrow, Glow, H2 } from "./shared";
import { useLoop } from "./hooks";

const bars = (n: number, k = 0.5) => Array.from({ length: n }, (_, i) => Math.round(16 + Math.abs(Math.sin(i * k) * 38 + Math.sin(i * 1.5) * 20)));

function Tile({ id, className = "", title, text, href, label, children}: { id?: string; className?: string; title: string; text: string; href: string; label: string; children: ReactNode}) {
  const bg = "bg-lp-card ring-lp-line";
  return (
    <article id={id} className={`group/t relative flex scroll-mt-24 flex-col overflow-hidden rounded-[28px] p-5 ring-1 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 md:p-7 ${bg} ${className}`}>
      <div className="relative min-h-[170px] flex-1">{children}</div>
      <div className="mt-5">
        <h3 className="m-0 font-lp text-[clamp(1.35rem,2vw,1.75rem)] leading-tight font-semibold tracking-[-0.03em]">{title}</h3>
        <p className="m-0 mt-2 max-w-[28rem] text-[14.5px] leading-relaxed text-lp-ink/60">{text}</p>
        <Link href={href} className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-lp-sky transition-[gap] duration-300 hover:gap-2.5">{label}<span aria-hidden="true">&rarr;</span></Link>
      </div>
    </article>
  );
}

function Highlight() {
  const ref = useRef<HTMLDivElement>(null);
  const i = useLoop(ref, 1600, 4);
  const b = useMemo(() => bars(70), []);
  const marks = [[0.12, 94, "Hook"], [0.36, 88, "Story"], [0.58, 91, "Insight"], [0.82, 86, "Takeaway"]] as const;
  return (
    <div ref={ref} className="flex h-full flex-col justify-center">
      <div className="relative h-28 overflow-hidden rounded-2xl bg-lp-ink/[0.05] ring-1 ring-lp-ink/10 md:h-36">
        <div className="absolute inset-0 flex items-center gap-[3px] px-3" aria-hidden="true">{b.map((h, k) => <span key={k} className="flex-1 rounded-full bg-lp-ink/22" style={{ height: `${h}%` }} />)}</div>
        <div aria-hidden="true" className="lp-scan absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-transparent via-lp-blue2/30 to-transparent" />
        {marks.map(([at, s, t], k) => (
          <div key={t} className={`absolute inset-y-3 w-[11%] -translate-x-1/2 rounded-lg transition-[background-color,box-shadow] duration-500 ${k === i ? "bg-lp-blue/45 shadow-[inset_0_0_0_1.5px_var(--lp-blue)]" : "bg-lp-blue/15"}`} style={{ left: `${at * 100 + 5}%` }}>
            <span className={`absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-full px-2 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap ${k === i ? "bg-lp-blue text-lp-bg" : "bg-lp-ink/12 text-lp-ink/70"}`}>{t} {s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Generate() {
  const ref = useRef<HTMLDivElement>(null);
  const i = useLoop(ref, 2200, 3);
  const names = [["scene-vlogger", "50%"], ["podcast", "30%"], ["gaming", "50%"]] as const;
  return (
    <div ref={ref} className="relative flex h-[290px] items-center justify-center">
      {names.map(([n, p], k) => {
        const off = (k - i + 3) % 3;
        return (
          <div key={n} className="absolute aspect-[9/16] w-[34%] max-w-[150px] overflow-hidden rounded-2xl bg-black ring-1 ring-lp-ink/20 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translateX(${(off - 1) * 62}%) rotate(${(off - 1) * 7}deg) scale(${off === 1 ? 1.06 : 0.9})`, opacity: off === 1 ? 1 : 0.7, zIndex: off === 1 ? 2 : 1 }}>
            <HVideo name={n} pos={p} className="absolute inset-0" />
            <span className="absolute top-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-lp-sky">{[96, 91, 88][k]}</span>
          </div>
        );
      })}
      <span className="absolute right-0 bottom-0 rounded-full bg-lp-ink/10 px-3 py-1.5 font-mono text-[11px] text-lp-ink/70">8 clips from one upload</span>
    </div>
  );
}

function Captions() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 420, 40);
  const words = ["THIS", "ONE", "HABIT", "CHANGED", "EVERYTHING"];
  const w = t % 5;
  const style = Math.floor(t / 10) % 3;
  return (
    <div ref={ref} className="flex h-full items-center justify-center gap-4">
      <div className="relative aspect-[9/16] w-[46%] max-w-[170px] overflow-hidden rounded-2xl bg-black ring-1 ring-lp-ink/15" style={{ containerType: "inline-size" }}>
        <HVideo name="scene-presenter" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <p className="absolute inset-x-[5cqw] bottom-[16cqw] m-0 text-center text-[9cqw] leading-[1.1] font-black">
          {words.map((x, k) => (
            <span key={x} className={`mx-[0.7cqw] inline-block transition-all duration-150 ${style === 1 && k === w ? "scale-110 rounded-[1.5cqw] bg-lp-sky px-[1.5cqw] text-lp-bg" : style === 2 ? (k === w ? "text-lp-sky" : "text-transparent [-webkit-text-stroke:0.35cqw_white]") : k === w ? "text-lp-sky" : "text-white"}`}>{x}</span>
          ))}
        </p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {["Karaoke", "Pop", "Outline"].map((s, k) => <li key={s} className={`rounded-full px-3.5 py-2 font-mono text-[11.5px] ring-1 transition-colors duration-500 ${style === k ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-ink/60 ring-lp-ink/15"}`}>{s}</li>)}
      </ul>
    </div>
  );
}

function Reframe() {
  const ref = useRef<HTMLDivElement>(null);
  const i = useLoop(ref, 2200, 3);
  const stops = ["6%", "92%", "50%"];
  const left = (parseFloat(stops[i]) / 100) * (100 - 31.6);
  return (
    <div ref={ref} className="grid h-full grid-cols-[1.7fr_1fr] items-center gap-3">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-ink/15">
        <HVideo name="auto-edit" className="absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-y-0 rounded border-2 border-lp-blue shadow-[0_0_0_999px_rgb(0_0_0/0.5)] transition-[left] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: `${left}%`, width: "31.6%" }} />
      </div>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[96px] overflow-hidden rounded-xl bg-black ring-1 ring-lp-blue/60">
        <HVideo name="auto-edit" pos={stops[i]} className="absolute inset-0" />
      </div>
    </div>
  );
}

function Aspect() {
  const ref = useRef<HTMLDivElement>(null);
  const i = useLoop(ref, 1700, 4);
  const R = [["9:16", 9, 16], ["1:1", 1, 1], ["4:5", 4, 5], ["16:9", 16, 9]] as const;
  const [l, w, h] = R[i];
  return (
    <div ref={ref} className="flex h-full min-h-[190px] flex-col items-center justify-center gap-3">
      <div className="relative flex h-[150px] w-full items-center justify-center">
        <div className="relative overflow-hidden rounded-xl bg-black ring-2 ring-lp-blue2/70 transition-[width,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ height: w >= h ? (w === h ? 120 : 84) : 150, width: w >= h ? (w === h ? 120 : 150) : (150 * w) / h }}>
          <HVideo name="scene-vlogger" className="absolute inset-0" />
        </div>
      </div>
      <div className="flex gap-1.5">{R.map(([a], k) => <span key={a} className={`rounded-full px-3 py-1 font-mono text-[11px] ring-1 transition-colors ${k === i ? "bg-lp-blue2 text-lp-bg ring-lp-blue2" : "text-lp-ink/55 ring-lp-ink/15"}`}>{a}</span>)}</div>
      <span className="sr-only">{l}</span>
    </div>
  );
}

function Edit() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 700, 8);
  const b = useMemo(() => bars(60, 0.55), []);
  const s = [10, 22, 16, 30, 24, 12, 18, 26][t];
  const e = [70, 62, 78, 66, 84, 74, 72, 68][t];
  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-3">
      <div className="relative h-20 overflow-hidden rounded-xl bg-lp-ink/[0.05] ring-1 ring-lp-ink/10">
        <div className="absolute inset-0 flex items-center gap-[2px] px-2" aria-hidden="true">{b.map((h, k) => <span key={k} className="flex-1 rounded-full bg-lp-ink/22" style={{ height: `${h}%` }} />)}</div>
        <div className="absolute inset-y-0 border-x-4 border-y-2 border-lp-sky bg-lp-sky/12 transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: `${s}%`, width: `${e - s}%` }} />
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-lp-ink/[0.06] px-3 py-2.5 ring-1 ring-lp-ink/10"><span className="font-mono text-[10.5px] text-lp-ink/55">TITLE</span><span className="min-w-0 flex-1 truncate text-[13.5px]">The mistake almost everyone makes</span><span className="font-mono text-[11px] text-lp-sky">{Math.round((e - s) * 0.42)}s</span></div>
    </div>
  );
}

function Publish() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 900, 10);
  const list = ["youtube", "instagram", "tiktok", "facebook"];
  return (
    <div ref={ref} className="flex h-full items-center"><ul className="m-0 flex w-full list-none flex-col justify-center gap-2 p-0">
      {list.map((p, k) => {
        const prog = Math.min(1, Math.max(0, (t - k * 1.5) / 3));
        return (
          <li key={p} className="flex items-center gap-3 rounded-xl bg-lp-ink/[0.05] px-3 py-2.5 ring-1 ring-lp-ink/10">
            <PlatformIcon id={p} className="size-4 flex-none text-lp-ink/80" />
            <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full rounded-full bg-lp-blue transition-[width] duration-700" style={{ width: `${prog * 100}%` }} /></div>
            <span className={`w-16 text-right font-mono text-[10px] ${prog >= 1 ? "text-lp-sky" : "text-lp-ink/55"}`}>{prog >= 1 ? "Ready" : prog > 0 ? "Preparing" : "Queued"}</span>
          </li>
        );
      })}
    </ul></div>
  );
}

function Schedule() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 1400, 4);
  return (
    <div ref={ref} className="flex h-full items-center">
      <div className="grid w-full grid-cols-7 gap-1.5">
        {Array.from({ length: 14 }, (_, d) => (
          <div key={d} className={`relative flex aspect-square items-start justify-start rounded-lg p-1 text-[10px] ring-1 transition-colors duration-500 ${d === 3 + t ? "bg-lp-blue/25 ring-lp-blue" : "bg-lp-ink/[0.05] ring-lp-ink/10"}`}>
            <span className="text-lp-ink/55">{d + 1}</span>
            {d === 3 + t && <span className="absolute inset-x-1 bottom-1 h-2 rounded bg-lp-blue" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Many() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 500, 14);
  return (
    <div ref={ref} className="flex h-full items-center gap-4">
      <div className="relative aspect-video w-[34%] flex-none overflow-hidden rounded-xl bg-black ring-1 ring-lp-ink/15"><HVideo name="scene-sofa-trio" className="absolute inset-0" /></div>
      <svg viewBox="0 0 40 20" className="w-8 flex-none text-lp-sky" fill="none" aria-hidden="true"><path d="M2 10h32m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5">
        {Array.from({ length: 6 }, (_, k) => (
          <div key={k} className={`aspect-[9/16] rounded-md ring-1 transition-[opacity,transform,background-color] duration-500 ${t > k ? "translate-y-0 bg-lp-blue/30 opacity-100 ring-lp-blue/60" : "translate-y-2 bg-lp-ink/10 opacity-40 ring-lp-ink/10"}`} />
        ))}
      </div>
    </div>
  );
}

export function Bento() {
  return (
    <section id="features" className="relative scroll-mt-20 bg-lp-bg2 py-20 text-lp-ink md:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="max-w-[52rem]">
          <Eyebrow>What it does</Eyebrow>
          <h2 className={H2}>Everything between a raw recording and <Glow>a posted clip.</Glow></h2>
        </div>
        <div className="mt-12 grid gap-3 md:gap-4 min-[1024px]:grid-cols-12 min-[1024px]:mt-16">
          <Tile className="min-[1024px]:col-span-7" title="Finds the moments worth keeping" text="The whole recording is scanned and every moment gets a score and a category: hook, story, insight, takeaway." href="/features/clipanything" label="How highlight detection works"><Highlight /></Tile>
          <Tile className="min-[1024px]:col-span-5" title="Cuts a stack of clips" text="One upload becomes several finished clips, ranked so the strongest are on top." href="/features/clipanything" label="See clip generation"><Generate /></Tile>
          <Tile id="captions" className="min-[1024px]:col-span-4" title="Captions with a style" text="Words light up as they are spoken. Switch between karaoke, pop and outline." href="/features/captions" label="Explore captions"><Captions /></Tile>
          <Tile className="min-[1024px]:col-span-4" title="Reframes around the speaker" text="Landscape in, vertical out. The crop follows whoever is talking." href="/features/ai-reframe" label="Explore reframing"><Reframe /></Tile>
          <Tile className="min-[1024px]:col-span-4" title="Every aspect ratio" text="9:16, 1:1, 4:5 and 16:9 from the same moment, in one click." href="/features/ai-reframe" label="See ratios"><Aspect /></Tile>
          <Tile id="ai-editor" className="min-[1024px]:col-span-5" title="Edit without an editing suite" text="Drag the trim handles, rename the clip and fix the captions. The preview updates as you go." href="/features/ai-video-editor" label="Open the editor"><Edit /></Tile>
          <Tile className="min-[1024px]:col-span-4" title="Ready for every platform" text="Pick where each clip goes and get the right format and caption length for it." href="/features/calendar" label="See publishing"><Publish /></Tile>
          <Tile className="min-[1024px]:col-span-3" title="Schedule it" text="Line posts up on a calendar and drag them between days." href="/features/calendar" label="See the calendar"><Schedule /></Tile>
          <Tile className="min-[1024px]:col-span-12" title="One video. Many pieces of content." text="Every long recording holds a week of posts. ClipForge turns the hunt for them into a review." href="/app" label="Try it in the studio"><Many /></Tile>
        </div>
      </div>
    </section>
  );
}
