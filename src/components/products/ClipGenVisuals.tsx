"use client";

import { useMemo, useRef, useState } from "react";
import { useLoop } from "@/components/landing/hooks";
import { HVideo } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon } from "@/components/studio/ui";
import { MOMENTS } from "@/data/home";
import { fmtTime, MAX_FILE_BYTES, VIDEO_EXT } from "@/lib/studio/media";
import { Chip, Note, Reveal } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const VIDEOS = ["scene-vlogger", "podcast", "ed-interview", "scene-speaker", "scene-presenter"];
const POS = ["50%", "30%", "40%", "50%", "50%"];
const REASONS = [
  "A surprising opening line that works without any context.",
  "A clear claim followed by the reason, easy to follow on its own.",
  "A short story with a beginning, a turn and an ending.",
  "A practical rule someone can use straight away.",
  "A closing thought that sums the idea up.",
];

/** Hero visual: a long recording is scanned, five moments light up on the timeline, and each becomes a vertical clip. */
export function Transformation() {
  const root = useRef<HTMLDivElement>(null);
  const auto = useLoop(root, 3200, MOMENTS.length);
  const [manual, setManual] = useState<number | null>(null);
  const active = manual ?? auto;
  const bars = useMemo(() => Array.from({ length: 96 }, (_, i) => Math.round(16 + Math.abs(Math.sin(i * 0.45) * 34 + Math.sin(i * 1.7) * 18))), []);
  return (
    <div ref={root} className={`${CARD} overflow-hidden p-3 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] md:p-5`}>
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="mx-auto w-full max-w-[860px]">
          <div className="mb-2.5 flex items-center justify-between gap-3 font-mono text-[11px] text-lp-muted"><span className="truncate">interview-full.mp4 / 42:18</span><span className="rounded-full bg-lp-ink/10 px-2.5 py-1 text-lp-text2">Sample footage</span></div>
          <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-lp-line">
            <HVideo name="scene-sofa-trio" className="absolute inset-0" />
            <span className="absolute bottom-3 left-3 rounded-md bg-black/65 px-2 py-1 font-mono text-[11px] text-lp-ink backdrop-blur-sm">16:9 source</span>
          </div>
          <div className="mt-3 rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
            <div className="relative h-16">
              <div aria-hidden="true" className="absolute inset-0 flex items-center gap-[2px]">{bars.map((h, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/20" style={{ height: `${h}%` }} />)}</div>
              {MOMENTS.map((m, i) => (
                <button key={m.title} type="button" aria-label={`Moment ${i + 1}: ${m.title}, score ${m.score}`} aria-pressed={active === i} onClick={() => setManual(i)} className="group absolute inset-y-0 w-6 -translate-x-1/2 cursor-pointer outline-none" style={{ left: `${m.at * 100}%` }}>
                  <span className={`absolute inset-y-0 left-1/2 w-[7%] min-w-[14px] -translate-x-1/2 rounded-md ring-1 transition-[background-color,box-shadow] duration-300 ${active === i ? "bg-lp-blue/30 ring-lp-blue" : "bg-lp-ink/10 ring-lp-ink/25 group-hover:bg-lp-ink/20 group-focus-visible:ring-lp-blue2"}`} />
                  <span className={`absolute -top-1 left-1/2 -translate-x-1/2 font-mono text-[10px] leading-none transition-colors ${active === i ? "text-lp-sky" : "text-lp-muted"}`}>{m.score}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10.5px] text-lp-muted"><span>0:00</span><span>{fmtTime(42 * 60 + 18)}</span></div>
          </div>
        </div>
        <div aria-hidden="true" className="flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase"><span className="h-px w-10 bg-lp-line" />42 minutes in, 5 clips out<span className="h-px w-10 bg-lp-line" /></div>
        <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0 min-[640px]:grid-cols-5 md:gap-3">
          {MOMENTS.map((m, i) => (
            <li key={m.title}>
              <button type="button" onClick={() => setManual(i)} aria-pressed={active === i} className={`group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl bg-black text-left outline-none ring-1 transition-[box-shadow,transform] duration-500 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${active === i ? "scale-[1.03] ring-2 ring-lp-blue shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]" : "ring-lp-line hover:ring-lp-ink/30"}`}>
                <HVideo name={VIDEOS[i]} pos={POS[i]} active={active === i} className="absolute inset-0" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                <span className="absolute top-2 left-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[11px] text-lp-sky">{m.score}</span>
                <span className="absolute inset-x-2 bottom-2 text-[11px] leading-tight font-semibold text-white">{m.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Highlight detection: pick a moment, see how it scores. All numbers are sample data. */
export function Detection() {
  const [i, setI] = useState(2);
  const m = MOMENTS[i];
  const meters = [["Hook strength", m.score + 2], ["Pacing", m.score - 6], ["Story arc", m.score - 11 + (i % 2) * 9], ["Stands on its own", m.score - 3]].map(([k, v]) => [k, Math.min(99, Math.max(40, v as number))] as const);
  return (
    <div className="grid gap-4 min-[1024px]:grid-cols-[1fr_1.1fr]">
      <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
        {MOMENTS.map((x, k) => (
          <li key={x.title}>
            <button type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`flex w-full cursor-pointer items-center gap-4 rounded-xl p-4 text-left outline-none ring-1 transition-[background-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${i === k ? "bg-lp-card2 ring-lp-ink/30" : "bg-lp-card ring-lp-line hover:bg-lp-card2/60"}`}>
              <span className={`grid size-11 flex-none place-items-center rounded-lg font-mono text-[15px] font-semibold ${i === k ? "bg-lp-blue text-lp-bg" : "bg-lp-ink/10 text-lp-text2"}`}>{x.score}</span>
              <span className="min-w-0"><span className="block truncate text-[15px] font-medium">{x.title}</span><span className="block font-mono text-[11px] text-lp-muted">{x.tag} / at {fmtTime(Math.round(x.at * 2538))}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div className={`${CARD} p-5 md:p-7`}>
        <div className="flex items-start justify-between gap-4">
          <div><p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">{m.tag} moment</p><h3 className="m-0 mt-2 text-[22px] leading-tight font-semibold tracking-tight">{m.title}</h3></div>
          <span className="rounded-lg bg-lp-blue px-3 py-1.5 font-mono text-[15px] font-semibold text-lp-bg">{m.score}</span>
        </div>
        <p className="m-0 mt-4 text-[15px] leading-relaxed text-lp-text2">{REASONS[i]}</p>
        <div className="mt-6 flex flex-col gap-4">
          {meters.map(([k, v]) => (
            <div key={k}>
              <div className="mb-1.5 flex justify-between text-[13px]"><span className="text-lp-text2">{k}</span><span className="font-mono text-lp-muted">{v}</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${v}%` }} /></div>
            </div>
          ))}
        </div>
        <Note className="mt-6">Sample scores. In this demo the analysis is simulated, so nothing is read from your video.</Note>
      </div>
    </div>
  );
}

/** Four clips from the Studio's sample project. Hover (or focus) a card to play it, click the circle to select. */
export function ClipCards() {
  const clips = useSampleClips();
  const [play, setPlay] = useState<string | null>(null);
  const [sel, setSel] = useState<string[]>([]);
  return (
    <div className="grid grid-cols-2 gap-3 min-[900px]:grid-cols-4 md:gap-4">
      {clips.slice(0, 4).map((c, k) => {
        const on = sel.includes(c.id);
        return (
          <Reveal key={c.id} delay={k * 70}>
            <article onMouseEnter={() => setPlay(c.id)} onMouseLeave={() => setPlay(null)} className={`${CARD} overflow-hidden transition-shadow duration-300 ${on ? "!ring-2 !ring-lp-blue" : ""}`}>
              <div className="relative">
                <ClipPlayer clip={c} controls={false} autoPlay active={play === c.id} rounded="rounded-none" className="!aspect-[3/4]" />
                <button type="button" role="checkbox" aria-checked={on} aria-label={`Select ${c.title}`} onClick={() => setSel((s) => (on ? s.filter((x) => x !== c.id) : [...s, c.id]))} className={`absolute top-2.5 left-2.5 grid size-9 cursor-pointer place-items-center rounded-full outline-none ring-1 backdrop-blur-sm transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "bg-lp-blue text-lp-bg ring-lp-blue" : "bg-black/55 text-white ring-white/40"}`}>{on && <Icon name="check" className="size-4" />}</button>
                <span className="absolute top-2.5 right-2.5 rounded-full bg-black/65 px-2 py-1 font-mono text-[11px] text-lp-sky">{c.score}</span>
                <span className="absolute right-2.5 bottom-2.5 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[11px] text-white">{fmtTime(c.end - c.start)}</span>
              </div>
              <div className="p-4"><h3 className="m-0 line-clamp-2 text-[14px] leading-snug font-semibold">{c.title}</h3><p className="m-0 mt-1 font-mono text-[11px] text-lp-muted">{c.category} / {c.aspect}</p></div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Upload formats and limits taken from the Studio's own validation. */
export function Formats() {
  const gb = Math.round(MAX_FILE_BYTES / 1024 ** 3);
  const facts = [["Upload limit", `${gb} GB`, "per video"], ["Preview", "In browser", "no upload needed in the demo"], ["Outputs", "4 shapes", "9:16, 1:1, 4:5 and 16:9"], ["Best with", "Talk-led", "podcasts, interviews, webinars"]];
  return (
    <div className="grid gap-4 min-[1024px]:grid-cols-[1fr_1.2fr]">
      <div className={`${CARD} p-6 md:p-8`}>
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Accepted files</p>
        <div className="mt-4 flex flex-wrap gap-2">{VIDEO_EXT.map((e) => <Chip key={e}>{e}</Chip>)}</div>
        <p className="m-0 mt-5 text-[14.5px] leading-relaxed text-lp-muted">The Studio checks the file type and size before anything runs, and tells you plainly if a file is not a video.</p>
      </div>
      <dl className="m-0 grid grid-cols-2 gap-3">
        {facts.map(([k, v, s]) => (
          <div key={k} className={`${CARD} p-5`}><dt className="font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">{k}</dt><dd className="m-0 mt-2 text-[24px] font-semibold tracking-tight">{v}</dd><dd className="m-0 mt-1 text-[13px] leading-snug text-lp-muted">{s}</dd></div>
        ))}
      </dl>
    </div>
  );
}
