"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { HVideo } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon, Segmented } from "@/components/studio/ui";
import type { CapStyle } from "@/lib/captions";
import { ACCEPT, fmtSize, fmtTime, readVideoMeta, validateFile } from "@/lib/studio/media";
import type { Clip } from "@/lib/studio/types";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const STAGES = ["Reading the video", "Scoring moments", "Cutting clips", "Adding captions", "Framing for phones"];
type Src = { name: string; size: string; length: string; real: boolean };
const SAMPLE: Src = { name: "launch-webinar.mp4", size: "1.2 GB", length: "52:10", real: false };

/** Upload, run, results. The run is simulated; a file you pick is only read for its name, size and length, locally. */
export function UploadRun() {
  const reduced = useReducedMotion();
  const clips = useSampleClips();
  const ranked = useMemo(() => [...clips].sort((a, b) => b.score - a.score).slice(0, 5), [clips]);
  const input = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<Src | null>(null);
  const [stage, setStage] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const done = !!src && stage >= STAGES.length;

  useEffect(() => {
    if (!src || stage >= STAGES.length) return;
    const id = window.setTimeout(() => setStage((s) => s + 1), reduced ? 120 : 950);
    return () => window.clearTimeout(id);
  }, [src, stage, reduced]);

  const start = (s: Src) => { setErr(null); setStage(0); setSrc(s); };
  const take = async (f?: File) => {
    if (!f) return;
    const bad = validateFile(f);
    if (bad) { setErr(bad); return; }
    const url = URL.createObjectURL(f);
    let length = "Unknown length";
    try { length = fmtTime((await readVideoMeta(url)).duration); } catch { /* the length is only shown for information */ }
    URL.revokeObjectURL(url);
    start({ name: f.name, size: fmtSize(f.size), length, real: true });
  };
  const reset = () => { setSrc(null); setStage(0); setErr(null); if (input.current) input.current.value = ""; };

  return (
    <Window title="ClipForge / New project" tag={<Tag kind="mockup">Simulated analysis</Tag>}>
      <div className="min-h-[400px] p-4 md:p-6">
        {!src ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); void take(e.dataTransfer.files[0]); }}
            className={`grid min-h-[360px] place-items-center rounded-2xl border border-dashed p-6 text-center transition-colors duration-300 ${over ? "border-lp-blue2 bg-lp-blue2/10" : "border-lp-ink/25 bg-lp-bg2"}`}
          >
            <div className="max-w-[26rem]">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-lp-blue text-lp-bg"><Icon name="upload" className="size-8" /></span>
              <h3 className="m-0 mt-5 text-[22px] font-semibold tracking-tight">Drop a long video here</h3>
              <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">Podcasts, interviews, webinars and streams work best. Your file is read in this browser only.</p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
                <button type="button" onClick={() => input.current?.click()} className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg">Choose a file</button>
                <button type="button" onClick={() => start(SAMPLE)} className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-6 text-[15px] font-medium text-lp-ink outline-none ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">Use a sample video</button>
              </div>
              <input ref={input} type="file" accept={ACCEPT} className="sr-only" aria-label="Choose a video file" onChange={(e) => void take(e.target.files?.[0])} />
              <p role="alert" className="m-0 mt-4 min-h-5 font-mono text-[11.5px] text-lp-sky">{err}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-4 rounded-xl bg-lp-bg2 p-4 ring-1 ring-lp-line">
              <span className="grid size-11 flex-none place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line"><Icon name="film" className="size-5" /></span>
              <div className="min-w-0 flex-1 basis-[200px]"><p className="m-0 truncate text-[14.5px] font-medium">{src.name}</p><p className="m-0 mt-0.5 font-mono text-[11px] text-lp-muted">{src.length} / {src.size}{src.real ? " / your file, not uploaded" : " / sample"}</p></div>
              <button type="button" onClick={reset} className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13.5px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">{done ? "Start over" : "Cancel"}</button>
            </div>
            {!done ? (
              <div role="status" aria-live="polite">
                <div className="h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${(stage / STAGES.length) * 100}%` }} /></div>
                <ol className="m-0 mt-5 grid list-none gap-2 p-0 min-[700px]:grid-cols-5">
                  {STAGES.map((s, k) => (
                    <li key={s} className={`flex items-center gap-2.5 rounded-lg px-3 py-3 text-[13px] ring-1 transition-colors duration-300 ${k < stage ? "bg-lp-card2 text-lp-ink ring-lp-ink/20" : k === stage ? "bg-lp-card2 text-lp-ink ring-lp-blue2" : "text-lp-muted ring-lp-line"}`}>
                      <span className={`grid size-5 flex-none place-items-center rounded-full ${k < stage ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-line"}`}>{k < stage ? <Icon name="check" className="size-3" /> : <span className="font-mono text-[10px]">{k + 1}</span>}</span>{s}
                    </li>
                  ))}
                </ol>
                <p className="m-0 mt-8 text-center text-[14px] text-lp-muted">Working through {src.name}. This run is a simulation.</p>
              </div>
            ) : (
              <div>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2"><h3 className="m-0 text-[18px] font-semibold tracking-tight">{ranked.length} clips found, ranked by score</h3><Note>Sample clips and scores. Nothing was read from your file.</Note></div>
                <ol className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[700px]:grid-cols-5">
                  {ranked.map((c, k) => (
                    <li key={c.id} className="hm-rise" style={{ animationDuration: "0.5s", animationDelay: `${k * 110}ms` }}>
                      <div className="overflow-hidden rounded-xl bg-lp-card ring-1 ring-lp-line">
                        <div className="relative"><ClipPlayer clip={c} controls={false} active={false} rounded="rounded-none" className="!aspect-[3/4]" /><span className="absolute top-2 left-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[11px] text-lp-sky">{c.score}</span><span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-black/65 font-mono text-[10.5px] text-white">{k + 1}</span></div>
                        <p className="m-0 line-clamp-2 p-3 text-[12.5px] leading-snug font-medium">{c.title}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </Window>
  );
}

/** Vertical conversion: slide the 9:16 window over a landscape source and watch the phone preview follow. */
export function ReframeDemo() {
  const clips = useSampleClips();
  const base = clips[5];
  const [x, setX] = useState(0.5);
  const [mode, setMode] = useState<CapStyle["mode"]>("karaoke");
  const [caps, setCaps] = useState(true);
  const w = ((9 / 16) / (16 / 9)) * 100;
  const left = x * (100 - w);
  const clip: Clip = { ...base, aspect: "9:16", layout: "fill", focusX: x, captionsOn: caps, style: { ...base.style, mode, highlight: "#D6C3A0" } };
  return (
    <div className={`${CARD} grid gap-6 p-4 min-[900px]:grid-cols-[1.5fr_1fr] md:p-6`}>
      <div className="flex flex-col gap-4">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line">
          <HVideo name="scene-sofa-trio" className="absolute inset-0" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 bg-black/65" style={{ width: `${left}%` }} />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 bg-black/65" style={{ width: `${100 - left - w}%` }} />
          <span aria-hidden="true" className="absolute inset-y-0 rounded-sm ring-2 ring-lp-blue2 transition-[left] duration-150 motion-reduce:transition-none" style={{ left: `${left}%`, width: `${w}%` }} />
          <span className="absolute bottom-3 left-3 rounded-md bg-black/65 px-2 py-1 font-mono text-[11px] text-lp-ink">16:9 source</span>
        </div>
        <div>
          <label htmlFor="rf-x" className="mb-2 flex justify-between text-[13px] text-lp-muted">Move the 9:16 frame<span className="font-mono">{Math.round(x * 100)}%</span></label>
          <input id="rf-x" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} />
          <button type="button" role="switch" aria-checked={caps} onClick={() => setCaps((v) => !v)} className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[13.5px] text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2"><span className={`h-4 w-7 rounded-full p-0.5 transition-colors ${caps ? "bg-lp-blue2" : "bg-lp-ink/20"}`}><span className={`block size-3 rounded-full bg-lp-bg transition-transform motion-reduce:transition-none ${caps ? "translate-x-3" : ""}`} /></span>Captions</button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="w-full max-w-[220px]"><ClipPlayer clip={clip} autoPlay controls={false} /></div>
        <Note className="text-center">9:16 preview, drawn live in your browser</Note>
      </div>
    </div>
  );
}

/** A small trim-and-rename editor on a sample clip. */
export function TrimDemo() {
  const clips = useSampleClips();
  const base = clips[2];
  const lo = Math.max(0, base.start - 8);
  const hi = Math.min(base.srcDuration, base.end + 8);
  const [a, setA] = useState(base.start);
  const [b, setB] = useState(base.end);
  const [title, setTitle] = useState(base.title);
  const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const clip: Clip = { ...base, start: a, end: b, title };
  const changed = a !== base.start || b !== base.end || title !== base.title;
  const GAP = 3;
  return (
    <Window title="Studio / Editor" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 min-[800px]:grid-cols-[220px_1fr] md:p-6">
        <div className="mx-auto w-full max-w-[220px]"><ClipPlayer key={`${a}-${b}`} clip={clip} autoPlay controls={false} /></div>
        <div className="flex flex-col justify-center gap-5">
          <div>
            <label htmlFor="td-t" className="mb-2 block text-[13px] text-lp-muted">Clip name</label>
            <input id="td-t" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} className="h-11 w-full rounded-lg bg-lp-bg px-3.5 text-[14.5px] text-lp-ink outline-none ring-1 ring-lp-line focus:ring-2 focus:ring-lp-blue2" />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-[13px] text-lp-muted"><span>Trim</span><span className="font-mono">{fmtTime(a)} to {fmtTime(b)} / {fmtTime(b - a)} long</span></div>
            <div className="relative h-10 rounded-lg bg-lp-bg ring-1 ring-lp-line">
              <span aria-hidden="true" className="absolute inset-y-1 rounded-md bg-lp-blue2/30 ring-1 ring-lp-blue2" style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }} />
            </div>
            <div className="mt-3 grid gap-3 min-[560px]:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[12.5px] text-lp-muted">Start<input type="range" min={lo} max={hi} step={0.5} value={a} onChange={(e) => setA(Math.min(Number(e.target.value), b - GAP))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" /></label>
              <label className="flex flex-col gap-1.5 text-[12.5px] text-lp-muted">End<input type="range" min={lo} max={hi} step={0.5} value={b} onChange={(e) => setB(Math.max(Number(e.target.value), a + GAP))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" /></label>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={!changed} onClick={() => { setA(base.start); setB(base.end); setTitle(base.title); }} className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13.5px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2 disabled:cursor-default disabled:opacity-40">Revert to generated</button>
            <Note>Edits here are not saved. The Studio keeps yours.</Note>
          </div>
        </div>
      </div>
    </Window>
  );
}

const MANUAL = ["Scrub a 50 minute timeline", "Guess which parts are worth keeping", "Cut each clip by hand", "Type captions word by word", "Crop every clip to vertical"];
const FORGE = ["Review a ranked list of moments", "See why each moment scored as it did", "Get finished clips already cut", "Start from captions that are already on", "Get clips framed for phones, ready to adjust"];

export function CompareStrip() {
  const col = (title: string, items: string[], on: boolean) => (
    <div className={`${CARD} p-6 md:p-8 ${on ? "!ring-lp-ink/30" : ""}`}>
      <p className={`m-0 font-mono text-[11px] tracking-[0.14em] uppercase ${on ? "text-lp-sky" : "text-lp-muted"}`}>{title}</p>
      <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
        {items.map((t) => <li key={t} className={`flex items-start gap-3 text-[15px] leading-snug ${on ? "text-lp-ink" : "text-lp-muted"}`}><span className={`mt-0.5 grid size-5 flex-none place-items-center rounded-full ${on ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-line"}`}>{on ? <Icon name="check" className="size-3" /> : <span aria-hidden="true" className="h-px w-2 bg-lp-muted" />}</span>{t}</li>)}
      </ul>
    </div>
  );
  return <div className="grid gap-3 min-[800px]:grid-cols-2">{col("By hand", MANUAL, false)}{col("With ClipForge", FORGE, true)}</div>;
}
