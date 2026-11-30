import Link from "next/link";
import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { AudienceTabs, BranchDiagram, ContentMath, PlatformTabs } from "@/components/products/RepurposeVisuals";
import { CropWall, NextSteps, PostComposer } from "@/components/products/RepurposeDemo";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Video Repurposing: one recording, every format | ClipForge AI",
  description: "Turn one long video into platform-shaped posts for Reels, TikTok, Shorts, LinkedIn and Facebook. A ClipForge front-end demo running on sample clips.",
};

const BENEFITS = [
  { icon: "retry", title: "Edit once, post everywhere", text: "Cut the idea one time and prepare it for every platform from the same clip." },
  { icon: "grid", title: "The right shape for each feed", text: "Vertical, square or portrait, chosen per platform instead of one crop for everything." },
  { icon: "edit", title: "Captions and tags per post", text: "Write a caption and hashtags for each platform, with its own limits shown as you type." },
  { icon: "calendar", title: "Spread across the week", text: "Schedule the outputs on different days so one recording keeps your channels active." },
  { icon: "film", title: "One source of truth", text: "Every output points back to the clip it came from, so changes stay consistent." },
  { icon: "history", title: "A record of what went out", text: "History keeps every post and its status together in one place." },
];

const FLOW = [
  { title: "Pick the source", text: "Start from one recording, or from the clips you already generated from it." },
  { title: "Choose where it goes", text: "Select the platforms. Each one brings its own shape, caption limit and length." },
  { title: "Adjust each output", text: "Tweak the crop, caption and hashtags per platform without touching the others." },
  { title: "Schedule the week", text: "Place the posts on the calendar, or publish them straight away in the demo." },
];

const FAQ = [
  { q: "Does ClipForge post to my accounts?", a: "No. This is a front-end demo, so connections are simulated and nothing is ever sent to a real social network. Posts show a Demo status wherever it matters." },
  { q: "Is the repurposing done by AI?", a: "The workflow is real in the demo: you pick clips, platforms, crops and captions. The analysis that finds the clips is simulated, so the clips come from sample logic rather than from reading your video." },
  { q: "Can one clip go to several platforms?", a: "Yes. Select as many platforms as you like and the composer prepares one post per platform, each with its own caption, hashtags and schedule." },
  { q: "Will the same crop work everywhere?", a: "Not always, which is why each output can be framed separately. Vertical suits Reels, TikTok and Shorts; square and portrait suit feed posts." },
  { q: "Can I plan the posts across a week?", a: "Yes. Scheduled posts appear on the content calendar, where you can drag them between days." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_30%,rgb(255_255_255/0.05),transparent)]" />
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-4 min-[1100px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] min-[1100px]:gap-14 min-[1024px]:px-8">
          <div>
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Video Repurposing</p>
            <h1 className={H1}>One recording. <Glow>Every format</Glow> you post in.</h1>
            <p className={`${LEAD} mt-6 max-w-[34rem]`}>Turn a single long video into posts shaped for Reels, TikTok, Shorts, LinkedIn and Facebook, then plan them across the week.</p>
            <div className="mt-9 flex flex-col gap-3 min-[520px]:flex-row">
              <StartCta>Start repurposing</StartCta>
              <Ghost href="#compose">Try the composer</Ghost>
            </div>
            <Note className="mt-5">Product demo on sample footage. Nothing is posted.</Note>
          </div>
          <Reveal><BranchDiagram /></Reveal>
        </div>
      </section>

      <Section tone="alt">
        <Head eyebrow="One frame, four shapes" title={<>Cut once. <Glow>Framed for every feed.</Glow></>} text="Each platform wants a different shape. Slide the speaker and watch every crop follow, so nobody is cut out of frame." />
        <Reveal><CropWall /></Reveal>
      </Section>

      <Section id="compose">
        <Head eyebrow="Prepare every post" title={<>One clip. <Glow>A post for each platform.</Glow></>} text="Choose where it goes, tune each caption against that platform's own limit, then spread the posts across the week." />
        <Reveal><PostComposer /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Platform examples" title={<>Same idea, <Glow>shaped for each feed.</Glow></>} text="Choose a platform to see a sample post in its best format, with the limits the composer checks." />
        <PlatformTabs />
      </Section>

      <Section>
        <Head eyebrow="Repurposing workflow" title="Four steps from source to schedule." />
        <Steps items={FLOW} variant="row" />
      </Section>

      <Section tone="alt">
        <Head eyebrow="The arithmetic" title={<>One recording is <Glow>more posts</Glow> than it looks.</>} text="Move the slider and choose platforms to see how quickly a single video fills a content plan." />
        <Reveal><ContentMath /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Benefits" title="Repurposing without the repetition." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Use cases" title="Who gets the most from it." />
        <AudienceTabs />
      </Section>

      <Section>
        <Head eyebrow="From clips to posts" title={<>Connect, publish, <Glow>schedule.</Glow></>} text={<>Repurposing sits between your clips and your channels. Need the clips first? Start with the <Link href="/products/ai-clip-generator" className="text-lp-sky underline underline-offset-4">AI Clip Generator</Link>.</>} />
        <NextSteps />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Make one video <Glow>do the work of ten.</Glow></>} text="Open the Studio, run the sample video and send its clips to every platform in the demo composer." label="Start repurposing" second={{ label: "Explore Social Publishing", href: "/products/social-publishing" }} posters={["podcast", "scene-presenter", "scene-vlogger"]} />
    </ProductShell>
  );
}
