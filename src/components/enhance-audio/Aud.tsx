"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** ClipVideo props for a clip in public/enhance-audio. */
export const ea = (n: string) => ({ name: n, srcUrl: `/enhance-audio/videos/${n}.mp4`, posterUrl: `/enhance-audio/posters/${n}.jpg` });
export const eaPoster = (n: string) => `/enhance-audio/posters/${n}.jpg`;
export const audioUrl = (kind: "original" | "enhanced") => `/enhance-audio/audio/${kind}.wav`;

const cache = new Map<string, number[]>();

/** Real peaks of a local audio file (decoded in the browser), or null until ready. */
export function usePeaks(url: string, bars = 120): number[] | null {
  const key = `${url}:${bars}`;
  const [peaks, setPeaks] = useState<number[] | null>(cache.get(key) ?? null);
  useEffect(() => {
    if (cache.has(key)) return;
    let live = true;
    (async () => {
      try {
        const buf = await (await fetch(url)).arrayBuffer();
        const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctx();
        const audio = await ctx.decodeAudioData(buf);
        void ctx.close();
        const data = audio.getChannelData(0);
        const step = Math.floor(data.length / bars);
        const out: number[] = [];
        for (let b = 0; b < bars; b++) {
          let m = 0;
          for (let i = b * step; i < (b + 1) * step; i += 8) m = Math.max(m, Math.abs(data[i]));
          out.push(m);
        }
        const top = Math.max(...out) || 1;
        cache.set(key, out.map((v) => v / top));
        if (live) setPeaks(cache.get(key) ?? null);
      } catch {
        /* no waveform: the bars fall back to a plain pattern */
      }
    })();
    return () => {
      live = false;
    };
  }, [key, url, bars]);
  return peaks;
}

/** Waveform bars; the played part is lime. `peaks` null draws a flat placeholder. */
export function Wave({ peaks, progress = 0, count = 120, className = "", playedClass = "bg-[#c8f560]", restClass = "bg-white/60" }: { peaks: number[] | null; progress?: number; count?: number; className?: string; playedClass?: string; restClass?: string }) {
  const n = peaks?.length ?? count;
  return (
    <div className={`flex items-center justify-between gap-px ${className}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const h = peaks ? Math.max(6, Math.round(peaks[i] * 100)) : 14;
        return <span key={i} className={`w-[2px] flex-none rounded-full transition-[height] duration-500 ${i / n < progress ? playedClass : restClass}`} style={{ height: `${h}%` }} />;
      })}
    </div>
  );
}

/** Lime eyebrow with an icon, as above the reference's two demo headings. */
export function Eyebrow({ children, icon }: { children: string; icon: ReactNode }) {
  return (
    <p className="m-0 flex items-center justify-center gap-2 text-sm leading-5 font-semibold tracking-wide text-[#c8f560] uppercase">
      {icon}
      {children}
    </p>
  );
}

export const waveIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" /></svg>
);
export const cleanIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h6M18 14l2 2-4 4" /></svg>
);

/** A centred section: optional eyebrow, a 48px heading, a grey paragraph, then the content. */
export function AudSection({ id, eyebrow, title, text, children, className = "" }: { id: string; eyebrow?: ReactNode; title: ReactNode; text?: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`py-10 min-[768px]:py-[60px] ${className}`}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-6 min-[768px]:gap-10">
        <Reveal className="flex w-full flex-col items-center gap-4 text-center">
          {eyebrow}
          <h2 id={id} className="m-0 max-w-[800px] text-[24px] leading-[28.8px] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px]">{title}</h2>
          {text && <p className="m-0 max-w-[640px] text-sm leading-[22px] text-white/50 min-[768px]:text-base min-[768px]:leading-[26px]">{text}</p>}
        </Reveal>
        <Reveal className="w-full">{children}</Reveal>
      </div>
    </section>
  );
}

/** Rounded glass panel used on the hero and cards. */
export const glass = "rounded-2xl border border-white/20 bg-[rgb(70_50_40/0.45)] shadow-[0_12px_40px_rgb(0_0_0/0.35)] backdrop-blur-xl";
