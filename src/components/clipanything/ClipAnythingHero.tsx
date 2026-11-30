"use client";

import { useState } from "react";
import { ClipVideo } from "./ClipVideo";

const panels = [
  { name: "podcast", label: "Podcast" },
  { name: "vlog", label: "Vlog" },
  { name: "basketball", label: "Sports" },
  { name: "gaming", label: "Gaming" },
  { name: "wildlife", label: "Documentary" },
];

const rise = (delay: number) => ({ animationDelay: `${delay}ms` });

/**
 * Hero, following the reference: a full-bleed looping video behind a huge
 * "ClipAnything" wordmark (152px, tight tracking, the second word in a moving
 * gradient), a 26px light subtitle, a 56px white pill and a quiet text link.
 * The reference loops one trailer; here the background is a row of real stock
 * clips from five genres. A round button pauses and resumes them all.
 */
export function ClipAnythingHero() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-labelledby="ca-title"
      className="relative isolate -mt-[108px] overflow-hidden pt-[108px] min-[992px]:-mt-[120px] min-[992px]:pt-[120px]"
    >
      {/* Background: five genre clips side by side, dimmed and softened. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex">
        {panels.map((p, i) => (
          <div
            key={p.name}
            className="relative min-w-0 flex-1 max-[1023px]:[&:nth-child(n+4)]:hidden max-[639px]:[&:nth-child(n+3)]:hidden"
          >
            <ClipVideo name={p.name} active={!paused} className="size-full scale-105 blur-[2px] brightness-[0.55]" />
            <span
              className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1 text-xs leading-4 font-medium text-white/70 backdrop-blur-sm max-[479px]:hidden"
              style={{ order: i }}
            >
              {p.label}
            </span>
          </div>
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(9_9_11/0.55),rgb(9_9_11/0.1)_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/70 via-transparent to-[#09090b]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center px-6 pt-[72px] pb-[120px] text-center min-[992px]:pt-[110px] min-[992px]:pb-[150px]">
        <p
          className="animate-fade-up m-0 mb-4 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm leading-[17px] font-medium text-white/80 backdrop-blur-md motion-reduce:animate-none"
          style={rise(0)}
        >
          ClipForge AI
        </p>
        <h1
          id="ca-title"
          className="animate-fade-up m-0 text-[clamp(44px,11.5vw,152px)] leading-[1.28] font-semibold tracking-[-0.03em] text-[#fafafa] motion-reduce:animate-none"
          style={rise(80)}
        >
          Clip
          <span className="animate-ca-gradient bg-[linear-gradient(90deg,#fafafa_0%,#9cc3ff_22%,#f3b36b_50%,#e279d6_75%,#8d9bff_100%)] bg-[length:220%_100%] bg-clip-text text-transparent motion-reduce:animate-none">
            Anything
          </span>
        </h1>
        <p
          className="animate-fade-up m-0 mt-2 max-w-[925px] text-[18px] leading-[1.45] font-light text-[#fafafa] min-[768px]:text-[26px] min-[768px]:leading-[30px] motion-reduce:animate-none"
          style={rise(180)}
        >
          Clip any moment from any video with AI. Find the moments that matter using visual understanding, audio, emotions and
          natural-language prompts.
        </p>
        <div className="animate-fade-up mt-10 flex flex-col items-center gap-4 motion-reduce:animate-none min-[768px]:mt-14" style={rise(280)}>
          <a
            href="#prompt"
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#fafafa] px-8 text-base leading-6 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]"
          >
            Try ClipAnything
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10m-4-4 4 4-4 4" />
            </svg>
          </a>
          <a
            href="#how-to-use"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-8 text-base leading-6 font-medium text-[#fafafa] transition-opacity duration-200 hover:opacity-70"
          >
            See how it works
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 3 5 5-5 5" />
            </svg>
          </a>
        </div>
      </div>

      <button
        type="button"
        aria-label={paused ? "Play background videos" : "Pause background videos"}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="absolute right-6 bottom-6 grid size-9 cursor-pointer place-items-center rounded-full bg-[#fafafa] text-black transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {paused ? (
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M5 3.200v9.600L13 8Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <rect x="4" y="3" width="3" height="10" rx="0.600" />
            <rect x="9" y="3" width="3" height="10" rx="0.600" />
          </svg>
        )}
      </button>
    </section>
  );
}
