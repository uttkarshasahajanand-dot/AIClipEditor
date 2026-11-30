import type { AspectKey, CapLine, CapStyle } from "@/lib/captions";
import type { PlatformId, PostStatus } from "./platforms";

export type Category = "Hook" | "Story" | "Insight" | "Tip" | "Funny" | "Emotional" | "Takeaway";
export const CATEGORIES: Category[] = ["Hook", "Story", "Insight", "Tip", "Funny", "Emotional", "Takeaway"];

export type Source =
  | { kind: "upload"; name: string; size: number; duration: number; width: number; height: number }
  | { kind: "sample"; name: string };

/** A clip is a time range of a video. `src` is "upload" (the file the visitor picked this session) or a URL of a bundled sample video. */
export type Clip = {
  id: string;
  title: string;
  src: string;
  poster: string | null;
  /** Small JPEG kept so cards still look right after a refresh, when the uploaded file itself is gone. */
  thumb: string | null;
  srcDuration: number;
  start: number;
  end: number;
  score: number;
  category: Category;
  hook: string;
  reason: string;
  aspect: AspectKey;
  layout: "fill" | "fit";
  focusX: number;
  captionsOn: boolean;
  style: CapStyle;
  lines: CapLine[];
  /** The values from generation, so edits can be reverted. */
  orig: { start: number; end: number; aspect: AspectKey; layout: "fill" | "fit"; focusX: number; title: string };
  createdAt: number;
  /** Which project the clip belongs to. Clips saved before projects existed have none. */
  projectId?: string;
  /** Where the clip sits in the original recording, in seconds. Playback uses `start` and `end` of the bundled footage. */
  srcStart?: number;
  srcEnd?: number;
  /** Speaker-labelled lines, with `off` in seconds from the start of the clip. */
  transcript?: TranscriptSeg[];
  /** Demo analysis breakdown, 0 to 100. Hand-written for the sample projects, never computed from a video. */
  analysis?: ClipAnalysis;
  /** Suggested post copy, used when the clip is opened in Publish. */
  copy?: { caption: string; hashtags: string[] };
};

export type TranscriptSeg = { off: number; speaker: string; text: string };
export type ClipAnalysis = { hook: number; pacing: number; clarity: number; emotion: number };

/** A video and everything the demo analysis "found" in it. `transcript` offsets are seconds from the start of the recording. */
export type Project = {
  id: string;
  name: string;
  kind: "demo" | "upload" | "sample";
  file: string;
  cover: string | null;
  /** Length of the original recording in seconds (nominal for the bundled projects). */
  duration: number;
  resolution: string;
  sizeLabel: string;
  createdAt: number;
  summary: string;
  sentiment: string;
  topics: { label: string; share: number }[];
  speakers: { name: string; role: string; share: number }[];
  transcript: TranscriptSeg[];
  status: "ready";
};

export type Post = {
  id: string;
  clipId: string;
  clipTitle: string;
  snap: { src: string; poster: string | null; thumb: string | null; aspect: AspectKey; start: number; end: number; layout: "fill" | "fit"; focusX: number; duration: number };
  platform: PlatformId;
  title: string;
  caption: string;
  hashtags: string[];
  thumbUrl: string | null;
  status: PostStatus;
  /** When it is scheduled for, or when it finished. */
  at: number;
  finishAt: number | null;
  error: string | null;
  createdAt: number;
  projectId?: string;
  /** Made-up numbers for demo posts that show as published. */
  metrics?: { views: number; likes: number; comments: number; shares: number };
};

export type Accounts = Record<PlatformId, boolean>;
