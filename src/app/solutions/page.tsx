import Link from "next/link";
import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { CARD, H1, LEAD } from "@/components/products/styles";
import { Icon } from "@/components/studio/ui";
import { SOLUTION_GROUPS } from "@/data/site-nav";

export const metadata: Metadata = {
  title: "Solutions: ClipForge for every kind of video team | ClipForge AI",
  description: "How creators, publishers, marketing teams, agencies and industries could use ClipForge AI to turn long videos into short clips. A front-end demo.",
};

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-12 md:pt-24 md:pb-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Solutions</p>
            <h1 className={H1}>The same workflow, <Glow>whoever you make video for.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Pick the page closest to how you work. Each one shows how long recordings become short clips for that kind of team.</p>
            <div className="mt-9 flex justify-center"><StartCta>Open the Studio</StartCta></div>
          </div>
        </div>
      </section>

      <Section tone="alt">
        <Reveal>
          <Link href="/business" className={`${CARD} group flex flex-col gap-4 p-6 outline-none transition-colors duration-300 hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2 min-[800px]:flex-row min-[800px]:items-center min-[800px]:justify-between md:p-8`}>
            <div><p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky uppercase">For business</p><h2 className="m-0 mt-2 text-[24px] font-semibold tracking-tight">ClipForge for teams and businesses</h2><p className="m-0 mt-2 max-w-[40rem] text-[14.5px] leading-relaxed text-lp-muted">One workflow for a whole content operation: review, brand consistency, scheduling and what is planned for larger teams.</p></div>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium whitespace-nowrap text-lp-sky transition-[gap] duration-200 group-hover:gap-2.5">Explore business<span aria-hidden="true">&rarr;</span></span>
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-10 min-[1024px]:grid-cols-3">
          {SOLUTION_GROUPS.map((g) => (
            <div key={g.label}>
              <h2 className="m-0 mb-4 font-mono text-[11px] font-normal tracking-[0.14em] text-lp-muted uppercase">{g.label}</h2>
              <div className="flex flex-col gap-3">
                {g.items.map((it, i) => (
                  <Reveal key={it.href} delay={i * 60}>
                    <Link href={it.href} className={`${CARD} group flex items-start gap-4 p-5 outline-none transition-colors duration-300 hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2`}>
                      <span className="grid size-10 flex-none place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors duration-300 group-hover:bg-lp-blue group-hover:text-lp-bg"><Icon name={it.icon} className="size-5" /></span>
                      <span className="min-w-0"><span className="block text-[16px] font-semibold tracking-tight">{it.label}</span><span className="mt-1 block text-[14px] leading-snug text-lp-muted">{it.text}</span></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title={<>Not sure which fits? <Glow>Start with the Studio.</Glow></>} text="Run the sample video and see the workflow before you pick a page. Or tell us how your team works." label="Open the Studio" second={{ label: "Contact us", href: "/contact" }} posters={["podcast", "wall-webinar", "scene-vlogger"]} />
    </ProductShell>
  );
}
