"use client";

import { useEffect, useRef, useState } from "react";
import { draw, type ThumbSpec } from "./thumbArt";

/** One sample thumbnail, drawn on a canvas at `w` pixels wide (16:9). */
export function ThumbCanvas({ spec, face, w = 640, className = "" }: { spec: ThumbSpec; face?: HTMLImageElement | null; w?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const h = Math.round((w * 9) / 16);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let alive = true;
    draw(ctx, spec, w, h, face).catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [spec, face, w, h]);

  return (
    <canvas
      ref={ref}
      width={w}
      height={h}
      role="img"
      aria-label={`Sample thumbnail: ${spec.lines.join(" ")}`}
      className={`block aspect-video w-full bg-[#18181b] ${failed ? "opacity-40" : ""} ${className}`}
    />
  );
}
