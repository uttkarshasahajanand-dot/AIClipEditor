"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Tag, Thumb } from "@/components/business/bizkit";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useLoop } from "@/components/landing/hooks";
import { Note, Reveal } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { useSampleClips } from "@/components/products/useClips";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Segmented } from "@/components/studio/ui";
import { PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import type { Clip } from "@/lib/studio/types";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Moment = { at: number; time: string; cat: string; title: string; score: number; img: string; pos: string };
const MOMENTS: Moment[] = [
  { at: 0.09, time: "0:31:12", cat: "Hype", title: "Clutch round to open the stream", score: 93, img: "gaming", pos: "20%" },
  { at: 0.24, time: "1:22:40", cat: "Funny", title: "Chat spots the typo", score: 88, img: "scene-vlogger", pos: "50%" },
  { at: 0.41, time: "2:21:05", cat: "Clutch", title: "One-health comeback", score: 95, img: "soccer", pos: "50%" },
  { at: 0.63, time: "3:36:18", cat: "Talk", title: "Story time: the worst lag spike", score: 84, img: "scene-sofa-trio", pos: "50%" },
  { at: 0.83, time: "4:44:51", cat: "Win", title: "The last-second win", score: 91, img: "gaming", pos: "80%" },
];
const TOTAL = "5:42:10";

const heat = (n: number) => Array.from({ length: n }, (_, i) => {
  const t = i / (n - 1);
  const peak = MOMENTS.reduce((m, x) => Math.max(m, Math.exp(-(((t - x.at) / 0.025) ** 2)) * (x.score / 100)), 0);
  return Math.round(10 + Math.abs(Math.sin(i * 0.9) * 14 + Math.sin(i * 0.23) * 10) + peak * 62);
});

/** Hero visual: a long stream recording with its activity timeline. Pick a highlight to jump the stream to it. */
export function StreamHero() {
  const root = useRef<HTMLDivElement>(null);
  const auto = useLoop(root, 3200, MOMENTS.length);
  const [pick, setPick] = useState<number | null>(null);
  const [tok, setTok] = useState(0);
  const active = pick ?? auto;
  const bars = useMemo(() => heat(110), []);
  const choose = (i: number) => { setPick(i); setTok((t) => t + 1); };
  const m = MOMENTS[active];
  return (
    <div ref={root} className="grid gap-4 min-[1000px]:grid-cols-[1.6fr_1fr]">
      <div className={`${CARD} p-3 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.95)] md:p-4`}>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line">
          <HVideo name="gaming" className="absolute inset-0" seek={pick === null ? undefined : { fraction: MOMENTS[pick].at, token: tok }} />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-md bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white"><span className="size-2 rounded-full bg-lp-ink" />Recording</span>
          <span className="absolute top-3 right-3 rounded-md bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white">{m.time} / {TOTAL}</span>
        </div>
        <div className="mt-3 rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
          <div className="relative h-20">
            <div aria-hidden="true" className="absolute inset-0 flex items-end gap-[2px]">{bars.map((h, i) => <span key={i} className="flex-1 rounded-t-sm bg-lp-ink/20" style={{ height: `${Math.min(100, h)}%` }} />)}</div>
            {MOMENTS.map((x, i) => (
              <button key={x.time} type="button" aria-label={`Highlight ${i + 1}: ${x.title}, ${x.time}`} aria-pressed={active === i} onClick={() => choose(i)} className="group absolute inset-y-0 w-9 -translate-x-1/2 cursor-pointer outline-none" style={{ left: `${x.at * 100}%` }}>
                <span className={`absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 transition-colors duration-500 ${active === i ? "bg-lp-blue2" : "bg-lp-ink/30 group-hover:bg-lp-ink/60"}`} />
                <span className={`absolute -top-1 left-1/2 grid size-6 -translate-x-1/2 place-items-center rounded-full font-mono text-[9.5px] font-semibold transition-colors duration-500 group-focus-visible:ring-2 group-focus-visible:ring-lp-blue2 ${active === i ? "bg-lp-blue text-lp-bg" : "bg-lp-card2 text-lp-text2 ring-1 ring-lp-line"}`}>{x.score}</span>
              </button>
            ))}
          </div>
          <p className="m-0 mt-2 flex justify-between font-mono text-[10.5px] text-lp-muted"><span>0:00:00</span><span>Chat and game activity</span><span>{TOTAL}</span></p>
        </div>
      </div>
      <div className={`${CARD} p-3 md:p-4`}>
        <p className="m-0 mb-3 flex items-center justify-between px-1 font-mono text-[11px] text-lp-muted"><span>5 highlights from {TOTAL}</span><Tag kind="mockup">Sample stream</Tag></p>
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {MOMENTS.map((x, i) => (
            <li key={x.time}>
              <button type="button" aria-pressed={active === i} onClick={() => choose(i)} className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left outline-none ring-1 transition-[background-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${active === i ? "bg-lp-card2 ring-lp-blue" : "bg-lp-bg ring-lp-line hover:bg-lp-card2/60"}`}>
                <Thumb name={x.img} pos={x.pos} ratio="16 / 10" className="w-20 flex-none" />
                <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-medium">{x.title}</span><span className="block font-mono text-[10.5px] text-lp-muted">{x.cat} / {x.time}</span></span>
                <span className={`font-mono text-[13px] font-semibold ${active === i ? "text-lp-sky" : "text-lp-text2"}`}>{x.score}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const KINDS = [
  { t: "Exciting moments", img: "gaming", pos: "20%", d: "The round, the play or the reveal that made chat go quiet.", clips: ["Opening clutch", "The boss falls"] },
  { t: "Funny reactions", img: "scene-vlogger", pos: "50%", d: "Your face when it all goes wrong, kept to the second it happens.", clips: ["The typo in chat", "That cannot be real"] },
  { t: "Gameplay highlights", img: "soccer", pos: "50%", d: "Skilled plays cut to just the play, with the build-up and the finish.", clips: ["One-health comeback", "Last-second win"] },
  { t: "Live discussions", img: "scene-sofa-trio", pos: "50%", d: "A hot take or a good argument that stands up on its own.", clips: ["The unpopular opinion", "Q and A highlight"] },
  { t: "Memorable moments", img: "scene-speaker", pos: "50%", d: "The story you tell at every meetup, finally in a clip.", clips: ["Story time", "The big announcement"] },
];

/** An accordion of five kinds of highlight. Click or focus a panel to open it. */
export function MomentKinds() {
  const [on, setOn] = useState(0);
  return (
    <div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0 min-[900px]:h-[440px] min-[900px]:flex-row">
        {KINDS.map((k, i) => {
          const open = on === i;
          return (
            <li key={k.t} className={`relative overflow-hidden rounded-2xl bg-black ring-1 transition-[flex-grow,height,box-shadow] duration-500 motion-reduce:transition-none min-[900px]:h-full ${open ? "h-[310px] ring-lp-blue min-[900px]:flex-[4]" : "h-[76px] ring-lp-line min-[900px]:flex-[1]"}`}>
              <button type="button" aria-expanded={open} onClick={() => setOn(i)} onFocus={() => setOn(i)} className="absolute inset-0 cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-inset">
                <Thumb name={k.img} pos={k.pos} ratio="16 / 9" className="absolute inset-0 size-full !rounded-none !ring-0" />
                <span aria-hidden="true" className={`absolute inset-0 transition-colors duration-500 ${open ? "bg-gradient-to-t from-black/90 via-black/30 to-black/20" : "bg-black/60"}`} />
                <span className={`absolute left-4 font-semibold text-white transition-all duration-500 ${open ? "bottom-[5.5rem] text-[22px] min-[900px]:bottom-24" : "top-1/2 -translate-y-1/2 text-[16px] min-[900px]:top-auto min-[900px]:bottom-5 min-[900px]:translate-y-0 min-[900px]:[writing-mode:vertical-rl] min-[900px]:rotate-180"}`}>{k.t}</span>
                {open && (
                  <span className="hm-rise absolute inset-x-4 bottom-4 block" style={{ animationDuration: "0.5s" }}>
                    <span className="block max-w-[28rem] text-[14px] leading-snug text-white/75">{k.d}</span>
                    <span className="mt-3 flex flex-wrap gap-2">{k.clips.map((c) => <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[12px] text-white backdrop-blur-sm"><Icon name="play" className="size-3" />{c}</span>)}</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <Note className="mt-3">Sample footage and sample clip titles. In the demo, finding the moments is simulated.</Note>
    </div>
  );
}

const TILES: { t: string; tag: string; img: string; pos: string; ratio: string; len: string }[] = [
  { t: "Gaming highlights", tag: "Gaming", img: "gaming", pos: "20%", ratio: "9 / 16", len: "0:28" },
  { t: "Funny moments", tag: "Funny", img: "scene-vlogger", pos: "50%", ratio: "1 / 1", len: "0:19" },
  { t: "Reactions", tag: "Reaction", img: "scene-speaker", pos: "50%", ratio: "4 / 5", len: "0:14" },
  { t: "Live discussions", tag: "Talk", img: "scene-sofa-trio", pos: "50%", ratio: "16 / 10", len: "0:46" },
  { t: "Tutorials", tag: "Tutorial", img: "wall-teacher", pos: "45%", ratio: "9 / 14", len: "0:52" },
  { t: "Competitive gameplay", tag: "Competitive", img: "soccer", pos: "50%", ratio: "1 / 1", len: "0:33" },
  { t: "Memorable stream moments", tag: "Memorable", img: "scene-presenter", pos: "50%", ratio: "4 / 5", len: "0:24" },
];

/** A wall of clip tiles in mixed shapes. Hover or focus a tile and it plays. */
export function ClipWall() {
  const [play, setPlay] = useState<string | null>(null);
  return (
    <div>
      <ul className="m-0 list-none columns-2 gap-3 p-0 min-[900px]:columns-4">
        {TILES.map((t, i) => (
          <li key={t.t} className="mb-3 break-inside-avoid">
            <Reveal delay={(i % 4) * 60}>
              <button type="button" onMouseEnter={() => setPlay(t.t)} onMouseLeave={() => setPlay(null)} onFocus={() => setPlay(t.t)} onBlur={() => setPlay(null)} className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-black text-left outline-none ring-1 ring-lp-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:ring-lp-ink/35 focus-visible:ring-2 focus-visible:ring-lp-blue2 motion-reduce:hover:translate-y-0" style={{ aspectRatio: t.ratio }}>
                <HVideo name={t.img} pos={t.pos} active={play === t.t} className="absolute inset-0" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25" />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10.5px] text-lp-sky">{t.tag}</span>
                <span className="absolute top-2.5 right-2.5 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10.5px] text-white">{t.len}</span>
                <span className="absolute inset-x-3 bottom-3 text-[14px] leading-tight font-semibold text-white">{t.t}</span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      <Note className="mt-1">Sample footage. Hover or focus a tile to play it.</Note>
    </div>
  );
}

/** Scan a recording's activity and watch peaks get flagged as highlights. Simulated. */
export function HighlightScan() {
  const reduced = useReducedMotion();
  const bars = useMemo(() => heat(120), []);
  const [p, setP] = useState(0);
  const [state, setState] = useState<"idle" | "run" | "done">("idle");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const run = () => {
    window.clearInterval(timer.current);
    if (reduced) { setP(1); setState("done"); return; }
    setP(0); setState("run");
    timer.current = window.setInterval(() => setP((v) => { const n = v + 0.014; if (n >= 1) { window.clearInterval(timer.current); setState("done"); return 1; } return n; }), 40);
  };
  const found = MOMENTS.filter((m) => m.at <= p).sort((a, b) => b.score - a.score);
  return (
    <div className={`${CARD} p-4 md:p-8`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="m-0 font-mono text-[11px] text-lp-muted">stream-2024-recording.mp4 / {TOTAL}</p><Tag kind="mockup">Simulated analysis</Tag></div>
      <div className="relative h-36 rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line md:h-44">
        <div aria-hidden="true" className="flex h-full items-end gap-[2px]">{bars.map((h, i) => <span key={i} className={`flex-1 rounded-t-sm transition-colors duration-300 ${i / bars.length <= p && state !== "idle" ? "bg-lp-ink/45" : "bg-lp-ink/15"}`} style={{ height: `${Math.min(100, h)}%` }} />)}</div>
        {state === "run" && <span aria-hidden="true" className="absolute inset-y-2 w-0.5 bg-lp-blue2" style={{ left: `calc(${p * 100}% * 0.97 + 12px)` }} />}
        {MOMENTS.map((m) => m.at <= p && state !== "idle" ? <span key={m.time} aria-hidden="true" className="hm-rise absolute top-2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-lp-blue font-mono text-[10px] font-semibold text-lp-bg" style={{ left: `calc(${m.at * 100}% * 0.97 + 12px)`, animationDuration: "0.35s" }}>{m.score}</span> : null)}
      </div>
      <div className="mt-5 grid gap-5 min-[900px]:grid-cols-[auto_1fr] min-[900px]:items-start">
        <div>
          <button type="button" onClick={run} disabled={state === "run"} className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card disabled:cursor-wait disabled:opacity-60"><Icon name="sparkles" className="size-4" />{state === "idle" ? "Scan this stream" : state === "run" ? "Scanning..." : "Scan again"}</button>
          <p className="m-0 mt-3 max-w-[16rem] text-[13px] leading-snug text-lp-muted">Taller bars mean more going on. Highlights are the peaks that hold up on their own.</p>
        </div>
        <ul aria-live="polite" className="m-0 grid list-none gap-2 p-0 min-[700px]:grid-cols-2">
          {state === "idle" && <li className="rounded-xl bg-lp-bg px-4 py-4 text-[13.5px] text-lp-muted ring-1 ring-lp-line min-[700px]:col-span-2">Highlights appear here as the scan passes them.</li>}
          {found.map((m) => <li key={m.time} className="hm-rise flex items-center gap-3 rounded-xl bg-lp-bg px-3 py-2.5 ring-1 ring-lp-line" style={{ animationDuration: "0.4s" }}><Thumb name={m.img} pos={m.pos} ratio="16 / 10" className="w-14 flex-none" /><span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium">{m.title}</span><span className="block font-mono text-[10.5px] text-lp-muted">{m.cat} / {m.time}</span></span><span className="font-mono text-[13px] font-semibold text-lp-sky">{m.score}</span></li>)}
        </ul>
      </div>
      <Note className="mt-4">The activity line and the scores are invented for the demo. Nothing is read from your recording.</Note>
    </div>
  );
}

const TOOLS = [
  { id: "trim", label: "Trim", icon: "scissors", text: "Cut to the play. Start where it kicks off, end on the reaction." },
  { id: "captions", label: "Captions", icon: "edit", text: "Captions are on from the start, so the clip works with the sound off." },
  { id: "style", label: "Caption style", icon: "sparkles", text: "Karaoke, plain or one word at a time, in a highlight colour that suits you." },
  { id: "vertical", label: "Vertical", icon: "grid", text: "Turn a landscape stream into 9:16, 1:1 or 4:5 in one click." },
  { id: "focus", label: "Subject focus", icon: "user", text: "Slide the frame to the action or to your face cam." },
  { id: "preview", label: "Preview", icon: "play", text: "Play the clip with its captions before it goes anywhere." },
];

/** A phone with a toolbar. Each tool changes the same sample clip. */
export function ClipTools() {
  const clips = useSampleClips();
  const base = clips[5];
  const [id, setId] = useState("vertical");
  const [x, setX] = useState(0.3);
  const [shape, setShape] = useState<"16:9" | "9:16">("16:9");
  const [mode, setMode] = useState<"karaoke" | "plain" | "word">("karaoke");
  const [nudge, setNudge] = useState(0);
  const tool = TOOLS.find((t) => t.id === id)!;
  const aspect = id === "vertical" ? shape : "9:16";
  const clip: Clip = { ...base, aspect, layout: "fill", focusX: id === "focus" ? x : 0.4, captionsOn: id !== "trim" && id !== "vertical", start: base.start + nudge * 1.5, style: { ...base.style, mode: id === "style" ? mode : id === "preview" ? "karaoke" : "plain", highlight: "#D6C3A0" } };
  return (
    <div className="mx-auto max-w-[920px]">
      <div role="toolbar" aria-label="Editing tools" className="mb-6 flex flex-wrap justify-center gap-2">
        {TOOLS.map((t) => <button key={t.id} type="button" aria-pressed={id === t.id} onClick={() => setId(t.id)} className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === t.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><Icon name={t.icon} className="size-4" />{t.label}</button>)}
      </div>
      <div className={`${CARD} grid items-center gap-8 p-5 min-[780px]:grid-cols-[minmax(0,1fr)_1fr] md:p-10`}>
        <div className="mx-auto w-full transition-[max-width] duration-500 motion-reduce:transition-none" style={{ maxWidth: aspect === "16:9" ? 380 : 230 }}><ClipPlayer key={`${aspect}-${nudge}-${id === "preview"}`} clip={clip} autoPlay controls={id === "preview"} /></div>
        <div key={id} className="hm-rise" style={{ animationDuration: "0.4s" }}>
          <h3 className="m-0 text-[22px] font-semibold tracking-tight">{tool.label}</h3>
          <p className="m-0 mt-2 text-[15px] leading-relaxed text-lp-muted">{tool.text}</p>
          <div className="mt-5">
            {id === "trim" && <button type="button" onClick={() => setNudge((v) => (v + 1) % 3)} className="inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-[13.5px] text-lp-text2 ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Move the start ({(nudge * 1.5).toFixed(1)}s in)</button>}
            {id === "style" && <Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} />}
            {id === "vertical" && <Segmented label="Shape" value={shape} onChange={setShape} options={[{ value: "16:9", label: "16:9" }, { value: "9:16", label: "9:16" }]} />}
            {id === "focus" && <label className="flex max-w-[300px] items-center gap-3 text-[13px] text-lp-muted">Frame<input aria-label="Frame position" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 flex-1 cursor-pointer accent-[#D6C3A0]" /></label>}
            {id === "captions" && <p className="m-0 font-mono text-[11.5px] text-lp-muted">Sample caption text.</p>}
            {id === "preview" && <p className="m-0 font-mono text-[11.5px] text-lp-muted">Use the player controls.</p>}
          </div>
          <Note className="mt-6">A sample clip, drawn live in your browser.</Note>
        </div>
      </div>
    </div>
  );
}

const FAN: { id: PlatformId; img: string; pos: string; cap: string; rot: number; dy: number }[] = [
  { id: "youtube", img: "gaming", pos: "20%", cap: "One-health comeback", rot: -9, dy: 26 },
  { id: "tiktok", img: "soccer", pos: "50%", cap: "Last-second win", rot: -4, dy: 8 },
  { id: "instagram", img: "scene-vlogger", pos: "50%", cap: "Chat spots the typo", rot: 0, dy: 0 },
  { id: "facebook", img: "scene-sofa-trio", pos: "50%", cap: "Story time", rot: 4, dy: 8 },
  { id: "linkedin", img: "scene-speaker", pos: "50%", cap: "What streaming taught me", rot: 9, dy: 26 },
];

/** Five phones fanned out, one per platform. They straighten and rise when you hover or focus them. */
export function FormatFan() {
  return (
    <div>
      <ul className="-mx-4 m-0 flex list-none gap-3 overflow-x-auto px-4 pb-4 [&::-webkit-scrollbar]:hidden min-[1000px]:mx-0 min-[1000px]:justify-center min-[1000px]:gap-0 min-[1000px]:overflow-visible min-[1000px]:px-0 min-[1000px]:pt-4 min-[1000px]:pb-10">
        {FAN.map((f) => {
          const info = PLATFORMS[f.id];
          return (
            <li key={f.id} className="flex-none min-[1000px]:-mx-3 min-[1000px]:hover:z-10 min-[1000px]:focus-within:z-10">
              <button type="button" className="group block w-[190px] cursor-pointer text-left outline-none min-[1000px]:w-[230px]">
                <span className="block rounded-[26px] bg-lp-card p-2 ring-1 ring-lp-line shadow-[0_30px_60px_-24px_rgb(0_0_0/0.95)] transition-[translate,rotate] duration-500 ease-out group-hover:-translate-y-3 group-focus-visible:-translate-y-3 group-focus-visible:ring-2 group-focus-visible:ring-lp-blue2 motion-reduce:transition-none min-[1000px]:translate-y-(--dy) min-[1000px]:rotate-(--rot) min-[1000px]:group-hover:-translate-y-3 min-[1000px]:group-hover:rotate-0 min-[1000px]:group-focus-visible:-translate-y-3 min-[1000px]:group-focus-visible:rotate-0" style={{ ["--rot" as string]: `${f.rot}deg`, ["--dy" as string]: `${f.dy}px` }}>
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-[20px] bg-black"><Thumb name={f.img} pos={f.pos} className="absolute inset-0 size-full !rounded-none !ring-0" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[10.5px] text-white"><PlatformIcon id={f.id} className="size-3" />{info.short}</span>
                    <span className="absolute inset-x-3 bottom-4"><span className="block text-[13px] leading-tight font-semibold text-white">{f.cap}</span><span className="mt-1 block font-mono text-[10px] text-lp-sky">{info.bestAspect} / up to {info.maxSeconds >= 120 ? `${Math.round(info.maxSeconds / 60)} min` : `${info.maxSeconds} sec`}</span></span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="m-0 text-center text-[14px] text-lp-muted">Instagram Reels, YouTube Shorts, TikTok, Facebook, LinkedIn and X are all supported in the composer.</p>
      <Note className="mt-3 text-center">Simplified drawings on sample footage. Nothing is posted.</Note>
    </div>
  );
}

const PIPE = [
  { t: "Upload the recording", d: "Drop in the full VOD, hours long. It opens in your browser, with its length and size shown.", icon: "upload" },
  { t: "AI analyzes the stream", d: "The recording is read from start to finish. In the demo this step is simulated.", icon: "sparkles" },
  { t: "Highlights are found", d: "Peaks that stand on their own are marked and scored, strongest first.", icon: "history" },
  { t: "Clips are generated", d: "Each highlight is cut into a short clip with a natural start and end.", icon: "film" },
  { t: "Edit the clips", d: "Trim, restyle captions and slide the frame to the action or your face cam.", icon: "scissors" },
  { t: "Publish or schedule", d: "Send clips to your channels now, or spread them across the week.", icon: "calendar" },
];

/** Six steps along one track. A marker travels along it, and you can jump to any step. */
export function StreamPipeline() {
  const root = useRef<HTMLDivElement>(null);
  const auto = useLoop(root, 3000, PIPE.length);
  const [pick, setPick] = useState<number | null>(null);
  const i = pick ?? auto;
  return (
    <div ref={root}>
      <div className="relative">
        <div aria-hidden="true" className="absolute top-[26px] right-[8.3%] left-[8.3%] hidden h-px bg-lp-line min-[900px]:block"><span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lp-blue2 shadow-[0_0_0_6px_rgb(214_195_160/0.15)] transition-[left] duration-700 ease-out motion-reduce:transition-none" style={{ left: `${(i / (PIPE.length - 1)) * 100}%` }} /></div>
        <ol className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[600px]:grid-cols-3 min-[900px]:grid-cols-6">
          {PIPE.map((s, k) => (
            <li key={s.t} className="flex justify-center">
              <button type="button" aria-current={i === k ? "step" : undefined} onClick={() => setPick(k)} className="group flex w-full cursor-pointer flex-col items-center gap-3 text-center outline-none">
                <span className={`relative z-10 grid size-[52px] place-items-center rounded-full ring-1 transition-[background-color,color,box-shadow] duration-500 group-focus-visible:ring-2 group-focus-visible:ring-lp-blue2 ${i === k ? "bg-lp-blue text-lp-bg ring-lp-blue" : k < i ? "bg-lp-card2 text-lp-sky ring-lp-ink/30" : "bg-lp-card text-lp-muted ring-lp-line group-hover:text-lp-text2"}`}><Icon name={s.icon} className="size-5" /></span>
                <span className={`text-[13px] leading-tight font-medium transition-colors ${i === k ? "text-lp-ink" : "text-lp-muted"}`}>{s.t}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div key={i} aria-live="polite" className={`${CARD} hm-rise mx-auto mt-8 max-w-[44rem] p-6 text-center md:p-8`} style={{ animationDuration: "0.45s" }}>
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky">STEP {i + 1} OF {PIPE.length}</p>
        <h3 className="m-0 mt-2 text-[22px] font-semibold tracking-tight">{PIPE[i].t}</h3>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-lp-muted">{PIPE[i].d}</p>
      </div>
    </div>
  );
}

const WEEK: { d: string; label: string; img: string; pos: string; plat: PlatformId; time: string; cap: string }[] = [
  { d: "Mon", label: "Opening clutch", img: "gaming", pos: "20%", plat: "youtube", time: "09:00", cap: "The round that set the tone for the whole stream." },
  { d: "Tue", label: "Chat spots the typo", img: "scene-vlogger", pos: "50%", plat: "tiktok", time: "18:00", cap: "Nobody has ever recovered faster." },
  { d: "Wed", label: "One-health comeback", img: "soccer", pos: "50%", plat: "instagram", time: "12:30", cap: "You had one job. Watch the end." },
  { d: "Thu", label: "A tip that saves a run", img: "wall-teacher", pos: "45%", plat: "youtube", time: "17:00", cap: "Thirty seconds that would have saved me an hour." },
  { d: "Fri", label: "That cannot be real", img: "scene-speaker", pos: "50%", plat: "tiktok", time: "19:00", cap: "My face says everything." },
  { d: "Sat", label: "Story time", img: "scene-sofa-trio", pos: "50%", plat: "facebook", time: "11:00", cap: "The lag spike story, in under a minute." },
  { d: "Sun", label: "The last-second win", img: "gaming", pos: "80%", plat: "instagram", time: "16:00", cap: "Save this one for the next time you are down." },
];

/** One stream, seven days of posts. Pick a day to see its clip. Illustrative. */
export function StreamWeek() {
  const [i, setI] = useState(2);
  const w = WEEK[i];
  return (
    <div className={`${CARD} p-4 md:p-8`}>
      <div role="tablist" aria-label="Days of the week" className="grid grid-cols-7 gap-1.5 md:gap-3">
        {WEEK.map((x, k) => (
          <button key={x.d} role="tab" aria-selected={i === k} type="button" onClick={() => setI(k)} className="group flex cursor-pointer flex-col items-center gap-2 outline-none">
            <span className={`text-[11px] md:text-[13px] ${i === k ? "text-lp-ink" : "text-lp-muted"}`}>{x.d}</span>
            <span className={`relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-black ring-1 transition-[box-shadow,transform] duration-300 group-focus-visible:ring-2 group-focus-visible:ring-lp-blue2 ${i === k ? "-translate-y-1 ring-2 ring-lp-blue" : "ring-lp-line group-hover:ring-lp-ink/30"}`}>
              <Thumb name={x.img} pos={x.pos} className="absolute inset-0 size-full !rounded-none !ring-0" /><span aria-hidden="true" className={`absolute inset-0 transition-colors ${i === k ? "bg-transparent" : "bg-black/45"}`} />
              <span className="absolute right-1 bottom-1 grid size-5 place-items-center rounded-full bg-black/70 text-white md:size-6"><PlatformIcon id={x.plat} className="size-2.5 md:size-3" /></span>
            </span>
          </button>
        ))}
      </div>
      <div key={i} role="tabpanel" className="hm-rise mt-6 grid items-center gap-6 rounded-2xl bg-lp-bg p-5 ring-1 ring-lp-line min-[700px]:grid-cols-[150px_1fr] md:p-7" style={{ animationDuration: "0.4s" }}>
        <Thumb name={w.img} pos={w.pos} className="mx-auto w-[130px] min-[700px]:w-full" />
        <div>
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky uppercase">{w.d} / {w.time} / {PLATFORMS[w.plat].name}</p>
          <h3 className="m-0 mt-2 text-[22px] font-semibold tracking-tight">{w.label}</h3>
          <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{w.cap}</p>
          <p className="m-0 mt-4"><Tag kind="mockup">Scheduled (Demo)</Tag></p>
        </div>
      </div>
      <Note className="mt-5">An example week built from one stream. Titles and captions are invented, and nothing is posted.</Note>
    </div>
  );
}
