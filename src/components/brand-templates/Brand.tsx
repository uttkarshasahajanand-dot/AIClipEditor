"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { CaptionText, lineAt, useCaptionClock, type CapLook } from "@/components/captions/Cap";
import { LogoMark } from "@/components/ui/Logo";
import { PlatformIcon } from "@/components/calendar/Platforms";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const bv = (n: string) => ({ name: n, srcUrl: `/brand-templates/videos/${n}.mp4`, posterUrl: `/brand-templates/posters/${n}.jpg` });

/** A brand-templates clip with a live caption (word by word, synced to the playing clip) and room for branded overlays. */
export function BrandClip({
  n,
  text,
  look,
  size = 7,
  perLine = 3,
  where = "bottom-[12%]",
  className = "",
  children,
}: {
  n: string;
  text: string;
  look: CapLook;
  size?: number;
  perLine?: number;
  where?: string;
  className?: string;
  children?: ReactNode;
}) {
  const words = text.split(/\s+/);
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const g = useCaptionClock(ref, words.length, inView && !reduced);
  const { line, active } = lineAt(words, g, perLine);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ containerType: "inline-size" }}>
      <ClipVideo {...bv(n)} className="size-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      <div className={`absolute inset-x-[5%] ${where} flex justify-center`}>
        <CaptionText key={`${n}-${Math.floor(g / perLine)}`} words={line} active={active} look={look} size={size} />
      </div>
      {children}
    </div>
  );
}

/** A round brand mark: ClipForge's own logo in a white badge. */
export function LogoBadge({ className = "size-9" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid place-items-center rounded-full bg-white shadow-md ${className}`}>
      <LogoMark className="size-[62%] text-black" />
    </span>
  );
}

/* ---------- Hero: three branded clips in a row ---------- */

const W = 1181;
const H = 340;

/**
 * The reference's hero row at 1440px: a 191x340 vertical clip (two hosts
 * stacked in a white frame with a lower third), a 598x340 landscape clip with a
 * red SUBSCRIBE button and a caption, and a 340x340 square in a colourful
 * frame with a logo, pink-highlighted captions and a follow bar, 26px apart.
 * The whole 1181px row scales with the page (358px wide at 390). The clips are
 * real stock footage; the branding on them is React overlays.
 */
export function BrandTrio() {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="mx-auto w-full max-w-[1181px]">
      <div ref={box} role="group" aria-label="Three branded sample clips: vertical, landscape and square" className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {/* vertical */}
          <div className="absolute top-0 left-0 flex h-[340px] w-[191px] flex-col overflow-hidden rounded-[16px] bg-[linear-gradient(160deg,#e9eef7,#b9c4dc)] p-[7px] shadow-[0_10px_30px_rgb(0_0_0/0.4)]">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-t-[10px]">
              <ClipVideo {...bv("talk-show")} className="size-full" />
            </div>
            <div className="h-0.5 flex-none bg-white" />
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <ClipVideo {...bv("ed-interview")} className="size-full" />
              <span className="absolute bottom-0 left-0 flex h-[22px] items-center gap-1.5 bg-[#c8102e] pr-2 pl-1.5 text-[9px] font-extrabold tracking-wide text-white uppercase">
                <span className="rounded-[2px] bg-white px-1 text-[8px] text-[#c8102e]">Live</span>
                Forge news
              </span>
            </div>
          </div>
          {/* landscape */}
          <div className="absolute top-0 left-[217px] h-[340px] w-[598px] overflow-hidden rounded-[16px]">
            <BrandClip n="ap-portrait" text="welcome to episode 4" look="yellow" size={4.4} perLine={4} where="bottom-[9%]" className="size-full">
              <span className="absolute top-4 right-5 flex items-center gap-2 rounded-md bg-[#e11d1d] px-3 py-1.5 text-[15px] leading-none font-bold text-white shadow-lg">
                SUBSCRIBE
                <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M10 2.500a4.500 4.500 0 0 0-4.500 4.500v3.200L4 13h12l-1.500-2.800V7A4.500 4.500 0 0 0 10 2.500ZM8.200 14.500a1.800 1.800 0 0 0 3.600 0Z" />
                </svg>
              </span>
            </BrandClip>
          </div>
          {/* square in a colourful frame */}
          <div className="absolute top-0 left-[841px] h-[340px] w-[340px] rounded-[18px] bg-[linear-gradient(135deg,#ff9a3d_0%,#ff4f9a_45%,#35c9b6_100%)] p-3 shadow-[0_10px_30px_rgb(0_0_0/0.4)]">
            <div className="relative size-full overflow-hidden rounded-[10px] bg-black">
              <BrandClip n="ap-desk" text="the comments and we're really want" look="pink" size={5.6} perLine={3} where="bottom-[17%]" className="size-full">
                <LogoBadge className="absolute top-2.5 right-2.5 size-7" />
                <div className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center gap-2 bg-black/70 text-[11px] leading-none font-semibold text-white uppercase backdrop-blur-sm">
                  <PlatformIcon id="youtube" size={16} />
                  Subscribe and follow
                  <PlatformIcon id="instagram" size={16} />
                </div>
              </BrandClip>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandInput() {
  return (
    <DubInput
      ctaLabel="Get free clips"
      steps={["Reading your link", "Applying your template (sample)", "Preparing clips (sample)"]}
      doneText="Demo only: this preview does not fetch your video or apply a template to it. Try the template demos further down."
    />
  );
}
