"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Panel, Segmented } from "@/components/studio/ui";
import { Note } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { useSampleClips } from "@/components/products/useClips";
import { MOMENTS } from "@/data/home";
import type { CapStyle } from "@/lib/captions";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Clip } from "@/lib/studio/types";
import { Tag, Thumb, Window } from "./bizkit";

const bars = (n: number, k = 0.5) => Array.from({ length: n }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * k) * 36 + Math.sin(i * 1.6) * 18)));

const STAGES = [
  { label: "One long video", text: "A webinar, interview or product film goes in as a single recording." },
  { label: "AI analysis", text: "The recording is read from start to finish. In the demo this step is simulated." },
  { label: "Highlight detection", text: "Moments are scored and ranked, so the strongest ones rise to the top." },
  { label: "Clip generation", text: "Each chosen moment is cut into its own short clip." },
  { label: "Captions and editing", text: "Captions go on, and the team adjusts the words, the trim and the framing." },
  { label: "Reformatting", text: "Each clip is shaped for the platforms it is going to." },
  { label: "Content assets", text: "One source ends up as a set of posts, ready to schedule." },
];
const POSTERS = ["scene-presenter", "ed-interview", "scene-speaker", "scene-vlogger", "podcast", "wall-teacher", "scene-lifestyle", "gaming"];

function StageCanvas({ i }: { i: number }) {
  const b = useMemo(() => bars(96), []);
  const wave = (cls = "") => <div aria-hidden="true" className={`flex h-14 items-center gap-[2px] ${cls}`}>{b.map((h, k) => <span key={k} className="flex-1 rounded-full bg-lp-ink/25" style={{ height: `${h}%` }} />)}</div>;
  if (i === 0)
    return (<div className="mx-auto flex h-full max-w-[560px] flex-col justify-center gap-3"><div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line"><HVideo name="wall-webinar" className="absolute inset-0" /><span className="absolute bottom-2.5 left-2.5 rounded bg-black/65 px-2 py-1 font-mono text-[11px] text-white">launch-webinar.mp4 / 52:10</span></div>{wave()}</div>);
  if (i === 1)
    return (<div className="mx-auto flex h-full max-w-[560px] flex-col justify-center gap-4"><div className="relative aspect-video overflow-hidden rounded-xl ring-1 ring-lp-line"><Thumb name="wall-webinar" ratio="16 / 9" className="absolute inset-0 size-full opacity-50" /><div aria-hidden="true" className="lp-scan absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-transparent via-lp-ink/25 to-transparent" /><span className="absolute inset-x-0 bottom-3 text-center font-mono text-[11.5px] text-lp-text2">Reading the recording...</span></div>{wave("opacity-70")}<div className="h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full w-2/3 rounded-full bg-lp-blue2" /></div></div>);
  if (i === 2)
    return (<div className="mx-auto flex h-full max-w-[640px] flex-col justify-center gap-5"><div className="relative">{wave()}{MOMENTS.map((m) => <span key={m.title} className="absolute inset-y-0 w-[6%] -translate-x-1/2 rounded-md bg-lp-blue/30 ring-1 ring-lp-blue" style={{ left: `${m.at * 100}%` }}><span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[10.5px] text-lp-sky">{m.score}</span></span>)}</div><ul className="m-0 grid list-none gap-2 p-0 min-[560px]:grid-cols-2">{MOMENTS.slice(0, 4).map((m) => <li key={m.title} className="flex items-center gap-3 rounded-lg bg-lp-bg px-3 py-2.5 text-[13px] ring-1 ring-lp-line"><span className="font-mono text-lp-sky">{m.score}</span><span className="truncate">{m.title}</span></li>)}</ul></div>);
  if (i === 3)
    return (<div className="flex h-full items-center justify-center gap-2.5 md:gap-4">{POSTERS.slice(0, 5).map((n, k) => <div key={n} className={`relative w-[17%] max-w-[120px] ${k > 2 ? "hidden min-[520px]:block" : ""}`} style={{ transform: `translateY(${k % 2 ? 14 : 0}px)` }}><Thumb name={n} className="w-full" /><span className="absolute top-1.5 left-1.5 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10.5px] text-lp-sky">{MOMENTS[k].score}</span></div>)}</div>);
  if (i === 4)
    return (<div className="flex h-full items-center justify-center gap-3 md:gap-5">{[["scene-presenter", "Lesson one"], ["ed-interview", "Ask us"], ["scene-speaker", "In short"]].map(([n, c], k) => <div key={n} className={`w-[28%] max-w-[150px] ${k === 2 ? "hidden min-[520px]:block" : ""}`}><div className="relative"><Thumb name={n} className="w-full" /><span className="absolute inset-x-2 bottom-3 text-center text-[11px] leading-tight font-extrabold text-white uppercase">{c.split(" ").map((w, j) => <span key={j} className={j === 1 ? "text-lp-sky" : ""}>{w} </span>)}</span></div><div className="relative mt-2 h-2 rounded-full bg-lp-ink/15"><span className="absolute inset-y-0 left-[12%] w-[70%] rounded-full bg-lp-blue2" /></div></div>)}</div>);
  if (i === 5)
    return (<div className="flex h-full items-end justify-center gap-3 pb-6 md:gap-5">{[["9 / 16", "9:16", 78], ["1 / 1", "1:1", 96], ["4 / 5", "4:5", 84], ["16 / 9", "16:9", 150]].map(([r, l, w], k) => <figure key={l} className={`m-0 ${k === 3 ? "hidden min-[640px]:block" : ""}`} style={{ width: Number(w) }}><Thumb name="scene-presenter" ratio={String(r)} className="w-full" /><figcaption className="mt-2 text-center font-mono text-[11px] text-lp-muted">{l}</figcaption></figure>)}</div>);
  return (<div className="mx-auto grid h-full max-w-[420px] grid-cols-4 content-center gap-2.5">{POSTERS.map((n, k) => <div key={n} className="relative"><Thumb name={n} ratio="3 / 4" className="w-full" /><span className="absolute right-1.5 bottom-1.5 grid size-6 place-items-center rounded-full bg-black/70 text-white"><PlatformIcon id={["instagram", "tiktok", "youtube", "linkedin", "facebook", "instagram", "tiktok", "youtube"][k]} className="size-3" /></span></div>)}</div>);
}

/** "One video, many assets": seven stages that play on their own, or step through them yourself. */
export function AssetEngine() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const run = play && !reduced;
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % STAGES.length), 3400);
    return () => window.clearInterval(id);
  }, [run]);
  const pick = (k: number) => { setI(k); setPlay(false); };
  return (
    <div className={`${CARD} overflow-hidden`}>
      <ol className="m-0 flex list-none gap-1 overflow-x-auto border-b border-lp-line p-2 [&::-webkit-scrollbar]:hidden min-[1100px]:grid min-[1100px]:grid-cols-7">
        {STAGES.map((s, k) => (
          <li key={s.label} className="flex-none min-[1100px]:flex-auto">
            <button type="button" aria-current={i === k ? "step" : undefined} onClick={() => pick(k)} className={`flex h-14 w-full cursor-pointer flex-col items-start justify-center rounded-xl px-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${i === k ? "bg-lp-card2" : "hover:bg-lp-ink/[0.05]"}`}>
              <span className={`font-mono text-[10.5px] ${i === k ? "text-lp-sky" : "text-lp-muted"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className={`text-[13px] font-medium whitespace-nowrap ${i === k ? "text-lp-ink" : "text-lp-text2"}`}>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="h-px bg-lp-line"><div className="h-full bg-lp-blue2 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${((i + 1) / STAGES.length) * 100}%` }} /></div>
      <div className="h-[300px] overflow-hidden p-4 md:h-[360px] md:p-6"><div key={i} className="hm-rise h-full" style={{ animationDuration: "0.5s" }}><StageCanvas i={i} /></div></div>
      <div className="flex flex-wrap items-center gap-4 border-t border-lp-line bg-lp-bg px-5 py-4">
        <button type="button" aria-label={run ? "Pause the walkthrough" : "Play the walkthrough"} onClick={() => setPlay((v) => !v)} disabled={reduced} className="grid size-10 flex-none cursor-pointer place-items-center rounded-full bg-lp-blue text-lp-bg outline-none transition-transform focus-visible:ring-2 focus-visible:ring-lp-blue2 active:scale-95 disabled:opacity-40"><Icon name={run ? "pause" : "play"} className="size-4" /></button>
        <p aria-live="polite" className="m-0 min-w-0 flex-1 basis-[240px] text-[14.5px] leading-snug text-lp-text2"><span className="font-semibold text-lp-ink">{STAGES[i].label}. </span>{STAGES[i].text}</p>
        <Tag kind="mockup">Simulated walkthrough</Tag>
      </div>
    </div>
  );
}

type Status = "draft" | "review" | "ready" | "scheduled";
type Card = { id: string; title: string; img: string; pos: string; plat: string; status: Status };
const COLS: { id: Status; label: string; next?: Status; cta?: string }[] = [
  { id: "draft", label: "Drafts", next: "review", cta: "Send to review" },
  { id: "review", label: "In review", next: "ready", cta: "Mark ready" },
  { id: "ready", label: "Ready to publish", next: "scheduled", cta: "Schedule" },
  { id: "scheduled", label: "Scheduled" },
];
const SLOTS = ["Mon 09:00", "Tue 12:30", "Wed 18:00", "Thu 09:00", "Fri 12:30", "Sat 10:00"];

const PROJECTS: { id: string; name: string; source: string; cards: Card[] }[] = [
  { id: "webinar", name: "Q3 launch webinar", source: "launch-webinar.mp4 / 52:10", cards: [
    { id: "w1", title: "The launch decision", img: "wall-webinar", pos: "30%", plat: "linkedin", status: "scheduled" }, { id: "w2", title: "Three lessons learned", img: "scene-presenter", pos: "50%", plat: "instagram", status: "ready" },
    { id: "w3", title: "What customers asked", img: "ed-interview", pos: "40%", plat: "tiktok", status: "review" }, { id: "w4", title: "The one-line summary", img: "scene-speaker", pos: "50%", plat: "youtube", status: "review" },
    { id: "w5", title: "Behind the roadmap", img: "scene-vlogger", pos: "50%", plat: "instagram", status: "draft" }, { id: "w6", title: "Closing takeaway", img: "podcast", pos: "30%", plat: "linkedin", status: "draft" } ] },
  { id: "interviews", name: "Founder interview series", source: "interview-ep04.mp4 / 41:30", cards: [
    { id: "i1", title: "Why we started", img: "ed-interview", pos: "40%", plat: "youtube", status: "ready" }, { id: "i2", title: "The first customer", img: "podcast", pos: "30%", plat: "tiktok", status: "review" },
    { id: "i3", title: "A mistake worth sharing", img: "scene-speaker", pos: "50%", plat: "instagram", status: "draft" }, { id: "i4", title: "Advice for founders", img: "scene-presenter", pos: "50%", plat: "linkedin", status: "draft" },
    { id: "i5", title: "What comes next", img: "wall-teacher", pos: "45%", plat: "facebook", status: "scheduled" }, { id: "i6", title: "Quick-fire round", img: "scene-vlogger", pos: "50%", plat: "tiktok", status: "review" } ] },
  { id: "demos", name: "Product demo library", source: "demo-walkthrough.mp4 / 28:05", cards: [
    { id: "d1", title: "Set up in one minute", img: "scene-presenter", pos: "50%", plat: "linkedin", status: "scheduled" }, { id: "d2", title: "The feature people miss", img: "wall-webinar", pos: "30%", plat: "youtube", status: "ready" },
    { id: "d3", title: "Common questions", img: "ed-interview", pos: "40%", plat: "instagram", status: "ready" }, { id: "d4", title: "Tips for teams", img: "wall-teacher", pos: "45%", plat: "facebook", status: "draft" },
    { id: "d5", title: "A faster workflow", img: "scene-speaker", pos: "50%", plat: "tiktok", status: "draft" }, { id: "d6", title: "Release highlights", img: "podcast", pos: "30%", plat: "linkedin", status: "review" } ] },
];

/** A Studio-styled project board. Move a clip along its status with the button on each card. */
export function TeamBoard() {
  const [pid, setPid] = useState(PROJECTS[0].id);
  const [boards, setBoards] = useState(() => Object.fromEntries(PROJECTS.map((p) => [p.id, p.cards])) as Record<string, Card[]>);
  const proj = PROJECTS.find((p) => p.id === pid)!;
  const cards = boards[pid];
  const move = (id: string, to: Status) => setBoards((b) => ({ ...b, [pid]: b[pid].map((c) => (c.id === id ? { ...c, status: to } : c)) }));
  const nav: [string, string][] = [["upload", "Create"], ["film", "Clips"], ["send", "Publish"], ["calendar", "Calendar"], ["history", "History"], ["link", "Accounts"]];
  return (
    <Window title={`Studio / ${proj.name}`} tag={<Tag kind="mockup" />}>
      <div className="grid min-[1000px]:grid-cols-[200px_1fr]">
        <aside className="hidden flex-col gap-1 border-r border-lp-line p-3 min-[1000px]:flex">
          {nav.map(([ic, l]) => <span key={l} className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] ${l === "Clips" ? "bg-lp-blue/15 text-lp-ink" : "text-lp-text2"}`}><Icon name={ic} className={`size-4 ${l === "Clips" ? "text-lp-sky" : "text-lp-muted"}`} />{l}</span>)}
          <p className="m-0 mt-4 mb-1 px-2.5 font-mono text-[10px] tracking-[0.14em] text-lp-muted uppercase">Projects</p>
          {PROJECTS.map((p) => <button key={p.id} type="button" aria-pressed={pid === p.id} onClick={() => setPid(p.id)} className={`h-9 cursor-pointer truncate rounded-lg px-2.5 text-left text-[12.5px] outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 ${pid === p.id ? "bg-lp-ink/10 text-lp-ink" : "text-lp-text2 hover:bg-lp-ink/[0.06]"}`}>{p.name}</button>)}
        </aside>
        <div className="min-w-0 p-4 md:p-5">
          <div role="tablist" aria-label="Projects" className="mb-4 flex gap-2 overflow-x-auto pb-1 min-[1000px]:hidden [&::-webkit-scrollbar]:hidden">
            {PROJECTS.map((p) => <button key={p.id} role="tab" aria-selected={pid === p.id} type="button" onClick={() => setPid(p.id)} className={`h-10 flex-none cursor-pointer rounded-full px-4 text-[13px] font-medium outline-none ring-1 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${pid === p.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line"}`}>{p.name}</button>)}
          </div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><p className="m-0 text-[17px] font-semibold tracking-tight">{proj.name}</p><p className="m-0 mt-0.5 font-mono text-[11px] text-lp-muted">Source video / {proj.source} / {cards.length} clips</p></div></div>
          <div className="grid gap-3 min-[640px]:grid-cols-2 min-[1280px]:grid-cols-4">
            {COLS.map((col) => {
              const list = cards.filter((c) => c.status === col.id);
              return (
                <section key={col.id} aria-label={col.label} className="min-w-0 rounded-xl bg-lp-bg p-2.5 ring-1 ring-lp-line">
                  <h3 className="m-0 mb-2.5 flex items-center justify-between px-1 font-mono text-[10.5px] font-normal tracking-[0.12em] text-lp-muted uppercase">{col.label}<span className="rounded bg-lp-ink/10 px-1.5 py-0.5 text-lp-text2">{list.length}</span></h3>
                  <ul className="m-0 flex min-h-[64px] list-none flex-col gap-2 p-0">
                    {list.length === 0 && <li className="rounded-lg border border-dashed border-lp-line px-3 py-4 text-center text-[12px] text-lp-muted">Nothing here yet</li>}
                    {list.map((c) => (
                      <li key={c.id} className="hm-rise rounded-lg bg-lp-card p-2 ring-1 ring-lp-line" style={{ animationDuration: "0.35s" }}>
                        <div className="flex items-center gap-2.5"><Thumb name={c.img} pos={c.pos} ratio="3 / 4" className="w-10 flex-none" /><div className="min-w-0 flex-1"><p className="m-0 truncate text-[12.5px] font-medium">{c.title}</p><p className="m-0 mt-1 flex items-center gap-1.5 font-mono text-[10.5px] text-lp-muted"><PlatformIcon id={c.plat} className="size-3" />{col.id === "scheduled" ? SLOTS[(c.id.charCodeAt(1) + c.id.charCodeAt(0)) % SLOTS.length] : "9:16"}</p></div></div>
                        {col.next && <button type="button" onClick={() => move(c.id, col.next!)} aria-label={`${col.cta}: ${c.title}`} className="mt-2 h-8 w-full cursor-pointer rounded-md text-[12px] font-medium text-lp-text2 ring-1 ring-lp-line outline-none transition-colors hover:bg-lp-ink/10 hover:text-lp-ink focus-visible:ring-2 focus-visible:ring-lp-blue2">{col.cta} &rarr;</button>}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </Window>
  );
}

const CASES = [
  { id: "webinars", label: "Webinars", img: "wall-webinar", src: "Webinar / 52:10", titles: ["The opening hook", "The key slide", "Audience question", "Closing takeaway", "Demo moment", "What happens next"] },
  { id: "podcasts", label: "Podcasts", img: "podcast", src: "Podcast episode / 64:20", titles: ["The surprising claim", "A quotable minute", "The guest story", "A listener question", "Rapid-fire answers", "Episode in one line"] },
  { id: "interviews", label: "Interviews", img: "ed-interview", src: "Interview / 41:30", titles: ["Why they started", "The hard decision", "A lesson learned", "Advice to others", "Behind the scenes", "What is next"] },
  { id: "demos", label: "Product demos", img: "scene-presenter", src: "Product demo / 28:05", titles: ["Set up in a minute", "The feature people miss", "A common question", "A faster workflow", "Tips for teams", "Release highlights"] },
  { id: "education", label: "Educational videos", img: "wall-teacher", src: "Lesson / 47:10", titles: ["The core idea", "A worked example", "A common mistake", "Quick recap", "Try it yourself", "Next lesson"] },
  { id: "events", label: "Company events", img: "scene-speaker", src: "Event keynote / 58:40", titles: ["Opening remarks", "The big announcement", "Stage highlight", "Panel moment", "Closing thoughts", "Thank you"] },
  { id: "campaigns", label: "Campaign content", img: "scene-lifestyle", src: "Campaign film / 12:00", titles: ["The headline moment", "The product in use", "A customer-style scene", "The call to action", "Behind the film", "Teaser cut"] },
  { id: "platform", label: "Platform-specific cuts", img: "scene-vlogger", src: "Long cut / 33:15", titles: ["Vertical for Reels", "Square for LinkedIn", "Portrait for Facebook", "Short for Shorts", "Landscape for the web", "Teaser for X"] },
];
const CLIP_IMGS = ["scene-presenter", "ed-interview", "scene-speaker", "scene-vlogger", "podcast", "wall-teacher"];
const PLATS = ["instagram", "tiktok", "youtube", "linkedin", "facebook", "instagram"];

/** Drag the divider: one long recording on the left, the set of clips it becomes on the right. */
export function BeforeAfter() {
  const [id, setId] = useState(CASES[0].id);
  const [pos, setPos] = useState(48);
  const box = useRef<HTMLDivElement>(null);
  const c = CASES.find((x) => x.id === id)!;
  const b = useMemo(() => bars(70), []);
  const at = (e: PointerEvent) => { const r = box.current!.getBoundingClientRect(); setPos(Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100))); };
  const key = (e: KeyboardEvent) => { const d = e.key === "ArrowRight" ? 4 : e.key === "ArrowLeft" ? -4 : 0; if (d) { e.preventDefault(); setPos((v) => Math.min(96, Math.max(4, v + d))); } };
  return (
    <div>
      <div role="group" aria-label="Kind of video" className="mb-5 flex flex-wrap gap-2">
        {CASES.map((x) => <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)} className={`h-10 cursor-pointer rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{x.label}</button>)}
      </div>
      <div ref={box} className={`${CARD} relative h-[440px] touch-pan-y overflow-hidden select-none md:h-[460px]`}>
        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-5 md:p-10">
          <span className="font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Before / one recording</span>
          <div className="relative mx-auto aspect-video w-full max-w-[420px] overflow-hidden rounded-xl bg-black ring-1 ring-lp-line"><Thumb name={c.img} ratio="16 / 9" className="absolute inset-0 size-full" /><span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-1 font-mono text-[11px] text-white">{c.src}</span></div>
          <div aria-hidden="true" className="mx-auto flex h-10 w-full max-w-[420px] items-center gap-[2px]">{b.map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>
        </div>
        <div className="absolute inset-0 bg-lp-card2" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <div className="flex h-full flex-col justify-center gap-4 p-5 md:p-10">
            <span className="text-right font-mono text-[11px] tracking-[0.14em] text-lp-sky uppercase">After / a set of clips</span>
            <ul className="m-0 grid list-none grid-cols-3 gap-2.5 p-0 min-[900px]:grid-cols-6">
              {c.titles.map((t, k) => <li key={t} className="min-w-0"><div className="relative"><Thumb name={CLIP_IMGS[k]} ratio="3 / 4" className="w-full" /><span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-black/70 text-white"><PlatformIcon id={PLATS[k]} className="size-2.5" /></span></div><p className="m-0 mt-1.5 truncate text-[11.5px] text-lp-text2">{t}</p></li>)}
            </ul>
          </div>
        </div>
        <div className="absolute inset-y-0 z-10 w-px bg-lp-ink/70" style={{ left: `${pos}%` }}>
          <div
            role="slider" tabIndex={0} aria-label="Reveal the clips" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
            onPointerDown={(e) => { at(e); try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer is gone */ } }}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && at(e)}
            onKeyDown={key}
            className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full bg-lp-blue text-lp-bg outline-none shadow-[0_8px_24px_-8px_rgb(0_0_0/0.8)] focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card"
          ><Icon name="drag" className="size-5 rotate-90" /></div>
        </div>
      </div>
      <Note className="mt-3">Drag the handle, or focus it and use the arrow keys. Sample footage; the clips are an illustration of the idea.</Note>
    </div>
  );
}

const SW = ["#FFFFFF", "#D6C3A0", "#E9E1CF", "#BDBDBD", "#B9A57F", "#8A8A8A"];
const PRESETS: { id: string; label: string; style: Partial<CapStyle> }[] = [
  { id: "launch", label: "Product launch", style: { mode: "karaoke", position: "bottom", highlight: "#D6C3A0", uppercase: true } },
  { id: "founder", label: "Founder talks", style: { mode: "plain", position: "bottom", highlight: "#E9E1CF", uppercase: false } },
  { id: "training", label: "Training", style: { mode: "word", position: "middle", highlight: "#BDBDBD", uppercase: true } },
];
const CHECKS: [string, "demo" | "planned"][] = [["Caption style, colour and position per clip", "demo"], ["Aspect ratios and framing per clip", "demo"], ["Shared brand kits for a team", "planned"], ["Reusable caption and layout templates", "planned"], ["Team-wide content guidelines", "planned"], ["One-click apply across a project", "planned"]];

/** A caption look you can set per clip today, shown beside the team-wide controls that are planned. */
export function BrandStudio() {
  const clips = useSampleClips();
  const base = clips[4];
  const [preset, setPreset] = useState("launch");
  const [style, setStyle] = useState<Partial<CapStyle>>(PRESETS[0].style);
  const clip: Clip = { ...base, aspect: "9:16", style: { ...base.style, ...style } };
  const set = (p: Partial<CapStyle>) => { setStyle((s) => ({ ...s, ...p })); setPreset(""); };
  return (
    <div className="grid items-start gap-6 min-[1000px]:grid-cols-[minmax(0,260px)_1fr] min-[1000px]:gap-10">
      <div className="mx-auto w-[min(72vw,260px)] overflow-hidden rounded-[26px] bg-black p-1.5 ring-1 ring-lp-line shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"><div className="overflow-hidden rounded-[20px]"><ClipPlayer clip={clip} autoPlay controls={false} rounded="rounded-none" /></div></div>
      <div className="grid gap-4">
        <Panel title="Caption look" action={<Tag kind="demo" />}>
          <p className="m-0 mb-2.5 text-[12.5px] text-lp-muted">Start from a look</p>
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Looks">{PRESETS.map((p) => <button key={p.id} type="button" aria-pressed={preset === p.id} onClick={() => { setPreset(p.id); setStyle(p.style); }} className={`h-10 cursor-pointer rounded-full px-4 text-[13px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${preset === p.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{p.label}</button>)}</div>
          <div className="grid gap-4 min-[640px]:grid-cols-2">
            <div><p className="m-0 mb-2 text-[12.5px] text-lp-muted">Style</p><Segmented label="Caption style" value={style.mode as CapStyle["mode"]} onChange={(v) => set({ mode: v })} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} /></div>
            <div><p className="m-0 mb-2 text-[12.5px] text-lp-muted">Position</p><Segmented label="Position" value={style.position as CapStyle["position"]} onChange={(v) => set({ position: v })} options={[{ value: "top", label: "Top" }, { value: "middle", label: "Middle" }, { value: "bottom", label: "Bottom" }]} /></div>
          </div>
          <p className="m-0 mt-4 mb-2 text-[12.5px] text-lp-muted">Highlight colour</p>
          <div role="group" aria-label="Highlight colour" className="flex flex-wrap gap-2">{SW.map((h) => <button key={h} type="button" aria-label={`Highlight ${h}`} aria-pressed={style.highlight === h} onClick={() => set({ highlight: h })} className={`size-8 cursor-pointer rounded-full outline-none ring-offset-2 ring-offset-lp-card focus-visible:ring-2 focus-visible:ring-lp-blue2 ${style.highlight === h ? "ring-2 ring-lp-ink" : "ring-1 ring-lp-line"}`} style={{ background: h }} />)}</div>
          <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-lp-muted">These looks are quick starting points for this clip. Saving a look for the whole team is not part of the demo.</p>
        </Panel>
        <ul className="m-0 grid list-none gap-2 p-0 min-[640px]:grid-cols-2">
          {CHECKS.map(([t, k]) => <li key={t} className="flex items-center justify-between gap-3 rounded-xl bg-lp-card px-4 py-3 text-[13.5px] text-lp-text2 ring-1 ring-lp-line"><span>{t}</span><Tag kind={k} /></li>)}
        </ul>
      </div>
    </div>
  );
}
