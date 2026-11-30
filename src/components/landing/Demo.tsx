"use client";

import Link from "next/link";
import { StudioWindow } from "@/components/home/StudioShowcase";
import { Eyebrow, Glow, H2, useStartHref } from "./shared";
import { useAuth } from "@/lib/auth";

/** The real Studio interface, running on sample clips. Six working screens, plus a simulated analysis. */
/** The Studio components read the --hm-* tokens. Inside the landing page they are pointed at the landing palette, so the demo matches without touching the Studio's own theme. */
const STUDIO_THEME = { "--hm-bg": "#141414", "--hm-bg2": "#1A1A1A", "--hm-card": "#1F1F1F", "--hm-ink": "#FAFAFA", "--hm-lime": "#D6C3A0", "--hm-blue": "#D6C3A0", "--lp-line": "#2E2E2E", "--lp-text2": "#C4C4C4", "--lp-muted": "#8A8A8A", "--lp-blue": "#ECE8E0", "--lp-blue2": "#D6C3A0", "--lp-sky": "#D6C3A0" } as React.CSSProperties;

export function Demo() {
  const start = useStartHref();
  const { user } = useAuth();
  return (
    <section id="studio" className="relative scroll-mt-20 bg-lp-bg py-20 text-lp-ink md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lp-blue/50 to-transparent" />
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="grid gap-6 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-8">
            <Eyebrow>Try the product</Eyebrow>
            <h2 className={H2}>Not a mockup. <Glow>The actual studio.</Glow></h2>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-lp-ink/60 min-[1024px]:col-span-4">Every tab below is the real ClipForge Studio interface, running on sample clips. Trim a clip, restyle captions, pick platforms. It all responds.</p>
        </div>
        <div className="relative mt-10 min-[1024px]:mt-14" style={STUDIO_THEME}>
          <div aria-hidden="true" className="absolute -inset-x-6 -inset-y-8 -z-10 rounded-[48px] bg-[radial-gradient(60%_60%_at_50%_50%,rgb(255_255_255/0.06),transparent)]" />
          <StudioWindow
            accent="#D6C3A0"
            cta={
              <Link href={start} className="inline-flex h-11 flex-none items-center justify-center rounded-full bg-lp-blue hover:bg-lp-blue2 px-5 text-[14px] font-semibold text-lp-bg">
                {user ? "Open your studio" : "Create a free demo account"}
              </Link>
            }
          />
        </div>
      </div>
    </section>
  );
}
