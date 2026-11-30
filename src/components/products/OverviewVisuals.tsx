"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Tag, Thumb, Window } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Segmented } from "@/components/studio/ui";
import { MOMENTS } from "@/data/home";
import type { AspectKey, CapStyle } from "@/lib/captions";
import { PLATFORM_LIST } from "@/lib/studio/platforms";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Clip } from "@/lib/studio/types";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const wave = (n: number) => Array.from({ length: n }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 0.5) * 36 + Math.sin(i * 1.6) * 18)));

/** A bar that fills once when it mounts. Still and full under reduced motion. */
function Fill({ ms = 2200 }: { ms?: number }) {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 60);
    return () => window.clearTimeout(id);
  }, []);
  return <div className="h-full rounded-full bg-lp-blue2" style={{ width: on || reduced ? "100%" : "0%", transition: reduced ? "none" : `width ${ms}ms ease-out` }} />;
}

const Pill = ({ children, on }: { children: ReactNode; on?: boolean }) => <span className={`inline-flex h-8 items-center rounded-full px-3 font-mono text-[11px] ring-1 ${on ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line"}`}>{children}</span>;

const STEPS = [
  { label: "Upload", text: "Drop in a long video. It opens in your browser, with its length and size shown before anything runs." },
  { label: "Generate", text: "Moments are scored and ranked, and each one is cut into a short clip. In the demo the analysis is simulated." },
  { label: "Edit", text: "Trim the clip, restyle the captions and pick the shape each platform wants." },
  { label: "Connect", text: "Link your social accounts, so each clip can go to the platforms you choose." },
  { label: "Publish", text: "Write the post, check the limits and send it now, or schedule it on the calendar." },
];

function StepCanvas({ i }: { i: number }) {
  const bars = useMemo(() => wave(88), []);
  const rise = (k: number) => ({ className: "hm-rise", style: { animationDuration: "0.5s", animationDelay: `${k * 90}ms` } });
  if (i === 0)
    return (
      <div className="grid h-full items-center gap-4 min-[760px]:grid-cols-[1fr_1fr]">
        <div className="hidden h-full place-items-center rounded-xl border border-dashed border-lp-ink/25 bg-lp-bg2 text-center min-[760px]:grid">
          <div><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-lp-blue text-lp-bg"><Icon name="upload" className="size-7" /></span><p className="m-0 mt-4 text-[17px] font-semibold">Drop a long video</p><p className="m-0 mt-1 text-[12.5px] text-lp-muted">MP4, MOV, WebM, MKV or AVI</p></div>
        </div>
        <div className="rounded-xl bg-lp-bg2 p-4 ring-1 ring-lp-line">
          <div className="flex items-center gap-3"><Thumb name="wall-webinar" ratio="16 / 9" className="w-24 flex-none" /><div className="min-w-0"><p className="m-0 truncate text-[14px] font-medium">launch-webinar.mp4</p><p className="m-0 mt-0.5 font-mono text-[11px] text-lp-muted">52:10 / 1920 x 1080 / 1.2 GB</p></div></div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><Fill /></div>
          <p className="m-0 mt-3 flex items-center gap-2 font-mono text-[11px] text-lp-text2"><Icon name="check" className="size-3.5 text-lp-sky" />Opened in your browser. Nothing is uploaded.</p>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="flex h-full flex-col justify-center gap-4">
        <div className="relative h-14"><div aria-hidden="true" className="absolute inset-0 flex items-center gap-[2px]">{bars.map((h, k) => <span key={k} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>{MOMENTS.map((m, k) => <span key={m.title} aria-hidden="true" {...rise(k)} className="hm-rise absolute inset-y-0 w-[6%] min-w-[12px] -translate-x-1/2 rounded-md bg-lp-blue/30 ring-1 ring-lp-blue" style={{ left: `${m.at * 100}%`, animationDuration: "0.5s", animationDelay: `${k * 110}ms` }} />)}</div>
        <ul className="m-0 grid list-none gap-2 p-0 min-[700px]:grid-cols-2">{MOMENTS.slice(0, 4).map((m, k) => <li key={m.title} {...rise(k + 1)} className="hm-rise flex items-center gap-3 rounded-lg bg-lp-bg2 px-3 py-2.5 text-[13px] ring-1 ring-lp-line"><span className="grid size-8 place-items-center rounded-md bg-lp-ink/10 font-mono text-[12px] text-lp-sky">{m.score}</span><span className="min-w-0 flex-1 truncate">{m.title}</span><span className="font-mono text-[10.5px] text-lp-muted">{m.tag}</span></li>)}</ul>
      </div>
    );
  if (i === 2)
    return (
      <div className="grid h-full items-center gap-5 min-[700px]:grid-cols-[170px_1fr]">
        <div className="relative mx-auto w-[130px] min-[700px]:w-full"><Thumb name="scene-presenter" className="w-full" /><span className="absolute inset-x-2 bottom-3 text-center text-[12px] leading-tight font-extrabold text-white uppercase">Three <span className="text-lp-sky">lessons</span> learned</span></div>
        <div className="flex flex-col gap-4">
          <div><p className="m-0 mb-2 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Trim</p><div className="relative h-10"><div aria-hidden="true" className="absolute inset-0 flex items-center gap-[2px]">{bars.slice(0, 56).map((h, k) => <span key={k} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div><span aria-hidden="true" className="absolute inset-y-0 left-[14%] w-[66%] rounded-md border-y-2 border-lp-blue bg-lp-blue/10" /></div></div>
          <div><p className="m-0 mb-2 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Shape</p><div className="flex flex-wrap gap-2"><Pill on>9:16</Pill><Pill>1:1</Pill><Pill>4:5</Pill><Pill>16:9</Pill></div></div>
          <div><p className="m-0 mb-2 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Captions</p><div className="flex flex-wrap gap-2"><Pill on>Karaoke</Pill><Pill>Plain</Pill><Pill>One word</Pill></div></div>
        </div>
      </div>
    );
  if (i === 3)
    return (
      <ul className="m-0 mx-auto flex h-full max-w-[520px] list-none flex-col justify-center gap-2 p-0">
        {PLATFORM_LIST.slice(0, 4).map((p, k) => (
          <li key={p.id} {...rise(k)} className="hm-rise flex items-center gap-3 rounded-xl bg-lp-bg2 p-3 ring-1 ring-lp-line">
            <span className="grid size-10 flex-none place-items-center rounded-lg text-lp-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-5" /></span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-medium">{p.name}</span><span className={`block font-mono text-[11px] ${k < 3 ? "text-lp-sky" : "text-lp-muted"}`}>{k < 3 ? `Connected (demo) / ${p.handle}` : "Not connected"}</span></span>
            <span className={`flex h-8 items-center rounded-full px-3.5 text-[12px] font-semibold ${k < 3 ? "text-lp-text2 ring-1 ring-lp-line" : "bg-lp-blue text-lp-bg"}`}>{k < 3 ? "Disconnect" : "Connect"}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <div className="grid h-full items-center gap-4 min-[760px]:grid-cols-[1fr_1fr]">
      <div className="rounded-xl bg-lp-bg2 p-4 ring-1 ring-lp-line">
        <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Post to</p>
        <div className="mt-2.5 flex gap-2">{["instagram", "tiktok", "youtube"].map((p) => <span key={p} className="grid size-9 place-items-center rounded-lg bg-lp-blue text-lp-bg"><PlatformIcon id={p} className="size-4" /></span>)}</div>
        <p className="m-0 mt-4 rounded-lg bg-lp-bg p-3 text-[13px] leading-relaxed text-lp-text2 ring-1 ring-lp-line">The decision that shaped our launch. Save this one for Monday.</p>
        <p className="m-0 mt-3 flex items-center justify-between font-mono text-[10.5px] text-lp-muted"><span>64 / 280</span><span>Within every limit</span></p>
      </div>
      <div className="rounded-xl bg-lp-bg2 p-4 ring-1 ring-lp-line">
        <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Schedule</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">{["M", "T", "W", "T", "F", "S", "S"].map((d, k) => <span key={k} className="flex flex-col items-center gap-1.5 text-[10px] text-lp-muted">{d}<span className={`h-11 w-full rounded-md ${[0, 2, 3, 4].includes(k) ? "bg-lp-blue2/30 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} /></span>)}</div>
        <p className="m-0 mt-3 text-[12.5px] text-lp-text2">Scheduled (Demo): Mon, Wed, Thu, Fri</p>
      </div>
    </div>
  );
}

/** Hero visual: the five steps of the workflow in one window. It plays on its own, and you can step through it yourself. */
export function WorkflowConsole() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const run = play && !reduced;
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % STEPS.length), 4200);
    return () => window.clearInterval(id);
  }, [run]);
  const pick = (k: number) => { setI(k); setPlay(false); };
  return (
    <Window title="Studio / Q3 launch webinar" tag={<Tag kind="mockup" />}>
      <div role="tablist" aria-label="Workflow steps" className="flex gap-1 overflow-x-auto border-b border-lp-line p-2 [&::-webkit-scrollbar]:hidden min-[800px]:grid min-[800px]:grid-cols-5">
        {STEPS.map((s, k) => (
          <button key={s.label} role="tab" id={`wc-t${k}`} aria-selected={i === k} aria-controls="wc-panel" type="button" onClick={() => pick(k)} className={`flex h-12 flex-none cursor-pointer items-center gap-2.5 rounded-xl px-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 min-[800px]:flex-auto ${i === k ? "bg-lp-card2" : "hover:bg-lp-ink/[0.05]"}`}>
            <span className={`font-mono text-[10.5px] ${i === k ? "text-lp-sky" : "text-lp-muted"}`}>{String(k + 1).padStart(2, "0")}</span>
            <span className={`text-[13.5px] font-medium ${i === k ? "text-lp-ink" : "text-lp-text2"}`}>{s.label}</span>
          </button>
        ))}
      </div>
      <div className="h-px bg-lp-line"><div className="h-full bg-lp-blue2 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} /></div>
      <div id="wc-panel" role="tabpanel" aria-labelledby={`wc-t${i}`} className="h-[340px] overflow-hidden p-4 md:h-[360px] md:p-6"><div key={i} className="hm-rise h-full" style={{ animationDuration: "0.5s" }}><StepCanvas i={i} /></div></div>
      <div className="flex flex-wrap items-center gap-4 border-t border-lp-line bg-lp-bg px-5 py-4">
        <button type="button" aria-label={run ? "Pause the walkthrough" : "Play the walkthrough"} onClick={() => setPlay((v) => !v)} disabled={reduced} className="grid size-10 flex-none cursor-pointer place-items-center rounded-full bg-lp-blue text-lp-bg outline-none transition-transform focus-visible:ring-2 focus-visible:ring-lp-blue2 active:scale-95 disabled:opacity-40"><Icon name={run ? "pause" : "play"} className="size-4" /></button>
        <p aria-live="polite" className="m-0 min-w-0 flex-1 basis-[240px] text-[14.5px] leading-snug text-lp-text2"><span className="font-semibold text-lp-ink">{STEPS[i].label}. </span>{STEPS[i].text}</p>
        <Tag kind="mockup">Simulated walkthrough</Tag>
      </div>
    </Window>
  );
}

const SHAPES: { a: AspectKey; w: number; label: string }[] = [{ a: "9:16", w: 190, label: "9:16" }, { a: "1:1", w: 280, label: "1:1" }, { a: "16:9", w: 460, label: "16:9" }];

/** A small working editor: switch the shape and the caption style on a sample clip. */
export function EditPreview() {
  const clips = useSampleClips();
  const base = clips[5];
  const [aspect, setAspect] = useState<AspectKey>("9:16");
  const [mode, setMode] = useState<CapStyle["mode"]>("karaoke");
  const [x, setX] = useState(0.5);
  const clip: Clip = { ...base, aspect, focusX: x, layout: "fill", style: { ...base.style, mode, highlight: "#D6C3A0" } };
  const maxW = SHAPES.find((s) => s.a === aspect)!.w;
  return (
    <Window title="Studio / Editor" tag={<Tag kind="demo" />}>
      <div className="grid gap-5 p-4 min-[800px]:grid-cols-[1fr_260px] md:p-6">
        <div className="flex min-h-[300px] items-center justify-center rounded-xl bg-lp-bg p-4 ring-1 ring-lp-line"><div className="w-full transition-[max-width] duration-500 motion-reduce:transition-none" style={{ maxWidth: maxW }}><ClipPlayer clip={clip} autoPlay controls={false} /></div></div>
        <div className="flex flex-col gap-4">
          <div><p className="m-0 mb-2 text-[12.5px] text-lp-muted">Shape</p><Segmented label="Shape" value={aspect} onChange={setAspect} options={SHAPES.map((s) => ({ value: s.a, label: s.label }))} /></div>
          <div><p className="m-0 mb-2 text-[12.5px] text-lp-muted">Captions</p><Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} /></div>
          <div><label htmlFor="ov-x" className="mb-2 flex justify-between text-[12.5px] text-lp-muted">Subject position<span className="font-mono">{Math.round(x * 100)}%</span></label><input id="ov-x" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" /></div>
          <Note>A sample clip. Reframing and captions are drawn live in your browser.</Note>
        </div>
      </div>
    </Window>
  );
}

const MiniBars = () => <div aria-hidden="true" className="flex h-14 items-end gap-[3px]">{wave(30).map((h, i) => <span key={i} className={`flex-1 rounded-full ${[5, 12, 20, 25].includes(i) ? "bg-lp-blue2" : "bg-lp-ink/20"}`} style={{ height: `${h}%` }} />)}</div>;
const MiniPosts = () => <div aria-hidden="true" className="flex items-end gap-2">{["scene-vlogger", "podcast", "ed-interview", "scene-speaker", "scene-presenter"].map((n, i) => <Thumb key={n} name={n} ratio={i === 2 ? "1 / 1" : "9 / 16"} className="h-14 min-w-0 flex-1" />)}</div>;
const MiniCaption = () => <div aria-hidden="true" className="rounded-lg bg-black px-3 py-4 text-center text-[15px] font-extrabold tracking-tight text-white uppercase">Write it <span className="text-lp-sky">down</span>, then cut</div>;
const MiniShapes = () => <div aria-hidden="true" className="flex items-end gap-3">{[["9 / 16", 26], ["1 / 1", 46], ["4 / 5", 38], ["16 / 9", 70]].map(([r, w]) => <span key={String(r)} className="block rounded-md bg-lp-ink/15 ring-1 ring-lp-line" style={{ aspectRatio: String(r), width: Number(w) }} />)}</div>;
const MiniWeek = () => <div aria-hidden="true" className="grid grid-cols-7 gap-1.5">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="flex flex-col items-center gap-1.5 text-[10px] text-lp-muted">{d}<span className={`h-9 w-full rounded-md ${[0, 2, 3, 5].includes(i) ? "bg-lp-blue2/30 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} /></span>)}</div>;
const MiniSwitches = () => <div aria-hidden="true" className="flex flex-col gap-1.5">{["instagram", "tiktok", "youtube"].map((p, i) => <span key={p} className="flex items-center gap-2.5 rounded-md bg-lp-card2 px-2.5 py-1.5"><PlatformIcon id={p} className="size-3.5 text-lp-text2" /><span className="h-1.5 flex-1 rounded-full bg-lp-ink/15" /><span className={`h-4 w-7 rounded-full p-0.5 ${i < 2 ? "bg-lp-blue2" : "bg-lp-ink/20"}`}><span className={`block size-3 rounded-full bg-lp-bg transition-transform ${i < 2 ? "translate-x-3" : ""}`} /></span></span>)}</div>;

const BENEFITS: { t: string; d: string; v: ReactNode; span?: string }[] = [
  { t: "Hours back", d: "Review a ranked list of moments instead of scrubbing a two-hour timeline.", v: <MiniBars />, span: "min-[900px]:col-span-2" },
  { t: "More posts from one video", d: "One recording becomes several clips in different shapes.", v: <MiniPosts /> },
  { t: "Captions on every clip", d: "Edit the words and choose a style that reads well.", v: <MiniCaption /> },
  { t: "The right shape per platform", d: "Vertical, square or landscape, with the speaker kept in frame.", v: <MiniShapes /> },
  { t: "A week planned in minutes", d: "Place posts on a calendar and drag them between days.", v: <MiniWeek />, span: "min-[900px]:col-span-2" },
  { t: "You stay in control", d: "Connect only what you want, and choose the destinations for every post.", v: <MiniSwitches /> },
];

export function BenefitsBento() {
  return (
    <div className="grid gap-3 min-[640px]:grid-cols-2 min-[900px]:grid-cols-4">
      {BENEFITS.map((b) => (
        <div key={b.t} className={b.span ?? ""}>
          <div className={`${CARD} flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-300 hover:bg-lp-card2`}>
            <div className="min-h-[56px]">{b.v}</div>
            <div><h3 className="m-0 text-[17px] font-semibold tracking-tight">{b.t}</h3><p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-lp-muted">{b.d}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Where clips go, the shapes they come in and how they read. */
export function FormatsStrip() {
  const cols: { title: string; body: ReactNode }[] = [
    { title: "Where they go", body: <div className="flex flex-wrap gap-2">{PLATFORM_LIST.map((p) => <span key={p.id} className="inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] text-lp-text2 ring-1 ring-lp-line"><PlatformIcon id={p.id} className="size-3.5" />{p.short}</span>)}</div> },
    { title: "Shapes they come in", body: <div className="flex flex-wrap gap-2">{["9:16 vertical", "1:1 square", "4:5 portrait", "16:9 landscape"].map((s) => <Pill key={s}>{s}</Pill>)}</div> },
    { title: "How they read", body: <div className="flex flex-wrap gap-2">{["Karaoke", "Plain", "One word"].map((s) => <Pill key={s}>{s}</Pill>)}<Pill>Your colours</Pill></div> },
  ];
  return (
    <div className={`${CARD} grid divide-y divide-lp-line min-[900px]:grid-cols-3 min-[900px]:divide-x min-[900px]:divide-y-0`}>
      {cols.map((c) => <div key={c.title} className="p-6 md:p-8"><p className="m-0 mb-4 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">{c.title}</p>{c.body}</div>)}
    </div>
  );
}
