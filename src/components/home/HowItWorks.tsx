"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOMENTS, STEPS, poster } from "@/data/home";
import { Em, Eyebrow, PlatformIcon } from "./primitives";

function Chip({ children, on = false }: { children: ReactNode; on?: boolean }) {
  return <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${on ? "bg-hm-lime text-hm-bg" : "bg-hm-paper-ink/10 text-hm-paper-ink/70"}`}>{children}</span>;
}

function Visual({ i, seen }: { i: number; seen: boolean }) {
  const box = "rounded-2xl bg-hm-paper2 p-4 ring-1 ring-hm-paper-ink/10";
  if (i === 0)
    return (
      <div className={box}>
        <div className="rounded-xl border border-dashed border-hm-paper-ink/30 px-4 py-5 text-center">
          <p className="m-0 font-mono text-[12px] text-hm-paper-ink">founder-interview.mp4</p>
          <div className="mx-auto mt-3 h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-hm-paper-ink/10">
            <div className="h-full rounded-full bg-hm-paper-ink transition-[width] duration-[1600ms] ease-out" style={{ width: seen ? "100%" : "8%" }} />
          </div>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className={`${box} relative overflow-hidden`}>
        <div className="flex h-14 items-center gap-[3px]" aria-hidden="true">
          {Array.from({ length: 40 }, (_, k) => (
            <span key={k} className="flex-1 rounded-full bg-hm-paper-ink/35" style={{ height: `${Math.round(25 + Math.abs(Math.sin(k * 0.6) * 55))}%` }} />
          ))}
        </div>
        <div aria-hidden="true" className="hm-scan absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-hm-lime/50 to-transparent" />
        <p className="m-0 mt-2 font-mono text-[11px] text-hm-paper-ink/55">Reading speech, pacing and visuals</p>
      </div>
    );
  if (i === 2)
    return (
      <div className={`${box} flex flex-wrap gap-2`}>
        {MOMENTS.map((m, k) => (
          <span key={m.title} className={`transition-opacity duration-500 ${seen ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: `${k * 120}ms` }}>
            <Chip on={m.score >= 90}>
              {m.score} / {m.tag}
            </Chip>
          </span>
        ))}
      </div>
    );
  if (i === 3)
    return (
      <div className={`${box} flex gap-2`}>
        {["scene-vlogger", "podcast", "scene-presenter"].map((p, k) => (
          <div key={p} className={`relative aspect-[9/16] w-1/3 max-w-[84px] overflow-hidden rounded-lg bg-black transition-[opacity,transform] duration-500 ${seen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`} style={{ transitionDelay: `${k * 130}ms` }}>
            <img src={poster(p)} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
          </div>
        ))}
      </div>
    );
  if (i === 4)
    return (
      <div className={`${box} flex flex-wrap gap-2`}>
        <Chip on>Karaoke captions</Chip>
        <Chip>9:16</Chip>
        <Chip>Follow speaker</Chip>
        <Chip>Music</Chip>
      </div>
    );
  return (
    <div className={`${box} flex items-center justify-between gap-3`}>
      <div className="flex gap-3 text-hm-paper-ink/80">
        {["instagram", "tiktok", "youtube", "linkedin"].map((p) => (
          <PlatformIcon key={p} id={p} className="size-5" />
        ))}
      </div>
      <Chip on>Export .mp4</Chip>
    </div>
  );
}

function StepRow({ i, active }: { i: number; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const s = STEPS[i];
  return (
    <li ref={ref} className="relative grid gap-4 pb-12 pl-12 last:pb-0 md:grid-cols-[1fr_minmax(0,320px)] md:items-center md:gap-10 md:pb-16 md:pl-20" data-active={active}>
      <span aria-hidden="true" className={`absolute top-1.5 left-0 grid size-9 place-items-center rounded-full font-mono text-[12px] font-medium transition-colors duration-500 md:size-12 md:text-[14px] ${seen ? "bg-hm-paper-ink text-hm-lime" : "bg-hm-paper2 text-hm-paper-ink/50 ring-1 ring-hm-paper-ink/15"}`}>
        {s.n}
      </span>
      <div className={`transition-[opacity,transform] duration-700 ${seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-40"}`}>
        <h3 className="m-0 text-[clamp(1.5rem,3vw,2.3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">{s.title}</h3>
        <p className="m-0 mt-2 max-w-[28rem] text-[16px] leading-relaxed text-hm-paper-ink/65">{s.text}</p>
      </div>
      <div className={`transition-[opacity,transform] duration-700 ${seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
        <Visual i={i} seen={seen} />
      </div>
    </li>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 bg-hm-paper py-20 text-hm-paper-ink md:py-32">
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-4 min-[1024px]:grid-cols-[minmax(0,420px)_1fr] min-[1024px]:gap-16 min-[1024px]:px-8">
        <div className="min-[1024px]:sticky min-[1024px]:top-28 min-[1024px]:self-start">
          <Eyebrow dark={false}>How it works</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            From a long recording to a <Em>week of posts.</Em>
          </h2>
          <p className="m-0 mt-5 max-w-[26rem] text-[17px] leading-relaxed text-hm-paper-ink/65">Six simple steps. You stay in control of the last one.</p>
        </div>
        <div className="relative">
          <span aria-hidden="true" className="absolute top-6 bottom-6 left-[17px] w-px bg-hm-paper-ink/15 md:left-6" />
          <ol className="relative m-0 list-none p-0">
            {STEPS.map((_, i) => (
              <StepRow key={i} i={i} active={false} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
