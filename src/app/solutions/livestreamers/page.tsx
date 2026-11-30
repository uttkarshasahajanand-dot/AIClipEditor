import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { ClipTools, ClipWall, FormatFan, HighlightScan, MomentKinds, StreamHero, StreamPipeline, StreamWeek } from "@/components/livestreamers/StreamVisuals";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Livestreamers: turn hours of stream into short clips | ClipForge AI",
  description: "Upload a stream recording, find the highlights, edit the clips and publish or schedule them. A front-end demo on sample footage: analysis and publishing are simulated.",
};

const BENEFITS = [
  { icon: "history", title: "Stop scrubbing through hours", text: "Review a ranked list of highlights instead of watching the whole recording back." },
  { icon: "sparkles", title: "Find the memorable moments", text: "Hype, funny, clutch and story moments are marked for you, strongest first." },
  { icon: "film", title: "More short-form from every stream", text: "One long recording becomes a set of clips in the shapes each platform wants." },
  { icon: "scissors", title: "Higher output, same effort", text: "Captions, vertical framing and trims start from sensible defaults." },
  { icon: "calendar", title: "A steady social presence", text: "Line clips up across the week so your channels stay active even when you are offline." },
];

const FAQ = [
  { q: "How does ClipForge find highlights in a stream?", a: "You upload a recording and ClipForge scores moments and ranks them so the strongest come first. In this demo the analysis is simulated and runs on sample footage, so nothing is read from your video." },
  { q: "Does it connect to Twitch or YouTube?", a: "No. ClipForge works from a recording file you upload, such as an MP4 or MOV. There is no Twitch or YouTube import in the demo." },
  { q: "How long can the recording be?", a: "The Studio accepts files up to 4 GB. A very long stream may need to be saved in a smaller file first." },
  { q: "Are captions added automatically?", a: "Captions are on from the start and every line is editable. In the demo they are sample text, not a transcription of your stream." },
  { q: "Can I edit the clips?", a: "Yes. Trim them, restyle the captions, switch the shape and slide the frame toward the action or your face cam. Any clip can be reverted to how it started." },
  { q: "Which formats does it export for?", a: "9:16 vertical, 1:1 square, 4:5 portrait and 16:9 landscape, with the best shape suggested for each platform." },
  { q: "Which platforms can I publish to?", a: "YouTube Shorts, TikTok, Instagram Reels, Facebook, LinkedIn and X, each with its caption limit shown in the composer." },
  { q: "Does it really post for me?", a: "No. Connections and publishing are simulated in this front-end demo, and nothing is ever sent to a social network." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[54rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />For livestreamers</p>
            <h1 className={H1}>Hours of stream. <Glow>Minutes to your best clips.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[40rem]`}>Upload a recording and ClipForge finds the clutch plays, the funny reactions and the stories worth sharing, then cuts them into vertical clips you can publish or schedule.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Upload a stream</StartCta><Ghost href="#kinds">See the highlights</Ghost></div>
          </div>
          <Reveal className="mt-12 md:mt-16"><StreamHero /></Reveal>
          <Note className="mt-4 text-center">Sample footage and invented timestamps. Analysis is simulated in this demo.</Note>
        </div>
      </section>

      <Section id="kinds" tone="alt">
        <Head eyebrow="One stream, many clips" title={<>Every stream hides <Glow>a dozen short ones.</Glow></>} text="Exciting plays, funny reactions, skilled gameplay, good arguments and the moments people remember. Open a panel to see what each looks like." />
        <MomentKinds />
      </Section>

      <Section>
        <Head eyebrow="Stream content examples" title={<>Whatever you stream, <Glow>there is a clip in it.</Glow></>} text="Gaming highlights, funny moments, reactions, live discussions, tutorials, competitive play and memorable moments." />
        <ClipWall />
      </Section>

      <Section tone="alt">
        <Head eyebrow="AI highlight generation" title={<>It watches the whole recording <Glow>so you do not have to.</Glow></>} text="Press the button and watch a scan move through a sample stream, flagging the peaks that make good clips." />
        <Reveal><HighlightScan /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Clip editing" title={<>Finish each clip <Glow>your way.</Glow></>} text="Pick a tool and the same sample clip shows what it does." center />
        <Reveal><ClipTools /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Social media formats" title={<>One highlight, <Glow>every feed.</Glow></>} text="Each platform gets the shape and length it prefers." />
        <FormatFan />
      </Section>

      <Section>
        <Head eyebrow="The repurposing workflow" title={<>From recording <Glow>to scheduled post.</Glow></>} text="Six steps, one place." center />
        <StreamPipeline />
      </Section>

      <Section tone="alt">
        <Head eyebrow="A week from one stream" title={<>Stream once. <Glow>Post all week.</Glow></>} text="Pick a day to see the clip it could carry." />
        <Reveal><StreamWeek /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Benefits" title={<>More clips, <Glow>less scrubbing.</Glow></>} text="Qualitative benefits only. No viewer numbers or results are claimed on this page." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Reveal><Faq items={FAQ} /></Reveal>
        </div>
      </Section>

      <CtaBand title={<>Your best clips are already <Glow>in the last stream.</Glow></>} text="Open the Studio, run the sample recording and walk the whole way from upload to a scheduled clip." label="Upload a stream" second={{ label: "Explore AI Reframe", href: "/products/ai-reframe" }} posters={["gaming", "soccer", "scene-vlogger"]} />
    </ProductShell>
  );
}
