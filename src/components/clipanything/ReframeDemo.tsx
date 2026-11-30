"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ClipVideo } from "./ClipVideo";

const ratios = [
  { label: "9:16", w: 31.64 },
  { label: "1:1", w: (9 / 16) * 100 },
  { label: "16:9", w: 100 },
] as const;

/**
 * One real landscape clip with a crop frame that glides between 9:16, 1:1 and
 * 16:9 around the subject, dimming everything outside it. The frame cycles by
 * itself while on screen; clicking a ratio pins it (click again to resume).
 * `center` is where the subject sits across the frame, in percent.
 */
export function ReframeDemo({ name, center = 50, compact = false }: { name: string; center?: number; compact?: boolean }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [i, setI] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (!inView || pinned || reduced) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ratios.length), 2400);
    return () => window.clearInterval(t);
  }, [inView, pinned, reduced]);

  const r = ratios[i];
  const left = Math.min(Math.max(center - r.w / 2, 0), 100 - r.w);

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        <div className="absolute inset-0">
          <ClipVideo name={name} className="size-full" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 rounded-[10px] border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.62)] transition-[left,width] duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none"
          style={{ left: `${left}%`, width: `${r.w}%` }}
        >
          <span className="absolute top-2 left-2 rounded bg-white px-1.5 py-0.5 text-[11px] leading-none font-semibold text-black">{r.label}</span>
        </div>
      </div>
      <div className={`flex justify-center gap-2 ${compact ? "" : "pb-1"}`} role="group" aria-label="Output format">
        {ratios.map((x, k) => (
          <button
            key={x.label}
            type="button"
            aria-pressed={i === k}
            onClick={() => {
              if (pinned && i === k) {
                setPinned(false);
              } else {
                setI(k);
                setPinned(true);
              }
            }}
            className={`h-8 cursor-pointer rounded-full px-3.5 text-sm leading-[17px] font-medium transition-colors duration-200 ${
              i === k ? "bg-white text-black" : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
    </div>
  );
}
