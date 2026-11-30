"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useMemo, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { Scaled } from "@/components/team-workspace/Tw";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { AudSection, Eyebrow, cleanIcon, ea, eaPoster } from "./Aud";

type Kind = "word" | "filler" | "pause" | "bad";
type Tok = { id: number; t: string; k: Kind };

const SCRIPT =
  "I have the words on there [f:you know] like the attention word with the block behind it [p:0.48s] [f:um] if I were to make that [p:0.6s] then I would have had to go into Premiere [f:um] whatever the editing software [p:0.54s] then I would have to [f:you know] tell it to remove the [p:0.4s] background [b:so I mean what I wanted to say is] export it once [p:0.4s] [f:like] [f:um] and done";

const TOKENS: Tok[] = SCRIPT.split(" ").reduce<{ list: Tok[]; open: string }>(
  (acc, w) => {
    // markers can hold spaces ("you know"), so glue words until the bracket closes
    const word = acc.open ? `${acc.open} ${w}` : w;
    if (word.startsWith("[") && !word.endsWith("]")) return { ...acc, open: word };
    const m = /^\[(f|p|b):(.*)\]$/.exec(word);
    const tok: Tok = m ? { id: acc.list.length, t: m[2], k: m[1] === "f" ? "filler" : m[1] === "p" ? "pause" : "bad" } : { id: acc.list.length, t: word, k: "word" };
    return { list: [...acc.list, tok], open: "" };
  },
  { list: [], open: "" },
).list;

const FLAGGED = TOKENS.filter((t) => t.k !== "word");
const counts = { pauses: FLAGGED.filter((t) => t.k === "pause").length, fillers: FLAGGED.filter((t) => t.k === "filler").length, bad: FLAGGED.filter((t) => t.k === "bad").length };

const TOOLS = ["AI enhance", "Captions", "Media", "Brand template", "B-Roll"];

function Editor() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [found, setFound] = useState(reduced ? FLAGGED.length : 0);
  const [manual, setManual] = useState(false);
  const [removed, setRemoved] = useState<Set<number>>(new Set());
  const running = (inView || manual) && found < FLAGGED.length;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setFound((n) => n + 1), reduced ? 0 : 420);
    return () => window.clearTimeout(t);
  }, [running, found, reduced]);

  const detected = useMemo(() => new Set(FLAGGED.slice(0, found).map((t) => t.id)), [found]);
  const toggle = (id: number) => detected.has(id) && setRemoved((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const run = () => { setRemoved(new Set()); setFound(0); setManual(true); };
  const allRemoved = detected.size > 0 && FLAGGED.every((t) => !detected.has(t.id) || removed.has(t.id));

  const cls = (t: Tok) => {
    const hot = detected.has(t.id);
    const gone = removed.has(t.id);
    const base = "cursor-pointer rounded px-[3px] py-px transition-colors duration-300 ";
    if (t.k === "word") return "text-white/80";
    if (!hot) return t.k === "pause" ? `${base} bg-white/10 text-[10px] text-white/50` : `${base} text-[#9be84a]`;
    if (gone) return `${base} text-white/30 line-through ${t.k === "pause" ? "bg-white/5 text-[10px]" : ""}`;
    if (t.k === "pause") return `${base} bg-[#ff9a3d] text-[10px] font-semibold text-black`;
    if (t.k === "bad") return `${base} bg-[#ff4d4d]/25 text-[#ff8a8a] underline decoration-[#ff4d4d] underline-offset-2`;
    return `${base} bg-[#ff4d4d]/25 text-[#ff8a8a]`;
  };

  return (
    <div ref={ref} className="size-full overflow-hidden rounded-[24px] border-[3px] border-[#2a2a2e] bg-[#0b0b0d] text-[12px] text-white/80 shadow-[0_30px_90px_rgb(0_0_0/0.6)]">
      <div className="flex h-[50px] items-center gap-4 border-b border-white/[0.07] px-5">
        <span className="text-white/50">‹</span>
        <span className="font-medium text-white">Video editing: slash hours off your workflow</span>
        <span className="ml-auto flex items-center gap-3">
          <span className="rounded-md bg-white/10 px-3 py-1.5">Save changes</span>
          <span className="rounded-md bg-white px-3 py-1.5 font-semibold text-black">Export</span>
          <span className="text-[#ffc83d]">⚡ 117</span>
          <span className="grid size-6 place-items-center rounded-full bg-[#6a2cff] text-[11px] font-bold text-white">A</span>
        </span>
      </div>
      <div className="flex h-[272px]">
        <div className="flex w-[420px] flex-none flex-col border-r border-white/[0.07] p-4">
          <div className="mb-2 flex items-center gap-3">
            <button type="button" onClick={run} disabled={running} className="flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-3 text-[12px] font-medium text-white transition-colors hover:bg-white/20 disabled:cursor-wait">
              <span aria-hidden="true" className={running ? "animate-spin motion-reduce:animate-none" : ""}>✦</span>
              {running ? `Finding… ${found}/${FLAGGED.length}` : "Speech cleanup"}
            </button>
            <span className="ml-auto text-[11px] text-white/40" role="status">{detected.size ? `${counts.pauses} pauses · ${counts.fillers} filler words · ${counts.bad} bad take` : "Ready"}</span>
          </div>
          <p className="m-0 mb-2 w-fit rounded-md bg-white/[0.07] px-2.5 py-0.5 text-[11px] text-white/60">+ Extend a clip</p>
          <p className="m-0 flex-1 overflow-hidden text-[13px] leading-[26px]">
            {TOKENS.map((t) =>
              t.k === "word" ? (
                <span key={t.id} className={cls(t)}>{t.t}{" "}</span>
              ) : (
                <span key={t.id}>
                  <button type="button" disabled={!detected.has(t.id)} aria-pressed={removed.has(t.id)} aria-label={`${t.k === "pause" ? "Pause" : t.k === "bad" ? "Bad take" : "Filler word"} ${t.t}: ${removed.has(t.id) ? "restore" : "remove"}`} onClick={() => toggle(t.id)} className={cls(t)}>
                    {t.t}
                  </button>{" "}
                </span>
              ),
            )}
          </p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
          <div className="flex items-center gap-4 text-[11px] text-white/50"><span>▯ 16:9</span><span>Layout: Fill</span><span>Tracker: OFF</span></div>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-black">
            <ClipVideo {...ea("ed-interview")} className="size-full" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <button type="button" onClick={() => setRemoved(allRemoved ? new Set() : new Set(FLAGGED.filter((t) => detected.has(t.id)).map((t) => t.id)))} disabled={!detected.size} className="h-8 cursor-pointer rounded-lg bg-white px-3 text-[12px] font-medium text-black hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-40">
              {allRemoved ? "Restore all" : `Remove all (${detected.size})`}
            </button>
            <span className="text-[11px] text-white/40">{removed.size} removed</span>
          </div>
        </div>
        <ul className="m-0 flex w-[62px] flex-none list-none flex-col items-center gap-3 border-l border-white/[0.07] p-0 pt-3 text-[9px] text-white/50">
          {TOOLS.map((t) => <li key={t} className="flex flex-col items-center gap-1"><span className="size-4 rounded bg-white/15" />{t}</li>)}
        </ul>
      </div>
      <div className="border-t border-white/[0.07] px-4 pt-2">
        <div className="mb-1 flex items-center gap-3 text-[10px] text-white/50"><span>Hide timeline</span><span className="mx-auto text-white/80">▶ 00:35:22 / 01:32:09</span></div>
        <div className="relative h-[44px] overflow-hidden rounded-md">
          <div className="flex size-full" aria-hidden="true">
            {["ed-interview", "podcast", "ap-talk", "ed-interview", "podcast", "ap-talk", "ed-interview", "podcast"].map((n, i) => <img key={i} src={eaPoster(n)} alt="" className="h-full w-[12.5%] flex-none object-cover" />)}
          </div>
          {TOKENS.map((t, i) => (t.k !== "word" && detected.has(t.id) ? <span key={t.id} aria-hidden="true" className={`absolute top-0 bottom-0 transition-colors duration-300 ${removed.has(t.id) ? "bg-black/90" : t.k === "pause" ? "bg-[#ff9a3d]/80" : "bg-[#ff4d4d]/80"}`} style={{ left: `${(i / TOKENS.length) * 100}%`, width: removed.has(t.id) ? "0.9%" : t.k === "pause" ? "1.4%" : "1%" }} /> : null))}
        </div>
        <div className="mt-1 flex h-4 items-end gap-[2px]" aria-hidden="true">{Array.from({ length: 96 }, (_, i) => <span key={i} className="w-[5px] flex-none rounded-sm bg-white/25" style={{ height: `${Math.round(25 + 70 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.5)))}%` }} />)}</div>
      </div>
    </div>
  );
}

/** The reference's cleanup editor, rebuilt: flagged fillers, pauses and a bad take appear one by one; click any flag to remove or restore it, or remove all. Simulated: no audio or video is edited. */
export function AudioCleanup() {
  return (
    <AudSection id="ea-cleanup" className="min-[768px]:pb-[160px]" eyebrow={<Eyebrow icon={cleanIcon}>Speech cleanup</Eyebrow>} title="Clean audio, tight delivery and professionally mixed" text="Speech cleanup finds every flub, pause, sigh, and bad take automatically. Each one gets flagged inline, so you can just approve cuts instead of scrubbing a two hour recording manually.">
      <div className="mx-auto w-full max-w-[800px]">
        <Scaled w={800} h={420} label="A video editor showing flagged filler words, pauses and a bad take in the transcript, with a timeline">
          <Editor />
        </Scaled>
        <p className="m-0 mt-5 text-center text-xs leading-4 text-white/40">Click a flagged word or pause to remove or restore it. Simulated: nothing is cut from the clip.</p>
      </div>
    </AudSection>
  );
}
