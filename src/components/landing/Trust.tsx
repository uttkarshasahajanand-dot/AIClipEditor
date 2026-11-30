"use client";

import { useEffect, useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Eyebrow, Glow, H2 } from "./shared";
import { ease, seg, useSeen } from "./hooks";

const PLATFORMS = [
  ["youtube", "YouTube Shorts", "9:16"],
  ["instagram", "Instagram Reels", "9:16"],
  ["tiktok", "TikTok", "9:16"],
  ["facebook", "Facebook Reels", "9:16"],
  ["linkedin", "LinkedIn", "1:1"],
  ["youtube", "YouTube", "16:9"],
] as const;

const SOURCES = [
  { name: "podcast", label: "Podcasts", pos: "30%" },
  { name: "ed-interview", label: "Interviews", pos: "40%" },
  { name: "wall-webinar", label: "Webinars", pos: "50%" },
  { name: "gaming", label: "Streams", pos: "50%" },
  { name: "wall-teacher", label: "Lessons", pos: "45%" },
  { name: "scene-vlogger", label: "Vlogs", pos: "50%" },
];

function Count({ to, run }: { to: number; run: boolean }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduced) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = seg(t - t0, 0, 1400);
      setN(Math.round(ease(p) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, reduced, to]);
  return <>{reduced ? to : n}</>;
}

/** Credibility without invented numbers: what the product supports, shown on real sample footage. */
export function Trust() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const loop = [...PLATFORMS, ...PLATFORMS];
  return (
    <section id="growth" className="relative scroll-mt-20 overflow-hidden border-t border-lp-ink/[0.07] bg-lp-bg2 py-20 text-lp-ink md:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="grid gap-8 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-7">
            <Eyebrow>Built around real workflows</Eyebrow>
            <h2 className={H2}>Made for the videos you <Glow>already have.</Glow></h2>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-lp-ink/60 min-[1024px]:col-span-5">Long recordings are full of short ideas. ClipForge is designed around talking-led footage: the interview, the episode, the webinar, the stream.</p>
        </div>
      </div>

      <div className="mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="lp-marquee flex w-max gap-3">
          {loop.map(([id, name, ratio], i) => (
            <div key={i} aria-hidden={i >= PLATFORMS.length ? true : undefined} className="flex h-14 flex-none items-center gap-3 rounded-full bg-lp-ink/[0.05] pr-6 pl-4 ring-1 ring-lp-ink/10">
              <PlatformIcon id={id} className="size-5 text-lp-ink/80" />
              <span className="text-[14.5px] font-medium">{name}</span>
              <span className="font-mono text-[11px] text-lp-sky">{ratio}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid w-full max-w-[1320px] grid-cols-2 gap-3 px-4 min-[640px]:grid-cols-3 min-[1024px]:grid-cols-6 min-[1024px]:px-8">
        {SOURCES.map((s, i) => (
          <figure key={s.name} className={`group relative m-0 aspect-[3/4] overflow-hidden rounded-2xl bg-lp-card ring-1 ring-lp-ink/10 transition-transform duration-500 hover:-translate-y-1.5 ${i % 2 ? "min-[1024px]:mt-8" : ""}`}>
            <HVideo name={s.name} pos={s.pos} className="absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between"><span className="font-lp text-[18px] font-semibold tracking-tight">{s.label}</span><span className="size-2 rounded-full bg-lp-blue transition-transform duration-300 group-hover:scale-150" /></figcaption>
          </figure>
        ))}
      </div>

      <div ref={ref} className="mx-auto mt-16 grid w-full max-w-[1320px] gap-px overflow-hidden rounded-3xl bg-lp-ink/10 px-0 min-[768px]:grid-cols-3 min-[1024px]:mx-auto">
        {[
          [4, "aspect ratios", "9:16, 1:1, 4:5 and 16:9 from the same moment"],
          [6, "platform formats", "YouTube, Instagram, TikTok, Facebook, LinkedIn and X rules built in"],
          [7, "studio screens", "Upload to calendar, all working in the demo"],
        ].map(([n, l, t]) => (
          <div key={String(l)} className="bg-lp-bg2 p-7">
            <p className="m-0 font-lp text-[clamp(3.4rem,7vw,5.2rem)] leading-none font-semibold tracking-[-0.05em]"><Glow><Count to={n as number} run={seen} /></Glow></p>
            <p className="m-0 mt-3 text-[16px] font-medium">{l}</p>
            <p className="m-0 mt-1 text-[13.5px] leading-snug text-lp-ink/50">{t}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 w-full max-w-[1320px] px-4 font-mono text-[11px] leading-relaxed text-lp-ink/55 min-[1024px]:px-8">Sample footage is licensed stock. ClipForge is a product preview, so there are no customer logos, testimonials or usage statistics here. The numbers above describe what the product supports.</p>
    </section>
  );
}
