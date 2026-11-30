"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BrollInput } from "./BrollInput";
import { Clip } from "./Clip";

/* ---------- Benefits (the reference's four number cards) ---------- */

const icon = "size-[46px] flex-none text-white/70";
export const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={icon}>
    {children}
  </svg>
);

const benefits: { big: string; label: string; icon: ReactNode }[] = [
  { big: "Longer", label: "Watch time potential", icon: <Svg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg> },
  { big: "More", label: "Viewer engagement", icon: <Svg><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z" /><circle cx="12" cy="12" r="2.800" /></Svg> },
  { big: "1-click", label: "To generate B-Roll", icon: <Svg><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m10 9.500 4.500 2.500-4.500 2.500Z" /></Svg> },
  { big: "Less", label: "Editing time & cost", icon: <Svg><circle cx="6.500" cy="17.500" r="2.500" /><circle cx="17.500" cy="17.500" r="2.500" /><path d="m8 15.500 9-11M16 15.500 7 4.500" /></Svg> },
];

/**
 * Four 326x170 cards in a 24px grid, each a 20px-radius frame with a 1px
 * border around a #09090b card holding a 46px icon, a 46px/700 figure and an
 * 18px grey label. A bright border moves from card to card while the section
 * is on screen, as the reference's highlight does. The reference shows
 * statistics; these are plain benefit words, not measured results.
 */
export function Benefits({ items = benefits, note = "Benefits described in general terms. This preview shows no measured results." }: { items?: typeof benefits; note?: string }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [on, setOn] = useState(1);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setOn((n) => (n + 1) % items.length), 2400);
    return () => window.clearInterval(t);
  }, [inView, reduced, items.length]);

  return (
    <section aria-label="Benefits" className="pt-[42px] pb-20">
      <div ref={ref} className="relative mx-auto w-full max-w-[1425px] px-6">
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {items.map((b, i) => (
            <li key={b.big}>
              <Reveal delay={i * 80}>
                <div className={`rounded-[20px] p-px transition-colors duration-700 ${on === i ? "bg-[linear-gradient(135deg,rgb(255_255_255/0.55),rgb(255_255_255/0.05)_60%)]" : "bg-white/[0.08]"}`}>
                  <div className="flex h-[168px] flex-col items-center justify-center gap-2 rounded-[19px] bg-[#09090b] min-[1100px]:h-[168px]">
                    <div className="flex items-center gap-2.5">
                      {b.icon}
                      <h2 className="m-0 text-[40px] leading-[1.1] font-bold text-white min-[1100px]:text-[46px] min-[1100px]:leading-[50.6px]">{b.big}</h2>
                    </div>
                    <p className="m-0 text-lg leading-[1.5] text-white/50">{b.label}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="absolute inset-x-6 top-full m-0 mt-5 text-center text-xs leading-4 text-white/30">{note}</p>
      </div>
    </section>
  );
}

/* ---------- Creators (sample profiles) ---------- */

const creators: { name: string; note: string; from: string; to: string }[] = [
  { name: "Maya Lens", note: "Sample profile", from: "#f59e0b", to: "#ef4444" },
  { name: "Studio North", note: "Sample profile", from: "#38bdf8", to: "#6366f1" },
  { name: "The Daily Gist", note: "Sample profile", from: "#34d399", to: "#0ea5e9" },
  { name: "Chef Arlo", note: "Sample profile", from: "#f472b6", to: "#f59e0b" },
  { name: "Kai Builds", note: "Sample profile", from: "#a78bfa", to: "#ec4899" },
  { name: "Nova Fit", note: "Sample profile", from: "#22d3ee", to: "#10b981" },
  { name: "Pine & Pixel", note: "Sample profile", from: "#fb7185", to: "#8b5cf6" },
  { name: "Orbit Talks", note: "Sample profile", from: "#facc15", to: "#fb923c" },
];

const brands = ["NORTHWIND", "lumina", "Orbital", "Fable&Co", "BRIGHTLY", "Quillbox", "Harbor", "Tandem"];

/**
 * "Used by" strip: a row of 152x88 creator slides over a row of 60px brand
 * wordmarks, each sliding the opposite way and fading at both ends. The
 * reference names real channels and logos; these are invented sample
 * profiles and wordmarks, labelled as such.
 */
export function Creators({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="creators-title" className={`pt-20 max-[767px]:pt-10 ${compact ? "pb-20" : "pb-[130px] max-[767px]:pb-16"}`}>
      <div className="mx-auto flex w-full max-w-[1204px] flex-col gap-6 px-6">
        <h2 id="creators-title" className="m-0 text-center text-base leading-7 font-medium tracking-[-0.02em] text-white/50">
          Built for creators and teams like these (sample profiles for illustration)
        </h2>
        <div className="flex flex-col gap-8">
          <Marquee label="Sample creators" listClassName="gap-0" className="[&>div]:[animation-duration:55s]">
            {creators.map((c) => (
              <li key={c.name} className="flex h-[88px] w-[152px] flex-none flex-col items-center gap-1.5 text-center">
                <span className="grid size-10 place-items-center rounded-full text-sm font-bold text-black/80 ring-2 ring-white/15" style={{ backgroundImage: `linear-gradient(135deg, ${c.from}, ${c.to})` }} aria-hidden="true">
                  {c.name.charAt(0)}
                </span>
                <span className="text-xs leading-4 font-semibold text-white/90">{c.name}</span>
                <span className="text-xs leading-4 text-white/40">{c.note}</span>
              </li>
            ))}
          </Marquee>
          <Marquee label="Sample brands" reverse listClassName="gap-0" className="[&>div]:[animation-duration:60s]">
            {brands.map((b) => (
              <li key={b} className="flex h-[60px] w-[152px] flex-none items-center justify-center text-lg font-bold tracking-wide text-white/45">
                {b}
              </li>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

/* ---------- Applications: tagged vertical videos ---------- */

const tags: { tag: string; clip: string }[] = [
  { tag: "Vlog", clip: "tag-vlog" },
  { tag: "Podcast", clip: "tag-podcast" },
  { tag: "Coaching", clip: "tag-coaching" },
  { tag: "Entertainment", clip: "tag-entertainment" },
  { tag: "Livestreaming", clip: "tag-livestream" },
  { tag: "Education", clip: "tag-education" },
  { tag: "Motivational speech", clip: "tag-motivational" },
  { tag: "Finance", clip: "tag-finance" },
  { tag: "Marketing webinar", clip: "tag-webinar" },
];

/**
 * "No more shooting or buying B-Roll." A 42px/600 headline (the last two lines
 * grey), then a row of 200x408 items (a 35px pill label over a 200x357 video
 * with a 10px radius) 40px apart, sliding left at a steady 30s per loop.
 */
export function Applications() {
  return (
    <section aria-labelledby="apps-title" className="py-20">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col gap-[60px] px-6 max-[767px]:gap-10">
        <h2 id="apps-title" className="mx-auto my-0 w-full max-w-[960px] text-center text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
          No more shooting or buying B-Roll.
          <br />
          <span className="text-white/50">
            Instantly add quality B-Roll with ClipForge.
            <br />
            Perfect for any video type.
          </span>
        </h2>
      </div>
      <Marquee label="Video types" listClassName="gap-10 pr-10" className="mt-[60px] max-[767px]:mt-10 [&>div]:[animation-duration:30s]">
        {tags.map((t) => (
          <li key={t.tag} className="flex w-[200px] flex-none flex-col items-center gap-[16px]">
            <span className="rounded-full bg-[#1c1c1c] px-4 py-2 text-sm leading-[19px] font-semibold whitespace-nowrap text-white">{t.tag}</span>
            <Clip n={t.clip} className="aspect-[200/357] w-full rounded-[10px]" />
          </li>
        ))}
      </Marquee>
    </section>
  );
}

/* ---------- The input again, under a 24px heading ---------- */

/** "Add B-Roll to your video in under 1 minute": a 24px grey heading over the input demo. */
export function InputBand({ children }: { children?: ReactNode }) {
  return (
    <section aria-label="Try B-Roll" className="py-[90px] max-[767px]:py-14">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-6 px-6">
        <h2 className="m-0 text-center text-xl leading-[1.28] font-medium tracking-[-0.05em] text-white/50 min-[768px]:text-2xl">
          Add B-Roll to your video in under 1 minute
        </h2>
        <BrollInput ctaLabel="Add B-Roll Now" />
        {children}
      </div>
    </section>
  );
}
