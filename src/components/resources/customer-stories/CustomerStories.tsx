"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { Reveal } from "@/components/ui/Reveal";
import { ROW_BUSINESSES, ROW_CREATORS, ROW_PROS, STATS, SUCCESS, type Person } from "@/data/customer-stories";

const clip = (n: string) => ({ name: `cs-${n}`, srcUrl: `/resources/customer-stories/videos/${n}.mp4`, posterUrl: `/resources/customer-stories/posters/${n}.jpg` });
const poster = (n: string) => `/resources/customer-stories/posters/${n}.jpg`;

const WALL = [
  ["ap-portrait", "wall-pod2", "studio-vlog"],
  ["wall-lecturer", "ap-talk", "wall-coach"],
  ["ed-interview", "laughing", "talk-show"],
  ["wall-teacher", "podcast", "ap-desk"],
  ["wall-vlog", "ed-pod", "wall-webinar"],
  ["studio-vlog", "ap-portrait", "wall-pod2"],
];
const LIVE = new Set(["ap-talk", "laughing", "podcast", "ed-pod"]);

/** The hero: a wall of vertical clips drifting in alternate directions behind the title; a button pauses the drift. */
export function CsHero() {
  const [paused, setPaused] = useState(false);
  return (
    <header className="relative mx-auto mt-0 w-full max-w-[1200px] overflow-hidden px-0 min-[768px]:h-[784px] max-[767px]:h-[560px]">
      <div aria-hidden="true" className="absolute inset-0 flex justify-center gap-4 opacity-70">
        {WALL.map((col, i) => (
          <div key={i} className="w-[222px] flex-none max-[767px]:[&:nth-child(n+4)]:hidden">
            <div className="flex flex-col gap-4 motion-safe:animate-[cs-drift_26s_ease-in-out_infinite_alternate]" style={{ animationDirection: i % 2 ? "alternate-reverse" : "alternate", animationPlayState: paused ? "paused" : "running", marginTop: i % 2 ? -260 : -60 }}>
              {[...col, ...col].map((n, k) => (
                <div key={k} className="aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#18181b]">
                  {LIVE.has(n) && k < 3 ? <ClipVideo {...clip(n)} className="size-full" /> : <img src={poster(n)} alt="" className="size-full object-cover" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgb(9_9_11/0.78),rgb(9_9_11/0.35)_60%,rgb(9_9_11/0.7))]" />
      <div className="relative z-10 flex size-full flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="animate-fade-up m-0 text-sm leading-5 font-bold tracking-wide text-white uppercase motion-reduce:animate-none">Sample stories for a video clipping tool</p>
        <h1 className="animate-fade-up m-0 text-[clamp(36px,8vw,60px)] leading-[1.06] font-semibold tracking-[-0.03em] text-white motion-reduce:animate-none" style={{ animationDelay: "80ms" }}>Customer stories</h1>
        <Link href="/resources/blog/how-a-radio-network-could-turn-audio-into-a-short-video-feed" className="animate-fade-up mt-2 rounded-full bg-white px-5 py-3 text-sm leading-5 font-medium text-black transition-colors hover:bg-white/85 motion-reduce:animate-none" style={{ animationDelay: "160ms" }}>How a radio network could use ClipForge</Link>
      </div>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? "Play the background" : "Pause the background"} className="absolute right-4 bottom-4 z-20 grid size-9 cursor-pointer place-items-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80">
        {paused ? "▶" : "❚❚"}
      </button>
    </header>
  );
}

function VideoCard({ p }: { p: Person }) {
  const [on, setOn] = useState(true);
  return (
    <li className="flex w-[222px] flex-none flex-col gap-3 max-[767px]:w-[200px]">
      <div className="group relative aspect-[222/394] w-full overflow-hidden rounded-2xl bg-[#18181b]">
        <ClipVideo {...clip(p.clip)} className="size-full" active={on} />
        <button type="button" onClick={() => setOn((v) => !v)} aria-pressed={!on} aria-label={`${on ? "Pause" : "Play"} ${p.name}`} className="absolute right-2 bottom-2 grid size-8 cursor-pointer place-items-center rounded-full bg-black/55 text-xs text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-[1024px]:opacity-100">{on ? "❚❚" : "▶"}</button>
        <span className="absolute top-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] leading-4 text-white/80">Sample</span>
      </div>
      <div>
        <p className="m-0 text-base leading-6 font-semibold text-white">{p.name}</p>
        <p className="m-0 text-sm leading-5 text-white/50">{p.role}</p>
      </div>
    </li>
  );
}

export function CsRow({ id, title, people }: { id: string; title: string; people: Person[] }) {
  return (
    <section aria-labelledby={id} className="py-10 min-[768px]:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <Reveal><h2 id={id} className="m-0 max-w-[800px] text-center text-[26px] leading-[30px] font-semibold tracking-[-0.03em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">{title}</h2></Reveal>
        <ul className="m-0 flex w-full list-none justify-start gap-6 overflow-x-auto p-0 pb-2 min-[1200px]:justify-center">
          {people.map((p) => <VideoCard key={p.name} p={p} />)}
        </ul>
      </div>
    </section>
  );
}

export const CsRows = () => (
  <>
    <CsRow id="cs-creators" title="Top creators use ClipForge to grow social presence" people={ROW_CREATORS} />
    <CsRow id="cs-pros" title="Industry professionals use ClipForge to build thought leadership" people={ROW_PROS} />
    <CsRow id="cs-biz" title="Businesses use ClipForge to save time & expand market share" people={ROW_BUSINESSES} />
  </>
);

export function CsQuote() {
  return (
    <section aria-label="Quote" className="py-10 min-[768px]:py-[144px]">
      <Reveal>
        <figure className="m-0 mx-auto flex max-w-[660px] flex-col items-center gap-6 px-6 text-center">
          <blockquote className="m-0 text-xl leading-8 font-medium tracking-[-0.03em] text-white min-[768px]:text-2xl min-[768px]:leading-9">“ClipForge helps us produce more and better content faster, with more peace of mind.”</blockquote>
          <figcaption className="text-base leading-6 font-semibold text-white/70">Open Media <span className="font-normal text-white/40">· sample quote, invented company</span></figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

/** A row of stat cards that loops sideways (two copies, translated by half, like the reference's looping row). */
export function CsStats() {
  const cards = [...STATS, ...STATS];
  return (
    <section aria-labelledby="cs-stats" className="overflow-hidden py-10 min-[768px]:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <Reveal><h2 id="cs-stats" className="m-0 max-w-[800px] text-center text-[26px] leading-[30px] font-semibold tracking-[-0.03em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">Increased creator growth. Let the numbers speak.</h2></Reveal>
        <p className="m-0 -mt-4 text-xs leading-4 text-white/40">Invented sample figures for illustration: ClipForge has no customer results to report.</p>
      </div>
      <div className="relative mt-4 min-[768px]:mt-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="tm-track m-0 flex w-max list-none gap-5 p-0" style={{ animationDuration: "60s" }}>
          {cards.map((s, i) => (
            <li key={i} aria-hidden={i >= STATS.length} className="flex h-[318px] w-[300px] flex-none flex-col justify-between rounded-[20px] border border-white/10 bg-[linear-gradient(#1b1b1d,#121214)] p-6">
              <div>
                <p className="m-0 text-[44px] leading-[48px] font-bold text-white">{s.big}</p>
                <p className="m-0 mt-1 text-lg leading-6 text-white/50">{s.label}</p>
              </div>
              <p className="m-0 text-sm leading-5 text-white/70">“{s.quote}”</p>
              <p className="m-0 text-sm leading-5 text-white"><b className="font-semibold">{s.name}</b><span className="text-white/45"> · {s.role}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CsSuccess() {
  return (
    <section aria-labelledby="cs-success" className="py-10 min-[768px]:py-[130px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <Reveal><h2 id="cs-success" className="m-0 text-center text-[26px] leading-[30px] font-semibold tracking-[-0.03em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">Success stories</h2></Reveal>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-8 p-0 min-[768px]:grid-cols-3">
          {SUCCESS.map((s) => (
            <li key={s.slug}>
              <Link href={`/resources/blog/${s.slug}`} className="group flex flex-col gap-4">
                <div className="relative aspect-[331/185] overflow-hidden rounded-2xl bg-[#18181b] transition-transform duration-300 group-hover:-translate-y-1">
                  <img src={poster(s.clip)} alt="" className="size-full object-cover" />
                  <span className="absolute top-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] leading-4 text-white/80">Sample story</span>
                </div>
                <h3 className="m-0 text-lg leading-6 font-semibold text-white group-hover:underline group-hover:underline-offset-4">{s.title}</h3>
                <p className="m-0 text-sm leading-5 text-white/60">{s.quote}</p>
                <p className="m-0 text-sm leading-5 text-white/45">{s.name} · {s.role}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/resources/blog" className="rounded-lg border border-white/20 px-5 py-3 text-sm leading-5 font-medium text-white transition-colors hover:bg-white/10">View all</Link>
      </div>
    </section>
  );
}
