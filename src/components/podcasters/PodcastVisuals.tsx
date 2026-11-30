"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Tag, Thumb } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { useLoop } from "@/components/landing/hooks";
import { Note, Reveal } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { useSampleClips } from "@/components/products/useClips";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Segmented } from "@/components/studio/ui";
import { PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import type { Clip } from "@/lib/studio/types";

const lane = (n: number, seed: number) => Array.from({ length: n }, (_, i) => Math.round(14 + Math.abs(Math.sin(i * 0.37 + seed) * 46 + Math.sin(i * 1.3 + seed * 2) * 22 + Math.sin(i * 0.11 + seed) * 12)));

type Moment = { id: string; label: string; at: number; who: "host" | "guest"; quote: string; img: string; pos: string; lines: [string, string][]; hi: number };
const MOMENTS: Moment[] = [
  { id: "quote", label: "Memorable quote", at: 0.1, who: "guest", quote: "Start before you feel ready.", img: "podcast", pos: "30%", hi: 1, lines: [["Host", "What would you tell someone about to launch a show?"], ["Guest", "Start before you feel ready. Nobody ever feels ready, and the first ten episodes are for you."], ["Host", "That is a lot of pressure off."]] },
  { id: "opinion", label: "Strong opinion", at: 0.29, who: "guest", quote: "Most interviews run twice too long.", img: "ed-interview", pos: "40%", hi: 1, lines: [["Host", "Where do shows go wrong?"], ["Guest", "Honestly, most interviews run twice too long. The good part is usually ten minutes of it."], ["Host", "So cut the rest?"]] },
  { id: "story", label: "Story", at: 0.48, who: "host", quote: "Three weeks in, the plan fell apart.", img: "podcast", pos: "70%", hi: 0, lines: [["Host", "Three weeks in, the whole plan fell apart. We had a guest, a mic and no idea what to ask."], ["Guest", "And what happened?"], ["Host", "We just talked. That became episode one."]] },
  { id: "reaction", label: "Reaction", at: 0.67, who: "host", quote: "Wait, you shipped it that night?", img: "scene-sofa-trio", pos: "50%", hi: 0, lines: [["Guest", "I recorded it and published it the same night."], ["Host", "Wait, you shipped it that night?"], ["Guest", "No edit, no intro. Just the answer."]] },
  { id: "insight", label: "Key insight", at: 0.86, who: "guest", quote: "Consistency beats intensity.", img: "ed-interview", pos: "60%", hi: 1, lines: [["Host", "If you could keep one habit?"], ["Guest", "Consistency beats intensity every time. A small episode each week outlasts a big one each quarter."], ["Host", "I am putting that on a wall."]] },
];

/** Hero visual: a two-speaker conversation waveform. Moments light up in turn and drop out as vertical clips. */
export function ConversationHero() {
  const root = useRef<HTMLDivElement>(null);
  const auto = useLoop(root, 2800, MOMENTS.length);
  const [pick, setPick] = useState<number | null>(null);
  const active = pick ?? auto;
  const a = useMemo(() => lane(120, 1), []);
  const b = useMemo(() => lane(120, 4), []);
  return (
    <div ref={root} className={`${CARD} overflow-hidden p-4 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.95)] md:p-8`}>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-lp-muted"><span className="truncate">episode-41-building-in-public.mp4 / 1:06:42</span><Tag kind="mockup">Sample episode</Tag></div>
      <div className="relative mt-5">
        {[["Host", a], ["Guest", b]].map(([name, data]) => (
          <div key={name as string} className="mb-3 flex items-center gap-3">
            <span className="w-11 flex-none font-mono text-[10.5px] text-lp-muted">{name as string}</span>
            <div aria-hidden="true" className="flex h-12 flex-1 items-center gap-[2px]">{(data as number[]).map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-y-0 right-0 left-14">
          {MOMENTS.map((m, i) => (
            <button key={m.id} type="button" aria-label={`Moment ${i + 1}: ${m.label}`} aria-pressed={active === i} onClick={() => setPick(i)} className="group pointer-events-auto absolute inset-y-[-6px] w-8 -translate-x-1/2 cursor-pointer outline-none" style={{ left: `${m.at * 100}%` }}>
              <span className={`absolute inset-y-0 left-1/2 w-[18px] -translate-x-1/2 rounded-md ring-1 transition-[background-color,box-shadow] duration-500 ${active === i ? "bg-lp-blue/35 ring-lp-blue" : "bg-lp-ink/10 ring-lp-ink/25 group-hover:bg-lp-ink/20 group-focus-visible:ring-lp-blue2"}`} />
            </button>
          ))}
        </div>
      </div>
      <p aria-hidden="true" className="m-0 mt-6 mb-4 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase"><span className="h-px w-10 bg-lp-line" />One conversation, five clips<span className="h-px w-10 bg-lp-line" /></p>
      <ol className="m-0 grid list-none grid-cols-5 gap-2 p-0 md:gap-4">
        {MOMENTS.map((m, i) => (
          <li key={m.id}>
            <button type="button" onClick={() => setPick(i)} aria-pressed={active === i} className={`group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl bg-black text-left outline-none ring-1 transition-[transform,box-shadow] duration-500 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${active === i ? "-translate-y-2 ring-2 ring-lp-blue shadow-[0_26px_50px_-20px_rgb(0_0_0/0.95)]" : "ring-lp-line hover:ring-lp-ink/30"}`}>
              <Thumb name={m.img} pos={m.pos} className="absolute inset-0 size-full !rounded-none !ring-0" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
              <span className="absolute top-1.5 left-1.5 hidden rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10px] text-lp-sky min-[640px]:block">{m.label}</span>
              <span className="absolute inset-x-1.5 bottom-2 text-[9.5px] leading-tight font-extrabold text-white uppercase min-[640px]:text-[11px]">{m.quote.split(" ").map((w, j, all) => <span key={j} className={active === i && j === all.length - 1 ? "text-lp-sky" : ""}>{w} </span>)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Pick a kind of moment, read the transcript it came from, see the clip it becomes. Sample conversation. */
export function MomentTypes() {
  const [id, setId] = useState("quote");
  const m = MOMENTS.find((x) => x.id === id)!;
  return (
    <div className="grid gap-5 min-[960px]:grid-cols-[240px_1fr]">
      <div role="tablist" aria-label="Kinds of moment" className="flex gap-2 overflow-x-auto pb-1 min-[960px]:flex-col min-[960px]:overflow-visible [&::-webkit-scrollbar]:hidden">
        {MOMENTS.map((x) => <button key={x.id} role="tab" aria-selected={id === x.id} type="button" onClick={() => setId(x.id)} className={`h-12 flex-none cursor-pointer rounded-xl px-4 text-left text-[14.5px] font-medium whitespace-nowrap outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "bg-lp-card text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{x.label}</button>)}
      </div>
      <div key={id} role="tabpanel" className={`${CARD} hm-rise grid gap-6 p-5 min-[720px]:grid-cols-[1.3fr_minmax(0,180px)] md:p-8`} style={{ animationDuration: "0.45s" }}>
        <div>
          <p className="m-0 mb-4 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">From the transcript</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {m.lines.map(([who, t], i) => (
              <li key={i} className={`max-w-[92%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${who === "Guest" ? "self-end bg-lp-card2 text-lp-text2" : "bg-lp-bg text-lp-muted ring-1 ring-lp-line"}`}>
                <span className="mb-1 block font-mono text-[10px] tracking-wide text-lp-muted uppercase">{who}</span>
                <span className={i === m.hi ? "rounded bg-lp-blue2/25 px-1 text-lp-ink [box-decoration-break:clone]" : ""}>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[180px]">
          <div className="relative"><Thumb name={m.img} pos={m.pos} className="w-full" /><span aria-hidden="true" className="absolute inset-0 rounded-md bg-gradient-to-t from-black/85 via-transparent to-transparent" /><span className="absolute inset-x-2 bottom-3 text-center text-[11px] leading-tight font-extrabold text-white uppercase">{m.quote}</span></div>
          <p className="m-0 mt-3 text-center font-mono text-[11px] text-lp-sky">{m.label} clip</p>
        </div>
        <Note className="min-[720px]:col-span-2">An invented conversation to show the idea. In the demo, finding moments is simulated.</Note>
      </div>
    </div>
  );
}

const FORMATS = [
  { t: "Two-person interviews", img: "ed-interview", pos: "40%", len: "30 to 60 sec", d: "A sharp question and the answer that follows it." },
  { t: "Guest conversations", img: "podcast", pos: "30%", len: "30 to 75 sec", d: "The moment a guest says something nobody expected." },
  { t: "Educational podcasts", img: "wall-teacher", pos: "45%", len: "45 to 90 sec", d: "One idea explained cleanly, start to finish." },
  { t: "Business podcasts", img: "wall-webinar", pos: "30%", len: "30 to 60 sec", d: "A practical lesson someone can use today." },
  { t: "Storytelling", img: "scene-vlogger", pos: "50%", len: "60 to 90 sec", d: "A story with a beginning, a turn and an ending." },
  { t: "Discussion shows", img: "scene-sofa-trio", pos: "50%", len: "30 to 60 sec", d: "A disagreement or a laugh worth sharing on its own." },
];

/** A sideways gallery of podcast formats. Arrow buttons and swipe both work. */
export function FormatGallery() {
  const box = useRef<HTMLUListElement>(null);
  const go = (d: number) => box.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <div>
      <ul ref={box} className="-mx-4 m-0 flex snap-x list-none gap-3 overflow-x-auto px-4 pb-3 [&::-webkit-scrollbar]:hidden min-[1024px]:mx-0 min-[1024px]:px-0">
        {FORMATS.map((f) => (
          <li key={f.t} className="w-[300px] flex-none snap-start">
            <article className={`${CARD} group h-full overflow-hidden transition-colors duration-300 hover:bg-lp-card2`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-black"><Thumb name={f.img} pos={f.pos} ratio="4 / 3" className="absolute inset-0 size-full !rounded-none !ring-0 transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" /><span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2">Clips of {f.len}</span></div>
              <div className="p-5"><h3 className="m-0 text-[18px] font-semibold tracking-tight">{f.t}</h3><p className="m-0 mt-2 text-[14px] leading-relaxed text-lp-muted">{f.d}</p></div>
            </article>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between gap-3">
        <Note>Sample footage. Clip lengths are a guide, not a rule.</Note>
        <div className="flex gap-2">
          {[[-1, "Previous formats", "chevL"], [1, "Next formats", "chevR"]].map(([d, l, ic]) => <button key={l as string} type="button" aria-label={l as string} onClick={() => go(d as number)} className="grid size-11 cursor-pointer place-items-center rounded-full ring-1 ring-lp-line outline-none transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2"><Icon name={ic as string} className="size-4" /></button>)}
        </div>
      </div>
    </div>
  );
}

const TRANSCRIPT: [string, string, string | null, number][] = [
  ["Host", "Welcome back. Today we are talking about starting a show.", null, 0],
  ["Guest", "Thanks for having me. Lots to cover.", null, 0],
  ["Guest", "Start before you feel ready. Nobody ever does.", "Quote", 92],
  ["Host", "Let us talk about gear for a second.", null, 0],
  ["Guest", "Honestly, most interviews run twice too long.", "Opinion", 88],
  ["Host", "Where did you record the first episode?", null, 0],
  ["Guest", "In a closet, with a blanket over my head.", "Funny", 85],
  ["Host", "Wait, you shipped it that night?", "Reaction", 83],
  ["Guest", "Consistency beats intensity every single time.", "Insight", 90],
];

/** Run a simulated scan over a sample transcript and watch moments get tagged. */
export function ConversationScan() {
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [n, setN] = useState(0);
  const timer = useRef<number>(0);
  const run = () => {
    window.clearInterval(timer.current);
    setPhase("run"); setN(0);
    timer.current = window.setInterval(() => setN((v) => { if (v + 1 >= TRANSCRIPT.length) { window.clearInterval(timer.current); setPhase("done"); return TRANSCRIPT.length; } return v + 1; }), 520);
  };
  const found = TRANSCRIPT.filter((l, i) => l[2] && i < n).sort((a, b) => b[3] - a[3]);
  return (
    <div className={`${CARD} grid gap-0 overflow-hidden min-[960px]:grid-cols-[1.4fr_1fr]`}>
      <div className="border-b border-lp-line p-5 min-[960px]:border-r min-[960px]:border-b-0 md:p-8">
        <div className="mb-4 flex items-center justify-between gap-3"><p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Conversation</p><Tag kind="mockup">Simulated analysis</Tag></div>
        <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
          {TRANSCRIPT.map(([who, t, tag], i) => {
            const read = phase !== "idle" && i < n;
            const cur = phase === "run" && i === n;
            return (
              <li key={i} className={`flex items-start gap-3 rounded-lg px-3 py-2 text-[13.5px] leading-snug transition-[background-color,color] duration-500 ${cur ? "bg-lp-ink/10 text-lp-ink" : read && tag ? "bg-lp-blue2/15 text-lp-ink" : read ? "text-lp-text2" : "text-lp-muted"}`}>
                <span className="w-11 flex-none pt-0.5 font-mono text-[10px] tracking-wide uppercase">{who}</span><span className="flex-1">{t}</span>
                {read && tag && <span className="hm-rise flex-none rounded-full bg-lp-blue px-2 py-0.5 font-mono text-[10px] font-semibold text-lp-bg" style={{ animationDuration: "0.3s" }}>{tag}</span>}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex flex-col p-5 md:p-8">
        <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Moments found</p>
        <div aria-live="polite" className="mt-4 flex-1">
          {phase === "idle" ? <p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">Press the button to read the conversation line by line and pick out the moments worth a clip.</p> : found.length === 0 ? <p className="m-0 text-[14px] text-lp-muted">Reading...</p> : (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {found.map((l) => <li key={l[1]} className="hm-rise flex items-center gap-3 rounded-xl bg-lp-bg px-3.5 py-3 ring-1 ring-lp-line" style={{ animationDuration: "0.4s" }}><span className="grid size-10 flex-none place-items-center rounded-lg bg-lp-blue font-mono text-[13px] font-semibold text-lp-bg">{l[3]}</span><span className="min-w-0"><span className="block font-mono text-[10.5px] text-lp-sky uppercase">{l[2]}</span><span className="block truncate text-[13px] text-lp-text2">{l[1]}</span></span></li>)}
            </ul>
          )}
        </div>
        <button type="button" onClick={run} disabled={phase === "run"} className="mt-6 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card disabled:cursor-wait disabled:opacity-60"><Icon name="sparkles" className="size-4" />{phase === "idle" ? "Analyze this conversation" : phase === "run" ? "Reading..." : "Run it again"}</button>
        <Note className="mt-3">Invented transcript and scores. Nothing is read from audio.</Note>
      </div>
    </div>
  );
}

const TOOLS: { id: string; label: string; text: string; icon: string }[] = [
  { id: "trim", label: "Trim the clip", text: "Move the start and end so it opens on the point and stops on the laugh.", icon: "scissors" },
  { id: "captions", label: "Automatic captions", text: "Every clip starts with captions you can correct word by word.", icon: "edit" },
  { id: "style", label: "Caption styling", text: "Choose karaoke, plain or one word at a time, and a highlight colour.", icon: "sparkles" },
  { id: "vertical", label: "Vertical formatting", text: "Switch a wide shot to 9:16, 1:1 or 4:5 in one click.", icon: "grid" },
  { id: "focus", label: "Speaker-focused framing", text: "Slide the frame so whoever is talking stays in it.", icon: "user" },
];

/** Five editing abilities, one phone. Pick a row and the preview shows it. */
export function EditAbilities() {
  const clips = useSampleClips();
  const base = clips[5];
  const [id, setId] = useState("trim");
  const [x, setX] = useState(0.3);
  const [ratio, setRatio] = useState<"9:16" | "16:9">("16:9");
  const [mode, setMode] = useState<"karaoke" | "plain" | "word">("plain");
  const [a, setA] = useState(0);
  const aspect = id === "vertical" ? ratio : "9:16";
  const clip: Clip = { ...base, aspect, layout: "fill", focusX: id === "focus" ? x : 0.4, captionsOn: id !== "trim" && id !== "vertical", start: base.start + a * 1.5, style: { ...base.style, mode: id === "style" ? mode : "plain", highlight: "#D6C3A0" } };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_minmax(0,360px)] md:gap-14">
      <div>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {TOOLS.map((t) => (
            <li key={t.id}>
              <button type="button" aria-pressed={id === t.id} onClick={() => setId(t.id)} className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl p-4 text-left outline-none ring-1 transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === t.id ? "bg-lp-card2 ring-lp-ink/30" : "bg-lp-card ring-lp-line hover:bg-lp-card2/60"}`}>
                <span className={`grid size-11 flex-none place-items-center rounded-xl ring-1 transition-colors ${id === t.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "bg-lp-bg text-lp-sky ring-lp-line"}`}><Icon name={t.icon} className="size-5" /></span>
                <span className="min-w-0"><span className="block text-[16px] font-semibold tracking-tight">{t.label}</span><span className="mt-0.5 block text-[13.5px] leading-snug text-lp-muted">{t.text}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto w-full">
        <div className="mx-auto transition-[max-width] duration-500 motion-reduce:transition-none" style={{ maxWidth: aspect === "16:9" ? 360 : 230 }}><ClipPlayer key={`${aspect}-${a}`} clip={clip} autoPlay controls={false} /></div>
        <div key={id} className="hm-rise mt-4 flex min-h-[44px] flex-wrap items-center justify-center gap-3" style={{ animationDuration: "0.4s" }}>
          {id === "trim" && <button type="button" onClick={() => setA((v) => (v + 1) % 3)} className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13px] text-lp-text2 ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Nudge the start ({(a * 1.5).toFixed(1)}s in)</button>}
          {id === "captions" && <p className="m-0 font-mono text-[11.5px] text-lp-muted">Captions are on. Sample text.</p>}
          {id === "style" && <Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} />}
          {id === "vertical" && <Segmented label="Shape" value={ratio} onChange={setRatio} options={[{ value: "16:9", label: "16:9" }, { value: "9:16", label: "9:16" }]} />}
          {id === "focus" && <label className="flex w-full max-w-[260px] items-center gap-3 text-[13px] text-lp-muted">Speaker<input aria-label="Speaker position" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 flex-1 cursor-pointer accent-[#D6C3A0]" /></label>}
        </div>
        <Note className="mt-2 text-center">A sample clip, drawn live in your browser.</Note>
      </div>
    </div>
  );
}

const PLATS: { id: PlatformId; img: string; pos: string; cap: string }[] = [
  { id: "instagram", img: "podcast", pos: "30%", cap: "The advice that changed how I record. Save this one." },
  { id: "youtube", img: "ed-interview", pos: "40%", cap: "Why most interviews run twice too long" },
  { id: "tiktok", img: "podcast", pos: "70%", cap: "Wait, you shipped it that night?" },
  { id: "facebook", img: "scene-sofa-trio", pos: "50%", cap: "Our favourite minute from this week's episode." },
  { id: "linkedin", img: "ed-interview", pos: "60%", cap: "Consistency beats intensity. A note from this week's guest." },
];

/** One episode clip, shaped for each of five platforms. */
export function PlatformRow() {
  return (
    <ul className="-mx-4 m-0 flex snap-x list-none gap-3 overflow-x-auto px-4 pb-2 [&::-webkit-scrollbar]:hidden min-[1100px]:mx-0 min-[1100px]:grid min-[1100px]:grid-cols-5 min-[1100px]:overflow-visible min-[1100px]:px-0">
      {PLATS.map((p, i) => {
        const info = PLATFORMS[p.id];
        const [w, h] = info.bestAspect.split(":").map(Number);
        return (
          <li key={p.id} className="w-[230px] flex-none snap-start min-[1100px]:w-auto">
            <Reveal delay={i * 70} className="h-full">
              <article className={`${CARD} group flex h-full flex-col p-4 transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-lp-card2 motion-reduce:hover:translate-y-0`}>
                <div className="flex h-[200px] items-center justify-center rounded-xl bg-lp-bg ring-1 ring-lp-line"><div className="relative overflow-hidden rounded-lg bg-black" style={{ aspectRatio: `${w} / ${h}`, height: w > h ? "auto" : w === h ? 120 : 170, width: w > h ? 150 : w === h ? 120 : "auto" }}><Thumb name={p.img} pos={p.pos} ratio={`${w} / ${h}`} className="absolute inset-0 size-full !rounded-none !ring-0" /></div></div>
                <p className="m-0 mt-4 flex items-center gap-2 text-[14.5px] font-semibold"><PlatformIcon id={p.id} className="size-4 text-lp-text2" />{info.short}</p>
                <p className="m-0 mt-2 line-clamp-3 text-[13px] leading-snug text-lp-muted">{p.cap}</p>
                <p className="m-0 mt-auto pt-3 font-mono text-[10.5px] text-lp-sky">{info.bestAspect} / up to {info.maxSeconds >= 120 ? `${Math.round(info.maxSeconds / 60)} min` : `${info.maxSeconds} sec`}</p>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

const JOURNEY: { t: string; d: string; v: ReactNode }[] = [
  { t: "Upload the podcast", d: "Drop in a finished episode, audio and video together.", v: <span className="flex items-center gap-3 rounded-xl bg-lp-bg px-4 py-3 ring-1 ring-lp-line"><span className="grid size-10 place-items-center rounded-lg bg-lp-blue text-lp-bg"><Icon name="upload" className="size-5" /></span><span><span className="block text-[13px] font-medium">episode-41.mp4</span><span className="block font-mono text-[10.5px] text-lp-muted">1:06:42 / sample</span></span></span> },
  { t: "AI analyzes the conversation", d: "Both speakers are read from start to finish, and the moments that stand out are marked.", v: <span className="flex h-12 w-full max-w-[220px] items-center gap-[2px]">{lane(44, 2).map((h, i) => <span key={i} className={`flex-1 rounded-full ${[8, 19, 30].includes(i) ? "bg-lp-blue2" : "bg-lp-ink/25"}`} style={{ height: `${h}%` }} />)}</span> },
  { t: "Clips are generated", d: "Each marked moment is cut into its own short vertical clip.", v: <span className="flex items-end gap-2">{[["podcast", "30%"], ["ed-interview", "40%"], ["scene-sofa-trio", "50%"]].map(([n, p]) => <Thumb key={n} name={n} pos={p} className="w-11" />)}</span> },
  { t: "Edit captions and framing", d: "Fix a word, pick a caption style and keep the speaker in frame.", v: <span className="rounded-lg bg-black px-3 py-2 text-[12px] font-extrabold text-white uppercase">Start before you <span className="text-lp-sky">feel ready</span></span> },
  { t: "Publish or schedule", d: "Send clips to your channels now, or spread them across the week.", v: <span className="flex gap-1.5">{["instagram", "youtube", "tiktok", "facebook", "linkedin"].map((p) => <span key={p} className="grid size-9 place-items-center rounded-lg bg-lp-card2 text-lp-text2 ring-1 ring-lp-line"><PlatformIcon id={p} className="size-4" /></span>)}</span> },
];

/** The episode's journey as a vertical timeline. */
export function Journey() {
  return (
    <ol className="relative m-0 flex list-none flex-col gap-4 p-0 before:absolute before:top-4 before:bottom-4 before:left-[27px] before:w-px before:bg-lp-line min-[760px]:before:left-[35px]">
      {JOURNEY.map((s, k) => (
        <li key={s.t} className="relative pl-[68px] min-[760px]:pl-[88px]">
          <Reveal delay={k * 60}>
            <span className="absolute top-3 left-0 grid size-14 place-items-center rounded-full bg-lp-card font-mono text-[13px] text-lp-sky ring-1 ring-lp-line min-[760px]:size-[70px] min-[760px]:text-[15px]">{String(k + 1).padStart(2, "0")}</span>
            <div className={`${CARD} grid items-center gap-5 p-5 transition-colors duration-300 hover:bg-lp-card2 min-[900px]:grid-cols-[1fr_auto] md:p-7`}>
              <div><h3 className="m-0 text-[19px] font-semibold tracking-tight">{s.t}</h3><p className="m-0 mt-1.5 max-w-[34rem] text-[14.5px] leading-relaxed text-lp-muted">{s.d}</p></div>
              <div className="flex items-center min-[900px]:min-w-[230px] min-[900px]:justify-end">{s.v}</div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const THUMBS = ["podcast", "ed-interview", "scene-sofa-trio", "scene-vlogger", "wall-teacher", "scene-speaker"];
const PLAT_CYCLE: PlatformId[] = ["instagram", "youtube", "tiktok", "linkedin", "facebook"];

/** Clips per episode and posts per week, and what that adds up to. Illustrative arithmetic. */
export function WeekPlan() {
  const [clips, setClips] = useState(6);
  const [per, setPer] = useState(4);
  const slots = useMemo(() => new Set(Array.from({ length: per }, (_, i) => Math.floor((i * 7) / per))), [per]);
  const order = [...slots].sort((a, b) => a - b);
  const weeks = Math.ceil(clips / per);
  return (
    <div className={`${CARD} p-5 md:p-10`}>
      <div className="grid gap-8 min-[900px]:grid-cols-2">
        <div>
          <label htmlFor="wp-c" className="flex items-baseline justify-between text-[14px] text-lp-text2">Clips from one episode<span className="font-mono text-[18px] font-semibold text-lp-ink">{clips}</span></label>
          <input id="wp-c" type="range" min={3} max={12} value={clips} onChange={(e) => setClips(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
          <label htmlFor="wp-p" className="mt-7 flex items-baseline justify-between text-[14px] text-lp-text2">Posts per week<span className="font-mono text-[18px] font-semibold text-lp-ink">{per}</span></label>
          <input id="wp-p" type="range" min={2} max={7} value={per} onChange={(e) => setPer(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        </div>
        <div className="rounded-2xl bg-lp-bg p-6 ring-1 ring-lp-line">
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">One episode keeps the feed going for</p>
          <p className="m-0 mt-3 font-lp text-[clamp(3rem,7vw,4.5rem)] leading-none font-semibold tracking-[-0.05em]">{weeks}<span className="ml-2 text-[0.35em] font-medium tracking-normal text-lp-muted">{weeks === 1 ? "week" : "weeks"}</span></p>
          <p className="m-0 mt-3 text-[14px] leading-relaxed text-lp-muted">{clips} clips at {per} posts a week. Record the next episode and the schedule carries on.</p>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-7 gap-1.5 md:gap-3">
        {DAYS.map((d, i) => {
          const k = order.indexOf(i);
          const on = k >= 0 && k < clips;
          return (
            <div key={d} className="flex flex-col items-center gap-2 text-[10.5px] text-lp-muted md:text-[12px]">{d}
              <div className={`relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-lg ring-1 transition-[background-color,box-shadow] duration-500 ${on ? "bg-black ring-lp-blue2/60" : "bg-lp-ink/[0.06] ring-lp-line"}`}>
                {on && <><Thumb name={THUMBS[k % THUMBS.length]} className="absolute inset-0 size-full !rounded-none !ring-0" /><span aria-hidden="true" className="absolute inset-0 bg-black/25" /><span className="absolute right-1 bottom-1 grid size-5 place-items-center rounded-full bg-black/70 text-white md:size-6"><PlatformIcon id={PLAT_CYCLE[k % PLAT_CYCLE.length]} className="size-2.5 md:size-3" /></span></>}
              </div>
            </div>
          );
        })}
      </div>
      <Note className="mt-5">An illustration of the arithmetic, not a forecast. The calendar in the Studio places posts for real in the demo.</Note>
    </div>
  );
}
