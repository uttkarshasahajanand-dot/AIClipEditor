"use client";

import { useEffect, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Frame widths as a share of the 584x396 card for 9:16, 1:1 and 16:9 crops of its full height. */
const frames = [
  { label: "9:16", w: 38 },
  { label: "1:1", w: 68 },
  { label: "16:9", w: 100 },
];

/**
 * The ReframeAnything card: a real, muted, looping clip that fills the card
 * (object-fit cover), with a crop frame that glides between 9:16, 1:1 and 16:9
 * around the moving subject, dimming what falls outside it. It plays only
 * while on screen and the frame holds still for visitors who prefer reduced
 * motion. The footage is a licensed stock clip (see public/homepage/SOURCES.md).
 */
export function ReframeVideo() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % frames.length), 2400);
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  const f = frames[i];
  const left = Math.min(Math.max(46 - f.w / 2, 0), 100 - f.w);
  return (
    <div ref={ref} className="absolute inset-0">
      <ClipVideo name="reframe-card" srcUrl="/homepage/videos/reframe-card.mp4" posterUrl="/homepage/posters/reframe-card.jpg" className="size-full" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 rounded-[10px] border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.55)] transition-[left,width] duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none"
        style={{ left: `${left}%`, width: `${f.w}%` }}
      >
        <span className="absolute top-2 left-2 rounded bg-white px-1.5 py-0.5 text-[11px] leading-none font-semibold text-black">{f.label}</span>
      </div>
    </div>
  );
}
