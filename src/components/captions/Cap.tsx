"use client";

import { useEffect, useState, type CSSProperties, type RefObject } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** A clip from public/captions: lazy, muted, looping, plays only while visible (shared ClipVideo). */
export function Cv({ n, className = "", active }: { n: string; className?: string; active?: boolean }) {
  return <ClipVideo name={n} srcUrl={`/captions/videos/${n}.mp4`} posterUrl={`/captions/posters/${n}.jpg`} className={className} active={active} />;
}

/* ---------- The caption clock ---------- */

/**
 * Follows the playing clip. The demo clips are silent, so the captions are a
 * scripted sentence spread evenly over one loop of the clip: the word index is
 * the clip's current time as a fraction of its length. When the clip loops the
 * words start over with it, and when it is paused (offscreen, a pause button,
 * reduced motion) the caption holds. State changes only when the word changes.
 */
export function useCaptionClock(root: RefObject<HTMLElement | null>, total: number, run: boolean) {
  const [g, setG] = useState(0);
  useEffect(() => {
    if (!run || total < 1) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = root.current?.querySelector("video");
      if (!v || !v.duration || v.paused) return;
      const n = Math.min(total - 1, Math.floor((v.currentTime / v.duration) * total));
      setG((p) => (p === n ? p : n));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [root, total, run]);
  return g;
}

/** Split a sentence list into caption lines of `size` words and find the line and word at index `g`. */
export function lineAt(words: string[], g: number, size: number) {
  const start = Math.floor(g / size) * size;
  return { line: words.slice(start, start + size), active: g - start };
}

/* ---------- Caption looks ---------- */

export type CapLook = "yellow" | "pill" | "orange" | "box" | "pink" | "custom";

export type CustomLook = { family: string; weight: number; color: string; italic: boolean; underline: boolean; upper: boolean };

const outline = "0 0 2px #000, 0 0 2px #000, 0 2px 0 #000, 0 -2px 0 #000, 2px 0 0 #000, -2px 0 0 #000, 0 3px 8px rgb(0 0 0 / 0.6)";

/**
 * One caption line in one of the looks seen on the reference: heavy white
 * capitals with a yellow active word, a lower-case white line on a dark pill
 * where the spoken word is bright and the rest grey, orange capitals, capitals
 * with a boxed active word, and pink capitals. Sizes are in cqw (a share of the
 * clip's width) so the same caption fits a 91px thumbnail and a 528px video.
 */
export function CaptionText({ words, active, look, size = 8, custom }: { words: string[]; active: number; look: CapLook; size?: number; custom?: CustomLook }) {
  const upper = look !== "pill" && (look !== "custom" || custom?.upper !== false);
  const style: CSSProperties = { fontSize: `${size}cqw`, lineHeight: 1.12 };
  if (look === "custom" && custom) {
    style.fontFamily = custom.family;
    style.fontWeight = custom.weight;
    style.fontStyle = custom.italic ? "italic" : "normal";
    style.textDecoration = custom.underline ? "underline" : "none";
  }
  const wrap =
    look === "pill" ? "rounded-[0.4em] bg-black/70 px-[0.55em] py-[0.25em] font-bold tracking-tight" : "font-black tracking-tight [text-shadow:var(--cap-outline)]";
  const wordClass = (i: number) => {
    const on = i === active;
    switch (look) {
      case "pill":
        return on ? "text-white" : "text-white/45";
      case "yellow":
        return on ? "text-[#ffe14a]" : "text-white";
      case "orange":
        return on ? "text-white" : "text-[#ff8a1f]";
      case "pink":
        return on ? "text-white" : "text-[#ff4fa3]";
      case "box":
        return on ? "rounded-[0.18em] bg-[#ffe14a] px-[0.16em] text-black [text-shadow:none]" : "text-white";
      default:
        return "";
    }
  };
  return (
    <p
      className={`animate-cap-in m-0 text-center motion-reduce:animate-none ${wrap} ${upper ? "uppercase" : ""}`}
      style={{ ...style, ["--cap-outline" as string]: outline, color: look === "custom" ? custom?.color : undefined }}
    >
      {words.map((w, i) => (
        <span key={i} className={`inline-block transition-[transform,color] duration-100 ${i === active ? "scale-[1.08]" : ""} ${wordClass(i)}`}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/** A clip with a live caption over it. `where` is the vertical anchor of the caption inside the clip. */
export function CaptionedClip({
  n,
  text,
  look,
  size = 8,
  perLine = 3,
  where = "bottom-[12%]",
  className = "",
  custom,
}: {
  n: string;
  text: string;
  look: CapLook;
  size?: number;
  perLine?: number;
  where?: string;
  className?: string;
  custom?: CustomLook;
}) {
  const words = text.split(/\s+/);
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const g = useCaptionClock(ref, words.length, inView && !reduced);
  const { line, active } = lineAt(words, g, perLine);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ containerType: "inline-size" }}>
      <Cv n={n} className="size-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      <div className={`absolute inset-x-[6%] ${where} flex justify-center`}>
        <CaptionText key={`${n}-${Math.floor(g / perLine)}`} words={line} active={active} look={look} size={size} custom={custom} />
      </div>
    </div>
  );
}
