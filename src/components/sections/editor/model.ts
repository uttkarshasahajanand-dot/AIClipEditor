import type { Position, StyleId } from "@/components/sections/AiCaptions";
import type { SceneAlign, SceneName } from "@/components/visuals/SceneArt";

/** Length of the sample clip, in seconds. */
export const DURATION = 37;

export type Tool = "trim" | "split" | "crop" | "captions" | "audio";
export type AspectRatio = "9:16" | "1:1" | "4:5" | "16:9";
export type Resolution = "720p" | "1080p";

export const ratioValue: Record<AspectRatio, number> = {
  "9:16": 9 / 16,
  "1:1": 1,
  "4:5": 4 / 5,
  "16:9": 16 / 9,
};

export type Segment = {
  id: string;
  start: number;
  end: number;
  scene: SceneName;
  align: SceneAlign;
};

export type CaptionLine = {
  id: number;
  start: number;
  end: number;
  text: string;
};

/** Everything the undo and redo buttons can restore. */
export type Doc = {
  segments: Segment[];
  lines: CaptionLine[];
  style: StyleId;
  highlight: string;
  size: number;
  position: Position;
};

export const initialDoc: Doc = {
  segments: [
    { id: "a", start: 0, end: 9, scene: "presenter", align: "xMidYMid" },
    { id: "b", start: 9, end: 19, scene: "studioDuo", align: "xMinYMid" },
    { id: "c", start: 19, end: 28, scene: "sofaTrio", align: "xMidYMid" },
    { id: "d", start: 28, end: 37, scene: "vlogger", align: "xMidYMid" },
  ],
  lines: [
    { id: 1, start: 0, end: 8, text: "Editing should feel simple" },
    { id: 2, start: 8, end: 17, text: "Trim, split and caption in one place" },
    { id: 3, start: 17, end: 27, text: "Every change shows up instantly" },
    { id: 4, start: 27, end: 37, text: "Then export in the format you need" },
  ],
  style: "karaoke",
  highlight: "#ffe14d",
  size: 24,
  position: "bottom",
};

export function fmt(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function segmentAt(segments: Segment[], time: number): Segment | undefined {
  return segments.find((s) => time >= s.start && time < s.end);
}

export function lineAt(lines: CaptionLine[], time: number): CaptionLine | undefined {
  return lines.find((l) => time >= l.start && time < l.end);
}

/** Shortest clip the split and trim tools will leave behind, in seconds. */
export const MIN_SEGMENT = 2;
export const MAX_SEGMENTS = 8;
