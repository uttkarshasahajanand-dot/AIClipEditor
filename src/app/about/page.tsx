import type { Metadata } from "next";
import { FrameStrip, JourneyFan, Problems, ValueCards } from "@/components/about/AboutVisuals";
import { Tag } from "@/components/business/bizkit";
import { Glow } from "@/components/landing/shared";
import { CtaBand, Ghost, Head, Note, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { CARD, H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "About ClipForge AI: long videos, short clips",
  description: "Why ClipForge AI exists, what it is trying to make easier, and what is real in this product preview. No invented team, history or statistics.",
};

const APPROACH = [
  { title: "Find the moments", text: "Software reads the whole recording and ranks the moments most likely to stand on their own, so you start with a shortlist instead of a timeline." },
  { title: "Shape each clip", text: "Every clip is framed for phones, with the speaker kept in view, and can be switched between vertical, square, portrait and landscape." },
  { title: "Finish it with care", text: "Captions are on from the start. You trim, restyle and correct them, and you can revert any clip to how it began." },
  { title: "Send it on", text: "Choose the platforms, check each one's limits, then publish or schedule. In this preview, that last step is simulated." },
];

export default function About() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[52rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />About ClipForge AI</p>
            <h1 className={H1}>Long videos hold <Glow>more than one story.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[40rem]`}>ClipForge AI exists to help people share the best moments of the video they have already recorded, without spending hours finding, cutting and reformatting them.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Try ClipForge AI</StartCta><Ghost href="#story">Read our story</Ghost></div>
          </div>
          <Reveal className="mt-14 md:mt-20"><FrameStrip /></Reveal>
        </div>
      </section>

      <Section id="story" tone="alt">
        <div className="grid gap-10 min-[1000px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1000px]:gap-20">
          <div className="min-[1000px]:sticky min-[1000px]:top-28 min-[1000px]:self-start">
            <Head eyebrow="Our story" title={<>Why ClipForge <Glow>exists.</Glow></>} />
            <div className="-mt-6 md:-mt-10"><Tag kind="mockup">The idea, not a company history</Tag></div>
          </div>
          <div className="flex flex-col gap-6 text-[18px] leading-[1.7] text-lp-text2 md:text-[19px]">
            {[
              "Most good video is long. A webinar, an interview, a podcast, a stream. Inside each one are a handful of moments that would work on their own as short clips: a clear answer, a funny aside, a lesson that stands alone.",
              "Finding those moments, cutting them, captioning them and fitting them to every feed is slow, repetitive work. So the footage stays where it was recorded, and most of it is never seen again.",
              "ClipForge starts from a simple idea: let software do the searching and the first cut, and leave the judgement to the person who made the video.",
              "This site is a front-end preview of that idea. Analysis, accounts and publishing are simulated, and we label them wherever they appear. We have no customers, team photos or statistics to show, so we do not show any.",
            ].map((t, i) => <Reveal key={i}><p className="m-0">{t}</p></Reveal>)}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-3 min-[900px]:grid-cols-2">
          {[["Our mission", "Make it simple to turn the video you already have into short clips worth sharing.", "01"], ["Our vision", "Every long recording reaches people in the shape they prefer, without hours of editing, and with the creator still in charge.", "02"]].map(([k, v, n], i) => (
            <Reveal key={k} delay={i * 90} className="h-full">
              <div className={`${CARD} group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:bg-lp-card2 md:p-10`}>
                <span aria-hidden="true" className="pointer-events-none absolute -top-6 -right-2 font-lp text-[clamp(7rem,16vw,12rem)] leading-none font-semibold tracking-[-0.06em] text-lp-ink/[0.05] transition-colors duration-500 group-hover:text-lp-ink/[0.09]">{n}</span>
                <p className="relative m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{k}</p>
                <p className="relative m-0 mt-10 max-w-[28rem] font-lp text-[clamp(1.5rem,2.8vw,2.1rem)] leading-[1.2] font-semibold tracking-[-0.025em]">{v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <Head eyebrow="The problem we solve" title={<>Long videos are hard <Glow>to share in short form.</Glow></>} text="Three things stand between a long recording and a steady stream of short clips." />
        <Problems />
      </Section>

      <Section>
        <div className="grid gap-12 min-[1024px]:grid-cols-[1fr_1.2fr] min-[1024px]:gap-20">
          <Head eyebrow="Our approach" title={<>AI does the searching. <Glow>You make the call.</Glow></>} text="Four steps, built so that software saves you time without taking the decisions away from you." />
          <Steps items={APPROACH} />
        </div>
      </Section>

      <Section tone="alt">
        <Head eyebrow="What we care about" title={<>The values behind <Glow>the product.</Glow></>} text="Principles we try to build by, and that you can check for yourself in the preview." />
        <ValueCards />
      </Section>

      <Section>
        <Head eyebrow="From one to many" title={<>One long video. <Glow>A clip for every feed.</Glow></>} text="Hover a clip to see which feed it is shaped for." center />
        <Reveal><JourneyFan /></Reveal>
      </Section>

      <Section tone="alt">
        <div className={`${CARD} grid gap-6 p-6 min-[900px]:grid-cols-3 md:p-10`}>
          <div className="min-[900px]:col-span-3"><h2 className="m-0 font-lp text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-tight">What is real in this preview</h2><p className="m-0 mt-2 max-w-[40rem] text-[15px] leading-relaxed text-lp-muted">We would rather tell you than let you guess. Pages across the site carry these three labels.</p></div>
          <div className="flex flex-col items-start gap-2"><Tag kind="demo" /><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">You can try it: editing, captions, reframing, the calendar and account switches all work in your browser.</p></div>
          <div className="flex flex-col items-start gap-2"><Tag kind="mockup" /><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">A drawing of an idea. Clip analysis and publishing are simulated, and nothing is posted.</p></div>
          <div className="flex flex-col items-start gap-2"><Tag kind="planned" /><p className="m-0 text-[14.5px] leading-relaxed text-lp-muted">Something we intend to build, such as real connections to social platforms. It does not exist yet.</p></div>
          <Note className="min-[900px]:col-span-3">No founders, team members, customers, testimonials or statistics appear on this page, because there are none to show.</Note>
        </div>
      </Section>

      <CtaBand title={<>See how one video becomes <Glow>many clips.</Glow></>} text="Open the Studio, run the sample video and follow it from upload to a scheduled clip." label="Try ClipForge AI" second={{ label: "Get in touch", href: "/contact" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
