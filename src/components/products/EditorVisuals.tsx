"use client";

/* eslint-disable @next/next/no-img-element -- timeline frames are plain files in /public */

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Panel, Segmented } from "@/components/studio/ui";
import { poster } from "@/data/home";
import { ASPECTS, type AspectKey } from "@/lib/captions";
import { fmtTime } from "@/lib/studio/media";
import type { Clip } from "@/lib/studio/types";
import { Note, Reveal } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const ASPECT_LIST: AspectKey[] = ["9:16", "1:1", "4:5", "16:9"];
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const round1 = (n: number) => Math.round(n * 10) / 10;

/** A trim range over a waveform. Drag the handles, or focus one and use the arrow keys. */
function TrimBar({ dur, start, end, onChange, height = "h-16", children }: { dur: number; start: number; end: number; onChange: (s: number, e: number) => void; height?: string; children?: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const bars = useMemo(() => Array.from({ length: 90 }, (_, i) => Math.round(18 + Math.abs(Math.sin(i * 0.5) * 36 + Math.sin(i * 1.3) * 20))), []);
  const at = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return round1(clamp((e.clientX - r.left) / r.width, 0, 1) * dur);
  };
  const handle = (which: "s" | "e") => {
    const v = which === "s" ? start : end;
    const move = (t: number) => (which === "s" ? onChange(clamp(round1(t), 0, end - 1), end) : onChange(start, clamp(round1(t), start + 1, dur)));
    return (
      <div
        role="slider"
        tabIndex={0}
        aria-label={which === "s" ? "Trim start" : "Trim end"}
        aria-valuemin={0}
        aria-valuemax={dur}
        aria-valuenow={v}
        aria-valuetext={`${v.toFixed(1)} seconds`}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(at(e))}
        onKeyDown={(e: KeyboardEvent) => {
          const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.5 : 0;
          if (d) { e.preventDefault(); move(v + d); }
        }}
        className="absolute inset-y-0 z-10 w-6 -translate-x-1/2 cursor-ew-resize touch-none outline-none after:absolute after:inset-y-0 after:left-1/2 after:w-[5px] after:-translate-x-1/2 after:rounded-full after:bg-lp-blue focus-visible:after:ring-2 focus-visible:after:ring-lp-blue2"
        style={{ left: `${(v / dur) * 100}%` }}
      />
    );
  };
  return (
    <div ref={box} className={`relative ${height} select-none`}>
      <div aria-hidden="true" className="absolute inset-0 flex items-center gap-[2px]">{bars.map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/25" style={{ height: `${h}%` }} />)}</div>
      <div aria-hidden="true" className="absolute inset-y-0 left-0 bg-black/55" style={{ width: `${(start / dur) * 100}%` }} />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 bg-black/55" style={{ width: `${100 - (end / dur) * 100}%` }} />
      <div aria-hidden="true" className="absolute inset-y-0 border-y-2 border-lp-blue" style={{ left: `${(start / dur) * 100}%`, width: `${((end - start) / dur) * 100}%` }} />
      {children}
      {handle("s")}
      {handle("e")}
    </div>
  );
}

/** Hero visual: the clip editor, with working controls. The preview is CSS, not a rendered file. */
export function EditorMock() {
  const clips = useSampleClips();
  const base = clips[5];
  const [aspect, setAspect] = useState<AspectKey>("9:16");
  const [layout, setLayout] = useState<"fill" | "fit">("fill");
  const [focusX, setFocusX] = useState(0.5);
  const [range, setRange] = useState<[number, number]>([base.start, base.end]);
  const [caps, setCaps] = useState(true);
  const clip: Clip = { ...base, aspect, layout, focusX, start: range[0], end: range[1], captionsOn: caps };
  const dims = ASPECTS[aspect];
  return (
    <div className={`${CARD} overflow-hidden shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]`}>
      <div className="flex items-center gap-3 border-b border-lp-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /></div>
        <p className="m-0 min-w-0 flex-1 truncate text-center font-mono text-[11.5px] text-lp-muted">Editor / The call that changed everything</p>
        <span className="hidden items-center gap-1.5 font-mono text-[11px] text-lp-muted min-[480px]:flex"><Icon name="check" className="size-3 text-lp-sky" />Sample</span>
      </div>
      <div className="grid gap-4 p-4 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-5">
        <div className="flex items-start justify-center rounded-xl bg-lp-bg p-4 ring-1 ring-lp-line">
          <div className="w-full" style={{ maxWidth: `min(100%, ${(46 * dims.w) / dims.h}vh)` }}><ClipPlayer clip={clip} autoPlay controls={false} /></div>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <Panel title="Aspect ratio">
            <Segmented label="Aspect ratio" value={aspect} onChange={setAspect} options={ASPECT_LIST.map((a) => ({ value: a, label: a }))} />
            <div className="mt-3"><Segmented label="Layout" value={layout} onChange={setLayout} options={[{ value: "fill", label: "Fill frame" }, { value: "fit", label: "Fit with blur" }]} /></div>
            <label htmlFor="ed-pos" className="mt-4 flex justify-between text-[12.5px] text-lp-muted">Subject position<span className="font-mono">{Math.round(focusX * 100)}%</span></label>
            <input id="ed-pos" type="range" min={0} max={1} step={0.01} value={focusX} disabled={layout === "fit"} onChange={(e) => setFocusX(Number(e.target.value))} className="mt-2 h-2 w-full cursor-pointer accent-[#D6C3A0] disabled:opacity-40" />
          </Panel>
          <Panel title="Captions" action={<button type="button" role="switch" aria-checked={caps} aria-label="Show captions" onClick={() => setCaps((v) => !v)} className={`relative h-7 w-12 cursor-pointer rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${caps ? "bg-lp-blue" : "bg-lp-ink/20"}`}><span className={`absolute top-1 left-1 size-5 rounded-full transition-transform ${caps ? "translate-x-5 bg-lp-bg" : "bg-lp-ink"}`} /></button>}>
            <p className="m-0 text-[13px] leading-relaxed text-lp-muted">Switch the preview captions on or off. Styles are covered on the AI Captions page.</p>
          </Panel>
        </div>
      </div>
      <div className="border-t border-lp-line p-4 md:p-5">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-lp-muted"><span>Trim: {range[0].toFixed(1)}s to {range[1].toFixed(1)}s</span><span>{fmtTime(range[1] - range[0], true)} long</span></div>
        <TrimBar dur={base.srcDuration} start={range[0]} end={range[1]} onChange={(s, e) => setRange([s, e])} />
      </div>
    </div>
  );
}

/** A multi-track timeline: frames, audio and caption blocks. Drag the handles to trim; the playhead stays inside the range. */
export function TimelineDemo() {
  const clips = useSampleClips();
  const c = clips[0];
  const dur = 30;
  const [range, setRange] = useState<[number, number]>([4, 22]);
  const [head, setHead] = useState(4);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHead((h) => (h + 0.1 >= range[1] ? range[0] : h + 0.1)), 100);
    return () => window.clearInterval(id);
  }, [play, range]);
  const h = clamp(head, range[0], range[1]);
  const frames = ["sample-1", "sample-2", "sample-3", "sample-4", "sample-5", "sample-6", "sample-7", "sample-8"];
  const caps = c.lines.slice(0, 5);
  return (
    <div className={`${CARD} p-4 md:p-6`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" aria-label={play ? "Pause playhead" : "Play playhead"} onClick={() => setPlay((v) => !v)} className="grid size-10 cursor-pointer place-items-center rounded-full bg-lp-blue text-lp-bg outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-lp-blue2"><Icon name={play ? "pause" : "play"} className="size-4" /></button>
          <span className="font-mono text-[13px] text-lp-text2">{fmtTime(h, true)} / {fmtTime(dur)}</span>
        </div>
        <div className="flex gap-2 font-mono text-[11.5px] text-lp-muted"><span className="rounded-md bg-lp-ink/10 px-2.5 py-1">In {range[0].toFixed(1)}s</span><span className="rounded-md bg-lp-ink/10 px-2.5 py-1">Out {range[1].toFixed(1)}s</span><span className="rounded-md bg-lp-blue px-2.5 py-1 text-lp-bg">{(range[1] - range[0]).toFixed(1)}s</span></div>
      </div>
      <div className="overflow-hidden rounded-xl bg-lp-bg ring-1 ring-lp-line">
        <div className="relative">
          <div aria-hidden="true" className="flex h-14 gap-px overflow-hidden">{frames.map((f) => <img key={f} src={poster(f)} alt="" loading="lazy" className="h-full min-w-0 flex-1 object-cover opacity-70" />)}</div>
          <div className="border-t border-lp-line px-0 py-1">
            <TrimBar dur={dur} start={range[0]} end={range[1]} onChange={(s, e) => setRange([s, e])} height="h-14">
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-[5] w-px bg-lp-ink shadow-[0_0_0_1px_rgb(0_0_0/0.4)]" style={{ left: `${(h / dur) * 100}%` }} />
            </TrimBar>
          </div>
          <div className="relative h-10 border-t border-lp-line" aria-hidden="true">
            {caps.map((l, i) => {
              const s = (i / caps.length) * dur, e = s + (dur / caps.length) * 0.85;
              return <span key={i} className="absolute top-1.5 bottom-1.5 truncate rounded-md bg-lp-ink/10 px-2 text-[11px] leading-6 text-lp-text2 ring-1 ring-lp-line" style={{ left: `${(s / dur) * 100}%`, width: `${((e - s) / dur) * 100}%` }}>{l.text}</span>;
            })}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 bg-black/55" style={{ width: `${(range[0] / dur) * 100}%` }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 bg-black/55" style={{ width: `${100 - (range[1] / dur) * 100}%` }} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] text-lp-muted"><span>Top: video frames</span><span>Middle: audio and trim</span><span>Bottom: caption blocks</span></div>
      <Note className="mt-4">Drag the handles, or focus one and press the arrow keys. A demo timeline on sample frames.</Note>
    </div>
  );
}

/** The same clip in all four shapes, sharing one subject position. */
export function AspectCompare() {
  const clips = useSampleClips();
  const base = clips[5];
  const [focusX, setFocusX] = useState(0.5);
  return (
    <div>
      <div className="grid grid-cols-2 items-end gap-3 min-[900px]:grid-cols-[repeat(4,auto)] min-[900px]:justify-center md:gap-5">
        {ASPECT_LIST.map((a, i) => {
          const d = ASPECTS[a];
          return (
            <Reveal key={a} delay={i * 70}>
              <figure className="m-0 mx-auto" style={{ width: `min(100%, ${Math.round((a === "16:9" ? 320 : a === "9:16" ? 170 : 220) * 1)}px)` }}>
                <div className={`${CARD} overflow-hidden p-1.5`} style={{ aspectRatio: `${d.w} / ${d.h}` }}><ClipPlayer clip={{ ...base, aspect: a, focusX }} autoPlay controls={false} className="!h-full" /></div>
                <figcaption className="mt-2 text-center font-mono text-[11.5px] text-lp-muted">{a} / {d.label.split(" ")[0]}</figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
      <div className={`${CARD} mx-auto mt-8 max-w-[34rem] p-5`}>
        <label htmlFor="ac-pos" className="flex justify-between text-[14px] text-lp-text2">Subject position<span className="font-mono text-lp-ink">{Math.round(focusX * 100)}%</span></label>
        <input id="ac-pos" type="range" min={0} max={1} step={0.01} value={focusX} onChange={(e) => setFocusX(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-lp-muted">Slide to move the crop. Every shape follows, so the speaker stays in frame wherever they sit.</p>
      </div>
    </div>
  );
}

/** Edit the words and watch the preview change. */
export function CaptionEditor() {
  const clips = useSampleClips();
  const base = clips[4];
  const [lines, setLines] = useState(() => base.lines.slice(0, 4));
  const [mode, setMode] = useState<Clip["style"]["mode"]>("karaoke");
  const clip: Clip = { ...base, aspect: "9:16", lines, style: { ...base.style, mode } };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-12">
      <div className="mx-auto w-full max-w-[260px]"><ClipPlayer clip={clip} autoPlay controls={false} /></div>
      <div className={`${CARD} min-w-0 p-4 min-[480px]:p-5 md:p-7`}>
        <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden"><Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} /></div>
        <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0">
          {lines.map((l, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-12 flex-none font-mono text-[11px] text-lp-muted">{fmtTime(l.s, true)}</span>
              <input aria-label={`Caption at ${fmtTime(l.s, true)}`} value={l.text} maxLength={60} onChange={(e) => setLines((all) => all.map((x, j) => (j === i ? { ...x, text: e.target.value, words: undefined } : x)))} className="h-11 min-w-0 flex-1 rounded-lg bg-lp-bg px-3 text-[14px] ring-1 ring-lp-line outline-none transition-shadow focus:ring-2 focus:ring-lp-blue2" />
            </li>
          ))}
        </ul>
        <Note className="mt-5">Demo captions. Edit a line and the preview updates, no rendering involved.</Note>
      </div>
    </div>
  );
}
