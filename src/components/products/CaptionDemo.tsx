"use client";

import { useMemo, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { buildLines, type CapStyle, type CapWord } from "@/lib/captions";
import type { Clip } from "@/lib/studio/types";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

type Preset = { id: string; name: string; text: string; style: Partial<CapStyle>; face: React.CSSProperties };
const PRESETS: Preset[] = [
  { id: "bold", name: "Bold karaoke", text: "Say it LOUD", style: { font: "Impact", mode: "karaoke", uppercase: true, bold: true, size: 1.1, position: "bottom", color: "#FFFFFF", highlight: "#D6C3A0" }, face: { fontFamily: "Impact, sans-serif", textTransform: "uppercase" } },
  { id: "clean", name: "Clean", text: "Say it clearly", style: { font: "Arial", mode: "plain", uppercase: false, bold: true, size: 1, position: "bottom", color: "#FFFFFF", highlight: "#FFFFFF" }, face: { fontFamily: "Arial, sans-serif", fontWeight: 700 } },
  { id: "editorial", name: "Editorial", text: "Say it well", style: { font: "Georgia", mode: "plain", uppercase: false, bold: false, size: 1, position: "bottom", color: "#F4EFE4", highlight: "#D6C3A0" }, face: { fontFamily: "Georgia, serif", fontStyle: "italic" } },
  { id: "punch", name: "One word", text: "SAY", style: { font: "Impact", mode: "word", uppercase: true, bold: true, size: 1.5, position: "middle", color: "#FFFFFF", highlight: "#D6C3A0" }, face: { fontFamily: "Impact, sans-serif", textTransform: "uppercase", fontSize: 28 } },
  { id: "typed", name: "Typewriter", text: "say it plainly", style: { font: "Courier New", mode: "plain", uppercase: false, bold: true, size: 0.95, position: "bottom", color: "#E9E1CF", highlight: "#D6C3A0" }, face: { fontFamily: "'Courier New', monospace", fontWeight: 700 } },
  { id: "top", name: "Top line", text: "Say it first", style: { font: "Trebuchet MS", mode: "karaoke", uppercase: false, bold: true, size: 1, position: "top", color: "#FFFFFF", highlight: "#D6C3A0" }, face: { fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 700 } },
];

/** Six ready-made looks. Pick one and the sample clip restyles at once. */
export function PresetGallery() {
  const clips = useSampleClips();
  const base = clips[4];
  const [id, setId] = useState("bold");
  const pr = PRESETS.find((p) => p.id === id)!;
  const clip: Clip = { ...base, aspect: "9:16", layout: "fill", captionsOn: true, style: { ...base.style, ...pr.style } };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_minmax(0,280px)] md:gap-14">
      <div role="radiogroup" aria-label="Caption presets" className="grid gap-3 min-[560px]:grid-cols-2 min-[900px]:grid-cols-2">
        {PRESETS.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={id === p.id} onClick={() => setId(p.id)} className={`${CARD} group flex cursor-pointer flex-col gap-4 p-5 text-left outline-none transition-[background-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === p.id ? "!bg-lp-card2 !ring-2 !ring-lp-blue" : "hover:bg-lp-card2/60"}`}>
            <span className="grid h-20 place-items-center rounded-lg bg-black px-3 text-center text-[19px] text-white" style={p.face}><span className={p.id === "punch" ? "text-lp-sky" : ""}>{p.text}</span></span>
            <span className="flex items-baseline justify-between gap-2"><span className="text-[15px] font-semibold">{p.name}</span><span className="font-mono text-[11px] text-lp-muted">{p.style.font} / {p.style.mode}</span></span>
          </button>
        ))}
      </div>
      <div className="mx-auto w-full max-w-[280px]">
        <ClipPlayer key={id} clip={clip} autoPlay controls={false} />
        <Note className="mt-3 text-center">Sample captions. Each preset only sets options you can change by hand.</Note>
      </div>
    </div>
  );
}

const SENTENCE = "Most people quit right before it works. The ones who keep going usually just made the next step smaller. Start with ten minutes and see.";

/** Same clip, sound off. Drag the divider between no captions and captions. */
export function MuteCompare() {
  const clips = useSampleClips();
  const base = clips[2];
  const [at, setAt] = useState(50);
  const off: Clip = { ...base, aspect: "9:16", layout: "fill", captionsOn: false };
  const on: Clip = { ...base, aspect: "9:16", layout: "fill", captionsOn: true, style: { ...base.style, mode: "karaoke", highlight: "#D6C3A0" } };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,320px)_1fr] md:gap-14">
      <div className="mx-auto w-full max-w-[320px]">
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-lp-line">
          <div className="grid">
            <div className="[grid-area:1/1]"><ClipPlayer clip={on} autoPlay controls={false} rounded="rounded-none" /></div>
            <div className="[grid-area:1/1]" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}><ClipPlayer clip={off} autoPlay controls={false} rounded="rounded-none" /></div>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-lp-ink" style={{ left: `${at}%` }}><span className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lp-ink font-mono text-[11px] text-lp-bg">&lt;&gt;</span></span>
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10.5px] text-white">No captions</span>
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-lp-blue px-2.5 py-1 font-mono text-[10.5px] text-lp-bg">Captions</span>
        </div>
        <label htmlFor="mc-x" className="sr-only">Compare without and with captions</label>
        <input id="mc-x" type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
      </div>
      <div className={`${CARD} p-6 md:p-8`}>
        <h3 className="m-0 text-[22px] font-semibold tracking-tight">What a muted feed sees</h3>
        <p className="m-0 mt-3 text-[15px] leading-relaxed text-lp-muted">Plenty of short video is watched with the sound off. Without captions the clip is a person moving their mouth. With them, the message still lands.</p>
        <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 text-[14.5px] text-lp-text2">
          <li>The left of the divider is the unedited clip.</li>
          <li>The right has karaoke captions turned on.</li>
        </ul>
        <Note className="mt-5">Same sample clip on both sides. Captions are drawn live in your browser.</Note>
      </div>
    </div>
  );
}

/** Real line-breaking: how many words sit on screen at once. Uses the same grouping the Studio uses. */
export function LineBreaker() {
  const clips = useSampleClips();
  const base = clips[1];
  const [n, setN] = useState(3);
  const words = useMemo<CapWord[]>(() => {
    const parts = SENTENCE.split(/\s+/);
    const span = Math.min(base.end - base.start, 14);
    const step = span / parts.length;
    return parts.map((w, i) => ({ w, s: base.start + i * step, e: base.start + (i + 0.9) * step }));
  }, [base.start, base.end]);
  const lines = useMemo(() => buildLines(words, n), [words, n]);
  const clip: Clip = { ...base, aspect: "9:16", layout: "fill", captionsOn: true, lines, end: Math.min(base.end, base.start + 14), style: { ...base.style, mode: "karaoke", highlight: "#D6C3A0" } };
  return (
    <Window title="Studio / Captions / Pacing" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 min-[800px]:grid-cols-[220px_1fr] md:p-6">
        <div className="mx-auto w-full max-w-[220px]"><ClipPlayer key={n} clip={clip} autoPlay controls={false} /></div>
        <div className="flex flex-col justify-center gap-5">
          <div>
            <label htmlFor="lb-n" className="mb-2 flex justify-between text-[13px] text-lp-muted">Words on screen at once<span className="font-mono text-lp-ink">{n}</span></label>
            <input id="lb-n" type="range" min={1} max={6} value={n} onChange={(e) => setN(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
            <p className="m-0 mt-2 text-[12.5px] text-lp-muted">Fewer words feels faster. More words is easier to read.</p>
          </div>
          <ol className="m-0 flex max-h-[220px] list-none flex-col gap-1.5 overflow-y-auto p-0">
            {lines.map((l, i) => <li key={`${n}-${i}`} className="flex items-center gap-3 rounded-lg bg-lp-bg px-3 py-2 text-[13.5px] ring-1 ring-lp-line"><span className="w-6 flex-none font-mono text-[11px] text-lp-muted">{i + 1}</span>{l.text}</li>)}
          </ol>
          <Note>{lines.length} caption lines from a sample sentence, not a transcript of your video.</Note>
        </div>
      </div>
    </Window>
  );
}
