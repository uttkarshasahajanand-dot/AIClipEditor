"use client";

import { useMemo, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Segmented } from "@/components/studio/ui";
import { fmtTime } from "@/lib/studio/media";
import type { Clip } from "@/lib/studio/types";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

/** Raw landscape fit on one side, the edited vertical clip on the other. Drag the divider. */
export function BeforeAfter() {
  const clips = useSampleClips();
  const base = clips[5];
  const [at, setAt] = useState(50);
  const before: Clip = { ...base, aspect: "9:16", layout: "fit", focusX: 0.5, captionsOn: false };
  const after: Clip = { ...base, aspect: "9:16", layout: "fill", focusX: 0.4, captionsOn: true, style: { ...base.style, mode: "karaoke", highlight: "#D6C3A0" } };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,340px)_1fr] md:gap-14">
      <div className="mx-auto w-full max-w-[340px]">
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-lp-line">
          <div className="grid">
            <div className="[grid-area:1/1]"><ClipPlayer clip={after} autoPlay controls={false} rounded="rounded-none" /></div>
            <div className="[grid-area:1/1]" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}><ClipPlayer clip={before} autoPlay controls={false} rounded="rounded-none" /></div>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-lp-ink shadow-[0_0_0_1px_rgb(0_0_0/0.4)]" style={{ left: `${at}%` }}><span className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lp-ink font-mono text-[11px] text-lp-bg">&lt;&gt;</span></span>
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10.5px] text-white">Before</span>
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-lp-blue px-2.5 py-1 font-mono text-[10.5px] text-lp-bg">After</span>
        </div>
        <label htmlFor="ba-x" className="sr-only">Compare before and after</label>
        <input id="ba-x" type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
      </div>
      <div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {[["Before", "The raw landscape frame is letterboxed inside a vertical post. The speaker is small, there are bars above and below, and nothing is captioned."], ["After", "Fill the frame, move it to the speaker and turn on karaoke captions. The same clip now reads at phone size."]].map(([k, v]) => (
            <li key={k} className={`${CARD} p-5 md:p-6`}><p className={`m-0 font-mono text-[11px] tracking-[0.14em] uppercase ${k === "After" ? "text-lp-sky" : "text-lp-muted"}`}>{k}</p><p className="m-0 mt-2 text-[15px] leading-relaxed text-lp-text2">{v}</p></li>
          ))}
        </ul>
        <Note className="mt-5">Both sides are the same sample clip. The edit is drawn live in your browser.</Note>
      </div>
    </div>
  );
}

/** Edit by reading: click a line to set where the clip starts, click another to set where it ends. */
export function TranscriptTrim() {
  const clips = useSampleClips();
  const base = clips[1];
  const lines = useMemo(() => base.lines.slice(0, 8), [base.lines]);
  const [pick, setPick] = useState<[number, number]>([0, lines.length - 1]);
  const [armed, setArmed] = useState(false);
  const [a, b] = pick;
  const click = (i: number) => {
    if (!armed) { setPick([i, i]); setArmed(true); } else { setPick([Math.min(pick[0], i), Math.max(pick[0], i)]); setArmed(false); }
  };
  const clip: Clip = { ...base, start: lines[a].s, end: lines[b].e, aspect: "9:16" };
  return (
    <Window title="Studio / Editor / Transcript" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 min-[800px]:grid-cols-[200px_1fr] md:p-6">
        <div className="mx-auto w-full max-w-[200px]"><ClipPlayer key={`${a}-${b}`} clip={clip} autoPlay controls={false} /></div>
        <div>
          <p className="m-0 mb-3 flex flex-wrap justify-between gap-2 text-[13px] text-lp-muted"><span>{armed ? "Now click the last line to keep" : "Click the first line to keep"}</span><span className="font-mono">{fmtTime(clip.end - clip.start)} kept</span></p>
          <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
            {lines.map((l, i) => {
              const kept = i >= a && i <= b;
              return (
                <li key={i}>
                  <button type="button" onClick={() => click(i)} aria-pressed={kept} className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${kept ? "bg-lp-card2 text-lp-ink" : "text-lp-muted line-through decoration-lp-ink/20 hover:bg-lp-ink/[0.05]"}`}>
                    <span className="w-11 flex-none font-mono text-[11px] text-lp-muted no-underline">{fmtTime(l.s, true)}</span><span className="min-w-0 flex-1 truncate">{l.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <Note className="mt-4">Demo lines, not a transcript of your video.</Note>
        </div>
      </div>
    </Window>
  );
}

const ZONES: Record<string, { label: string; rail: boolean; top: string; bottom: string }> = {
  reels: { label: "Reels", rail: true, top: "12%", bottom: "24%" },
  tiktok: { label: "TikTok", rail: true, top: "10%", bottom: "28%" },
  shorts: { label: "Shorts", rail: true, top: "10%", bottom: "20%" },
};

/** Illustrative guides for where a platform's own interface covers a vertical clip. */
export function SafeZones() {
  const clips = useSampleClips();
  const base = clips[3];
  const [k, setK] = useState("reels");
  const [on, setOn] = useState(true);
  const z = ZONES[k];
  const clip: Clip = { ...base, aspect: "9:16", layout: "fill", captionsOn: true };
  return (
    <div className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_minmax(0,300px)] md:gap-14">
      <div className={`${CARD} p-6 md:p-8`}>
        <h3 className="m-0 text-[22px] font-semibold tracking-tight">Keep captions clear of the interface</h3>
        <p className="m-0 mt-3 text-[15px] leading-relaxed text-lp-muted">Every app lays buttons, titles and usernames over your clip. Switch the guides on to see the space they take, then keep faces and captions out of it.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Segmented label="Platform" value={k} onChange={setK} options={Object.entries(ZONES).map(([value, v]) => ({ value, label: v.label }))} />
          <button type="button" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)} className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[13.5px] text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2"><span className={`h-4 w-7 rounded-full p-0.5 transition-colors ${on ? "bg-lp-blue2" : "bg-lp-ink/20"}`}><span className={`block size-3 rounded-full bg-lp-bg transition-transform motion-reduce:transition-none ${on ? "translate-x-3" : ""}`} /></span>Show guides</button>
        </div>
        <Note className="mt-5">Illustrative guides, not exact measurements. Each app changes its layout from time to time.</Note>
      </div>
      <div className="relative mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl ring-1 ring-lp-line">
        <ClipPlayer clip={clip} autoPlay controls={false} rounded="rounded-none" />
        {on && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span className="absolute inset-x-0 top-0 bg-lp-sky/25 ring-1 ring-lp-sky/60" style={{ height: z.top }} />
            <span className="absolute inset-x-0 bottom-0 bg-lp-sky/25 ring-1 ring-lp-sky/60" style={{ height: z.bottom }} />
            {z.rail && <span className="absolute right-0 bottom-[24%] w-[16%] bg-lp-sky/25 ring-1 ring-lp-sky/60" style={{ height: "38%" }} />}
            <span className="absolute inset-x-[6%] border border-dashed border-lp-ink/60" style={{ top: z.top, bottom: z.bottom }} />
          </div>
        )}
      </div>
    </div>
  );
}
