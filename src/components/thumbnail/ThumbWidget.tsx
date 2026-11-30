"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SLIDES = [
  { clip: "podcast", title: "Try AI-powered clips while you wait", text: "Create viral-ready shorts for YouTube, TikTok, LinkedIn, and more in one click." },
  { clip: "ap-portrait", title: "Get auto captions while you wait", text: "Let AI add accurate, styled subtitles ready for TikTok, Reels, and more." },
  { clip: "aerial", title: "Add engaging B-roll while you wait", text: "AI finds and inserts contextual B-roll to keep your audience hooked." },
  { clip: "wall-lecturer", title: "Get perfect framing while you wait", text: "Your speaker stays centered and eye-catching, no matter the platform." },
] as const;

function Overlay({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="absolute inset-x-3 bottom-3 flex gap-1.5">
        {["Clip 1", "Clip 2", "Clip 3"].map((c, k) => (
          <span key={c} className="rounded-md bg-black/60 px-2 py-1 text-[11px] leading-none font-semibold text-white backdrop-blur-sm">
            {c} <span className="text-[#6ee77a]">{98 - k * 4}</span>
          </span>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <span className="absolute inset-x-3 bottom-4 text-center text-[17px] leading-tight font-black text-white uppercase [text-shadow:0_2px_6px_rgb(0_0_0/0.8)]">
        Let AI add <span className="text-[#ffe14a]">captions</span>
      </span>
    );
  if (i === 2) return <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[11px] leading-none font-semibold text-black">B-roll added</span>;
  return <span aria-hidden="true" className="absolute inset-y-3 left-[34%] w-[32%] rounded-md border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.45)]" />;
}

/**
 * The reference's floating panel: collapsed it is a dark bar with a sparkle,
 * "Let AI work its magic by adding clips, captions, B-roll, and more" and a
 * chevron (bottom right, about 355 wide; full width on phones); expanded it
 * shows four slides that cross-fade with progress dots, a white call to action
 * and a small note. The slides here are real stock clips with overlays.
 */
export function ThumbWidget() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!open || reduced) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % SLIDES.length), 3200);
    return () => window.clearInterval(t);
  }, [open, reduced]);

  return (
    <div className="fixed right-6 bottom-6 z-40 w-[355px] max-w-[calc(100vw-24px)] max-[640px]:right-3 max-[640px]:bottom-3 max-[640px]:left-3 max-[640px]:w-auto max-[640px]:max-w-none">
      <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1e]/95 shadow-[0_20px_60px_rgb(0_0_0/0.6)] backdrop-blur-xl transition-[max-height] duration-300 ease-out motion-reduce:transition-none ${open ? "max-h-[560px]" : "max-h-[60px] max-[420px]:max-h-[84px]"}`}>
        <button type="button" aria-expanded={open} aria-controls="thumb-widget-panel" onClick={() => setOpen((v) => !v)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true" className="flex-none text-white">
            <path d="M8 1l1.600 4.400L14 7l-4.400 1.600L8 13 6.400 8.600 2 7l4.400-1.600Z" />
          </svg>
          <span className="min-w-0 flex-1 text-sm leading-5 font-medium text-white">Let AI work its magic by adding clips, captions, B-roll, and more</span>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none text-white transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path d="m5 12.500 5-5 5 5" />
          </svg>
        </button>
        <div id="thumb-widget-panel" inert={!open} className="px-3 pb-3">
          <div className="relative aspect-[360/202] overflow-hidden rounded-xl bg-black">
            {SLIDES.map((s, k) => (
              <div key={s.clip} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-0"}`}>
                <ClipVideo name={s.clip} srcUrl={`/youtube-thumbnail-maker/videos/${s.clip}.mp4`} posterUrl={`/youtube-thumbnail-maker/posters/${s.clip}.jpg`} className="size-full" active={open && k === i} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <Overlay i={k} />
              </div>
            ))}
          </div>
          <div className="relative mt-3 h-[72px]">
            {SLIDES.map((s, k) => (
              <div key={s.title} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-0"}`}>
                <p className="m-0 text-sm leading-5 font-semibold text-white">{s.title}</p>
                <p className="m-0 mt-1 text-xs leading-[1.5] text-white/55">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-1.5" role="tablist" aria-label="Slides">
            {SLIDES.map((s, k) => (
              <button key={s.clip} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-1 cursor-pointer rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${k === i ? "w-8 bg-white" : "w-6 bg-white/30 hover:bg-white/50"}`} />
            ))}
          </div>
          <Link href="/features/ai-producer" className="mt-3 flex h-10 w-full items-center justify-center rounded-[10px] bg-[#fafafa] text-sm font-semibold text-[#09090b] transition-colors hover:bg-white">
            Try ClipForge for Free
          </Link>
          <p className="m-0 mt-2 text-center text-[10px] leading-3 text-white/40">*Preview: nothing is processed and no new tab opens</p>
        </div>
      </div>
    </div>
  );
}
