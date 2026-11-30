"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Reveal } from "@/components/ui/Reveal";
import { ClipVideo } from "./ClipVideo";
import { ReframeDemo } from "./ReframeDemo";

const frame = "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#18181b]";

/** A: a search pill types a description while a green frame locks onto the clip. */
function FindMoment() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const phrase = "the person laughing";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setTimeout(() => setN((c) => (c >= phrase.length ? 0 : c + 1)), n >= phrase.length ? 2600 : 90);
    return () => window.clearTimeout(t);
  }, [inView, reduced, n]);

  const shown = reduced ? phrase : phrase.slice(0, n);
  return (
    <div ref={ref} className={frame}>
      <ClipVideo name="laughing" className="size-full" />
      <div className="absolute inset-x-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-2 text-sm leading-[17px] text-white backdrop-blur-md">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="flex-none text-white/70">
          <circle cx="7" cy="7" r="4.500" />
          <path d="m10.500 10.500 3 3" />
        </svg>
        <span className="truncate">{shown}</span>
        <span aria-hidden="true" className="animate-ca-caret h-3.5 w-px bg-white" />
      </div>
      <div aria-hidden="true" className={`absolute inset-3 top-14 rounded-lg border-2 border-[#3dd68c] transition-opacity duration-500 ${n >= phrase.length || reduced ? "opacity-100" : "opacity-0"}`}>
        <span className="absolute -top-2.5 left-3 rounded bg-[#3dd68c] px-1.5 py-0.5 text-[11px] leading-none font-semibold text-black">MATCH</span>
      </div>
    </div>
  );
}

/** B: a teaser bar where three highlighted segments take turns lighting up. */
function Teaser() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const [k, setK] = useState(0);
  const picks = [1, 4, 6];

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setK((c) => (c + 1) % picks.length), 1600);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- picks is a constant
  }, [inView, reduced]);

  return (
    <div ref={ref} className={frame}>
      <ClipVideo name="concert" className="size-full" />
      <div className="absolute inset-x-3 bottom-3 rounded-lg bg-black/60 p-2.5 backdrop-blur-md">
        <div className="mb-1.5 flex items-center justify-between text-xs leading-4 font-medium text-white">
          <span>Teaser</span>
          <span className="text-[#3dd68c]">3 scenes</span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 8 }, (_, s) => {
            const picked = picks.includes(s);
            const live = picks[k] === s;
            return (
              <span
                key={s}
                className={`h-2.5 flex-1 rounded-sm transition-[background-color,transform] duration-300 ${
                  live ? "scale-y-125 bg-[#3dd68c]" : picked ? "bg-[#3dd68c]/55" : "bg-white/25"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** C: a clip with almost no speech, with the cues used to find moments in it. */
function NonTalking() {
  return (
    <div className={frame}>
      <ClipVideo name="surf" className="size-full" />
      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-lg bg-black/60 p-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs leading-4 font-medium text-white/70">
          <span>Dialogue</span>
          <span className="h-px flex-1 bg-white/25" />
          <span>none</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Visual", "Audio", "Sentiment"].map((c, i) => (
            <span
              key={c}
              className="animate-ca-float rounded bg-[#27272a] px-2 py-1 text-xs leading-4 font-medium text-[#3dd68c] motion-reduce:animate-none"
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** D: three scenes from different parts of a video, stitched into one reel. */
function HighlightReel() {
  const names = ["soccer", "hike", "aerial"];
  return (
    <div className={`${frame} p-3`}>
      <div className="flex size-full flex-col gap-2">
        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          {names.map((n, i) => (
            <div key={n} className="flex min-w-0 flex-1 items-center">
              <ClipVideo name={n} className="size-full rounded-lg" />
              {i < names.length - 1 && <span aria-hidden="true" className="-mr-3 -ml-3 z-10 grid size-5 flex-none place-items-center rounded-full bg-white text-xs leading-none font-bold text-black">+</span>}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs leading-4 font-medium text-white/70">
          <span className="text-[#3dd68c]">Highlight reel</span>
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-full origin-left animate-fill rounded-full bg-[#3dd68c] motion-reduce:animate-none" />
          </span>
        </div>
      </div>
    </div>
  );
}

/** E: a long landscape recording on the left, short vertical clips cut from it on the right. */
function LongToShort() {
  return (
    <div className={`${frame} flex items-center gap-3 p-3`}>
      <div className="flex min-w-0 flex-[1.55] flex-col gap-1.5">
        <ClipVideo name="interview" className="aspect-video w-full rounded-lg" />
        <div className="relative h-2 rounded-full bg-white/15">
          {[12, 41, 70].map((p) => (
            <span key={p} className="absolute inset-y-0 w-[14%] rounded-full bg-[#3dd68c]" style={{ left: `${p}%` }} />
          ))}
        </div>
        <p className="m-0 text-xs leading-4 text-white/60">Long video</p>
      </div>
      <span aria-hidden="true" className="flex-none text-white/50">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h10m-4-4 4 4-4 4" />
        </svg>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex gap-1.5">
          {["20%", "50%", "80%"].map((pos) => (
            <ClipVideo key={pos} name="interview" videoClassName={pos === "20%" ? "object-[20%_50%]" : pos === "50%" ? "object-[50%_50%]" : "object-[80%_50%]"} className="aspect-[9/16] min-w-0 flex-1 rounded-md" />
          ))}
        </div>
        <p className="m-0 text-xs leading-4 text-white/60">Short clips</p>
      </div>
    </div>
  );
}

function F() {
  return (
    <div className={`${frame} p-3`}>
      <ReframeDemo name="street-eating" center={50} compact />
    </div>
  );
}

const items: { title: string; text: string; preview: ReactNode }[] = [
  { title: "Find a specific moment", text: "Use prompts to find a scene, action, character, event, emotional moment, social-worthy topic, and more.", preview: <FindMoment /> },
  { title: "Create a teaser", text: "Create an engaging teaser to direct more traffic to your original video.", preview: <Teaser /> },
  { title: "Clip non-talking videos", text: "Our visual, audio, and sentiment analysis makes it possible to clip videos with little to no dialogue.", preview: <NonTalking /> },
  { title: "Compile a highlight reel", text: "Stitch together scenes from different parts of the video to highlight a specific theme.", preview: <HighlightReel /> },
  { title: "Turn long videos into short & mid-form clips", text: "Create short-form or medium-length clips from long recordings.", preview: <LongToShort /> },
  { title: "Reframe videos to other formats", text: "Turn your videos into 9:16, 1:1, or cinematic 16:9 with AI Reframe.", preview: <F /> },
];

/**
 * The six things ClipAnything is for, in the reference's three-by-two grid of
 * a 20px title and 16px grey text. Each card gets its own looping real-footage
 * preview that shows the idea.
 */
export function FeatureGrid() {
  return (
    <section id="features" aria-label="What ClipAnything can do" className="py-8 min-[992px]:py-12">
      <ul className="mx-auto my-0 grid w-full max-w-[1377px] list-none grid-cols-1 gap-x-8 gap-y-14 px-6 py-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.title}>
            <Reveal delay={(i % 3) * 90} className="flex flex-col gap-5">
              {it.preview}
              <div className="flex flex-col gap-2 px-1">
                <h3 className="m-0 text-xl leading-[1.3] font-semibold text-[#fafafa] min-[768px]:text-2xl">{it.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-white/50">{it.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
