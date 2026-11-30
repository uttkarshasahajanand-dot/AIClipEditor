"use client";

import { useEffect, useMemo, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Segmented } from "@/components/studio/ui";
import type { AspectKey } from "@/lib/captions";
import type { Clip } from "@/lib/studio/types";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const CROP = (9 / 16) / (16 / 9);
const N = 120;

/** A made-up path for where a speaker sits: some drift, one move to the other side, and detection jitter. */
const RAW = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  const base = t < 0.45 ? 0.3 + 0.06 * Math.sin(t * 9) : t < 0.55 ? 0.3 + ((t - 0.45) / 0.1) * 0.4 : 0.7 + 0.05 * Math.sin(t * 7);
  const noise = Math.sin(i * 12.9898) * 0.035 + Math.sin(i * 4.1414) * 0.025;
  return Math.min(0.95, Math.max(0.05, base + noise));
});

const smooth = (a: number[], k: number) => {
  const alpha = 1 - k * 0.93;
  const out: number[] = [];
  a.forEach((v, i) => out.push(i === 0 ? v : out[i - 1] + (v - out[i - 1]) * alpha));
  return out;
};

const W = 600, H = 150;
const pts = (a: number[]) => a.map((v, i) => `${(i / (N - 1)) * W},${H - v * H}`).join(" ");

/** The detected speaker position over time, the crop path that follows it, and the smoothing between the two. Simulated data. */
export function TrackingViz() {
  const clips = useSampleClips();
  const base = clips[5];
  const reduced = useReducedMotion();
  const [k, setK] = useState(0.6);
  const [i, setI] = useState(20);
  const [play, setPlay] = useState(true);
  const path = useMemo(() => smooth(RAW, k), [k]);
  useEffect(() => {
    if (!play || reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % N), 70);
    return () => window.clearInterval(id);
  }, [play, reduced]);
  const x = path[i];
  const left = (x - CROP / 2) / (1 - CROP);
  const crop = Math.min(1, Math.max(0, left));
  const clip: Clip = { ...base, aspect: "16:9", layout: "fill", focusX: 0.5, captionsOn: false };
  const vert: Clip = { ...base, aspect: "9:16", layout: "fill", focusX: crop, captionsOn: false };
  return (
    <Window title="Reframe / Subject path" tag={<Tag kind="mockup">Simulated tracking</Tag>}>
      <div className="grid gap-6 p-4 min-[900px]:grid-cols-[1.35fr_1fr] md:p-6">
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-xl ring-1 ring-lp-line">
            <ClipPlayer clip={clip} autoPlay controls={false} rounded="rounded-none" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 rounded-md border-2 border-lp-blue shadow-[0_0_0_999px_rgb(0_0_0/0.55)]" style={{ left: `${crop * (1 - CROP) * 100}%`, width: `${CROP * 100}%` }} />
            <span aria-hidden="true" className="pointer-events-none absolute top-[22%] h-[52%] w-[12%] -translate-x-1/2 rounded-md border border-dashed border-lp-sky" style={{ left: `${path[i] * 100}%` }}><span className="absolute -top-5 left-0 rounded bg-lp-sky px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold text-lp-bg">subject</span></span>
          </div>
          <div className="rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Detected subject position and the smoothed crop path over time" className="h-auto w-full">
              <polyline points={pts(RAW)} fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" className="text-lp-ink" />
              <polyline points={pts(path)} fill="none" stroke="#D6C3A0" strokeWidth="2.5" strokeLinejoin="round" />
              <line x1={(i / (N - 1)) * W} x2={(i / (N - 1)) * W} y1="0" y2={H} stroke="#FAFAFA" strokeOpacity="0.6" strokeWidth="1" />
            </svg>
            <p className="m-0 mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10.5px] text-lp-muted"><span><span className="mr-1.5 inline-block h-0.5 w-4 bg-lp-ink/40 align-middle" />Where the subject is detected</span><span><span className="mr-1.5 inline-block h-0.5 w-4 bg-lp-blue2 align-middle" />Where the crop goes</span></p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-5">
          <div className="w-full max-w-[200px]"><ClipPlayer clip={vert} autoPlay controls={false} /></div>
          <div className="w-full">
            <label htmlFor="tv-k" className="mb-2 flex justify-between text-[13px] text-lp-muted">Smoothing<span className="font-mono">{k < 0.2 ? "Snappy" : k > 0.75 ? "Gentle" : "Balanced"}</span></label>
            <input id="tv-k" type="range" min={0} max={1} step={0.01} value={k} onChange={(e) => setK(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setPlay((v) => !v)} disabled={reduced} className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13.5px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2 disabled:opacity-40">{play && !reduced ? "Pause" : "Play"}</button>
              <label className="flex min-w-[140px] flex-1 items-center gap-2 text-[12.5px] text-lp-muted">Time<input aria-label="Time" type="range" min={0} max={N - 1} value={i} onChange={(e) => { setPlay(false); setI(Number(e.target.value)); }} className="h-2 flex-1 cursor-pointer accent-[#D6C3A0]" /></label>
            </div>
          </div>
          <Note>An illustration with made-up data. The demo does not detect anyone in your video.</Note>
        </div>
      </div>
    </Window>
  );
}

const SHAPES: AspectKey[] = ["9:16", "1:1", "4:5"];

/** Fill the frame, or fit the whole shot over a blurred background. Side by side. */
export function LayoutLab() {
  const clips = useSampleClips();
  const base = clips[5];
  const [a, setA] = useState<AspectKey>("9:16");
  const [x, setX] = useState(0.5);
  const max = a === "9:16" ? 190 : a === "4:5" ? 230 : 260;
  const mk = (layout: "fill" | "fit"): Clip => ({ ...base, aspect: a, layout, focusX: x, captionsOn: false });
  return (
    <div className={`${CARD} p-4 md:p-8`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Segmented label="Shape" value={a} onChange={setA} options={SHAPES.map((s) => ({ value: s, label: s }))} />
        <label className="flex min-w-[220px] max-w-[340px] flex-1 items-center gap-3 text-[13px] text-lp-muted">Position<input aria-label="Position for fill" type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 flex-1 cursor-pointer accent-[#D6C3A0]" /></label>
      </div>
      <div className="grid items-end gap-6 min-[640px]:grid-cols-2">
        {(["fill", "fit"] as const).map((l) => (
          <figure key={l} className="m-0 flex flex-col items-center gap-3">
            <div className="w-full" style={{ maxWidth: max }}><ClipPlayer key={a} clip={mk(l)} autoPlay controls={false} /></div>
            <figcaption className="text-center"><span className="font-mono text-[13px] text-lp-ink">{l === "fill" ? "Fill" : "Fit"}</span><span className="mx-auto mt-1 block max-w-[17rem] text-[13px] leading-snug text-lp-muted">{l === "fill" ? "Crops in on the subject. Best for a single speaker." : "Keeps the whole shot, with a soft blur behind it. Best for wide scenes."}</span></figcaption>
          </figure>
        ))}
      </div>
      <Note className="mt-6 text-center">Same sample clip, drawn live in your browser. Position only affects Fill.</Note>
    </div>
  );
}
