import type { CSSProperties, ReactNode } from "react";

/**
 * Caption presets shared by the AI Captions section and the video editor.
 * Each preset decides how a single word looks and how the active (currently
 * "spoken") word is emphasized.
 */

export type StyleId = "karaoke" | "pop" | "clean" | "neon" | "bold" | "minimal";
export type Position = "top" | "middle" | "bottom";

export const styleOptions: { id: StyleId; name: string }[] = [
  { id: "karaoke", name: "Karaoke" },
  { id: "pop", name: "Pop" },
  { id: "clean", name: "Clean" },
  { id: "neon", name: "Neon" },
  { id: "bold", name: "Bold" },
  { id: "minimal", name: "Minimal" },
];

export const swatches = [
  { name: "Yellow", value: "#ffe14d" },
  { name: "Green", value: "#42e86b" },
  { name: "Violet", value: "#a78bfa" },
  { name: "Pink", value: "#ff5fd2" },
  { name: "Cyan", value: "#4de3ff" },
];

export const positionClass: Record<Position, string> = {
  top: "top-[12%]",
  middle: "top-1/2 -translate-y-1/2",
  bottom: "bottom-[14%]",
};

/** Renders one caption word in the chosen style. */
export function renderWord(
  style: StyleId,
  word: string,
  active: boolean,
  highlight: string,
): ReactNode {
  const hl: CSSProperties = active ? { color: highlight } : {};
  switch (style) {
    case "karaoke":
      return (
        <span className="font-extrabold uppercase" style={active ? { color: highlight } : { color: "#fff" }}>
          {word}
        </span>
      );
    case "pop":
      return (
        <span
          className={`inline-block font-black uppercase italic transition-transform duration-200 ${active ? "scale-[1.18]" : ""}`}
          style={active ? { color: highlight } : { color: "#fff" }}
        >
          {word}
        </span>
      );
    case "clean":
      return (
        <span className={`font-bold ${active ? "text-[#0b0b0c]" : "text-[#8d8d92]"}`}>{word}</span>
      );
    case "neon":
      return (
        <span
          className="font-extrabold uppercase"
          style={{
            color: active ? highlight : "#fff",
            textShadow: `0 0 10px ${active ? highlight : "rgb(255 255 255 / 0.5)"}`,
          }}
        >
          {word}
        </span>
      );
    case "bold":
      return (
        <span
          className="font-black uppercase [text-shadow:0_3px_0_#000,0_0_14px_rgb(0_0_0/0.6)]"
          style={active ? { color: highlight } : { color: "#fff" }}
        >
          {word}
        </span>
      );
    case "minimal":
      return (
        <span className="font-light" style={{ ...hl, color: active ? highlight : "rgb(255 255 255 / 0.9)" }}>
          {word}
        </span>
      );
  }
}
