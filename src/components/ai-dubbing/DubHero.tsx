"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Dv, DubInput } from "./Dv";

/** Each hero language has its own clip and its own sample subtitles (written for this demo). */
const HERO: { lang: string; clip: string; lines: string[] }[] = [
  { lang: "English", clip: "podcast", lines: ["It could be somebody", "Who really cares about this", "That is what makes it work"] },
  { lang: "German", clip: "ed-pod", lines: ["Es könnte jemand sein", "Dem das wirklich wichtig ist", "Genau das macht es aus"] },
  { lang: "Japanese", clip: "wall-pod2", lines: ["誰かかもしれない", "本当に気にかけている人", "それがうまくいく理由です"] },
  { lang: "Spanish", clip: "talk-show", lines: ["Podría ser alguien", "A quien de verdad le importa", "Eso es lo que lo hace funcionar"] },
  { lang: "Turkish", clip: "ed-interview", lines: ["Biri olabilir", "Gerçekten önemseyen biri", "İşi çalıştıran da bu"] },
];

/**
 * Hero, measured on the reference at 1440px: eyebrow, a 64px/600 headline 800
 * wide (-3.4px tracking), a 20px line 632 wide, the input pill, then an 800x458
 * panel (white at 4%, radius 20) around a 16:9 stage. The stage holds one clip
 * per language with a round sound button (top right), a round pause button and
 * the language pills (bottom). The reference clips carry dubbed audio; these
 * stock clips are silent, so there is no sound button, and the subtitles and
 * language switch are a scripted front-end demonstration.
 */
export function DubHero() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [line, setLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = HERO[idx];

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setInterval(() => setLine((l) => l + 1), 2400);
    return () => window.clearInterval(t);
  }, [paused, reduced]);

  const pick = (i: number) => {
    setIdx(i);
    setLine(0);
  };

  return (
    <header id="dub-hero" className="scroll-mt-24 pt-12 pb-10 min-[768px]:pt-[100px] min-[768px]:pb-20">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-6 min-[768px]:gap-12">
        <div className="flex w-full max-w-[800px] flex-col items-center gap-4 text-center">
          <p className="animate-fade-up m-0 text-base leading-6 font-semibold tracking-[0.04em] text-white/50 uppercase motion-reduce:animate-none">AI video dubbing</p>
          <h1 className="animate-fade-up m-0 text-[clamp(34px,8.6vw,64px)] leading-[1.08] font-semibold tracking-[-0.053em] text-[#fafafa] motion-reduce:animate-none" style={{ animationDelay: "80ms" }}>
            The easiest way to dub your video in your own voice
          </h1>
          <p className="animate-fade-up m-0 max-w-[632px] text-base leading-6 text-white/50 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-[30px]" style={{ animationDelay: "160ms" }}>
            Translate any video into 25 languages using a clone of your voice. No re-recording, no dubbing studio, no generic AI voiceover.
          </p>
        </div>

        <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "240ms" }}>
          <DubInput />
        </div>

        <div className="animate-fade-up w-full max-w-[800px] motion-reduce:animate-none" style={{ animationDelay: "320ms" }}>
          <div className="rounded-[20px] bg-white/[0.04] p-2.5 ring-1 ring-white/[0.06] min-[768px]:p-[9.5px]">
            <div className="relative aspect-video overflow-hidden rounded-[14px] bg-black min-[768px]:rounded-[16px]">
              <div key={cur.clip} className="animate-fade-in absolute inset-0 motion-reduce:animate-none">
                <Dv n={cur.clip} className="size-full" active={!paused} />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] leading-none font-semibold text-white/80 backdrop-blur-md">Demo footage · silent</span>
              <p aria-live="off" className="absolute inset-x-4 bottom-[64px] m-0 text-center text-[clamp(15px,3.2vw,26px)] leading-tight font-black tracking-tight text-white uppercase [text-shadow:0_2px_8px_rgb(0_0_0/0.8)] min-[768px]:bottom-[76px]">
                {cur.lines[line % cur.lines.length]}
              </p>
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 min-[768px]:inset-x-5 min-[768px]:bottom-5 min-[768px]:gap-3">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play the demo video" : "Pause the demo video"}
                  aria-pressed={paused}
                  className="grid size-10 flex-none cursor-pointer place-items-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors duration-200 hover:bg-black/65 min-[768px]:size-12"
                >
                  {paused ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  )}
                </button>
                <div role="tablist" aria-label="Demo language" className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] min-[768px]:justify-center [&::-webkit-scrollbar]:hidden">
                  {HERO.map((h, i) => (
                    <button
                      key={h.lang}
                      type="button"
                      role="tab"
                      aria-selected={i === idx}
                      onClick={() => pick(i)}
                      className={`h-9 flex-none cursor-pointer rounded-full px-4 text-sm leading-5 font-medium whitespace-nowrap backdrop-blur-md transition-colors duration-200 min-[768px]:h-10 min-[768px]:px-[18px] ${i === idx ? "bg-white text-black" : "bg-black/45 text-white hover:bg-black/65"}`}
                    >
                      {h.lang}
                    </button>
                  ))}
                  <a href="#languages" className="flex-none px-2 text-sm leading-5 font-medium whitespace-nowrap text-white/80 hover:text-white">
                    +20 languages
                  </a>
                </div>
              </div>
            </div>
          </div>
          <p className="m-0 mt-3 text-center text-xs leading-4 text-white/40">Sample footage with scripted subtitles. A front-end demonstration: nothing here is dubbed or cloned.</p>
        </div>
      </div>
    </header>
  );
}
