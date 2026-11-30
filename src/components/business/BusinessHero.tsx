"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useLoop } from "@/components/landing/hooks";
import { Icon } from "@/components/studio/ui";
import { Note } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { MOMENTS } from "@/data/home";
import { Tag, Thumb, Window } from "./bizkit";

const CLIPS = [
  { v: "wall-webinar", pos: "30%", title: "The launch decision", plat: "linkedin", ratio: "1 / 1" },
  { v: "scene-presenter", pos: "50%", title: "Three lessons learned", plat: "instagram", ratio: "9 / 16" },
  { v: "ed-interview", pos: "40%", title: "What customers asked", plat: "tiktok", ratio: "9 / 16" },
  { v: "scene-speaker", pos: "50%", title: "The one-line summary", plat: "youtube", ratio: "9 / 16" },
];

/** Hero visual: a project workspace where one webinar becomes four clips, each moving through its own status. */
export function PipelineHero() {
  const root = useRef<HTMLDivElement>(null);
  const loop = useLoop(root, 2600, 5);
  const bars = useMemo(() => Array.from({ length: 84 }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 0.5) * 34 + Math.sin(i * 1.5) * 18))), []);
  const status = (k: number) => (k < loop ? "Ready" : k === loop ? "Captioning" : "Queued");
  return (
    <div ref={root}>
      <Window title="Project / Q3 launch webinar" tag={<Tag kind="mockup" />}>
        <div className="grid gap-4 p-4 min-[1000px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:p-5">
          <div className="min-w-0 min-[1000px]:self-center">
            <div className="mb-2 flex items-center justify-between gap-3 font-mono text-[11px] text-lp-muted"><span className="truncate">launch-webinar.mp4 / 52:10</span><span className="rounded-full bg-lp-ink/10 px-2.5 py-1 text-lp-text2">Sample footage</span></div>
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line"><HVideo name="wall-webinar" className="absolute inset-0" /></div>
            <div className="mt-3 rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
              <div className="relative h-14">
                <div aria-hidden="true" className="absolute inset-0 flex items-center gap-[2px]">{bars.map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>
                {MOMENTS.map((m, i) => <span key={m.title} aria-hidden="true" className={`absolute inset-y-0 w-[6%] min-w-[12px] -translate-x-1/2 rounded-md ring-1 transition-[background-color,box-shadow] duration-500 ${i <= loop ? "bg-lp-blue/30 ring-lp-blue" : "bg-lp-ink/10 ring-lp-ink/20"}`} style={{ left: `${m.at * 100}%` }} />)}
              </div>
              <p className="m-0 mt-2.5 flex items-center justify-between font-mono text-[10.5px] text-lp-muted"><span>{loop + 1} of 5 moments reviewed</span><span>Highlights marked</span></p>
            </div>
          </div>
          <div className="min-w-0">
            <p className="m-0 mb-2 font-mono text-[11px] text-lp-muted">Generated clips</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
              {CLIPS.map((c, k) => (
                <li key={c.title} className={`rounded-xl bg-lp-bg p-2 ring-1 transition-[box-shadow] duration-500 ${k === loop ? "ring-lp-blue" : "ring-lp-line"}`}>
                  <div className="relative"><Thumb name={c.v} pos={c.pos} ratio="3 / 4" className="w-full" /><span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-black/65 text-white"><PlatformIcon id={c.plat} className="size-3" /></span></div>
                  <p className="m-0 mt-2 truncate text-[12px] font-medium">{c.title}</p>
                  <p className={`m-0 mt-1 flex items-center gap-1.5 font-mono text-[10.5px] ${status(k) === "Ready" ? "text-lp-sky" : "text-lp-muted"}`}><span className={`size-1.5 rounded-full ${status(k) === "Ready" ? "bg-lp-sky" : status(k) === "Captioning" ? "bg-lp-ink/70" : "border border-lp-muted"}`} />{status(k)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-lp-line px-4 py-3 md:px-5">
          <span className="font-mono text-[11px] text-lp-muted">Prepared for</span>
          {[["instagram", "9:16"], ["tiktok", "9:16"], ["youtube", "9:16"], ["linkedin", "1:1"], ["facebook", "4:5"]].map(([p, r]) => <span key={p} className="inline-flex items-center gap-1.5 text-[12px] text-lp-text2"><PlatformIcon id={p} className="size-3.5" />{r}</span>)}
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-lp-muted"><Icon name="calendar" className="size-3.5" />Schedule next</span>
        </div>
      </Window>
    </div>
  );
}

type Team = { id: string; label: string; icon: string; title: string; text: string; benefit: string; mini: ReactNode };

const Box = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div aria-hidden="true" className={`flex h-full items-center justify-center gap-3 ${className}`}>{children}</div>;
const Arrow = () => <Icon name="chevR" className="size-5 flex-none text-lp-muted" />;

const TEAMS: Team[] = [
  { id: "marketing", label: "Marketing teams", icon: "send", title: "Make every webinar a campaign", text: "Turn webinars, interviews, product videos and campaign footage into short, captioned posts that point back to the full recording.", benefit: "One recording keeps a campaign supplied for weeks.", mini: <Box><Thumb name="wall-webinar" ratio="16 / 9" className="w-28" /><Arrow />{["scene-presenter", "ed-interview", "scene-speaker"].map((n) => <Thumb key={n} name={n} className="w-12" />)}</Box> },
  { id: "content", label: "Content teams", icon: "film", title: "A steady, repeatable rhythm", text: "Give the team one way to go from a source video to a finished clip, so short-form content stops depending on whoever is free that day.", benefit: "A consistent workflow beats a heroic one.", mini: <Box className="w-full"><div className="grid w-full max-w-[22rem] grid-cols-7 gap-1.5">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="flex flex-col items-center gap-1.5 text-[10px] text-lp-muted">{d}<span className={`h-14 w-full rounded-md ${[0, 2, 4].includes(i) ? "bg-lp-blue2/30 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} /></span>)}</div></Box> },
  { id: "agencies", label: "Agencies", icon: "grid", title: "Many clients, one clear system", text: "Keep each client's source videos, clips and posts organized so a growing roster does not turn into a pile of folders.", benefit: "Organized projects make handovers easy.", mini: <Box>{["Client A", "Client B", "Client C"].map((c, i) => <div key={c} className="w-24 rounded-xl bg-lp-bg p-2 ring-1 ring-lp-line"><Thumb name={["podcast", "scene-vlogger", "wall-teacher"][i]} ratio="4 / 3" className="w-full" /><p className="m-0 mt-1.5 truncate font-mono text-[10px] text-lp-muted">Sample {c}</p></div>)}</Box> },
  { id: "brands", label: "Brands", icon: "sparkles", title: "More from video you already own", text: "Product films, founder talks and event recordings hold dozens of short moments. Pull them out instead of filming new content.", benefit: "Existing assets become new posts.", mini: <Box>{["scene-presenter", "wall-webinar", "scene-lifestyle", "scene-island"].map((n) => <Thumb key={n} name={n} ratio="4 / 5" className="w-14" />)}<Arrow /><Thumb name="scene-vlogger" className="w-14" /></Box> },
  { id: "social", label: "Social media managers", icon: "calendar", title: "Always something ready to post", text: "Review a ranked set of clips, prepare a post per platform and line them up on the calendar ahead of time.", benefit: "A queue that does not run dry.", mini: <Box className="w-full"><ul className="m-0 flex w-full max-w-[20rem] list-none flex-col gap-1.5 p-0">{[["instagram", "Mon 09:00"], ["tiktok", "Tue 12:30"], ["youtube", "Thu 18:00"]].map(([p, t]) => <li key={p} className="flex items-center gap-3 rounded-lg bg-lp-bg px-3 py-2 ring-1 ring-lp-line"><PlatformIcon id={p} className="size-4 text-lp-text2" /><span className="h-2 flex-1 rounded-full bg-lp-ink/15" /><span className="font-mono text-[10.5px] text-lp-muted">{t}</span></li>)}</ul></Box> },
  { id: "business", label: "Business teams", icon: "user", title: "Share what the company knows", text: "Turn internal presentations, training sessions and educational videos into short clips people can actually use.", benefit: "Knowledge that is easier to find and share.", mini: <Box><div className="w-24 rounded-lg bg-lp-bg p-2 ring-1 ring-lp-line"><span className="mb-1.5 block h-2 w-2/3 rounded-full bg-lp-ink/30" />{[0, 1, 2, 3].map((i) => <span key={i} className="mt-1 block h-1.5 rounded-full bg-lp-ink/12" style={{ width: `${90 - i * 14}%` }} />)}</div><Arrow />{["wall-teacher", "scene-speaker", "podcast"].map((n) => <Thumb key={n} name={n} className="w-11" />)}</Box> },
];

/** Interactive selector: pick a team and see what ClipForge does for it. */
export function TeamTabs() {
  const [id, setId] = useState(TEAMS[0].id);
  const t = TEAMS.find((x) => x.id === id)!;
  return (
    <div className="grid gap-4 min-[900px]:grid-cols-[280px_1fr]">
      <div role="tablist" aria-label="Teams" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 min-[900px]:flex-col min-[900px]:overflow-visible [&::-webkit-scrollbar]:hidden">
        {TEAMS.map((x) => (
          <button key={x.id} id={`team-${x.id}`} role="tab" aria-selected={id === x.id} aria-controls="team-panel" type="button" onClick={() => setId(x.id)} className={`flex h-12 flex-none cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-[14.5px] font-medium whitespace-nowrap outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "bg-lp-card text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>
            <Icon name={x.icon} className="size-[18px]" />{x.label}
          </button>
        ))}
      </div>
      <div id="team-panel" role="tabpanel" aria-labelledby={`team-${id}`} key={id} className={`${CARD} hm-rise overflow-hidden`} style={{ animationDuration: "0.45s" }}>
        <div className="h-[188px] border-b border-lp-line bg-lp-bg2 p-4">{t.mini}</div>
        <div className="p-6 md:p-8">
          <h3 className="m-0 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-semibold tracking-tight">{t.title}</h3>
          <p className="m-0 mt-3 max-w-[40rem] text-[15px] leading-relaxed text-lp-muted">{t.text}</p>
          <p className="m-0 mt-5 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-2 text-[13.5px] text-lp-text2 ring-1 ring-lp-line"><Icon name="check" className="size-3.5 text-lp-sky" />{t.benefit}</p>
          <Note className="mt-6">Illustrations are mockups on sample footage. Real teams are not shown and no results are claimed.</Note>
        </div>
      </div>
    </div>
  );
}
