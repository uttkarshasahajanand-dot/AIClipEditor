"use client";

import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { ClipVideo, PlaybackGate } from "@/components/clipanything/ClipVideo";
import { CaptionText } from "@/components/captions/Cap";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SAMPLE_CUES, buildSrt, download, fmtSrt, type Cue } from "./xmlFiles";

const cv = (n: string) => ({ name: n, srcUrl: `/export-to-xml/videos/${n}.mp4`, posterUrl: `/export-to-xml/posters/${n}.jpg` });

/** Follows the playing clip: current time and fraction of the loop, updated about ten times a second while it plays. */
function useVideoTime(root: RefObject<HTMLElement | null>, run: boolean) {
  const [s, setS] = useState({ t: 0, dur: 0 });
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = root.current?.querySelector("video");
      if (!v || !v.duration || v.paused) return;
      const t = Math.round(v.currentTime * 10) / 10;
      setS((p) => (p.t === t && p.dur === v.duration ? p : { t, dur: v.duration }));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [root, run]);
  return s;
}

/* ---------- Tab visuals ---------- */

const frame = "rounded-2xl p-3 min-[640px]:p-4 bg-[linear-gradient(135deg,#f08a4b_0%,#c9468f_45%,#4a63d8_100%)]";
const dark = "rounded-xl border border-white/10 bg-[#141416]/95 text-white shadow-[0_16px_50px_rgb(0_0_0/0.45)]";

/* Trim and extend: the clip sits inside 30 extra seconds of source on each side. */
const SRC = 90;
function TrimDemo() {
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [inRef, inView] = useInView<HTMLDivElement>(0.2);
  const [start, setStart] = useState(30);
  const [end, setEnd] = useState(60);
  const [drag, setDrag] = useState<"s" | "e" | null>(null);
  const [seek, setSeek] = useState<{ fraction: number; token: number }>({ fraction: 0, token: 0 });
  const { t, dur } = useVideoTime(root, inView && !reduced);
  const frac = dur ? t / dur : 0;
  const ph = start + frac * (end - start);
  const pos = (s: number) => `${(s / SRC) * 100}%`;
  const clampS = (v: number) => Math.max(0, Math.min(end - 2, v));
  const clampE = (v: number) => Math.min(SRC, Math.max(start + 2, v));
  const at = (e: React.PointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    return Math.round(((e.clientX - r.left) / r.width) * SRC);
  };
  const move = (e: React.PointerEvent) => {
    if (!drag) return;
    const s = at(e);
    if (drag === "s") setStart(clampS(s));
    else setEnd(clampE(s));
  };
  const key = (which: "s" | "e") => (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    if (!d) return;
    e.preventDefault();
    if (which === "s") setStart((v) => clampS(v + d));
    else setEnd((v) => clampE(v + d));
  };
  const scrub = (e: React.PointerEvent) => {
    const s = Math.min(end, Math.max(start, at(e)));
    setSeek((p) => ({ fraction: (s - start) / Math.max(1, end - start), token: p.token + 1 }));
  };
  const handle = (which: "s" | "e") => (
    <span
      role="slider"
      tabIndex={0}
      aria-label={which === "s" ? "Clip start" : "Clip end"}
      aria-valuemin={0}
      aria-valuemax={SRC}
      aria-valuenow={which === "s" ? start : end}
      aria-valuetext={`${which === "s" ? start : end} seconds`}
      onPointerDown={(e) => {
        e.stopPropagation();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* synthetic pointers cannot be captured */
        }
        setDrag(which);
      }}
      onPointerUp={() => setDrag(null)}
      onKeyDown={key(which)}
      className="absolute top-0 h-full w-3 -translate-x-1/2 cursor-ew-resize touch-none rounded-[3px] bg-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[#6aa7ff]"
      style={{ left: pos(which === "s" ? start : end) }}
    />
  );
  const mm = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  return (
    <div ref={inRef} className={`${frame} flex flex-col gap-3`}>
      <div ref={root} className="mx-auto aspect-video w-full max-w-[300px] overflow-hidden rounded-lg bg-black min-[640px]:max-w-[330px]">
        <ClipVideo {...cv("ap-talk")} className="size-full" seek={seek} />
      </div>
      <div className={`${dark} p-3`}>
        <div className="mb-2 flex items-center justify-between text-[11px] leading-4 text-white/60">
          <span>
            Clip <b className="font-semibold text-white">{mm(start)}</b> to <b className="font-semibold text-white">{mm(end)}</b>
          </span>
          <span>
            Duration <b className="font-semibold text-white">{mm(end - start)}</b>
          </span>
        </div>
        <div ref={track} onPointerMove={move} onPointerUp={() => setDrag(null)} onPointerDown={scrub} className="relative h-10 cursor-pointer touch-none select-none rounded-md bg-white/[0.06]">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 rounded-l-md bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0_4px,transparent_4px_8px)]" />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1/3 rounded-r-md bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0_4px,transparent_4px_8px)]" />
          <span aria-hidden="true" className="absolute top-1 bottom-1 rounded-[3px] bg-[#8e74d6] transition-[left,width] duration-150 ease-out motion-reduce:transition-none" style={{ left: pos(start), width: `${((end - start) / SRC) * 100}%` }} />
          <span aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#6aa7ff]" style={{ left: pos(ph) }} />
          {handle("s")}
          {handle("e")}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-white/35">
          <span>0:00</span>
          <span>Added: 30 s each side</span>
          <span>1:30</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            ["Extend end +5s", () => setEnd((v) => clampE(v + 5))],
            ["Extend start -5s", () => setStart((v) => clampS(v - 5))],
            ["Trim end -5s", () => setEnd((v) => clampE(v - 5))],
            ["Trim start +5s", () => setStart((v) => clampS(v + 5))],
            ["Reset", () => { setStart(30); setEnd(60); }],
          ].map(([label, fn]) => (
            <button key={label as string} type="button" onClick={fn as () => void} className="h-7 cursor-pointer rounded-md bg-white/10 px-2 text-[11px] font-medium text-white transition-colors hover:bg-white/20">
              {label as string}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Manual reframe: one source clip, a draggable crop frame, a preview that resizes with the ratio. */
const RATIOS = [
  { id: "9:16", r: 9 / 16 },
  { id: "1:1", r: 1 },
  { id: "16:9", r: 16 / 9 },
] as const;
const SRC_R = 16 / 9;

function ReframeDemo() {
  const box = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>(RATIOS[0]);
  const [x, setX] = useState(0.5);
  const [drag, setDrag] = useState(false);
  const w = Math.min(1, ratio.r / SRC_R);
  const left = x * (1 - w);
  const pe = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    setX(w >= 1 ? 0.5 : Math.max(0, Math.min(1, (px - w / 2) / (1 - w))));
  };
  const h = 150;
  const pw = Math.round(h * ratio.r);
  return (
    <div className={`${frame} flex flex-col gap-3`}>
      <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-[1.35fr_1fr]">
        <div>
          <div ref={box} className="relative aspect-video w-full touch-none overflow-hidden rounded-lg bg-black" onPointerMove={(e) => drag && pe(e)} onPointerUp={() => setDrag(false)} onPointerDown={(e) => { setDrag(true); try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ } pe(e); }}>
            <ClipVideo {...cv("wall-lecturer")} className="size-full" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 rounded-md border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.55)] transition-[left,width] duration-300 ease-out motion-reduce:transition-none" style={{ left: `${left * 100}%`, width: `${w * 100}%`, transitionDuration: drag ? "0ms" : undefined }} />
          </div>
          <p className="m-0 mt-1.5 text-[11px] leading-4 text-white/85">Original 16:9. Drag across the picture to place the frame (you place it, nothing tracks the subject).</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1.5">
          <div className="grid place-items-center" style={{ height: h }}>
            <div className="relative overflow-hidden rounded-lg bg-black ring-1 ring-white/20 transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: Math.min(pw, 230), height: h, ["--ox" as string]: `${x * 100}%` }}>
              <ClipVideo {...cv("wall-lecturer")} className="size-full" videoClassName="[object-position:var(--ox)_50%]" />
            </div>
          </div>
          <span className="rounded-full bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-white">Preview {ratio.id}</span>
        </div>
      </div>
      <div role="group" aria-label="Aspect ratio" className="flex gap-2">
        {RATIOS.map((r) => (
          <button key={r.id} type="button" aria-pressed={ratio.id === r.id} onClick={() => setRatio(r)} className={`h-9 flex-1 cursor-pointer rounded-lg text-xs font-semibold transition-colors ${ratio.id === r.id ? "bg-white text-black" : "bg-black/35 text-white hover:bg-black/50"}`}>
            {r.id}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Adjust captions: edit an SRT, and the captions on the clip follow. */
const COLORS = ["#ffffff", "#ffe14a", "#6ee77a", "#ff6fb1"];
const POS = [["Top", "top-[8%]"], ["Middle", "top-1/2 -translate-y-1/2"], ["Bottom", "bottom-[10%]"]] as const;

function CaptionsDemo() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [inRef, inView] = useInView<HTMLDivElement>(0.2);
  const [cues, setCues] = useState<Cue[]>(SAMPLE_CUES);
  const [color, setColor] = useState(COLORS[1]);
  const [look, setLook] = useState<"bold" | "serif" | "mono">("bold");
  const [pos, setPos] = useState(2);
  const [open, setOpen] = useState(false);
  const id = useId();
  const { t } = useVideoTime(root, inView && !reduced);
  const cue = cues.find((c) => t >= c.start && t < c.end) ?? (reduced ? cues[0] : undefined);
  const family = look === "bold" ? "ui-sans-serif, system-ui, sans-serif" : look === "serif" ? "Georgia, serif" : "ui-monospace, Consolas, monospace";
  const set = (i: number, patch: Partial<Cue>) => setCues((l) => l.map((c, k) => (k === i ? { ...c, ...patch } : c)));
  const num = (v: string, fallback: number) => (Number.isFinite(parseFloat(v)) ? Math.max(0, Math.round(parseFloat(v) * 10) / 10) : fallback);
  const inp = "h-8 min-w-0 rounded-md border border-white/10 bg-white/[0.05] px-2 text-xs text-white outline-none focus:border-white/40";
  return (
    <div ref={inRef} className={`${frame} grid grid-cols-1 gap-3 min-[560px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]`}>
      <div ref={root} className="relative mx-auto aspect-[9/13] w-full max-w-[210px] overflow-hidden rounded-lg bg-black" style={{ containerType: "inline-size" }}>
        <ClipVideo {...cv("ap-portrait")} className="size-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {cue && (
          <div className={`pointer-events-none absolute inset-x-[6%] flex justify-center ${POS[pos][1]}`}>
            <CaptionText key={cue.id + cue.text} words={cue.text.split(" ")} active={-1} look="custom" size={7.5} custom={{ family, weight: look === "bold" ? 900 : 700, color, italic: false, underline: false, upper: look === "bold" }} />
          </div>
        )}
      </div>
      <div className={`${dark} flex min-w-0 flex-col gap-2 p-3`}>
        <p className="m-0 flex items-center justify-between text-[11px] leading-4 text-white/60">
          <span>Subtitles (SRT)</span>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={`${id}-srt`} className="cursor-pointer text-white/70 underline underline-offset-2 hover:text-white">
            {open ? "Hide SRT" : "Show SRT"}
          </button>
        </p>
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {cues.map((c, i) => (
            <li key={c.id} className="grid grid-cols-[3.2rem_3.2rem_minmax(0,1fr)] gap-1.5">
              <input aria-label={`Cue ${i + 1} start (seconds)`} className={inp} defaultValue={c.start} onBlur={(e) => { const v = num(e.target.value, c.start); set(i, { start: Math.min(v, c.end - 0.1) }); e.target.value = String(Math.min(v, c.end - 0.1)); }} inputMode="decimal" />
              <input aria-label={`Cue ${i + 1} end (seconds)`} className={inp} defaultValue={c.end} onBlur={(e) => { const v = num(e.target.value, c.end); set(i, { end: Math.max(v, c.start + 0.1) }); e.target.value = String(Math.max(v, c.start + 0.1)); }} inputMode="decimal" />
              <input aria-label={`Cue ${i + 1} text`} className={inp} value={c.text} onChange={(e) => set(i, { text: e.target.value })} />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-white/50">Color</span>
          {COLORS.map((c) => (
            <button key={c} type="button" aria-label={`Caption color ${c}`} aria-pressed={color === c} onClick={() => setColor(c)} className={`size-6 cursor-pointer rounded-full ring-offset-2 ring-offset-[#141416] transition-shadow ${color === c ? "ring-2 ring-white" : "ring-1 ring-white/20"}`} style={{ background: c }} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["bold", "serif", "mono"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={look === l} onClick={() => setLook(l)} className={`h-7 cursor-pointer rounded-md px-2.5 text-[11px] font-medium capitalize transition-colors ${look === l ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
              {l}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-white/15" />
          {POS.map(([label], i) => (
            <button key={label} type="button" aria-pressed={pos === i} onClick={() => setPos(i)} className={`h-7 cursor-pointer rounded-md px-2.5 text-[11px] font-medium transition-colors ${pos === i ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
              {label}
            </button>
          ))}
        </div>
        {open && (
          <pre id={`${id}-srt`} className="m-0 max-h-28 overflow-auto rounded-md bg-black/40 p-2 text-[10px] leading-4 text-white/70">
            {buildSrt(cues)}
          </pre>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => download("caption.srt", buildSrt(cues), "application/x-subrip")} className="h-8 cursor-pointer rounded-full bg-[#fafafa] px-4 text-xs font-semibold text-black hover:bg-white">
            Download caption.srt
          </button>
          <span className="text-[10px] leading-3 text-white/35">
            Times in seconds ({fmtSrt(cues[0].start)}). Edits change this page&apos;s preview and the file you download, not a real project.
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Block 2: the tab list on the left, the demo on the right ---------- */

const TABS = [
  { id: "trim", label: "Easily trim & extend video", note: "We added 30 seconds to the start and end of each clip for easy editing. Drag the handles to trim or extend.", view: <TrimDemo /> },
  { id: "reframe", label: "Manual reframe", note: "You can easily reframe the video & adjust the video aspect ratio. Pick a ratio, then drag the frame.", view: <ReframeDemo /> },
  { id: "captions", label: "Adjust captions", note: "Import SRT to customize captions with your style and color. Edit the cues and the captions follow.", view: <CaptionsDemo /> },
] as const;

export function EditTabs() {
  const [i, setI] = useState(0);
  const id = useId();
  const tab = TABS[i];
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setI(n);
    document.getElementById(`${id}-tab-${n}`)?.focus();
  };
  return (
    <section className="py-[30px]">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-10 rounded-[20px] bg-[#111113] px-6 py-12 min-[992px]:min-h-[638px] min-[992px]:flex-row min-[992px]:justify-between min-[992px]:gap-0 min-[992px]:px-0 min-[992px]:py-[60px]">
            <div className="flex w-full flex-col items-center min-[992px]:w-[689px] min-[992px]:flex-none">
              <div className="flex w-full max-w-[506px] flex-col gap-6">
                <h2 className="m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">Edit your clips freely in your advanced editing tool</h2>
                <div role="tablist" aria-label="What you can do after exporting" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col">
                  {TABS.map((t, k) => (
                    <button key={t.id} id={`${id}-tab-${k}`} role="tab" type="button" aria-selected={i === k} aria-controls={`${id}-panel`} tabIndex={i === k ? 0 : -1} onClick={() => setI(k)} className={`cursor-pointer border-b border-white/10 py-3 text-left text-lg leading-[21.6px] transition-colors duration-200 ${i === k ? "text-white" : "text-white/45 hover:text-white/75"}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} className="w-full max-w-[574px] min-w-0 min-[992px]:mr-[44px]">
              <PlaybackGate.Provider value={true}>
                <div key={tab.id} className="animate-fade-in motion-reduce:animate-none">
                  {tab.view}
                </div>
              </PlaybackGate.Provider>
              <p className="m-0 mt-5 text-center text-base leading-6 text-white/50 min-[768px]:text-lg">{tab.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
