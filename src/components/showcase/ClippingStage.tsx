"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  SceneArt,
  type SceneAlign,
  type SceneName,
} from "@/components/visuals/SceneArt";
import {
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
  seg,
  usePlayer,
} from "@/lib/choreo";
import { noise } from "@/lib/noise";
import { useInView } from "@/lib/useInView";
import { PlatformDot, type PlatformKind } from "./PlatformDot";

/** One loop of the clipping demonstration, in seconds. */
export const CLIP_LOOP = 4.7;

/** Layout of the six generated clips on the 1000x600 canvas. */
const WIDTHS = [302, 100, 165, 94, 94, 92];
const LEFTS = WIDTHS.map((_, i) => 62 + WIDTHS.slice(0, i).reduce((sum, w) => sum + w + 6, 0));
const KINDS: PlatformKind[] = ["play", "camera", "share", "note", "like", "cross"];
/** Where each clip's moment sits on the source timeline (0..1). */
const TIMELINE = [0.07, 0.2, 0.36, 0.52, 0.68, 0.85];

type ClipSpec = { scene: SceneName; align: SceneAlign; split?: boolean };

export type ClipSet = {
  source: SceneName;
  clips: ClipSpec[];
  titles: string[];
  scores: number[];
};

/** Each loop uses the next set, like the reference cycling through source videos. */
export const CLIP_SETS: ClipSet[] = [
  {
    source: "sofaTrio",
    clips: [
      { scene: "studioDuo", align: "xMidYMid" },
      { scene: "sofaTrio", align: "xMidYMid", split: true },
      { scene: "presenter", align: "xMinYMid" },
      { scene: "vlogger", align: "xMidYMid" },
      { scene: "studioDuo", align: "xMaxYMid" },
      { scene: "island", align: "xMidYMid" },
    ],
    titles: ["The opening hook", "A surprising detail", "The story behind it", "One big lesson", "A quick reaction", "Closing advice"],
    scores: [98, 99, 97, 94, 98, 97],
  },
  {
    source: "island",
    clips: [
      { scene: "island", align: "xMidYMid" },
      { scene: "vlogger", align: "xMidYMid", split: true },
      { scene: "sofaTrio", align: "xMidYMid" },
      { scene: "presenter", align: "xMidYMid" },
      { scene: "island", align: "xMinYMid" },
      { scene: "studioDuo", align: "xMinYMid" },
    ],
    titles: ["Where it began", "The turning point", "What changed", "A fan favorite", "Behind the scenes", "What's next"],
    scores: [96, 97, 95, 99, 93, 94],
  },
  {
    source: "studioDuo",
    clips: [
      { scene: "studioDuo", align: "xMidYMid" },
      { scene: "presenter", align: "xMidYMid", split: true },
      { scene: "vlogger", align: "xMidYMid" },
      { scene: "studioDuo", align: "xMinYMid" },
      { scene: "sofaTrio", align: "xMidYMid" },
      { scene: "studioDuo", align: "xMaxYMid" },
    ],
    titles: ["The big question", "An honest answer", "A bold take", "The crowd reaction", "A fun tangent", "The takeaway"],
    scores: [97, 95, 99, 92, 96, 98],
  },
];

const waveform = noise(96, 0.71, 20, 100);

/* Cursor path: a quadratic curve from the lower right to the "Get clips" button. */
const P0 = { x: 850, y: 520 };
const P1 = { x: 790, y: 340 };
const P2 = { x: 692, y: 268 };

const bezier = (u: number) => ({
  x: (1 - u) * (1 - u) * P0.x + 2 * (1 - u) * u * P1.x + u * u * P2.x,
  y: (1 - u) * (1 - u) * P0.y + 2 * (1 - u) * u * P1.y + u * u * P2.y,
});

type ClippingStageProps = {
  /** Run the loop. Pausing leaves the current frame on screen. */
  playing: boolean;
  /** Changing this restarts the loop from its first frame. */
  restartKey?: unknown;
  /** Lets visitors click the generated clips (the section uses this). */
  interactive?: boolean;
  selected?: number | null;
  onSelect?: (index: number) => void;
  /** Reports which source set the current loop is using. */
  onSetChange?: (index: number) => void;
};

/**
 * The clipping demonstration, laid out on a 1000x600 canvas.
 *
 * Choreography (4.7s loop): the source video appears above the input bar
 * (0-0.4s), the cursor travels to "Get clips" (0.5-1.5s) and clicks (1.55s),
 * the source shows a short processing sweep (1.7-2.3s), the six clips rise in
 * one after another with their platform dots, scores and timeline markers
 * (2.25-3.3s), hold, then everything leaves (4.15-4.65s) before the next
 * source video begins.
 */
export function ClippingStage({
  playing,
  restartKey,
  interactive = false,
  selected = null,
  onSelect,
  onSetChange,
}: ClippingStageProps) {
  const [rootRef, inView] = useInView<HTMLDivElement>(0.15);
  const [setIndex, setSetIndex] = useState(0);
  const set = CLIP_SETS[setIndex];

  const srcRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const clipRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLElement | null)[]>([]);
  const scoreRefs = useRef<(HTMLElement | null)[]>([]);
  const segRefs = useRef<(HTMLElement | null)[]>([]);
  const lastCycle = useRef(-1);

  // A restart begins a fresh run through the source sets.
  useEffect(() => {
    lastCycle.current = -1;
  }, [restartKey]);

  const scoresRef = useRef(set.scores);
  useEffect(() => {
    scoresRef.current = set.scores;
  }, [set]);

  usePlayer({
    playing: playing && inView,
    duration: CLIP_LOOP,
    restartKey,
    staticTime: 3.7,
    frame: (t, cycle) => {
      if (cycle !== lastCycle.current) {
        lastCycle.current = cycle;
        const next = cycle % CLIP_SETS.length;
        setSetIndex(next);
        onSetChange?.(next);
      }

      // Source video: in at the start, out at the end.
      const srcIn = easeOutCubic(seg(t, 0, 0.4));
      const srcOut = easeInOutCubic(seg(t, 4.3, 4.65));
      const src = srcRef.current;
      if (src) {
        src.style.opacity = String(srcIn * (1 - srcOut));
        src.style.transform = `translateY(${(1 - srcIn) * 16 - srcOut * 8}px)`;
      }

      // Processing sweep across the bottom of the source video.
      const prog = progRef.current;
      if (prog) {
        const p = seg(t, 1.72, 2.3);
        prog.style.width = `${p * 100}%`;
        prog.style.opacity = String(p > 0 ? 1 - seg(t, 2.3, 2.5) : 0);
      }

      // Cursor: appears, travels to the button, clicks, drifts away.
      const cursor = cursorRef.current;
      if (cursor) {
        const travel = easeInOutCubic(seg(t, 0.5, 1.5));
        const base = bezier(travel);
        const drift = easeInOutCubic(seg(t, 1.85, 2.5));
        const x = lerp(base.x, 730, drift);
        const y = lerp(base.y, 340, drift);
        const press = seg(t, 1.55, 1.63) - seg(t, 1.63, 1.78);
        const scale = 1 - 0.18 * press;
        const opacity = easeOutCubic(seg(t, 0.3, 0.55)) * (1 - seg(t, 2.1, 2.5));
        cursor.style.opacity = String(opacity);
        cursor.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      }

      // The button darkens briefly while pressed.
      const btn = btnRef.current;
      if (btn) {
        const pressed = t >= 1.55 && t < 1.8;
        btn.style.backgroundColor = pressed ? "#303030" : "#000";
      }

      // Clips, dots and scores, one after another.
      for (let i = 0; i < 6; i++) {
        const start = 2.25 + i * 0.12;
        const inP = easeOutCubic(seg(t, start, start + 0.45));
        const outP = easeInOutCubic(seg(t, 4.15 + i * 0.03, 4.45 + i * 0.03));
        const o = inP * (1 - outP);
        const clip = clipRefs.current[i];
        if (clip) {
          clip.style.opacity = String(o);
          clip.style.transform = `translateY(${(1 - inP) * 26 + outP * 10}px) scale(${0.94 + 0.06 * inP})`;
          clip.style.pointerEvents = o > 0.95 ? "auto" : "none";
        }
        const dot = dotRefs.current[i];
        if (dot) {
          const d = easeOutBack(seg(t, start + 0.18, start + 0.43));
          dot.style.transform = `translateX(-50%) scale(${d})`;
        }
        const score = scoreRefs.current[i];
        if (score) {
          const c = easeOutCubic(seg(t, start + 0.3, start + 0.8));
          score.textContent = String(Math.round(scoresRef.current[i] * c));
        }
        const marker = segRefs.current[i];
        if (marker) {
          const m = easeOutCubic(seg(t, start + 0.1, start + 0.4));
          marker.style.opacity = String(m * (1 - outP));
          marker.style.transform = `scaleY(${0.4 + 0.6 * m})`;
        }
      }
    },
  });

  const clipNodes: ReactNode[] = set.clips.map((clip, i) => {
    const left = LEFTS[i];
    const isSelected = selected === i;
    return (
      <button
        key={i}
        ref={(el) => {
          clipRefs.current[i] = el;
        }}
        type="button"
        disabled={!interactive}
        tabIndex={interactive ? 0 : -1}
        aria-hidden={!interactive}
        aria-label={`Select clip ${i + 1}: ${set.titles[i]}`}
        aria-pressed={interactive ? isSelected : undefined}
        onClick={() => onSelect?.(i)}
        className={`absolute rounded-[8px] outline-2 outline-offset-2 transition-[outline-color,filter] duration-200 ${
          isSelected
            ? "outline-white"
            : interactive
              ? "outline-transparent hover:outline-white/50"
              : "outline-transparent"
        } ${interactive ? "cursor-pointer hover:brightness-110" : "cursor-default"}`}
        style={{ left, top: 346, width: WIDTHS[i], height: 170, opacity: 0 }}
      >
        <span
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          className="absolute -top-[18px] left-1/2 z-10 block"
          style={{ transform: "translateX(-50%) scale(0)" }}
        >
          <PlatformDot kind={KINDS[i]} />
        </span>
        <span className="block size-full overflow-hidden rounded-[8px] bg-black">
          {clip.split ? (
            <span className="grid size-full grid-rows-2">
              <span className="block overflow-hidden">
                <SceneArt scene={clip.scene} align="xMinYMid" />
              </span>
              <span className="block overflow-hidden border-t border-black/60">
                <SceneArt scene={clip.scene} align="xMaxYMid" />
              </span>
            </span>
          ) : (
            <SceneArt scene={clip.scene} align={clip.align} />
          )}
        </span>
        <span className="absolute bottom-2 left-2 rounded-[6px] bg-black/75 px-1.5 py-0.5 text-center leading-none backdrop-blur">
          <span className="block text-[7px] font-semibold tracking-wider text-white/60">SCORE</span>
          <span
            ref={(el) => {
              scoreRefs.current[i] = el;
            }}
            className="block text-[20px] font-bold text-[#c9f23d] tabular-nums"
          >
            0
          </span>
        </span>
      </button>
    );
  });

  return (
    <div ref={rootRef} className="absolute inset-0">
      {/* Source video */}
      <div
        ref={srcRef}
        className="absolute overflow-hidden rounded-xl bg-black"
        style={{ left: 330, top: 76, width: 340, height: 191, opacity: 0 }}
      >
        <SceneArt scene={set.source} />
        <span className="absolute right-3 bottom-3 rounded-md bg-black/70 px-2 py-0.5 text-[13px] font-medium text-white">
          49:50
        </span>
        <div
          ref={progRef}
          className="absolute bottom-0 left-0 h-[4px] bg-[#a78bfa]"
          style={{ width: 0, opacity: 0 }}
        />
      </div>

      {/* Input bar */}
      <div
        className="absolute flex items-center justify-between rounded-full bg-black/55 py-2 pr-2 pl-6 ring-1 ring-white/10"
        style={{ left: 250, top: 232, width: 500, height: 64 }}
      >
        <span className="text-[18px] text-white/60">Drop a long video and ...</span>
        <span
          ref={btnRef}
          className="inline-flex h-12 items-center rounded-full bg-black px-6 text-[17px] font-medium text-white ring-1 ring-white/10 transition-colors duration-100"
        >
          Get clips
        </span>
      </div>

      {clipNodes}

      {/* Timeline with a marker for each generated clip */}
      <div
        className="absolute overflow-hidden rounded-md bg-[#232323]"
        style={{ left: 80, top: 546, width: 840, height: 32 }}
        aria-hidden="true"
      >
        <div className="absolute inset-x-2 inset-y-1.5 flex items-center gap-[3px]">
          {waveform.map((h, i) => (
            <span key={i} className="flex-1 rounded-full bg-white/20" style={{ height: `${h}%` }} />
          ))}
        </div>
        {TIMELINE.map((frac, i) => (
          <span
            key={i}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
            className={`absolute inset-y-0 rounded-[4px] transition-colors duration-200 ${
              selected === i ? "bg-[#c4b0ff]" : "bg-accent/70"
            }`}
            style={{ left: frac * 840 - 23, width: 46, opacity: 0 }}
          />
        ))}
      </div>

      {/* Cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none absolute top-0 left-0 z-20"
        style={{ opacity: 0, transform: `translate(${P0.x}px, ${P0.y}px)` }}
        aria-hidden="true"
      >
        <svg width="30" height="36" viewBox="0 0 24 28" className="-ml-[3px] -mt-[2px] drop-shadow-[0_2px_3px_rgb(0_0_0/0.5)]">
          <path
            d="M3 2l17 11-7.5 1.6L9 22z"
            fill="#fff"
            stroke="#000"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
