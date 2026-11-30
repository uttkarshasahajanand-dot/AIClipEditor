"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Eyebrow, Glow, H2 } from "./shared";

const CLIPS = [
  { video: "scene-vlogger", pos: "50%", title: "The mistake almost everyone makes", cap: "The mistake almost everyone makes on day one." },
  { video: "podcast", pos: "30%", title: "How a bad draft became the business", cap: "A bad first draft turned into the whole business." },
  { video: "gaming", pos: "50%", title: "Why most advice is backwards", cap: "Most advice about this is backwards." },
];

const PLATS = [
  { id: "youtube", name: "YouTube Shorts", ratio: "9:16", limit: 100, tint: "#D6C3A0", note: "Title and description" },
  { id: "instagram", name: "Instagram Reels", ratio: "9:16", limit: 2200, tint: "#D6C3A0", note: "Caption and hashtags" },
  { id: "tiktok", name: "TikTok", ratio: "9:16", limit: 2200, tint: "#8F8268", note: "Caption and hashtags" },
  { id: "facebook", name: "Facebook Reels", ratio: "9:16", limit: 2200, tint: "#B9A57F", note: "Caption" },
] as const;

type Stage = "idle" | "preparing" | "uploading" | "done";
const LABEL: Record<Stage, string> = { idle: "Not sent", preparing: "Preparing", uploading: "Uploading", done: "Ready (demo)" };

/** A front-end walkthrough of publishing. It never contacts any platform. */
export function Publishing() {
  const [clip, setClip] = useState(0);
  const [on, setOn] = useState<string[]>(["youtube", "instagram", "tiktok"]);
  const [stage, setStage] = useState<Record<string, Stage>>({});
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const run = () => {
    if (running || !on.length) return;
    setRunning(true);
    setStage(Object.fromEntries(on.map((p) => [p, "preparing" as Stage])));
    on.forEach((p, k) => {
      timers.current.push(window.setTimeout(() => setStage((s) => ({ ...s, [p]: "uploading" })), 900 + k * 500));
      timers.current.push(window.setTimeout(() => {
        setStage((s) => ({ ...s, [p]: "done" }));
        if (k === on.length - 1) setRunning(false);
      }, 2400 + k * 500));
    });
  };

  const c = CLIPS[clip];
  return (
    <section id="workflow" className="relative scroll-mt-20 bg-lp-bg2 py-20 text-lp-ink md:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="grid gap-6 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-8"><Eyebrow>Publishing</Eyebrow><h2 className={H2}>One clip, formatted for <Glow>every feed.</Glow></h2></div>
          <p className="m-0 text-[16px] leading-relaxed text-lp-ink/60 min-[1024px]:col-span-4">Pick a clip, pick platforms and press publish. This walkthrough is a front-end demonstration: nothing is sent to any social network.</p>
        </div>

        <div className="mt-12 grid gap-6 min-[1024px]:grid-cols-[1fr_minmax(0,1.15fr)] min-[1024px]:gap-10">
          <div className="flex flex-col gap-5">
            <div>
              <p className="m-0 mb-3 font-mono text-[11px] tracking-[0.14em] text-lp-ink/55 uppercase">1. Clip</p>
              <div className="grid grid-cols-3 gap-2.5">
                {CLIPS.map((x, i) => (
                  <button key={x.video} type="button" aria-pressed={i === clip} onClick={() => { setClip(i); setStage({}); }} className={`relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl bg-black ring-2 transition-[box-shadow,transform] duration-300 ${i === clip ? "scale-[1.02] ring-lp-blue" : "ring-transparent hover:ring-lp-ink/30"}`}>
                    <HVideo name={x.video} pos={x.pos} className="absolute inset-0" active={i === clip} />
                    <span className="sr-only">{x.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="m-0 mb-3 font-mono text-[11px] tracking-[0.14em] text-lp-ink/55 uppercase">2. Platforms</p>
              <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 min-[520px]:grid-cols-2">
                {PLATS.map((p) => {
                  const sel = on.includes(p.id);
                  return (
                    <li key={p.id}>
                      <button type="button" aria-pressed={sel} onClick={() => { setOn((l) => (sel ? l.filter((x) => x !== p.id) : [...l, p.id])); setStage({}); }} className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3.5 text-left ring-1 transition-[background-color,box-shadow] duration-300 ${sel ? "bg-lp-blue/12 ring-lp-blue/70" : "bg-lp-ink/[0.04] ring-lp-ink/10 hover:bg-lp-ink/[0.08]"}`}>
                        <span className="grid size-10 flex-none place-items-center rounded-xl text-lp-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-5" /></span>
                        <span className="min-w-0 flex-1"><span className="block text-[14px] font-medium">{p.name}</span><span className="block font-mono text-[10.5px] text-lp-ink/55">{p.ratio} / {p.note}</span></span>
                        <span className={`grid size-5 flex-none place-items-center rounded-full ${sel ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-ink/25"}`}>{sel && <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden="true"><path d="m3.5 8.4 3 3 6-6.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={run} disabled={running || !on.length} className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-lp-blue hover:bg-lp-blue2 px-6 text-[15px] font-semibold text-lp-bg transition-[transform,opacity] active:scale-[0.97] disabled:opacity-50">{running ? "Publishing (demo)..." : `Publish to ${on.length} (demo)`}</button>
              <Link href="/app/publish" className="text-[14px] font-medium text-lp-sky underline-offset-4 hover:underline">Open the real composer</Link>
            </div>
          </div>

          <div className="rounded-[28px] bg-lp-card p-5 ring-1 ring-lp-ink/10 md:p-7">
            <div className="grid items-center gap-6 min-[640px]:grid-cols-[200px_1fr]">
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[200px] overflow-hidden rounded-[22px] bg-black ring-1 ring-lp-ink/15" style={{ containerType: "inline-size" }}>
                <HVideo name={c.video} pos={c.pos} className="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <p className="absolute inset-x-[5cqw] bottom-[8cqw] m-0 text-[7.5cqw] leading-snug font-semibold text-white">{c.cap}</p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0" aria-live="polite">
                {PLATS.filter((p) => on.includes(p.id)).map((p) => {
                  const s = stage[p.id] ?? "idle";
                  return (
                    <li key={p.id} className="rounded-2xl bg-lp-ink/[0.05] p-3.5 ring-1 ring-lp-ink/10">
                      <div className="flex items-center gap-3"><PlatformIcon id={p.id} className="size-4 flex-none" /><span className="min-w-0 flex-1 truncate text-[13.5px] font-medium">{p.name}</span><span className={`font-mono text-[11px] ${s === "done" ? "text-lp-sky" : "text-lp-ink/55"}`}>{LABEL[s]}</span></div>
                      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full rounded-full bg-lp-blue transition-[width] duration-700 ease-out" style={{ width: s === "idle" ? "0%" : s === "preparing" ? "25%" : s === "uploading" ? "70%" : "100%" }} /></div>
                    </li>
                  );
                })}
                {!on.length && <li className="rounded-2xl bg-lp-ink/[0.04] p-4 text-[13.5px] text-lp-ink/50">Choose at least one platform.</li>}
              </ul>
            </div>
            <p className="m-0 mt-5 border-t border-lp-ink/10 pt-4 font-mono text-[11px] leading-relaxed text-lp-ink/55">Statuses here are simulated. &ldquo;Ready (demo)&rdquo; never means a post exists on a real account.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
