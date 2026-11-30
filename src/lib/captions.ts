/** Caption model shared by the editor (browser) and the renderer (server). Times are seconds in the SOURCE video. */
export type CapWord = { w: string; s: number; e: number };
export type CapLine = { s: number; e: number; text: string; words?: CapWord[] };

export type CapStyle = {
  font: string;
  /** Multiplier on the default size. */
  size: number;
  color: string;
  highlight: string;
  outline: string;
  position: "top" | "middle" | "bottom";
  mode: "karaoke" | "plain" | "word";
  uppercase: boolean;
  bold: boolean;
  /** Optional background bar behind the text, as a CSS colour. */
  box?: string | null;
};

export const DEFAULT_STYLE: CapStyle = {
  font: "Arial",
  size: 1,
  color: "#FFFFFF",
  highlight: "#D6C3A0",
  outline: "#000000",
  position: "bottom",
  mode: "karaoke",
  uppercase: true,
  bold: true,
};

export const FONTS = ["Arial", "Impact", "Georgia", "Verdana", "Trebuchet MS", "Courier New"];

export const ASPECTS = {
  "9:16": { w: 1080, h: 1920, label: "Vertical 9:16" },
  "1:1": { w: 1080, h: 1080, label: "Square 1:1" },
  "4:5": { w: 1080, h: 1350, label: "Portrait 4:5" },
  "16:9": { w: 1920, h: 1080, label: "Landscape 16:9" },
} as const;

export type AspectKey = keyof typeof ASPECTS;
export const isAspect = (v: unknown): v is AspectKey => typeof v === "string" && v in ASPECTS;

/** Groups timed words into short caption lines. */
export function buildLines(words: CapWord[], maxWords = 4): CapLine[] {
  const lines: CapLine[] = [];
  let cur: CapWord[] = [];
  const flush = () => {
    if (!cur.length) return;
    lines.push({ s: cur[0].s, e: cur[cur.length - 1].e, text: cur.map((x) => x.w).join(" "), words: cur });
    cur = [];
  };
  for (const w of words) {
    const prev = cur[cur.length - 1];
    if (prev && w.s - prev.e > 0.8) flush();
    cur.push(w);
    if (cur.length >= maxWords || /[.!?]$/.test(w.w)) flush();
  }
  flush();
  return lines;
}

/** Spreads a line's text across its time span when no word timings are known. */
export function evenWords(line: CapLine): CapWord[] {
  const parts = line.text.split(/\s+/).filter(Boolean);
  if (!parts.length) return [];
  const total = parts.reduce((n, p) => n + p.length + 1, 0);
  let t = line.s;
  return parts.map((w) => {
    const d = ((w.length + 1) / total) * (line.e - line.s);
    const out = { w, s: t, e: t + d };
    t += d;
    return out;
  });
}
