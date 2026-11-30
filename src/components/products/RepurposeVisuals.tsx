"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Icon } from "@/components/studio/ui";
import { poster } from "@/data/home";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { Chip, Note, Reveal } from "./kit";
import { CARD } from "./styles";

const OUT: { id: PlatformId; name: string; ratio: string; w: number; h: number; v: string; pos: string; line: string }[] = [
  { id: "tiktok", name: "TikTok", ratio: "9:16", w: 9, h: 16, v: "podcast", pos: "30%", line: "Full-screen vertical" },
  { id: "instagram", name: "Instagram Reels", ratio: "9:16", w: 9, h: 16, v: "scene-vlogger", pos: "50%", line: "Captions above the interface" },
  { id: "youtube", name: "YouTube Shorts", ratio: "9:16", w: 9, h: 16, v: "scene-speaker", pos: "50%", line: "Room for the title row" },
  { id: "linkedin", name: "LinkedIn", ratio: "1:1", w: 1, h: 1, v: "ed-interview", pos: "40%", line: "Square for the feed" },
  { id: "facebook", name: "Facebook", ratio: "4:5", w: 4, h: 5, v: "auto-edit", pos: "50%", line: "Portrait for the feed" },
];

/** Hero visual: one source recording branches into five platform-shaped outputs. */
export function BranchDiagram() {
  const reduced = useReducedMotion();
  return (
    <div className={`${CARD} p-4 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] md:p-6`}>
      <div className="grid gap-4 min-[640px]:grid-cols-[minmax(0,1fr)_48px_minmax(0,1.15fr)] min-[640px]:gap-0">
        <div className="flex flex-col justify-center">
          <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line">
            <HVideo name="scene-sofa-trio" className="absolute inset-0" />
            <span className="absolute top-2.5 left-2.5 rounded bg-black/65 px-2 py-1 font-mono text-[10.5px] text-white backdrop-blur-sm">Source / 16:9</span>
          </div>
          <p className="m-0 mt-3 text-[14px] font-medium">Panel discussion, 38:20</p>
          <p className="m-0 text-[12.5px] text-lp-muted">One recording</p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 100 412" preserveAspectRatio="none" className="hidden h-[412px] w-full min-[640px]:block">
          {OUT.map((o, i) => (
            <path key={o.id} d={`M0 206 C 55 206, 45 ${38 + i * 84}, 100 ${38 + i * 84}`} fill="none" stroke="#D6C3A0" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 6" vectorEffect="non-scaling-stroke">
              {!reduced && <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.4s" repeatCount="indefinite" />}
            </path>
          ))}
        </svg>
        <ul className="m-0 grid list-none gap-2 p-0">
          {OUT.map((o, i) => (
            <li key={o.id} className="min-[640px]:h-[76px]">
              <Reveal delay={i * 90} className="h-full">
                <div className="flex h-full items-center gap-3 rounded-xl bg-lp-bg p-2 ring-1 ring-lp-line">
                  <span className="relative block h-[60px] flex-none overflow-hidden rounded-md bg-black ring-1 ring-lp-line" style={{ aspectRatio: `${o.w} / ${o.h}` }}>
                    <HVideo name={o.v} pos={o.pos} active={false} className="absolute inset-0" />
                  </span>
                  <span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[14px] font-medium"><PlatformIcon id={o.id} className="size-4 flex-none text-lp-text2" /><span className="truncate">{o.name}</span></span><span className="block truncate text-[12px] text-lp-muted">{o.line}</span></span>
                  <span className="flex-none rounded-md bg-lp-ink/10 px-2 py-1 font-mono text-[11px] text-lp-text2">{o.ratio}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const SAMPLE: Record<PlatformId, { v: string; pos: string; caption: string; tags: string }> = {
  instagram: { v: "scene-vlogger", pos: "50%", caption: "The one habit that changed how I plan my week. Save this for Monday.", tags: "#planning #creator #reels" },
  tiktok: { v: "podcast", pos: "30%", caption: "Nobody talks about this part of the process.", tags: "#behindthescenes #podcast" },
  youtube: { v: "scene-speaker", pos: "50%", caption: "How a bad first draft became the whole business", tags: "#shorts #storytime" },
  facebook: { v: "auto-edit", pos: "50%", caption: "A short idea from our latest conversation. Worth two minutes.", tags: "#interview" },
  linkedin: { v: "ed-interview", pos: "40%", caption: "One lesson from a long interview: be specific about the problem before you pitch the answer.", tags: "#leadership #video" },
  x: { v: "scene-presenter", pos: "50%", caption: "The best idea in this talk fits in 30 seconds.", tags: "" },
};

/** What each platform expects, with a sample post in its best shape. Limits come from the Studio's platform rules. */
export function PlatformTabs() {
  const [id, setId] = useState<PlatformId>("instagram");
  const p = PLATFORM_LIST.find((x) => x.id === id)!;
  const s = SAMPLE[id];
  const [aw, ah] = p.bestAspect.split(":").map(Number);
  const facts: [string, string][] = [["Best shape", p.bestAspect], ["Caption limit", `${p.captionMax.toLocaleString()} characters`], ["Longest clip", p.maxSeconds >= 120 ? `${Math.round(p.maxSeconds / 60)} min` : `${p.maxSeconds} sec`], ["Title field", p.hasTitle ? `Yes, ${p.titleMax} characters` : "No"]];
  return (
    <div className="grid gap-4 min-[1024px]:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="Platforms" className="flex gap-2 overflow-x-auto pb-1 min-[1024px]:flex-col min-[1024px]:overflow-visible [&::-webkit-scrollbar]:hidden">
        {PLATFORM_LIST.map((x) => (
          <button key={x.id} role="tab" aria-selected={id === x.id} type="button" onClick={() => setId(x.id)} className={`flex h-12 flex-none cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-[14.5px] font-medium whitespace-nowrap outline-none ring-1 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "bg-lp-card text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>
            <PlatformIcon id={x.id} className="size-4" />{x.name}
          </button>
        ))}
      </div>
      <div key={id} className={`${CARD} hm-rise grid items-center gap-6 p-5 min-[700px]:grid-cols-[minmax(0,260px)_1fr] md:p-8`} style={{ animationDuration: "0.5s" }}>
        <div className="mx-auto w-full" style={{ maxWidth: aw > ah ? 300 : aw === ah ? 240 : 200 }}>
          <div className="relative overflow-hidden rounded-2xl bg-black ring-1 ring-lp-line" style={{ aspectRatio: `${aw} / ${ah}` }}>
            <HVideo name={s.v} pos={s.pos} className="absolute inset-0" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />
            <span className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-1 text-[11px] font-medium text-white"><PlatformIcon id={id} className="size-3" />{p.handle}</span>
            <span className="absolute inset-x-3 bottom-3 text-[11.5px] leading-snug text-white">{s.caption} <span className="text-lp-sky">{s.tags}</span></span>
          </div>
        </div>
        <div>
          <h3 className="m-0 text-[22px] font-semibold tracking-tight">{p.name}</h3>
          <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">A sample post, cut and captioned in the shape this platform prefers.</p>
          <dl className="m-0 mt-5 grid grid-cols-2 gap-2.5">
            {facts.map(([k, v]) => <div key={k} className="rounded-xl bg-lp-bg p-3.5 ring-1 ring-lp-line"><dt className="font-mono text-[10px] tracking-[0.14em] text-lp-muted uppercase">{k}</dt><dd className="m-0 mt-1.5 text-[14px] font-medium">{v}</dd></div>)}
          </dl>
          <Note className="mt-5">Platform limits are the ones the Studio&apos;s composer warns about. Nothing is posted from this page.</Note>
        </div>
      </div>
    </div>
  );
}

/** A small, honest calculator: how many posts come from one recording. */
export function ContentMath() {
  const [clips, setClips] = useState(6);
  const [on, setOn] = useState<PlatformId[]>(["instagram", "tiktok", "youtube"]);
  const posts = clips * on.length;
  return (
    <div className={`${CARD} grid gap-8 p-6 min-[900px]:grid-cols-[1.1fr_1fr] md:p-10`}>
      <div>
        <label htmlFor="rp-clips" className="flex items-baseline justify-between text-[14px] text-lp-text2">Clips from one recording<span className="font-mono text-[18px] font-semibold text-lp-ink">{clips}</span></label>
        <input id="rp-clips" type="range" min={2} max={12} value={clips} onChange={(e) => setClips(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        <p className="m-0 mt-8 text-[14px] text-lp-text2">Where each clip goes</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Platforms">
          {PLATFORM_LIST.map((p) => {
            const sel = on.includes(p.id);
            return <button key={p.id} type="button" aria-pressed={sel} onClick={() => setOn((l) => (sel ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${sel ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><PlatformIcon id={p.id} className="size-3.5" />{p.short}</button>;
          })}
        </div>
      </div>
      <div className="rounded-2xl bg-lp-bg p-6 ring-1 ring-lp-line">
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Posts from one recording</p>
        <p className="m-0 mt-3 font-lp text-[clamp(3.5rem,8vw,5.5rem)] leading-none font-semibold tracking-[-0.05em]">{posts}</p>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-lp-muted">{posts === 0 ? "Choose at least one platform." : `${clips} clips on ${on.length} platform${on.length === 1 ? "" : "s"}. Posting once a day, that is ${posts} days of content.`}</p>
        <Note className="mt-5">An illustration of the arithmetic, not a forecast of results.</Note>
      </div>
    </div>
  );
}

const AUD = [
  { id: "creators", label: "Creators", img: "scene-vlogger", title: "Keep every channel fed", text: "Turn a weekly upload into short posts for each platform you are on, without re-editing the same footage five times.", points: ["Vertical clips for Reels, TikTok and Shorts", "A square cut for the feed", "A calendar that spaces the posts out"] },
  { id: "business", label: "Businesses", img: "scene-presenter", title: "Share expertise in short form", text: "Cut a talk, a demo or an announcement into clips your team can post on its own channels.", points: ["Reuse one recording across the company", "Consistent captions on every clip", "A clear record of what was scheduled"] },
  { id: "podcasters", label: "Podcasters", img: "podcast", title: "Give every episode a second life", text: "Pull the quotable minute out of each conversation and post it where listeners already are.", points: ["Short audiogram-style highlights", "Captions that work on mute", "One episode, a week of posts"] },
  { id: "marketers", label: "Marketers", img: "wall-webinar", title: "Make each webinar work harder", text: "Break a long webinar into a handful of posts that point people back to the full recording.", points: ["Clips for LinkedIn and Facebook", "Titles and hashtags prepared per platform", "Scheduling in the same workspace"] },
];

export function AudienceTabs() {
  const [id, setId] = useState(AUD[0].id);
  const a = AUD.find((x) => x.id === id)!;
  return (
    <div>
      <div role="tablist" aria-label="Audiences" className="mb-6 flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
        {AUD.map((x) => <button key={x.id} role="tab" aria-selected={id === x.id} type="button" onClick={() => setId(x.id)} className={`h-11 flex-none cursor-pointer rounded-full px-5 text-[14.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{x.label}</button>)}
      </div>
      <div key={id} className={`${CARD} hm-rise grid overflow-hidden min-[900px]:grid-cols-2`} style={{ animationDuration: "0.5s" }}>
        <div className="relative min-h-[240px] bg-black">
          <img src={poster(a.img)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-85" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-lp-card/90 via-transparent to-transparent min-[900px]:bg-gradient-to-r min-[900px]:from-transparent min-[900px]:to-lp-card" />
        </div>
        <div className="p-6 md:p-10">
          <h3 className="m-0 text-[clamp(1.4rem,2.6vw,2rem)] leading-tight font-semibold tracking-tight">{a.title}</h3>
          <p className="m-0 mt-3 text-[15px] leading-relaxed text-lp-muted">{a.text}</p>
          <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">{a.points.map((x) => <li key={x} className="flex items-start gap-3 text-[14.5px] text-lp-text2"><span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-lp-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{x}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-2"><Chip>9:16</Chip><Chip>1:1</Chip><Chip>4:5</Chip></div>
        </div>
      </div>
    </div>
  );
}
