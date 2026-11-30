"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

/** ClipVideo props for a clip in public/team-workspace. */
export const tw = (n: string) => ({ name: n, srcUrl: `/team-workspace/videos/${n}.mp4`, posterUrl: `/team-workspace/posters/${n}.jpg` });

export const twPoster = (n: string) => `/team-workspace/posters/${n}.jpg`;

/**
 * A feature block as on the reference: a 20px-radius panel (1377 wide), a 506px
 * text column on the left and the visual on the right. The visual keeps its own
 * height, so blocks can be 464, 522 or 606 tall like the reference's.
 */
export function TwBlock({
  title,
  text,
  link,
  minH = 606,
  wide = false,
  children,
}: {
  title: string;
  text: string;
  link?: { href: string; label: string };
  minH?: number;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="py-[30px]">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-10 rounded-[20px] bg-[#111113] px-6 py-12 min-[992px]:flex-row min-[992px]:justify-between min-[992px]:gap-0 min-[992px]:px-0 min-[992px]:py-[60px]">
            <div className="flex w-full flex-col items-center min-[992px]:w-[689px] min-[992px]:flex-none">
              <div className="flex w-full max-w-[506px] flex-col gap-[15px]">
                <h2 className="m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">{title}</h2>
                <p className="m-0 text-base leading-[1.6] text-white/50 min-[768px]:text-lg">{text}</p>
                {link && (
                  <Link href={link.href} className="mt-1 w-fit text-base leading-6 font-medium text-white underline-offset-4 transition-colors hover:text-white/70 hover:underline">
                    {link.label}
                  </Link>
                )}
              </div>
            </div>
            <div className={`relative w-full min-[992px]:mr-[44px] ${wide ? "max-w-[646px]" : "max-w-[526px]"}`} style={{ minHeight: minH - 120 }}>
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** A fixed design-size canvas scaled to the width of its box (the reference scales whole pictures on phones). */
export function Scaled({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={box} role="group" aria-label={label} className="relative mx-auto w-full" style={{ maxWidth: w, height: h * scale }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

export const avatarColors = ["#f59e0b", "#38bdf8", "#34d399", "#f472b6", "#a78bfa", "#fb923c"];

export function Avatar({ name, i, size = 28 }: { name: string; i: number; size?: number }) {
  return (
    <span aria-hidden="true" className="grid flex-none place-items-center rounded-full font-bold text-black" style={{ width: size, height: size, background: avatarColors[i % avatarColors.length], fontSize: size * 0.42 }}>
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
