import { DEFAULT_STYLE, type AspectKey, type CapLine } from "@/lib/captions";
import { PLATFORM_LIST } from "./platforms";
import type { Category, Clip, Post } from "./types";

export const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

/** Small seeded random generator so the same file always produces the same demo clips. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

const TITLES: [Category, string, string][] = [
  ["Hook", "The mistake almost everyone makes on day one", "Opens with a bold claim and a clear promise."],
  ["Story", "How a bad first draft turned into the whole business", "A complete story with a turn and a payoff."],
  ["Insight", "Why most advice about this is backwards", "A contrarian point stated in one breath."],
  ["Tip", "Do this one thing before you hit record", "A short, practical step people can use today."],
  ["Funny", "The moment everything went wrong on camera", "A laugh line with good timing and a clean cut."],
  ["Emotional", "What I wish someone had told me earlier", "A personal, honest moment that holds attention."],
  ["Takeaway", "The rule that changed how I work", "A quotable closing idea that stands on its own."],
  ["Hook", "Nobody talks about this part of the process", "Curiosity gap in the first two seconds."],
  ["Insight", "Three numbers that tell you if it is working", "Specific, scannable and easy to share."],
  ["Story", "The call that changed everything", "A tight story arc inside one minute."],
];

const CAPTIONS = [
  "So here is the thing nobody tells you about getting started",
  "You do not need a bigger audience you need a better first ten seconds",
  "I tried it the hard way for two years and it never worked",
  "The fix was embarrassingly simple and took one afternoon",
  "If you take one thing from this video take this",
  "Most people quit right before it starts to make sense",
  "That is the moment I realized I had it backwards",
  "Write it down, then cut it in half, then cut it again",
];

const TAGS: Record<Category, string[]> = {
  Hook: ["#hook", "#creator", "#shorts"],
  Story: ["#storytime", "#founder", "#lessons"],
  Insight: ["#insight", "#strategy", "#growth"],
  Tip: ["#tips", "#howto", "#workflow"],
  Funny: ["#funny", "#bts", "#relatable"],
  Emotional: ["#real", "#honest", "#mindset"],
  Takeaway: ["#takeaway", "#rules", "#learn"],
};
export const tagsFor = (c: Category) => TAGS[c];

/** Placeholder caption lines spread over a clip's range. They are demo text, not a transcript. */
export function demoLines(start: number, end: number, seed: number): CapLine[] {
  const r = rng(seed);
  const lines: CapLine[] = [];
  const total = end - start;
  const n = Math.max(2, Math.round(total / 3.2));
  for (let i = 0; i < n; i++) {
    const words = CAPTIONS[Math.floor(r() * CAPTIONS.length)].split(" ").slice(0, 4 + Math.floor(r() * 2)).join(" ");
    lines.push({ s: start + (total * i) / n, e: start + (total * (i + 0.92)) / n, text: words });
  }
  return lines;
}

function makeClip(p: { i: number; src: string; poster: string | null; srcDuration: number; start: number; end: number; aspect: AspectKey; seed: number; score: number }): Clip {
  const [category, title, reason] = TITLES[(p.seed + p.i * 3) % TITLES.length];
  const layout: "fill" | "fit" = "fill";
  const focusX = 0.5;
  return {
    id: uid() + p.i, title, src: p.src, poster: p.poster, thumb: null, srcDuration: p.srcDuration, start: p.start, end: p.end, score: p.score, category,
    hook: CAPTIONS[(p.seed + p.i) % CAPTIONS.length], reason, aspect: p.aspect, layout, focusX, captionsOn: true, style: { ...DEFAULT_STYLE },
    lines: demoLines(p.start, p.end, p.seed + p.i), orig: { start: p.start, end: p.end, aspect: p.aspect, layout, focusX, title }, createdAt: Date.now(),
  };
}

/** Demo clips taken from the visitor's own video: evenly spread windows with believable scores. */
export type GenOpts = { count: number; length: "short" | "medium" | "long" };
export const LENGTHS = { short: [10, 30], medium: [20, 45], long: [35, 60] } as const;

export function clipsFromUpload(duration: number, name: string, size: number, opts: GenOpts = { count: 6, length: "medium" }): Clip[] {
  const seed = hash(`${name}:${size}`);
  const r = rng(seed);
  const n = Math.max(2, Math.min(opts.count, Math.floor(duration / 8)));
  const slot = duration / n;
  const aspects: AspectKey[] = ["9:16", "9:16", "1:1", "9:16", "4:5", "9:16", "16:9", "9:16"];
  const scores = Array.from({ length: n }, () => 72 + Math.floor(r() * 25)).sort((a, b) => b - a);
  return Array.from({ length: n }, (_, i) => {
    const [lo, hi] = LENGTHS[opts.length];
    const len = Math.min(lo + (hi - lo) * r(), slot * 0.9, duration);
    const start = Math.max(0, slot * i + (slot - len) * r());
    return makeClip({ i, src: "upload", poster: null, srcDuration: duration, start: Math.round(start * 10) / 10, end: Math.round(Math.min(duration, start + len) * 10) / 10, aspect: aspects[i % aspects.length], seed, score: scores[i] });
  });
}

/** Bundled stock videos (see public/homepage/SOURCES.md) used by the sample project. */
export const SAMPLE_VIDEOS: { name: string; dur: number; aspect: AspectKey }[] = [
  { name: "podcast", dur: 10.26, aspect: "9:16" },
  { name: "scene-vlogger", dur: 14.26, aspect: "9:16" },
  { name: "ed-interview", dur: 14.44, aspect: "1:1" },
  { name: "auto-edit", dur: 11.09, aspect: "4:5" },
  { name: "scene-speaker", dur: 13.48, aspect: "9:16" },
  { name: "scene-sofa-trio", dur: 11.88, aspect: "16:9" },
  { name: "gaming", dur: 12.89, aspect: "9:16" },
  { name: "wall-teacher", dur: 21.52, aspect: "1:1" },
];

export function sampleClips(): Clip[] {
  const scores = [96, 93, 91, 88, 86, 84, 81, 78];
  return SAMPLE_VIDEOS.map((v, i) =>
    makeClip({ i, src: `/homepage/videos/${v.name}.mp4`, poster: `/homepage/posters/${v.name}.jpg`, srcDuration: v.dur, start: 0.4, end: Math.round((v.dur - 0.4) * 10) / 10, aspect: v.aspect, seed: 7 + i, score: scores[i] }),
  );
}

/** A few posts in different states so Calendar and History have something to show. All simulated. */
export function sampleMomentPosts(clips: Clip[], now: number): Post[] {
  const day = 86400000;
  const mk = (n: number, ci: number, platform: Post["platform"], offsetMs: number, status: Post["status"], error: string | null = null): Post => {
    const c = clips[ci % clips.length];
    return {
      id: uid() + n, clipId: c.id, clipTitle: c.title, platform, status, error, at: now + offsetMs, finishAt: null, thumbUrl: c.thumb ?? c.poster,
      snap: { src: c.src, poster: c.poster, thumb: c.thumb, aspect: c.aspect, start: c.start, end: c.end, layout: c.layout, focusX: c.focusX, duration: c.srcDuration },
      title: c.title, caption: `${c.hook}.\n\n${c.reason}`, hashtags: tagsFor(c.category), createdAt: now - 3 * day,
    };
  };
  const first = PLATFORM_LIST.map((p) => p.id);
  return [
    mk(1, 0, first[0], -2 * day - 3600000, "published"),
    mk(2, 1, first[1], -day - 7200000, "published"),
    mk(3, 2, first[2], -day - 1800000, "failed", "Demo failure: the simulated platform asked for a shorter title."),
    mk(4, 3, first[4], day + 5 * 3600000, "scheduled"),
    mk(5, 0, first[1], 2 * day + 3 * 3600000, "scheduled"),
    mk(6, 4, first[0], 4 * day + 9 * 3600000, "scheduled"),
  ];
}
