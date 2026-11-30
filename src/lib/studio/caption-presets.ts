import { DEFAULT_STYLE, type CapStyle } from "@/lib/captions";

/** Ready-made caption looks. Each one is just a full CapStyle, so the editor controls keep working after a preset is applied. */
export type CaptionPreset = { id: string; name: string; note: string; style: CapStyle };

const BOX = "rgb(0 0 0 / 0.72)";

export const CAPTION_PRESETS: CaptionPreset[] = [
  { id: "karaoke", name: "Karaoke", note: "Words light up as they are spoken", style: { ...DEFAULT_STYLE } },
  { id: "pop", name: "Pop", note: "Heavy type, bright highlight", style: { ...DEFAULT_STYLE, font: "Impact", size: 1.15, color: "#FFFFFF", highlight: "#FFE14A", mode: "karaoke", uppercase: true, bold: false, position: "middle" } },
  { id: "minimal", name: "Minimal", note: "Quiet serif, sentence case", style: { ...DEFAULT_STYLE, font: "Georgia", size: 0.85, color: "#FFFFFF", highlight: "#E9E1CF", mode: "plain", uppercase: false, bold: false, position: "bottom" } },
  { id: "boxed", name: "Boxed", note: "Text on a dark bar, easy to read on busy video", style: { ...DEFAULT_STYLE, font: "Verdana", size: 0.8, color: "#FFFFFF", highlight: "#D6C3A0", mode: "plain", uppercase: false, bold: true, position: "bottom", box: BOX } },
  { id: "one-word", name: "One word", note: "A single large word at a time", style: { ...DEFAULT_STYLE, font: "Impact", size: 1.5, highlight: "#FFFFFF", mode: "word", uppercase: true, bold: false, position: "middle" } },
  { id: "typewriter", name: "Typewriter", note: "Monospace lines near the top", style: { ...DEFAULT_STYLE, font: "Courier New", size: 0.85, color: "#E9E1CF", highlight: "#D6C3A0", mode: "plain", uppercase: false, bold: true, position: "top", box: BOX } },
];

const KEYS: (keyof CapStyle)[] = ["font", "size", "color", "highlight", "outline", "position", "mode", "uppercase", "bold"];

/** The preset a style matches exactly, or null once the user has tweaked it. */
export function matchPreset(style: CapStyle): CaptionPreset | null {
  return CAPTION_PRESETS.find((p) => KEYS.every((k) => String(p.style[k]).toLowerCase() === String(style[k]).toLowerCase()) && (p.style.box ?? null) === (style.box ?? null)) ?? null;
}
