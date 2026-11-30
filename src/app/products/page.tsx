import Link from "next/link";
import type { Metadata } from "next";
import { Tag } from "@/components/business/bizkit";
import { Glow } from "@/components/landing/shared";
import { BenefitsBento, EditPreview, FormatsStrip, WorkflowConsole } from "@/components/products/OverviewVisuals";
import { CtaBand, Ghost, Head, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { CARD, H1, LEAD } from "@/components/products/styles";
import { Icon } from "@/components/studio/ui";
import { STAGES } from "@/data/site-nav";

export const metadata: Metadata = {
  title: "Products: from one long video to a week of posts | ClipForge AI",
  description: "Upload a long video, generate short clips, edit and caption them, connect your accounts, then publish or schedule. A front-end demo on sample clips.",
};

const CHAPTERS = [
  { n: "01", title: "Upload and generate", text: "Bring in a long recording and get a ranked set of short clips. Each one is cut at a natural start and end, so you review moments instead of scrubbing a timeline.", i: 0 },
  { n: "02", title: "Edit and caption", text: "Trim every clip, fix the words, pick a caption style and choose the shape each platform wants, with the speaker kept in frame.", i: 1 },
  { n: "03", title: "Connect and publish", text: "Link your accounts, write each post, check the limits, then send it now or place it on the calendar for later.", i: 2 },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-12 md:pt-24 md:pb-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Products</p>
            <h1 className={H1}>One long video. <Glow>A week of posts.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Upload a long video, let AI cut it into short clips, polish them, then publish or schedule to the accounts you connect. Everything in one place.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Start free</StartCta><Ghost href="#workflow">See how it works</Ghost></div>
            <p className="m-0 mt-5 font-mono text-[11.5px] text-lp-muted">A front-end demo on sample clips. Nothing leaves your browser.</p>
          </div>
          <Reveal className="mt-12 md:mt-16"><div id="workflow" className="scroll-mt-24"><WorkflowConsole /></div></Reveal>
        </div>
      </section>

      {CHAPTERS.map((c, k) => {
        const s = STAGES[c.i];
        return (
          <Section key={c.n} tone={k % 2 === 0 ? "alt" : "base"}>
            <div className="grid gap-10 min-[1024px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1024px]:gap-14">
              <Reveal>
                <span className="font-mono text-[13px] text-lp-sky">{c.n}</span>
                <h2 className="m-0 mt-2 font-lp text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em]">{c.title}</h2>
                <p className="m-0 mt-4 max-w-[30rem] text-[16.5px] leading-relaxed text-lp-muted">{c.text}</p>
              </Reveal>
              <div className="grid gap-3 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-1 min-[1180px]:grid-cols-2">
                {s.items.map((it, i) => (
                  <Reveal key={it.href} delay={i * 70} className="h-full">
                    <Link href={it.href} className={`${CARD} group flex h-full flex-col justify-between gap-6 p-6 outline-none transition-colors duration-300 hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2`}>
                      <div><span className="grid size-10 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors duration-300 group-hover:bg-lp-blue group-hover:text-lp-bg"><Icon name={it.icon} className="size-5" /></span><h3 className="m-0 mt-5 text-[19px] font-semibold tracking-tight">{it.label}</h3><p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{it.text}</p></div>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-lp-sky transition-[gap] duration-200 group-hover:gap-2.5">Explore<span aria-hidden="true">&rarr;</span></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </Section>
        );
      })}

      <Section>
        <Head eyebrow="Try it" title={<>Edit a clip <Glow>right here.</Glow></>} text="Change the shape and the caption style on a sample clip. This is the same player the Studio uses." />
        <Reveal><EditPreview /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Why it helps" title={<>Less editing. <Glow>More publishing.</Glow></>} text="Built around one job: getting good clips out of long footage and in front of people." />
        <Reveal><BenefitsBento /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Built for the feed" title={<>Every platform, <Glow>every shape.</Glow></>} />
        <Reveal><FormatsStrip /></Reveal>
      </Section>

      <Section tone="alt">
        <Reveal>
          <div className={`${CARD} flex flex-col gap-5 p-6 md:p-8`}>
            <h2 className="m-0 font-lp text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-tight">What is real in this demo</h2>
            <ul className="m-0 grid list-none gap-4 p-0 min-[800px]:grid-cols-3">
              <li className="flex flex-col items-start gap-2"><Tag kind="demo" /><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">Editing, captions, reframing, the calendar and account switches all work in your browser.</p></li>
              <li className="flex flex-col items-start gap-2"><Tag kind="mockup">Simulated</Tag><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">Clip analysis and publishing are simulated. No AI runs and nothing is posted.</p></li>
              <li className="flex flex-col items-start gap-2"><Tag kind="planned" /><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">Real social connections and posting are the next step beyond this demo.</p></li>
            </ul>
          </div>
        </Reveal>
      </Section>

      <CtaBand title={<>Try the whole flow <Glow>on sample clips.</Glow></>} text="Open the Studio and run the sample video. Analysis and publishing are simulated, and nothing leaves your browser." label="Open the Studio" second={{ label: "See pricing", href: "/pricing" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
