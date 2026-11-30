"use client";

import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eclip } from "./Eclip";

const panel = "absolute rounded-xl border border-white/10 bg-[#1c1c1e]/95 p-3 text-left shadow-[0_16px_50px_rgb(0_0_0/0.5)] backdrop-blur-md";
const row = "flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-2 text-xs leading-4 text-white/85";

/** A portrait clip on the left and a floating panel on the right: the pattern every visual here follows. */
function Visual({ clip, flip = false, children, caption }: { clip: string; flip?: boolean; children: ReactNode; caption?: ReactNode }) {
  return (
    <div className="relative size-full min-h-[420px]">
      <Eclip n={clip} className={`absolute top-1/2 h-[min(100%,440px)] w-[56%] max-w-[250px] -translate-y-1/2 rounded-2xl ${flip ? "right-[4%]" : "left-[4%]"}`} />
      {caption}
      <div className={`${panel} top-1/2 w-[56%] max-w-[300px] -translate-y-1/2 ${flip ? "left-[2%]" : "right-[2%]"}`}>{children}</div>
    </div>
  );
}

type Tab = { label: string; text: string; visual: ReactNode };

/**
 * One feature block: an eyebrow, a 36px headline and a list of tabs. Choosing a
 * tab opens its paragraph under an underline and swaps the visual on the
 * right, as on the reference. Arrow keys move between tabs.
 */
function Tabbed({ eyebrow, title, tabs }: { eyebrow: string; title: string; tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, k: number) => {
    const next = e.key === "ArrowDown" ? (k + 1) % tabs.length : e.key === "ArrowUp" ? (k - 1 + tabs.length) % tabs.length : -1;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <Reveal>
      <div className="flex flex-col gap-8 rounded-[20px] px-0 py-4 min-[992px]:min-h-[578px] min-[992px]:flex-row min-[992px]:items-center min-[992px]:gap-6 min-[992px]:py-0">
        <div className="flex w-full flex-col gap-6 min-[992px]:w-[548px] min-[992px]:flex-none min-[992px]:pl-[57px]">
          <div className="flex flex-col gap-3">
            <p className="m-0 flex items-center gap-2 text-sm leading-6 font-semibold text-[#3dd68c]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M4 20l3-1 11-11-2-2L5 17Zm13-14 2 2 1-1a1.400 1.400 0 0 0-2-2Z" />
              </svg>
              {eyebrow}
            </p>
            <h3 className="m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-white min-[768px]:text-4xl min-[768px]:leading-[39.6px]">{title}</h3>
          </div>
          <div role="tablist" aria-orientation="vertical" className="flex flex-col">
            {tabs.map((t, k) => {
              const on = i === k;
              return (
                <div key={t.label} className="border-b border-white/10 last:border-b-0">
                  <button
                    ref={(el) => {
                      refs.current[k] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${base}-t${k}`}
                    aria-selected={on}
                    aria-controls={`${base}-p${k}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setI(k)}
                    onKeyDown={(e) => onKey(e, k)}
                    className={`relative w-full cursor-pointer py-3.5 text-left text-base leading-6 font-medium transition-colors duration-200 ${on ? "text-white" : "text-white/55 hover:text-white"}`}
                  >
                    {t.label}
                    <span aria-hidden="true" className={`absolute bottom-[-1px] left-0 h-px bg-white transition-[width] duration-300 ease-out motion-reduce:transition-none ${on ? "w-full" : "w-0"}`} />
                  </button>
                  <div id={`${base}-p${k}`} role="tabpanel" aria-labelledby={`${base}-t${k}`} hidden={!on} className="pb-4">
                    <p className="animate-fade-up m-0 text-base leading-[26px] text-white/50 motion-reduce:animate-none">{t.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative min-h-[420px] w-full min-w-0 min-[992px]:h-[538px] min-[992px]:flex-1 min-[992px]:max-w-[692px]">
          <div key={i} className="animate-fade-up size-full motion-reduce:animate-none">
            {tabs[i].visual}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const Lines = ({ n }: { n: number }) => (
  <div className="flex flex-col gap-1.5">
    {Array.from({ length: n }, (_, k) => (
      <span key={k} className="h-2 rounded-full bg-white/20" style={{ width: `${90 - (k % 3) * 18}%` }} />
    ))}
  </div>
);

const speed: Tab[] = [
  {
    label: "Text-based editing",
    text: "Skip the learning curve and edit your video like a document. Change words, timing, or styling as easily as editing text.",
    visual: (
      <Visual clip="ed-interview">
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Transcript</p>
        <p className="m-0 mb-2 text-xs leading-[1.5] text-white/80">
          …maybe some other company could <mark className="rounded-sm bg-[#2f6bff] px-0.5 text-white">pick up the thread</mark> and keep moving it forward.
        </p>
        <div className={row}>Add AI B-Roll</div>
        <div className={`${row} mt-1.5`}>Remove caption</div>
      </Visual>
    ),
  },
  {
    label: "Timeline editing",
    text: "Quickly trim, extend, reorder scenes, add transitions, and apply layouts with just a few clicks.",
    visual: (
      <Visual clip="ed-pod" flip>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Timeline</p>
        <div className="flex h-9 overflow-hidden rounded-md">
          {["ed-pod", "ed-interview", "ap-desk", "ed-studio"].map((f) => (
            <Eclip key={f} n={f} className="h-full min-w-0 flex-1" />
          ))}
        </div>
        <div className="mt-2 flex gap-1.5 text-[11px] leading-4 text-white/80">
          <span className="rounded bg-white/10 px-2 py-1">Trim</span>
          <span className="rounded bg-white/10 px-2 py-1">Split</span>
          <span className="rounded bg-white/10 px-2 py-1">Transition</span>
        </div>
      </Visual>
    ),
  },
  {
    label: "Keyboard Shortcuts",
    text: "Speed up editing with intuitive keyboard shortcuts for quick video creation.",
    visual: (
      <Visual clip="ed-studio">
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Shortcuts</p>
        {[
          ["Space", "Play / pause"],
          ["S", "Split at playhead"],
          ["⌘ Z", "Undo"],
        ].map(([k, d]) => (
          <div key={k} className={`${row} mb-1.5 justify-between last:mb-0`}>
            <span>{d}</span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold text-white">{k}</kbd>
          </div>
        ))}
      </Visual>
    ),
  },
];

const custom: Tab[] = [
  {
    label: "Upload custom media assets",
    text: "Boost the appeal of your video by adding logos, images, videos, text, graphic overlays, and music.",
    visual: (
      <Visual clip="ap-talk" flip caption={<span className="absolute top-[18%] left-[10%] grid size-14 place-items-center rounded-lg border-2 border-white/80 bg-white/10 text-center text-[10px] leading-3 font-bold text-white backdrop-blur-sm">YOUR LOGO</span>}>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Graphic overlay</p>
        {["Choose file", "Text overlay", "Logo.png", "Music.mp3"].map((r) => (
          <div key={r} className={`${row} mb-1.5 last:mb-0`}>
            {r}
          </div>
        ))}
      </Visual>
    ),
  },
  {
    label: "Add a section",
    text: "Add a new hook sentence, or any part from your original video, to the clip result.",
    visual: (
      <Visual clip="ap-desk">
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Sections</p>
        <div className={`${row} mb-1.5`}>Hook · “Here is the one thing…”</div>
        <div className={`${row} mb-1.5`}>Intro</div>
        <div className={`${row} border border-dashed border-white/30 bg-transparent text-white/60`}>+ Add a section</div>
      </Visual>
    ),
  },
  {
    label: "Custom framing",
    text: "Adjust crop ratios to frame your content exactly as you envision.",
    visual: (
      <Visual clip="ap-portrait" flip>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Crop ratio</p>
        <div className="flex gap-1.5">
          {["9:16", "1:1", "16:9"].map((r, k) => (
            <span key={r} className={`rounded-md px-2.5 py-1.5 text-xs leading-4 font-medium ${k === 0 ? "bg-white text-black" : "bg-white/10 text-white/80"}`}>
              {r}
            </span>
          ))}
        </div>
        <div className="mt-3">
          <Lines n={2} />
        </div>
      </Visual>
    ),
  },
];

const ai: Tab[] = [
  {
    label: "AI B-Roll",
    text: "Contextually relevant B-roll can be added to your video to boost engagement and watch time. See the AI B-Roll page for a closer look.",
    visual: (
      <Visual clip="ap-portrait">
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">B-Roll</p>
        <div className="mb-2 flex gap-1.5">
          <Eclip n="wall-water" className="h-12 flex-1 rounded-md" />
          <Eclip n="wall-robot" className="h-12 flex-1 rounded-md" />
        </div>
        <Link href="/features/ai-b-roll" className="text-xs leading-4 font-medium text-[#3dd68c] underline underline-offset-4">
          Explore AI B-Roll
        </Link>
      </Visual>
    ),
  },
  {
    label: "AI Voice-over",
    text: "Increase watch time by adding natural voice-overs in various voices and languages.",
    visual: (
      <Visual clip="ap-desk" flip>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Voice-over</p>
        <div className="mb-2 flex h-10 items-center justify-center gap-[3px] rounded-lg bg-white/[0.06]">
          {[8, 16, 26, 18, 30, 14, 22, 10, 18, 26, 12].map((h, k) => (
            <span key={k} className="w-[3px] rounded-full bg-white/70" style={{ height: h }} />
          ))}
        </div>
        <div className={row}>Voice: Warm · English</div>
      </Visual>
    ),
  },
  {
    label: "Speech enhancement",
    text: "Eliminate background audio and enhance vocals in one click.",
    visual: (
      <Visual clip="ed-studio">
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Speech enhancement</p>
        <div className={`${row} mb-1.5 justify-between`}>
          <span>Reduce noise</span>
          <span className="h-4 w-8 rounded-full bg-[#3dd68c]" />
        </div>
        <div className={`${row} justify-between`}>
          <span>Enhance vocals</span>
          <span className="h-4 w-8 rounded-full bg-[#3dd68c]" />
        </div>
      </Visual>
    ),
  },
  {
    label: "Filler words removal",
    text: "To make your speech flow smoothly, remove fillers such as “um,” “uh,” and pauses automatically.",
    visual: (
      <Visual clip="ap-talk" flip>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Filler words</p>
        <p className="m-0 mb-2 text-xs leading-[1.6] text-white/80">
          So <s className="text-[#ff8a8a]">um</s> the thing is <s className="text-[#ff8a8a]">uh</s> we ship <s className="text-[#ff8a8a]">…</s> every week.
        </p>
        <div className={row}>3 fillers removed · demo</div>
      </Visual>
    ),
  },
];

/**
 * "Take full control when you want it": a 48px headline, a paragraph and a 149x56
 * pill, then three 1377px blocks 120px apart, each a 548px text column with
 * tabs and a 692x538 visual that changes with the selected tab.
 */
export function EditorControl() {
  return (
    <section aria-labelledby="control-title" className="pb-[60px]">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col gap-12 px-6">
        <div className="flex flex-col items-center gap-7 text-center">
          <div className="flex max-w-[800px] flex-col gap-3">
            <h2 id="control-title" className="m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
              Take full control when you want it
            </h2>
            <p className="m-0 text-base leading-[26px] text-white/50">A complete AI video editor. Automatic when the priority is speed, fully hands-on when it&apos;s precision.</p>
          </div>
          <Link href="/#ai-editor" className="inline-flex h-14 w-[149px] items-center justify-center rounded-full bg-white text-base leading-5 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white/85 active:scale-[0.97]">
            Try ClipForge
          </Link>
        </div>
        <div className="flex flex-col gap-16 min-[768px]:gap-[120px]">
          <Tabbed eyebrow="Speed" title="Edit faster with text-based editing and shortcuts" tabs={speed} />
          <Tabbed eyebrow="Customization" title="Customize videos with your brand assets" tabs={custom} />
          <Tabbed eyebrow="AI" title="Use AI to enhance visual and audio in 1 click" tabs={ai} />
        </div>
      </div>
    </section>
  );
}
