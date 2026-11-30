"use client";

import type { CSSProperties } from "react";
import { positionClass, renderWord } from "@/components/sections/AiCaptions";
import {
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from "@/components/ui/icons";
import { SceneArt } from "@/components/visuals/SceneArt";
import {
  DURATION,
  clamp,
  fmt,
  lineAt,
  ratioValue,
  segmentAt,
  type AspectRatio,
  type Doc,
} from "./model";

type PreviewProps = {
  doc: Doc;
  time: number;
  playing: boolean;
  ratio: AspectRatio;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
};

const control =
  "inline-flex size-10 items-center justify-center rounded-full text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white";

/** Vertical (or other ratio) video preview with a live caption and transport controls. */
export function Preview({ doc, time, playing, ratio, onTogglePlay, onSeek }: PreviewProps) {
  const segment = segmentAt(doc.segments, time) ?? doc.segments[doc.segments.length - 1];
  const line = lineAt(doc.lines, time);
  const words = line ? line.text.split(/\s+/).filter(Boolean) : [];
  const progress = line ? (time - line.start) / (line.end - line.start) : 0;
  const activeWord = words.length ? clamp(Math.floor(progress * words.length), 0, words.length - 1) : -1;
  const r = ratioValue[ratio];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-[calc(var(--ph)+32px)] w-full items-center justify-center rounded-2xl bg-black/50 p-4 ring-1 ring-white/10 [--ph:340px] sm:[--ph:400px]">
        <div
          className="relative overflow-hidden rounded-[18px] ring-1 ring-white/15 transition-[width,aspect-ratio] duration-300"
          style={
            {
              width: `min(100%, calc(var(--ph) * ${r}))`,
              aspectRatio: `${r}`,
            } as CSSProperties
          }
        >
          <div
            className={`size-full transition-transform ease-linear ${
              playing ? "scale-[1.07] duration-[9000ms]" : "scale-100 duration-500"
            }`}
          >
            <SceneArt scene={segment.scene} align={segment.align} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <span className="absolute top-2.5 left-2.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
            {ratio}
          </span>
          {playing && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
              <span className="size-1.5 animate-pulse-ring rounded-full bg-[#ff5d6c]" />
              Playing
            </span>
          )}

          {line && (
            <p
              className={`absolute inset-x-2 flex flex-wrap justify-center gap-x-[0.28em] gap-y-0.5 text-center leading-[1.15] transition-[top,bottom] duration-300 ${positionClass[doc.position]} ${
                doc.style === "clean"
                  ? "mx-auto w-fit max-w-[94%] rounded-lg bg-white/90 px-2.5 py-1"
                  : ""
              }`}
              style={{ fontSize: doc.size * 0.8 }}
            >
              {words.map((word, i) => (
                <span key={`${line.id}-${i}`}>
                  {renderWord(doc.style, word, i === activeWord, doc.highlight)}
                </span>
              ))}
            </p>
          )}

          {!playing && (
            <button
              type="button"
              aria-label="Play preview"
              onClick={onTogglePlay}
              className="absolute inset-0 grid place-items-center bg-black/10 transition-colors duration-200 hover:bg-black/20"
            >
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/30 backdrop-blur">
                <PlayIcon width={22} height={22} className="ml-0.5" />
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="flex w-full items-center gap-1.5 rounded-xl bg-black/40 p-1.5 ring-1 ring-white/10">
        <button type="button" aria-label="Back 5 seconds" onClick={() => onSeek(time - 5)} className={control}>
          <SkipBackIcon />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          aria-pressed={playing}
          onClick={onTogglePlay}
          className="inline-flex size-10 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {playing ? <PauseIcon /> : <PlayIcon className="ml-0.5" />}
        </button>
        <button type="button" aria-label="Forward 5 seconds" onClick={() => onSeek(time + 5)} className={control}>
          <SkipForwardIcon />
        </button>
        <span className="mx-1 text-[13px] whitespace-nowrap text-white/70 tabular-nums">
          {fmt(time)} <span className="text-white/35">/ {fmt(DURATION)}</span>
        </span>
        <input
          type="range"
          aria-label="Seek"
          min={0}
          max={DURATION}
          step={0.1}
          value={time}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#a78bfa]"
        />
      </div>
    </div>
  );
}
