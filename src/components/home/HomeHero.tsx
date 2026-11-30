"use client";

import { START_HREF } from "@/data/home";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { HeroProductDemo } from "./HeroProductDemo";
import { Em, GhostButton, LimeButton, PlatformIcon, PlayGlyph } from "./primitives";

/** Smoothly scrolls to a section on the page, unless the visitor prefers reduced motion. */
export function useScrollTo() {
  const reduced = useReducedMotion();
  return (id: string) => (e: { preventDefault: () => void }) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
}

export function HomeHero() {
  const scrollTo = useScrollTo();
  return (
    <section className="relative overflow-hidden bg-hm-bg pt-8 pb-16 text-hm-ink md:pt-14 md:pb-24">
      <div aria-hidden="true" className="hm-grain pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_55%_at_50%_0%,#000,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(123_156_255/0.16),transparent)]" />

      <div className="relative mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="grid items-end gap-8 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
          <h1 className="hm-rise m-0 text-[clamp(2.5rem,7.2vw,6.3rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-balance min-[1024px]:col-span-8">
            Turn every long video into content <Em className="text-hm-lime">worth watching.</Em>
          </h1>
          <div id="get-started" className="hm-rise scroll-mt-24 min-[1024px]:col-span-4 min-[1024px]:pb-3" style={{ animationDelay: "120ms" }}>
            <p className="m-0 max-w-[34rem] text-[17px] leading-[1.55] text-hm-ink/65 md:text-[18px]">
              ClipForge AI finds your best moments, turns them into scroll-stopping short videos, adds captions, and prepares them for every platform.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row">
              <LimeButton href={START_HREF}>Start creating for free</LimeButton>
              <GhostButton href="#demo" onClick={scrollTo("demo")}>
                <span className="grid size-6 place-items-center rounded-full bg-hm-ink/15 transition-colors duration-300 group-hover:bg-hm-lime group-hover:text-hm-bg">
                  <PlayGlyph className="ml-px size-3" />
                </span>
                Watch how it works
              </GhostButton>
            </div>
          </div>
        </div>

        <div className="hm-rise mt-10 md:mt-14" style={{ animationDelay: "240ms" }}>
          <HeroProductDemo />
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between">
          <p className="m-0 font-mono text-[11.5px] tracking-[0.12em] text-hm-ink/55 uppercase">Built for podcasts / interviews / webinars / streams</p>
          <div className="flex items-center gap-5 text-hm-ink/55" aria-label="Platforms clips are prepared for">
            {["instagram", "tiktok", "youtube", "facebook", "linkedin"].map((p) => (
              <PlatformIcon key={p} id={p} className="size-[18px]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
