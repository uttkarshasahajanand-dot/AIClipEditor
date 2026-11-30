"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ASPECTS, FONTS, type AspectKey, type CapStyle } from "@/lib/captions";
import { downloadBlob, fmtTime, recordRange } from "@/lib/studio/media";
import { linesFromTranscript } from "@/lib/studio/demo-data";
import { demoLines } from "@/lib/studio/mock";
import { CAPTION_PRESETS, matchPreset } from "@/lib/studio/caption-presets";
import { applyStyleToClips, setSelection, srcFor, updateClip, useStudio } from "@/lib/studio/store";
import type { Clip } from "@/lib/studio/types";
import { CATEGORIES, type Category } from "@/lib/studio/types";
import { ClipPlayer } from "./ClipPlayer";
import { fmtLong } from "./ProjectDetail";
import { Badge, Btn, Empty, Field, Icon, Panel, Segmented, inputCls, toast } from "./ui";

const SWATCHES = ["#FFFFFF", "#D6C3A0", "#E9E1CF", "#BDBDBD", "#B9A57F", "#8A8A8A"];

/** Time field in seconds with 0.1 precision and nudge buttons. */
function TimeField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const set = (v: number) => onChange(Math.round(Math.min(max, Math.max(min, v)) * 10) / 10);
  return (
    <Field label={label}>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label={`${label} earlier`} onClick={() => set(value - 0.5)} className="grid size-11 flex-none cursor-pointer place-items-center rounded-xl bg-hm-ink/[0.08] hover:bg-hm-ink/[0.14]"><Icon name="chevL" className="size-4" /></button>
        <input aria-label={label} type="number" step={0.1} min={min} max={max} value={Math.round(value * 10) / 10} onChange={(e) => Number.isFinite(e.target.valueAsNumber) && set(e.target.valueAsNumber)} className={`${inputCls} text-center font-mono`} />
        <button type="button" aria-label={`${label} later`} onClick={() => set(value + 0.5)} className="grid size-11 flex-none cursor-pointer place-items-center rounded-xl bg-hm-ink/[0.08] hover:bg-hm-ink/[0.14]"><Icon name="chevR" className="size-4" /></button>
      </div>
    </Field>
  );
}

function Timeline({ clip, start, end, playhead, onDraft, onCommit, onSeek }: { clip: Clip; start: number; end: number; playhead: number; onDraft: (s: number, e: number) => void; onCommit: (s: number, e: number) => void; onSeek: (t: number) => void }) {
  const bar = useRef<HTMLDivElement>(null);
  const drag = useRef<"start" | "end" | null>(null);
  const D = clip.srcDuration;
  const pct = (t: number) => `${(t / D) * 100}%`;
  const at = (x: number) => {
    const r = bar.current!.getBoundingClientRect();
    return Math.min(D, Math.max(0, ((x - r.left) / r.width) * D));
  };
  const apply = (which: "start" | "end", t: number) => {
    const v = Math.round(t * 10) / 10;
    return which === "start" ? ([Math.min(v, end - 1), end] as const) : ([start, Math.max(v, start + 1)] as const);
  };
  const down = (which: "start" | "end") => (e: PointerEvent) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = which;
  };
  const move = (e: PointerEvent) => {
    if (!drag.current) return;
    const [s, en] = apply(drag.current, at(e.clientX));
    onDraft(Math.max(0, s), Math.min(D, en));
  };
  const up = () => {
    if (drag.current) onCommit(start, end);
    drag.current = null;
  };
  const key = (which: "start" | "end") => (e: KeyboardEvent) => {
    const step = e.shiftKey ? 1 : 0.1;
    const d = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
    if (!d) return;
    e.preventDefault();
    const [s, en] = apply(which, (which === "start" ? start : end) + d);
    onCommit(Math.max(0, s), Math.min(D, en));
  };
  const handle = (which: "start" | "end", t: number) => (
    <div
      role="slider"
      tabIndex={0}
      aria-label={which === "start" ? "Clip start" : "Clip end"}
      aria-valuemin={0}
      aria-valuemax={Math.round(D)}
      aria-valuenow={Math.round(t * 10) / 10}
      aria-valuetext={fmtTime(t, true)}
      onPointerDown={down(which)}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key(which)}
      className="absolute top-0 bottom-0 z-10 w-6 -translate-x-1/2 cursor-ew-resize touch-none outline-none after:absolute after:inset-y-0 after:left-1/2 after:w-[5px] after:-translate-x-1/2 after:rounded-full after:bg-lp-blue focus-visible:after:bg-white"
      style={{ left: pct(t) }}
    />
  );
  return (
    <div>
      <div ref={bar} onPointerDown={(e) => onSeek(at(e.clientX))} className="relative h-20 cursor-pointer touch-pan-y overflow-hidden rounded-xl bg-hm-ink/[0.06] select-none">
        <div className="absolute inset-0 flex items-center gap-[2px] px-1" aria-hidden="true">
          {Array.from({ length: 90 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-hm-ink/25" style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 0.45 + clip.srcDuration) * 38 + Math.sin(i * 1.2) * 24))}%` }} />)}
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 border-y-2 border-hm-lime bg-hm-lime/15" style={{ left: pct(start), width: `${((end - start) / D) * 100}%` }} />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 bg-black/50" style={{ width: pct(start) }} />
        <div aria-hidden="true" className="absolute inset-y-0 right-0 bg-black/50" style={{ width: `${100 - (end / D) * 100}%` }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-[5] w-0.5 bg-hm-ink" style={{ left: pct(Math.min(D, Math.max(0, playhead))) }} />
        {handle("start", start)}
        {handle("end", end)}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-hm-ink/55"><span>0:00</span><span>{fmtTime(D / 2)}</span><span>{fmtTime(D)}</span></div>
    </div>
  );
}

export function EditorView({ id }: { id: string }) {
  const s = useStudio();
  const router = useRouter();
  const clip = s.clips.find((c) => c.id === id);
  const project = s.projects.find((p) => p.id === clip?.projectId);
  const sameProject = clip?.projectId ? s.clips.filter((c) => c.projectId === clip.projectId) : [];
  const activePreset = clip ? matchPreset(clip.style) : null;
  const [draft, setDraft] = useState<{ start: number; end: number } | null>(null);
  const [tab, setTab] = useState<"frame" | "captions" | "transcript" | "details">("frame");
  const [playhead, setPlayhead] = useState(0);
  const [seek, setSeek] = useState({ t: 0, token: 0 });
  const tok = useRef(0);
  const jump = (t: number) => setSeek({ t, token: ++tok.current });
  const [exporting, setExporting] = useState<number | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const onVideo = useCallback((v: HTMLVideoElement | null) => { video.current = v; }, []);

  if (!s.ready) return <div className="h-96" aria-busy="true" />;
  if (!clip)
    return (
      <Empty icon="film" title="Clip not found" text="This clip may have been deleted, or your demo data was reset.">
        <Link href="/app/clips" className="inline-flex h-12 items-center rounded-lg bg-lp-blue px-6 text-[15px] font-semibold text-hm-bg">Back to clips</Link>
      </Empty>
    );

  const start = draft?.start ?? clip.start;
  const end = draft?.end ?? clip.end;
  const view = { ...clip, start, end };
  const dims = ASPECTS[clip.aspect];
  const dirty = clip.start !== clip.orig.start || clip.end !== clip.orig.end || clip.aspect !== clip.orig.aspect || clip.layout !== clip.orig.layout || clip.focusX !== clip.orig.focusX || clip.title !== clip.orig.title;
  const set = (p: Partial<Clip>) => updateClip(clip.id, p);
  const setStyle = (p: Partial<CapStyle>) => set({ style: { ...clip.style, ...p } });
  const commitRange = (st: number, en: number) => {
    setDraft(null);
    set({ start: st, end: en });
    jump(st);
  };
  const visible = clip.lines.map((l, i) => ({ l, i })).filter(({ l }) => l.e > start && l.s < end);
  const hasSrc = Boolean(srcFor(clip.src, s.uploadUrl));

  const doExport = async () => {
    const v = video.current;
    if (!v) return toast("Open the video first: it is not loaded in this tab.");
    setExporting(0);
    try {
      const blob = await recordRange(v, clip.start, clip.end, (f) => setExporting(f));
      downloadBlob(blob, `${clip.title.replace(/[^\w\- ]+/g, "").trim().slice(0, 60) || "clip"}.webm`);
      toast("Downloaded the trimmed clip as WebM (no captions).");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not record the clip.");
    }
    setExporting(null);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Link href="/app/clips" className="order-1 inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-[14px] text-hm-ink/70 hover:bg-hm-ink/10 hover:text-hm-ink"><Icon name="chevL" className="size-4" />Clips</Link>
        <input aria-label="Clip title" value={clip.title} maxLength={100} onChange={(e) => set({ title: e.target.value })} className="h-11 min-w-0 flex-1 order-3 basis-full rounded-xl bg-transparent text-left text-ellipsis min-[900px]:order-2 min-[900px]:basis-[220px] px-3 text-[clamp(1.1rem,2vw,1.5rem)] font-semibold tracking-tight ring-1 ring-transparent transition-shadow outline-none hover:ring-hm-ink/15 focus:ring-hm-lime/60" />
        <div className="order-2 ml-auto flex flex-wrap items-center gap-2 min-[900px]:order-3 min-[900px]:ml-0">
          <span className="hidden items-center gap-1.5 font-mono text-[11.5px] text-hm-ink/55 min-[640px]:flex"><Icon name="check" className="size-3.5 text-hm-lime" />Saved in this browser</span>
          <Btn size="sm" variant="ghost" icon="undo" disabled={!dirty} onClick={() => set({ start: clip.orig.start, end: clip.orig.end, aspect: clip.orig.aspect, layout: clip.orig.layout, focusX: clip.orig.focusX, title: clip.orig.title })}><span className="max-[479px]:sr-only">Revert</span></Btn>
          <Btn size="sm" variant="soft" icon="download" disabled={!hasSrc || exporting !== null} onClick={doExport}>{exporting === null ? <span className="max-[479px]:sr-only">Download</span> : `Recording ${Math.round(exporting * 100)}%`}</Btn>
          <Btn size="sm" variant="lime" icon="send" onClick={() => { setSelection([clip.id]); router.push("/app/publish"); }}>Publish</Btn>
        </div>
      </div>

      <div className="grid gap-5 min-[1100px]:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex justify-center rounded-2xl bg-hm-card p-4 ring-1 ring-hm-ink/10 md:p-6">
            <div className="w-full" style={{ maxWidth: `min(100%, ${(52 * dims.w) / dims.h}vh)` }}>
              <ClipPlayer clip={view} seek={seek} onTime={setPlayhead} onVideo={onVideo} startMuted={false} />
              <p className="m-0 mt-3 text-center font-mono text-[11px] text-hm-ink/55">Preview in {clip.aspect}. Captions here are a live preview, not rendered video.</p>
            </div>
          </div>

          <Panel title="Trim" hint="Drag the handles, or use the fields. The dimmed part is cut." action={<Badge tone="lime">{fmtTime(end - start, true)} long</Badge>}>
            <Timeline clip={clip} start={start} end={end} playhead={playhead} onDraft={(a, b) => setDraft({ start: a, end: b })} onCommit={commitRange} onSeek={(t) => jump(Math.min(end, Math.max(start, t)))} />
            <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
              <TimeField label="Start (s)" value={start} min={0} max={end - 1} onChange={(v) => commitRange(v, end)} />
              <TimeField label="End (s)" value={end} min={start + 1} max={clip.srcDuration} onChange={(v) => commitRange(start, v)} />
            </div>
          </Panel>
        </div>

        <div className="flex min-w-0 flex-col gap-4 min-[1100px]:sticky min-[1100px]:top-20 min-[1100px]:max-h-[calc(100dvh-6.5rem)] min-[1100px]:self-start min-[1100px]:overflow-y-auto min-[1100px]:pr-1">
          <Segmented label="Editor section" value={tab} onChange={setTab} className="self-start" options={[{ value: "frame", label: "Frame" }, { value: "captions", label: "Captions" }, { value: "transcript", label: "Transcript" }, { value: "details", label: "Details" }]} />

          {tab === "frame" && (
            <Panel title="Aspect ratio and framing">
              <div className="grid grid-cols-4 gap-2">
                {(Object.keys(ASPECTS) as AspectKey[]).map((a) => (
                  <button key={a} type="button" aria-pressed={clip.aspect === a} onClick={() => set({ aspect: a })} className={`flex h-[84px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl ring-1 transition-colors duration-200 ${clip.aspect === a ? "bg-hm-lime/15 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10 hover:bg-hm-ink/10"}`}>
                    <span className={`block rounded-[3px] ring-2 ${clip.aspect === a ? "ring-hm-lime" : "ring-hm-ink/50"}`} style={{ width: 26 * (ASPECTS[a].w / Math.max(ASPECTS[a].w, ASPECTS[a].h)), height: 26 * (ASPECTS[a].h / Math.max(ASPECTS[a].w, ASPECTS[a].h)) }} />
                    <span className="font-mono text-[11.5px]">{a}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-4">
                <Field label="Layout">
                  <Segmented label="Layout" value={clip.layout} onChange={(v) => set({ layout: v })} options={[{ value: "fill", label: "Fill frame", title: "Crop to fill the frame" }, { value: "fit", label: "Fit with blur", title: "Keep the whole picture over a blurred background" }]} />
                </Field>
                <Field label="Subject position" right={<span className="font-mono text-[11px] text-hm-ink/50">{Math.round(clip.focusX * 100)}%</span>} hint={clip.layout === "fit" ? "Switch to Fill frame to move the crop." : "Slide to keep the speaker in the frame."}>
                  <input type="range" aria-label="Subject position" min={0} max={1} step={0.01} value={clip.focusX} disabled={clip.layout === "fit"} onChange={(e) => set({ focusX: Number(e.target.value) })} className="h-2 w-full cursor-pointer accent-[#D6C3A0] disabled:opacity-40" />
                </Field>
              </div>
            </Panel>
          )}

          {tab === "captions" && (
            <Panel title="Captions" hint="Caption text taken from the sample transcript. Edit the words and style; the preview updates live." action={
              <button type="button" role="switch" aria-checked={clip.captionsOn} aria-label="Show captions" onClick={() => set({ captionsOn: !clip.captionsOn })} className={`relative h-7 w-12 flex-none cursor-pointer rounded-full transition-colors duration-300 ${clip.captionsOn ? "bg-lp-blue" : "bg-hm-ink/25"}`}>
                <span className={`absolute top-1 left-1 size-5 rounded-full bg-hm-bg transition-transform duration-300 ${clip.captionsOn ? "translate-x-5" : ""}`} />
              </button>
            }>
              <div className={`flex flex-col gap-4 transition-opacity ${clip.captionsOn ? "" : "pointer-events-none opacity-40"}`}>
                <Field label="Presets" right={<span className="font-mono text-[11px] text-hm-ink/50">{activePreset ? activePreset.name : "Custom"}</span>}>
                  <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0">
                    {CAPTION_PRESETS.map((p) => {
                      const on = activePreset?.id === p.id;
                      return (
                        <li key={p.id}>
                          <button type="button" aria-pressed={on} title={p.note} onClick={() => set({ style: { ...p.style } })} className={`flex h-[88px] w-full cursor-pointer flex-col items-center justify-between rounded-xl p-2 ring-1 transition-colors duration-200 ${on ? "bg-hm-lime/15 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10 hover:bg-hm-ink/10"}`}>
                            <span className="grid w-full flex-1 place-items-center overflow-hidden rounded-lg bg-black/60">
                              <span style={{ fontFamily: `${p.style.font}, sans-serif`, fontWeight: p.style.bold ? 800 : 500, fontSize: 13 * Math.min(1.2, p.style.size), color: p.style.mode === "word" ? p.style.highlight : p.style.color, textTransform: p.style.uppercase ? "uppercase" : "none", background: p.style.box ?? undefined, padding: p.style.box ? "1px 6px" : undefined, borderRadius: 4, textShadow: p.style.box ? undefined : "0 1px 4px #000", lineHeight: 1.1 }}>
                                {p.style.mode === "karaoke" ? (<>{"Big "}<span style={{ color: p.style.highlight }}>idea</span></>) : "Big idea"}
                              </span>
                            </span>
                            <span className="mt-1 font-mono text-[10.5px]">{p.name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </Field>
                <Field label="Style">
                  <Segmented label="Caption style" value={clip.style.mode} onChange={(v) => setStyle({ mode: v })} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} />
                </Field>
                <Field label="Position">
                  <Segmented label="Caption position" value={clip.style.position} onChange={(v) => setStyle({ position: v })} options={[{ value: "top", label: "Top" }, { value: "middle", label: "Middle" }, { value: "bottom", label: "Bottom" }]} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Font">
                    <select aria-label="Font" value={clip.style.font} onChange={(e) => setStyle({ font: e.target.value })} className={inputCls}>{FONTS.map((f) => <option key={f}>{f}</option>)}</select>
                  </Field>
                  <Field label="Size" right={<span className="font-mono text-[11px] text-hm-ink/50">{clip.style.size.toFixed(1)}x</span>}>
                    <input type="range" aria-label="Caption size" min={0.6} max={1.8} step={0.1} value={clip.style.size} onChange={(e) => setStyle({ size: Number(e.target.value) })} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
                  </Field>
                </div>
                {(["color", "highlight"] as const).map((k) => (
                  <Field key={k} label={k === "color" ? "Text colour" : "Highlight colour"}>
                    <div className="flex flex-wrap items-center gap-2">
                      {SWATCHES.map((c) => <button key={c} type="button" aria-label={`${k} ${c}`} aria-pressed={clip.style[k].toLowerCase() === c.toLowerCase()} onClick={() => setStyle({ [k]: c })} className={`size-8 cursor-pointer rounded-full ring-offset-2 ring-offset-hm-card ${clip.style[k].toLowerCase() === c.toLowerCase() ? "ring-2 ring-hm-ink" : "ring-1 ring-hm-ink/25"}`} style={{ background: c }} />)}
                      <input type="color" aria-label={`Custom ${k}`} value={clip.style[k]} onChange={(e) => setStyle({ [k]: e.target.value.toUpperCase() })} className="size-8 cursor-pointer rounded-full bg-transparent" />
                    </div>
                  </Field>
                ))}
                <div className="flex gap-2">
                  <Btn size="sm" variant={clip.style.uppercase ? "lime" : "soft"} aria-pressed={clip.style.uppercase} onClick={() => setStyle({ uppercase: !clip.style.uppercase })}>UPPERCASE</Btn>
                  <Btn size="sm" variant={clip.style.bold ? "lime" : "soft"} aria-pressed={clip.style.bold} onClick={() => setStyle({ bold: !clip.style.bold })}>Bold</Btn>
                  <Btn size="sm" variant={clip.style.box ? "lime" : "soft"} aria-pressed={Boolean(clip.style.box)} onClick={() => setStyle({ box: clip.style.box ? null : "rgb(0 0 0 / 0.72)" })}>Box</Btn>
                </div>
                <div className="rounded-xl bg-hm-ink/[0.05] p-3">
                  <p className="m-0 mb-2 text-[13px] font-semibold">Use this style on other clips</p>
                  <div className="flex flex-wrap gap-2">
                    {sameProject.length > 1 && <Btn size="sm" variant="soft" onClick={() => { applyStyleToClips(sameProject.map((c) => c.id), clip.style); toast(`Caption style applied to ${sameProject.length} clips in this project.`); }}>This project ({sameProject.length})</Btn>}
                    <Btn size="sm" variant="soft" onClick={() => { applyStyleToClips(s.clips.map((c) => c.id), clip.style); toast(`Caption style applied to all ${s.clips.length} clips.`); }}>All clips ({s.clips.length})</Btn>
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="m-0 font-mono text-[11px] tracking-wide text-hm-ink/50 uppercase">Caption lines</p>
                    <div className="flex gap-1.5">
                      <Btn size="sm" variant="soft" icon="plus" onClick={() => { const t = Math.min(end - 1, Math.max(start, playhead)); set({ lines: [...clip.lines, { s: t, e: Math.min(end, t + 2), text: "New caption" }].sort((a, b) => a.s - b.s) }); }}>Add</Btn>
                      <Btn size="sm" variant="soft" icon="retry" onClick={() => set({ lines: clip.transcript ? linesFromTranscript(clip.transcript, clip.orig.start, clip.orig.end - clip.orig.start) : demoLines(start, end, clip.title.length) })}>Reset</Btn>
                    </div>
                  </div>
                  <ul className="m-0 flex max-h-[300px] list-none flex-col gap-2 overflow-y-auto p-0 pr-1">
                    {visible.length === 0 && <li className="rounded-xl bg-hm-ink/[0.05] p-3 text-[13px] text-hm-ink/55">No captions inside this range. Add one or reset.</li>}
                    {visible.map(({ l, i }) => (
                      <li key={i} className="flex items-center gap-2">
                        <button type="button" onClick={() => jump(Math.max(start, l.s))} className="w-12 flex-none cursor-pointer font-mono text-[11px] text-hm-ink/55 hover:text-hm-lime" aria-label={`Jump to ${fmtTime(l.s, true)}`}>{fmtTime(l.s)}</button>
                        <input aria-label={`Caption at ${fmtTime(l.s, true)}`} value={l.text} maxLength={120} onChange={(e) => set({ lines: clip.lines.map((x, j) => (j === i ? { ...x, text: e.target.value, words: undefined } : x)) })} className={`${inputCls} h-10`} />
                        <button type="button" aria-label="Delete caption" onClick={() => set({ lines: clip.lines.filter((_, j) => j !== i) })} className="grid size-10 flex-none cursor-pointer place-items-center rounded-xl text-hm-ink/55 hover:bg-hm-ink/10 hover:text-hm-ink"><Icon name="x" className="size-4" /></button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Panel>
          )}

          {tab === "transcript" && (
            <Panel title="Transcript" hint="Sample text with speaker labels and times from the original recording. Click a line to jump to it.">
              {!clip.transcript || clip.transcript.length === 0 ? (
                <p className="m-0 text-[13.5px] leading-relaxed text-hm-ink/60">This demo does not transcribe uploaded videos, so there is no transcript for this clip. Use the Captions tab to write caption lines by hand.</p>
              ) : (
                <ul className="m-0 flex max-h-[420px] list-none flex-col gap-1.5 overflow-y-auto p-0 pr-1">
                  {clip.transcript.map((t, i) => {
                    const at = clip.orig.start + t.off;
                    const inRange = at < end && at + 0.5 > start;
                    return (
                      <li key={i}>
                        <button type="button" disabled={!inRange} onClick={() => jump(Math.min(end - 0.2, Math.max(start, at)))} className={`flex w-full cursor-pointer gap-3 rounded-lg bg-hm-ink/[0.05] px-3 py-2.5 text-left text-[13px] transition-colors hover:bg-hm-ink/[0.09] disabled:cursor-default disabled:opacity-40 disabled:hover:bg-hm-ink/[0.05]`}>
                          <span className="w-14 flex-none pt-0.5 font-mono text-[11px] text-hm-ink/55">{fmtLong((clip.srcStart ?? 0) + t.off)}</span>
                          <span className="min-w-0"><span className="block font-medium">{t.speaker}{!inRange && <span className="ml-2 font-mono text-[10px] font-normal text-hm-ink/55">trimmed out</span>}</span><span className="block leading-relaxed text-hm-ink/75">{t.text}</span></span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Panel>
          )}

          {tab === "details" && (
            <Panel title="Details">
              <div className="flex flex-col gap-4">
                <Field label="Category">
                  <select aria-label="Category" value={clip.category} onChange={(e) => set({ category: e.target.value as Category })} className={inputCls}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-hm-ink/[0.05] p-3"><p className="m-0 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">AI score (demo)</p><p className="m-0 mt-1 text-[22px] font-semibold">{clip.score}</p></div>
                  <div className="rounded-xl bg-hm-ink/[0.05] p-3"><p className="m-0 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">Output</p><p className="m-0 mt-1 text-[22px] font-semibold">{dims.w}x{dims.h}</p></div>
                </div>
                <p className="m-0 rounded-xl bg-hm-ink/[0.05] p-3 text-[13px] leading-relaxed text-hm-ink/65"><span className="font-semibold text-hm-ink">Why this clip (demo): </span>{clip.reason}</p>
                {project && (
                  <div className="rounded-xl bg-hm-ink/[0.05] p-3 text-[13px]">
                    <p className="m-0 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">Project</p>
                    <p className="m-0 mt-1 font-medium">{project.name}</p>
                    {clip.srcStart !== undefined && <p className="m-0 mt-1 font-mono text-[11.5px] text-hm-ink/55">{fmtLong(clip.srcStart)} - {fmtLong(clip.srcEnd ?? clip.srcStart)} in the recording</p>}
                  </div>
                )}
                {clip.analysis && (
                  <div>
                    <p className="m-0 mb-2 flex items-center gap-2 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">AI analysis <Badge tone="amber">Simulated</Badge></p>
                    <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-3 p-0">
                      {([["Hook strength", clip.analysis.hook], ["Pacing", clip.analysis.pacing], ["Clarity", clip.analysis.clarity], ["Emotion", clip.analysis.emotion]] as const).map(([l, v]) => (
                        <li key={l}><div className="mb-1 flex justify-between text-[12px]"><span>{l}</span><span className="font-mono text-hm-ink/55">{v}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-lp-blue2" style={{ width: `${v}%` }} /></div></li>
                      ))}
                    </ul>
                  </div>
                )}
                {clip.copy && (
                  <div className="rounded-xl bg-hm-ink/[0.05] p-3 text-[13px] leading-relaxed">
                    <p className="m-0 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">Suggested post copy</p>
                    <p className="m-0 mt-1 text-hm-ink/80">{clip.copy.caption}</p>
                    <p className="m-0 mt-1.5 text-lp-sky">{clip.copy.hashtags.join(" ")}</p>
                  </div>
                )}
              </div>
            </Panel>
          )}

          <p className="m-0 rounded-2xl bg-hm-ink/[0.04] p-4 text-[12.5px] leading-relaxed text-hm-ink/50 ring-1 ring-hm-ink/10">Download records your trimmed clip from the video player as a WebM file in real time. Reframing and captions are previews only in this demo and are not burned into the file.</p>
        </div>
      </div>
    </div>
  );
}
