"use client";

import { useEffect, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SlideProps } from "./slides";

const PROMPT = "Edit this video, add captions, b-roll and music";

/** Types the prompt out once. It is mounted fresh each time the slide becomes active, so it restarts. */
function Typed() {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduced || n >= PROMPT.length) return;
    const t = window.setTimeout(() => setN(n + 1), n === 0 ? 700 : 42);
    return () => window.clearTimeout(t);
  }, [n, reduced]);
  const text = reduced ? PROMPT : PROMPT.slice(0, n);
  return (
    <p className="m-0 min-h-[34px] text-[26px] leading-[34px] font-medium text-white">
      {text}
      <span aria-hidden="true" className="animate-ca-caret ml-0.5 inline-block h-6 w-px translate-y-1 bg-white" />
    </p>
  );
}

/**
 * The "Auto-edit" slide: a real looping clip fills the 1000x600 canvas, with a
 * caption on the footage and a prompt box that types itself while the slide is
 * active. A demonstration: nothing is sent or edited.
 */
export function AutoEditSlide({ active }: SlideProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <div className="absolute inset-0">
        <ClipVideo name="auto-edit" srcUrl="/homepage/videos/auto-edit.mp4" posterUrl="/homepage/posters/auto-edit.jpg" className="size-full" active={active} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
      <span className="absolute bottom-[210px] left-1/2 -translate-x-1/2 rounded-xl bg-white px-5 py-2 text-[34px] leading-[1.1] font-black tracking-tight text-black">
        Think about it
      </span>
      <div className="absolute bottom-6 left-1/2 flex h-[150px] w-[560px] -translate-x-1/2 flex-col justify-between rounded-3xl bg-white/20 p-5 backdrop-blur-xl">
        {active ? <Typed key="on" /> : <p className="m-0 min-h-[34px] text-[26px] leading-[34px] font-medium text-white/60">Describe the edit you want</p>}
        <div className="flex items-center justify-between">
          <span className="text-[15px] text-white/70">Demo prompt: nothing is sent</span>
          <span className="grid size-10 place-items-center rounded-full bg-white/80 text-black">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5m0 0-6 6m6-6 6 6" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
