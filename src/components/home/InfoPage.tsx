import type { ReactNode } from "react";
import { LANDING_THEME } from "@/components/landing/theme";
import { HomeFooter } from "./HomeFooter";
import { HomeNavbar } from "./HomeNavbar";
import { Eyebrow } from "./primitives";

/** A plain page for About, Privacy and Terms, in the homepage look. */
export function InfoPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div style={LANDING_THEME} className="bg-hm-bg text-hm-ink">
      <HomeNavbar />
      <main className="mx-auto min-h-[60vh] w-full max-w-[760px] px-4 py-16 md:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="m-0 text-[clamp(2.2rem,6vw,4rem)] leading-[1] font-semibold tracking-[-0.04em]">{title}</h1>
        <div className="mt-8 flex flex-col gap-5 text-[16.5px] leading-relaxed text-hm-ink/70">{children}</div>
      </main>
      <HomeFooter />
    </div>
  );
}
