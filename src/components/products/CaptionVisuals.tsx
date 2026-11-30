"use client";

import { useEffect, useState } from "react";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Panel, Segmented } from "@/components/studio/ui";
import { FONTS, type CapStyle } from "@/lib/captions";
import { fmtTime } from "@/lib/studio/media";
import type { Clip } from "@/lib/studio/types";
import { Note, Phone, Reveal } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

type Mode = CapStyle["mode"];
const MODES: { id: Mode; label: string; text: string }[] = [
  { id: "karaoke", label: "Karaoke", text: "Every word lights up as it is spoken, so the eye follows the speaker." },
  { id: "plain", label: "Plain", text: "The whole line at once in a calm, steady style. Easy to read, easy on the eye." },
  { id: "word", label: "One word", text: "One word at a time, large and centered, for fast, punchy delivery." },
];
const SWATCHES = ["#FFFFFF", "#D6C3A0", "#E9E1CF", "#BDBDBD", "#B9A57F", "#8A8A8A"];

const phone = (base: Clip, style: Partial<CapStyle>, lines?: Clip["lines"]): Clip => ({ ...base, aspect: "9:16", lines: lines ?? base.lines, style: { ...base.style, ...style } });

/** Hero visual: one phone cycling through the caption styles, with the style names beside it. */
export function CaptionHero() {
  const clips = useSampleClips();
  const [auto, setAuto] = useState(0);
  const [manual, setManual] = useState<number | null>(null);
  useEffect(() => {
    const id = window.setInterval(() => setAuto((v) => (v + 1) % MODES.length), 3600);
    return () => window.clearInterval(id);
  }, []);
  const i = manual ?? auto;
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_auto_1fr] md:gap-12">
      <ul className="m-0 order-2 flex list-none flex-col gap-2 p-0 min-[900px]:order-1">
        {MODES.map((m, k) => (
          <li key={m.id}>
            <button type="button" aria-pressed={i === k} onClick={() => setManual(k)} className={`w-full cursor-pointer rounded-xl p-4 text-left outline-none ring-1 transition-[background-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${i === k ? "bg-lp-card2 ring-lp-ink/30" : "bg-lp-card ring-lp-line hover:bg-lp-card2/60"}`}>
              <span className="flex items-center gap-2 text-[15px] font-medium"><span className={`size-2 rounded-full ${i === k ? "bg-lp-sky" : "bg-lp-ink/25"}`} />{m.label}</span>
              <span className="mt-1 block text-[13px] leading-snug text-lp-muted">{m.text}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="order-1 mx-auto w-[min(72vw,270px)] min-[900px]:order-2">
        <Phone><ClipPlayer clip={phone(clips[4], { mode: MODES[i].id })} autoPlay controls={false} rounded="rounded-none" /></Phone>
      </div>
      <div className="order-3 hidden min-[900px]:block">
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Live preview</p>
        <p className="m-0 mt-3 text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-semibold tracking-tight">Captions drawn over the clip, as it plays.</p>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-lp-muted">The preview is live in your browser, so a change shows up the moment you make it.</p>
      </div>
    </div>
  );
}

/** Three phones, one per style, playing the same clip. */
export function StyleLab() {
  const clips = useSampleClips();
  return (
    <div className="grid gap-4 min-[768px]:grid-cols-3 md:gap-6">
      {MODES.map((m, k) => (
        <Reveal key={m.id} delay={k * 90}>
          <figure className="m-0">
            <div className="mx-auto w-[min(72vw,240px)]"><Phone><ClipPlayer clip={phone(clips[k === 2 ? 1 : 4], { mode: m.id })} autoPlay controls={false} rounded="rounded-none" /></Phone></div>
            <figcaption className="mt-5 text-center"><span className="text-[17px] font-semibold tracking-tight">{m.label}</span><span className="mx-auto mt-1.5 block max-w-[17rem] text-[13.5px] leading-snug text-lp-muted">{m.text}</span></figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

const SENTENCE = "Nobody told me this one habit would change everything".split(" ");

/** Words highlight one by one; pick the highlight colour. */
export function HighlightDemo() {
  const [i, setI] = useState(0);
  const [color, setColor] = useState(SWATCHES[1]);
  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % (SENTENCE.length + 2)), 420);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className={`${CARD} p-6 md:p-10`}>
      <div className="rounded-2xl bg-black px-4 py-10 text-center ring-1 ring-lp-line md:py-14" aria-label="Highlighted words preview">
        <p className="m-0 mx-auto max-w-[36rem] text-[clamp(1.5rem,4vw,2.6rem)] leading-tight font-extrabold tracking-tight text-white uppercase">
          {SENTENCE.map((w, k) => <span key={k} className="mx-[0.14em] inline-block transition-colors duration-150" style={{ color: k === i ? color : undefined, transform: k === i ? "scale(1.06)" : undefined }}>{w}</span>)}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Highlight colour" className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[13.5px] text-lp-text2">Highlight</span>
          {SWATCHES.map((h) => <button key={h} type="button" aria-label={`Highlight ${h}`} aria-pressed={color === h} onClick={() => setColor(h)} className={`size-9 cursor-pointer rounded-full outline-none ring-offset-2 ring-offset-lp-card transition-shadow focus-visible:ring-2 focus-visible:ring-lp-blue2 ${color === h ? "ring-2 ring-lp-ink" : "ring-1 ring-lp-line"}`} style={{ background: h }} />)}
        </div>
        <Note>The highlighted word moves as the sentence is spoken.</Note>
      </div>
    </div>
  );
}

/** Customization and editing: every control drives the phone preview. */
export function CaptionStudio() {
  const clips = useSampleClips();
  const base = clips[4];
  const [style, setStyle] = useState<Partial<CapStyle>>({ mode: "karaoke", position: "bottom", size: 1, uppercase: true, bold: true, font: "Arial", color: "#FFFFFF", highlight: "#D6C3A0" });
  const [lines, setLines] = useState(() => base.lines.slice(0, 3));
  const set = (p: Partial<CapStyle>) => setStyle((s) => ({ ...s, ...p }));
  const toggle = (label: string, on: boolean, fn: (v: boolean) => void) => (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => fn(!on)} className={`relative h-7 w-12 flex-none cursor-pointer rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "bg-lp-blue" : "bg-lp-ink/20"}`}><span className={`absolute top-1 left-1 size-5 rounded-full transition-transform ${on ? "translate-x-5 bg-lp-bg" : "bg-lp-ink"}`} /></button>
  );
  const swatches = (label: string, key: "color" | "highlight") => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">{SWATCHES.map((h) => <button key={h} type="button" aria-label={`${label} ${h}`} aria-pressed={style[key] === h} onClick={() => set({ [key]: h })} className={`size-8 cursor-pointer rounded-full outline-none ring-offset-2 ring-offset-lp-card focus-visible:ring-2 focus-visible:ring-lp-blue2 ${style[key] === h ? "ring-2 ring-lp-ink" : "ring-1 ring-lp-line"}`} style={{ background: h }} />)}</div>
  );
  return (
    <div className="grid items-start gap-8 min-[1024px]:grid-cols-[minmax(0,280px)_1fr] min-[1024px]:gap-12">
      <div className="mx-auto w-[min(72vw,280px)] min-[1024px]:sticky min-[1024px]:top-24"><Phone><ClipPlayer clip={phone(base, style, lines)} autoPlay controls={false} rounded="rounded-none" /></Phone></div>
      <div className="grid gap-4 min-[768px]:grid-cols-2">
        <Panel title="Style">
          <Segmented label="Caption style" value={style.mode as Mode} onChange={(v) => set({ mode: v })} options={MODES.map((m) => ({ value: m.id, label: m.label }))} />
          <p className="m-0 mt-4 mb-2 text-[12.5px] text-lp-muted">Position</p>
          <Segmented label="Position" value={style.position as CapStyle["position"]} onChange={(v) => set({ position: v })} options={[{ value: "top", label: "Top" }, { value: "middle", label: "Middle" }, { value: "bottom", label: "Bottom" }]} />
          <label htmlFor="cs-size" className="mt-4 mb-2 flex justify-between text-[12.5px] text-lp-muted">Size<span className="font-mono">{(style.size ?? 1).toFixed(1)}x</span></label>
          <input id="cs-size" type="range" min={0.6} max={1.8} step={0.1} value={style.size} onChange={(e) => set({ size: Number(e.target.value) })} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        </Panel>
        <Panel title="Look">
          <label htmlFor="cs-font" className="mb-2 block text-[12.5px] text-lp-muted">Font</label>
          <select id="cs-font" value={style.font} onChange={(e) => set({ font: e.target.value })} className="h-11 w-full cursor-pointer rounded-lg bg-lp-bg px-3 text-[14px] ring-1 ring-lp-line outline-none focus:ring-2 focus:ring-lp-blue2">{FONTS.map((f) => <option key={f}>{f}</option>)}</select>
          <div className="mt-4 flex items-center justify-between text-[14px] text-lp-text2">Uppercase{toggle("Uppercase", !!style.uppercase, (v) => set({ uppercase: v }))}</div>
          <div className="mt-3 flex items-center justify-between text-[14px] text-lp-text2">Bold{toggle("Bold", !!style.bold, (v) => set({ bold: v }))}</div>
        </Panel>
        <Panel title="Colours">
          <p className="m-0 mb-2 text-[12.5px] text-lp-muted">Text</p>{swatches("Text colour", "color")}
          <p className="m-0 mt-4 mb-2 text-[12.5px] text-lp-muted">Highlighted word</p>{swatches("Highlight colour", "highlight")}
        </Panel>
        <Panel title="Words" hint="Edit a line and the preview updates.">
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {lines.map((l, i) => (
              <li key={i} className="flex items-center gap-2"><span className="w-11 flex-none font-mono text-[10.5px] text-lp-muted">{fmtTime(l.s, true)}</span><input aria-label={`Caption at ${fmtTime(l.s, true)}`} value={l.text} maxLength={60} onChange={(e) => setLines((all) => all.map((x, j) => (j === i ? { ...x, text: e.target.value, words: undefined } : x)))} className="h-10 min-w-0 flex-1 rounded-lg bg-lp-bg px-3 text-[13.5px] ring-1 ring-lp-line outline-none focus:ring-2 focus:ring-lp-blue2" /></li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
