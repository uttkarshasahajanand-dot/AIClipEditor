"use client";

import { useEffect, useRef, useState } from "react";
import { SceneArt } from "@/components/visuals/SceneArt";
import { easeOutBack, easeOutCubic, seg, usePlayer } from "@/lib/choreo";
import { useInView } from "@/lib/useInView";
import { renderWord, type Position, type StyleId } from "@/components/sections/captionStyles";

/** One loop of the captioning demonstration, in seconds. */
export const CAPTION_LOOP = 6.07;

type Line = { start: number; end: number; words: string[]; style: StyleId };

/**
 * The script. Each line pops in, its words light up one by one, then it is
 * replaced by the next line in a different style, like the reference video.
 */
export const CAPTION_LINES: Line[] = [
  { start: 0.3, end: 2.05, words: ["Add", "captions", "in", "one", "click"], style: "clean" },
  { start: 2.15, end: 4.05, words: ["Pick", "a", "style", "that", "fits"], style: "karaoke" },
  { start: 4.15, end: 5.85, words: ["Make", "every", "word", "pop"], style: "bold" },
];

const placement: Record<Position, string> = {
  top: "top-[10%] translate-y-0",
  middle: "top-1/2 -translate-y-1/2",
  bottom: "top-[88%] -translate-y-full",
};

type CaptionVideoProps = {
  playing: boolean;
  restartKey?: unknown;
  /** A style picked by the visitor. `null` lets the script change styles itself. */
  style?: StyleId | null;
  highlight: string;
  position?: Position;
  /** Reports the style the script is currently using. */
  onAutoStyle?: (style: StyleId) => void;
  className?: string;
};

/** Fills its parent: a moving video scene with word-by-word captions. */
export function CaptionVideo({
  playing,
  restartKey,
  style = null,
  highlight,
  position = "bottom",
  onAutoStyle,
  className = "",
}: CaptionVideoProps) {
  const [rootRef, inView] = useInView<HTMLDivElement>(0.15);
  const [cue, setCue] = useState({ line: 0, word: -1 });

  const sceneRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const last = useRef({ line: 0, word: -1 });

  useEffect(() => {
    last.current = { line: 0, word: -1 };
  }, [restartKey]);

  usePlayer({
    playing: playing && inView,
    duration: CAPTION_LOOP,
    restartKey,
    staticTime: 3.2,
    frame: (t) => {
      // Slow push-in and drift. It starts and ends at the same pose, so the loop is seamless.
      const p = 0.5 * (1 - Math.cos((2 * Math.PI * t) / CAPTION_LOOP));
      const scene = sceneRef.current;
      if (scene) {
        scene.style.transform = `scale(${1.05 + 0.07 * p}) translateX(${(p - 0.5) * -2.4}%)`;
      }

      let line = -1;
      CAPTION_LINES.forEach((l, i) => {
        if (t >= l.start && t < l.end) line = i;
      });

      const shownLine = line >= 0 ? line : last.current.line;
      const current = CAPTION_LINES[shownLine];
      let word = -1;
      if (line >= 0) {
        const n = current.words.length;
        word = Math.min(n - 1, Math.floor(seg(t, current.start, current.end - 0.15) * n));
      }

      if (shownLine !== last.current.line || word !== last.current.word) {
        const lineChanged = shownLine !== last.current.line;
        last.current = { line: shownLine, word };
        setCue({ line: shownLine, word });
        if (lineChanged) onAutoStyle?.(current.style);
      }

      const caption = captionRef.current;
      if (caption) {
        if (line < 0) {
          caption.style.opacity = "0";
        } else {
          const enter = seg(t, current.start, current.start + 0.18);
          const exit = seg(t, current.end - 0.14, current.end);
          caption.style.opacity = String(easeOutCubic(seg(t, current.start, current.start + 0.12)) * (1 - exit));
          caption.style.transform = `scale(${(0.86 + 0.14 * easeOutBack(enter)) * (1 - 0.03 * exit)})`;
        }
      }
    },
  });

  const line = CAPTION_LINES[cue.line];
  const active = style ?? line.style;

  return (
    <div ref={rootRef} className={`@container absolute inset-0 overflow-hidden bg-black ${className}`}>
      <div ref={sceneRef} className="absolute inset-0 origin-center" style={{ transform: "scale(1.05)" }}>
        <SceneArt scene="presenter" align="xMidYMid" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

      <div
        className={`absolute inset-x-[5%] flex justify-center transition-[top,translate] duration-300 ease-out ${placement[position]}`}
      >
        <div
          ref={captionRef}
          className={`origin-center ${
            active === "clean" ? "rounded-[1.2cqw] bg-white/90 px-[2cqw] py-[1cqw]" : ""
          }`}
          style={{ opacity: 0 }}
        >
          <p className="flex flex-wrap justify-center gap-x-[0.3em] gap-y-[0.1em] text-center text-[5.4cqw] leading-[1.12]">
            {line.words.map((word, i) => (
              <span key={`${cue.line}-${i}`}>{renderWord(active, word, i === cue.word, highlight)}</span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
