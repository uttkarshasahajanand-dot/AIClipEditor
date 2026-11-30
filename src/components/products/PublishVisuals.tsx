"use client";

/* eslint-disable @next/next/no-img-element -- covers are plain files in /public */

import { useEffect, useRef, useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { Icon, Segmented } from "@/components/studio/ui";
import { poster } from "@/data/home";
import { PLATFORM_LIST, STATUS_LABEL, type PlatformId } from "@/lib/studio/platforms";
import { Note, Reveal, useMounted } from "./kit";
import { CARD } from "./styles";

const CLIPS = [
  { n: "scene-vlogger", t: "The one habit that changed how I plan my week" },
  { n: "podcast", t: "Nobody talks about this part of the process" },
  { n: "ed-interview", t: "What I wish someone had told me earlier" },
  { n: "scene-speaker", t: "How a bad first draft became the business" },
];

type Stage = "queued" | "preparing" | "uploading" | "done";
const STAGE: Record<Stage, string> = { queued: "Queued", preparing: "Preparing", uploading: "Uploading", done: "" };

/** Hero visual: a working composer. Everything it does is simulated and nothing leaves the page. */
export function Dashboard() {
  const [clip, setClip] = useState(0);
  const [on, setOn] = useState<PlatformId[]>(["instagram", "tiktok", "youtube"]);
  const [caption, setCaption] = useState("The one habit that changed how I plan my week. Save this for Monday.");
  const [when, setWhen] = useState<"now" | "schedule">("now");
  const [stages, setStages] = useState<Partial<Record<PlatformId, Stage>>>({});
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const limit = on.length ? Math.min(...on.map((p) => PLATFORM_LIST.find((x) => x.id === p)!.captionMax)) : 0;
  const first = PLATFORM_LIST.find((p) => p.id === on[0]);
  const finished = on.length > 0 && on.every((p) => stages[p] === "done");
  const run = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setStages(Object.fromEntries(on.map((p) => [p, "queued"])));
    on.forEach((p, i) => (["preparing", "uploading", "done"] as Stage[]).forEach((st, k) => timers.current.push(window.setTimeout(() => setStages((s) => ({ ...s, [p]: st })), 750 * (k + 1) + i * 300))));
  };
  const doneLabel = when === "now" ? STATUS_LABEL.published : STATUS_LABEL.scheduled;

  return (
    <div className={`${CARD} overflow-hidden shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]`}>
      <div className="flex items-center gap-3 border-b border-lp-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /></div>
        <p className="m-0 flex-1 truncate text-center font-mono text-[11.5px] text-lp-muted">Publish / Compose</p>
        <span className="rounded-full bg-lp-ink/10 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2">Simulated</span>
      </div>
      <div className="grid gap-5 p-4 min-[1000px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] md:p-6">
        <div className="flex min-w-0 flex-col gap-5">
          <div>
            <p className="m-0 mb-2.5 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">1. Clip</p>
            <div className="grid grid-cols-4 gap-2">
              {CLIPS.map((c, i) => (
                <button key={c.n} type="button" aria-pressed={clip === i} aria-label={c.t} onClick={() => setClip(i)} className={`relative aspect-[3/4] cursor-pointer overflow-hidden rounded-lg outline-none ring-1 transition-[box-shadow,opacity] focus-visible:ring-2 focus-visible:ring-lp-blue2 ${clip === i ? "ring-2 ring-lp-blue" : "opacity-60 ring-lp-line hover:opacity-100"}`}><img src={poster(c.n)} alt="" className="size-full object-cover" /></button>
              ))}
            </div>
          </div>
          <div>
            <p className="m-0 mb-2.5 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">2. Platforms</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Platforms">
              {PLATFORM_LIST.map((p) => {
                const sel = on.includes(p.id);
                return <button key={p.id} type="button" aria-pressed={sel} onClick={() => setOn((l) => (sel ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${sel ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><PlatformIcon id={p.id} className="size-3.5" />{p.short}</button>;
              })}
            </div>
          </div>
          <div>
            <label htmlFor="pd-cap" className="m-0 mb-2.5 flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">3. Caption<span className={caption.length > limit && on.length ? "text-lp-ink" : ""}>{caption.length}{on.length ? ` / ${limit.toLocaleString()}` : ""}</span></label>
            <textarea id="pd-cap" value={caption} onChange={(e) => setCaption(e.target.value)} rows={3} className="w-full resize-none rounded-xl bg-lp-bg p-3.5 text-[14px] leading-relaxed ring-1 ring-lp-line outline-none focus:ring-2 focus:ring-lp-blue2" />
            {on.length > 0 && caption.length > limit && <p className="m-0 mt-2 flex items-center gap-2 text-[12.5px] text-lp-text2"><Icon name="alert" className="size-4 text-lp-sky" />Over the limit for {PLATFORM_LIST.filter((p) => on.includes(p.id) && caption.length > p.captionMax).map((p) => p.short).join(", ")}.</p>}
          </div>
          <div>
            <p className="m-0 mb-2.5 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">4. When</p>
            <Segmented label="When" value={when} onChange={setWhen} options={[{ value: "now", label: "Publish now" }, { value: "schedule", label: "Schedule" }]} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[22px] bg-black ring-1 ring-lp-line">
            <div className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-semibold">{first ? <PlatformIcon id={first.id} className="size-4" /> : <Icon name="send" className="size-4" />}{first?.handle ?? "Choose a platform"}</div>
            <div className="relative aspect-[3/4] bg-lp-card"><img src={poster(CLIPS[clip].n)} alt="" className="size-full object-cover" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" /><p className="absolute inset-x-3 bottom-3 m-0 text-[12px] leading-snug text-white">{caption.slice(0, 90)}</p></div>
          </div>
          <button type="button" disabled={!on.length} onClick={run} className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-lp-blue text-[15px] font-semibold text-lp-bg outline-none transition-[background-color,transform] hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"><Icon name="send" className="size-4" />{when === "now" ? "Publish now (simulated)" : "Schedule (simulated)"} · {on.length}</button>
          {Object.keys(stages).length > 0 && (
            <ul aria-live="polite" className="m-0 flex list-none flex-col gap-1.5 p-0">
              {on.map((p) => {
                const st = stages[p];
                const info = PLATFORM_LIST.find((x) => x.id === p)!;
                return <li key={p} className="flex items-center gap-3 rounded-lg bg-lp-bg px-3 py-2.5 text-[13px] ring-1 ring-lp-line"><PlatformIcon id={p} className="size-4 flex-none text-lp-text2" /><span className="flex-1 truncate">{info.short}</span><span className={`font-mono text-[11px] ${st === "done" ? "text-lp-sky" : "text-lp-muted"}`}>{st === "done" ? doneLabel : st ? STAGE[st] : ""}</span></li>;
              })}
              {finished && <li className="m-0 px-1 pt-1 font-mono text-[11px] text-lp-muted">Simulated. Nothing was sent to any social network.</li>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

const FRAMES = ["sample-1", "sample-2", "sample-3", "sample-4", "sample-5", "sample-6"];

/** Choose a cover frame and see it on the post. */
export function CoverPicker() {
  const [i, setI] = useState(2);
  const [title, setTitle] = useState("The habit that changed my week");
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,230px)_1fr] md:gap-12">
      <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-[22px] bg-black p-1.5 ring-1 ring-lp-line">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[17px]"><img src={poster(FRAMES[i])} alt="Selected cover" className="size-full object-cover" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" /><p className="absolute inset-x-4 bottom-8 m-0 text-center text-[17px] leading-tight font-extrabold tracking-tight text-white uppercase">{title}</p></div>
      </div>
      <div className={`${CARD} p-5 md:p-7`}>
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Pick a cover frame</p>
        <div className="mt-4 grid grid-cols-3 gap-2 min-[560px]:grid-cols-6">
          {FRAMES.map((f, k) => <button key={f} type="button" aria-pressed={i === k} aria-label={`Cover frame ${k + 1}`} onClick={() => setI(k)} className={`aspect-[3/4] cursor-pointer overflow-hidden rounded-lg outline-none ring-1 transition-[box-shadow,opacity] focus-visible:ring-2 focus-visible:ring-lp-blue2 ${i === k ? "ring-2 ring-lp-blue" : "opacity-60 ring-lp-line hover:opacity-100"}`}><img src={poster(f)} alt="" loading="lazy" className="size-full object-cover" /></button>)}
        </div>
        <label htmlFor="cv-title" className="mt-5 mb-2 block text-[13px] text-lp-muted">Cover text</label>
        <input id="cv-title" value={title} maxLength={40} onChange={(e) => setTitle(e.target.value)} className="h-11 w-full rounded-lg bg-lp-bg px-3 text-[14px] ring-1 ring-lp-line outline-none focus:ring-2 focus:ring-lp-blue2" />
        <Note className="mt-4">Frames are sample stills. In the demo the cover is a preview only.</Note>
      </div>
    </div>
  );
}

const SLOTS = ["09:00", "12:30", "18:00"];

/** Pick a day and a time and see the plan. Dates start from today in your browser. */
export function ScheduleDemo() {
  const mounted = useMounted();
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState(2);
  if (!mounted) return <div className={`${CARD} h-[340px]`} aria-hidden="true" />;
  const days = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k); return d; });
  const d = days[day];
  return (
    <div className={`${CARD} grid gap-6 p-5 min-[900px]:grid-cols-[1.4fr_1fr] md:p-8`}>
      <div>
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Day</p>
        <div className="mt-3 grid grid-cols-7 gap-2" role="group" aria-label="Day">
          {days.map((x, k) => <button key={k} type="button" aria-pressed={day === k} onClick={() => setDay(k)} className={`flex cursor-pointer flex-col items-center rounded-xl py-3 outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${day === k ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><span className="font-mono text-[10px] uppercase">{x.toLocaleDateString([], { weekday: "short" })}</span><span className="mt-1 text-[17px] font-semibold">{x.getDate()}</span></button>)}
        </div>
        <p className="m-0 mt-6 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Time</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Time">
          {SLOTS.map((s, k) => <button key={s} type="button" aria-pressed={slot === k} onClick={() => setSlot(k)} className={`h-11 cursor-pointer rounded-full px-5 font-mono text-[13.5px] outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${slot === k ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{s}</button>)}
        </div>
      </div>
      <div className="rounded-2xl bg-lp-bg p-5 ring-1 ring-lp-line">
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Your plan</p>
        <p className="m-0 mt-3 text-[22px] leading-tight font-semibold tracking-tight">{d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}</p>
        <p className="m-0 mt-1 font-mono text-[15px] text-lp-sky">{SLOTS[slot]}</p>
        <div className="mt-4 flex gap-2">{(["instagram", "tiktok", "youtube"] as PlatformId[]).map((p) => <span key={p} className="grid size-9 place-items-center rounded-lg bg-lp-ink/10 text-lp-text2"><PlatformIcon id={p} className="size-4" /></span>)}</div>
        <p className="m-0 mt-4 text-[13px] leading-relaxed text-lp-muted">{STATUS_LABEL.scheduled}. It would appear on the calendar, where you can drag it to another day.</p>
      </div>
    </div>
  );
}

/** What each platform expects. */
export function RuleCards() {
  return (
    <div className="grid gap-3 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {PLATFORM_LIST.map((p, i) => (
        <Reveal key={p.id} delay={(i % 3) * 70}>
          <div className={`${CARD} h-full p-6`}>
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line"><PlatformIcon id={p.id} className="size-5" /></span><h3 className="m-0 text-[16px] font-semibold tracking-tight">{p.name}</h3></div>
            <dl className="m-0 mt-5 grid grid-cols-3 gap-3 text-[13px]">
              <div><dt className="font-mono text-[10px] tracking-[0.12em] text-lp-muted uppercase">Shape</dt><dd className="m-0 mt-1 font-medium">{p.bestAspect}</dd></div>
              <div><dt className="font-mono text-[10px] tracking-[0.12em] text-lp-muted uppercase">Caption</dt><dd className="m-0 mt-1 font-medium">{p.captionMax.toLocaleString()}</dd></div>
              <div><dt className="font-mono text-[10px] tracking-[0.12em] text-lp-muted uppercase">Length</dt><dd className="m-0 mt-1 font-medium">{p.maxSeconds >= 120 ? `${Math.round(p.maxSeconds / 60)} min` : `${p.maxSeconds}s`}</dd></div>
            </dl>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
