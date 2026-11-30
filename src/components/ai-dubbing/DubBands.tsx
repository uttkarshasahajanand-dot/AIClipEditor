"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Dv, LANGUAGES } from "./Dv";

const h2 = "m-0 text-[28px] leading-[1.15] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px]";

/** Statement: one 48px line (58px leading on the reference), centred, 800 wide. */
export function Statement() {
  return (
    <section aria-label="What makes it different" className="py-12 min-[768px]:py-[120px]">
      <div className="mx-auto w-full max-w-[1000px] px-6">
        <Reveal>
          <p className="m-0 text-center text-[26px] leading-[1.25] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[58px]">
            The only dubbing tool that clones your voice, hears every speaker, and works on the clips you just made
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "25 languages, and counting": pill chips in the reference's order, centred in a 1000-wide block. */
export function Languages() {
  return (
    <section id="languages" aria-labelledby="langs-title" className="scroll-mt-24 py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center gap-8 px-6 text-center">
        <Reveal className="flex flex-col items-center gap-3">
          <h2 id="langs-title" className={h2}>
            25 languages, and counting
          </h2>
          <p className="m-0 text-base leading-6 text-white/50">Dub once. Publish everywhere.</p>
        </Reveal>
        <ul className="m-0 flex list-none flex-wrap justify-center gap-2.5 p-0">
          {LANGUAGES.map((l) => (
            <li key={l} className="rounded-full bg-white/[0.08] px-4 py-2 text-sm leading-4 font-medium text-white/90 transition-colors duration-200 hover:bg-white/[0.16]">
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const bubble = "rounded-full bg-[#2a2a2c] px-3 py-1.5 text-xs leading-4 text-white/80 ring-1 ring-white/10";

const STEPS = [
  {
    n: "01. Add your video",
    t: "Paste a YouTube link, upload a file, or pull one from Google Drive.",
    media: (
      <div className="relative size-full">
        <div className="absolute inset-x-[22%] top-5 bottom-[34%] overflow-hidden rounded-[24px]">
          <Dv n="ap-talk" className="size-full" />
        </div>
        <div className="absolute inset-x-6 bottom-6 flex h-[84px] items-center justify-center gap-2 rounded-2xl border border-dashed border-white/25 bg-black/55 text-sm text-white/80 backdrop-blur-md">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6.5 9.5 9.500 6.500M7 4.500l1-1a2.500 2.500 0 0 1 3.500 3.500l-1 1M9 11.500l-1 1A2.500 2.500 0 0 1 4.500 9l1-1" />
          </svg>
          Drop a video
        </div>
      </div>
    ),
  },
  {
    n: "02. Pick a language",
    t: "Choose from 25. Your voice is cloned automatically, with nothing to set up.",
    media: (
      <div className="flex size-full flex-col items-center justify-center gap-3">
        <span className={`${bubble} opacity-60`}>안녕하세요, 잘 지내세요?</span>
        <span className="flex items-center gap-3 rounded-full bg-[#2a2a2c] px-5 py-3 text-xl leading-7 font-semibold text-white shadow-[0_10px_30px_rgb(0_0_0/0.4)] ring-1 ring-white/15 min-[1100px]:text-2xl">
          <span className="grid size-8 place-items-center rounded-full bg-white/15 text-[11px] font-bold" aria-hidden="true">
            DE
          </span>
          Hallo, wie geht’s?
        </span>
        <span className={`${bubble} opacity-80`}>Hola, ¿cómo estás?</span>
      </div>
    ),
  },
  {
    n: "03. Preview and export",
    t: "Your dub arrives as its own asset, ready to edit, schedule, or download.",
    media: (
      <div className="relative mx-auto h-full w-[52%] max-w-[190px] overflow-hidden rounded-[18px]">
        <Dv n="laughing" className="size-full" />
        <span className="absolute inset-x-2 bottom-5 text-center text-sm leading-tight font-black text-white uppercase [text-shadow:0_2px_6px_rgb(0_0_0/0.8)]">안녕하세요</span>
        <span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" />
          </svg>
        </span>
      </div>
    ),
  },
];

/** "Dub your first video in three steps": three dark cards (media on top, 18px title, grey line). */
export function Steps() {
  return (
    <section aria-labelledby="steps-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-6 min-[768px]:gap-12">
        <Reveal>
          <h2 id="steps-title" className={`${h2} text-center`}>
            Dub your first video in three steps
          </h2>
        </Reveal>
        <ol className="m-0 grid w-full list-none grid-cols-1 gap-6 p-0 min-[900px]:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n} className="min-w-0">
              <Reveal delay={i * 100} className="flex h-full flex-col gap-4">
                <div className="h-[260px] overflow-hidden rounded-[20px] bg-[#191919] ring-1 ring-white/[0.06]">{s.media}</div>
                <div className="flex flex-col gap-1.5 px-1">
                  <h3 className="m-0 text-lg leading-6 font-semibold text-white">{s.n}</h3>
                  <p className="m-0 text-sm leading-5 text-white/50 min-[768px]:text-base min-[768px]:leading-6">{s.t}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Counts up to `to` once it is on screen (instant for reduced motion). */
function Count({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || done) return;
    if (reduced) {
      const id = requestAnimationFrame(() => {
        setN(to);
        setDone(true);
      });
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1200, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, done, reduced, to]);

  return (
    <span ref={ref} aria-label={`${prefix}${to}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {n}
        {suffix}
      </span>
    </span>
  );
}

const STATS: { big: React.ReactNode; label: string }[] = [
  { big: <Count to={25} />, label: "languages" },
  { big: "minutes", label: "not a multi-day studio wait" },
  { big: <Count to={0} prefix="$" />, label: "voice actors or studio fees" },
  { big: <Count to={100} suffix="%" />, label: "your own voice, cloned" },
];

/** Four figures with 1px dividers. These are the page's product claims, shown as copy for this preview. */
export function Stats() {
  return (
    <section aria-label="In numbers" className="py-12 min-[768px]:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <dl className="m-0 grid grid-cols-2 gap-y-10 min-[900px]:grid-cols-4 min-[900px]:gap-y-0">
          {STATS.map((s, i) => (
            <div key={s.label} className={`flex min-w-0 flex-col items-center gap-2 px-3 text-center ${i % 2 === 1 ? "border-l border-white/10" : ""} min-[900px]:border-l ${i === 0 ? "min-[900px]:border-l-0" : ""}`}>
              <dt className="order-2 text-sm leading-5 text-white/50">{s.label}</dt>
              <dd className="m-0 order-1 text-[36px] leading-[1.1] font-semibold tracking-[-0.04em] text-[#fafafa] min-[768px]:text-[56px]">{s.big}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
