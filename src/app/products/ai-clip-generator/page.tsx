import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CompareStrip, ReframeDemo, TrimDemo, UploadRun } from "@/components/products/ClipGenDemo";
import { ClipCards, Detection, Formats, Transformation } from "@/components/products/ClipGenVisuals";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps, UseCases } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "AI Clip Generator: turn long videos into short clips | ClipForge AI",
  description: "See how ClipForge turns one long recording into a ranked set of short, captioned clips. A front-end demo: analysis is simulated and runs on sample clips.",
};

const FEATURES = [
  { icon: "sparkles", title: "Ranked moments", text: "Every moment gets a score and a category, so the strongest hooks and stories rise to the top of the list." },
  { icon: "film", title: "A stack of clips, not one", text: "One upload becomes several finished clips you can scan, compare and pick from." },
  { icon: "edit", title: "Captions already on", text: "Each clip arrives with editable captions, so you start from something close to done." },
  { icon: "grid", title: "Framed for phones", text: "Clips are laid out vertically by default, with square and landscape available when a platform asks for them." },
  { icon: "scissors", title: "Yours to adjust", text: "Open any clip in the editor to move its start and end, rename it or restyle the captions." },
  { icon: "history", title: "Hours back", text: "Reviewing a ranked list is faster than scrubbing a timeline, and it is easier to see what is worth keeping." },
];

const STEPS = [
  { title: "Upload a long video", text: "Drop in a podcast, interview, webinar or stream. It opens in your browser with its length and size." },
  { title: "Let the analysis run", text: "ClipForge works through reading, scoring and cutting. In this demo that run is simulated, and it shows each stage." },
  { title: "Review the ranked clips", text: "Browse clips by score, category or length. Hover a card to play it and select the ones you want." },
  { title: "Edit and send them out", text: "Trim, restyle captions and reframe, then download or schedule the clips from the same workspace." },
];

const CASES = [
  { title: "Podcasters", text: "Pull the quotable minute out of every episode and share it the same day.", img: "podcast" },
  { title: "Creators", text: "Turn one upload into a week of Shorts, Reels and TikToks.", img: "scene-vlogger" },
  { title: "Marketing teams", text: "Make each webinar and launch talk work harder than one recording.", img: "wall-webinar" },
  { title: "Educators", text: "Cut lessons into short ideas people actually finish watching.", img: "wall-teacher" },
  { title: "Interview shows", text: "Surface the strongest answer from a long conversation.", img: "ed-interview" },
  { title: "Streamers", text: "Catch the highlight while the stream is still fresh.", img: "gaming" },
];

const FAQ = [
  { q: "Does the AI Clip Generator really analyze my video?", a: "Not in this preview. ClipForge is a front-end demo, so the analysis is simulated: the stages, scores and clips you see are generated from sample logic and nothing is read from your video or sent anywhere." },
  { q: "What does a clip score mean?", a: "A score is a number from 0 to 100 that ranks clips against each other. In the demo the numbers are sample data, so use them to see how ranking would look rather than as a prediction." },
  { q: "How long can the source video be?", a: "The Studio accepts files up to 4 GB. Longer, talk-led recordings suit the workflow best, because they hold more moments to choose from." },
  { q: "Which file types can I upload?", a: "MP4, MOV, M4V, WebM, MKV and AVI. The Studio checks the file before it starts and explains the problem if the file is not a video." },
  { q: "Can I change a clip after it is generated?", a: "Yes. Each clip opens in the editor, where you can trim it, rename it, switch the aspect ratio and edit the captions." },
  { q: "Where do my videos go?", a: "Nowhere. In the demo your video is previewed in your own browser and your project is stored in this browser only." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[56rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />AI Clip Generator</p>
            <h1 className={H1}>One long video. <Glow>A stack of clips</Glow> worth posting.</h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[40rem]`}>Upload a recording and ClipForge scores the strongest moments, then cuts each one into a short, captioned clip you can review, edit and publish.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row">
              <StartCta>Upload a video</StartCta>
              <Ghost href="#try">Try it below</Ghost>
            </div>
            <Note className="mt-5">Product demo. The analysis is simulated and runs on sample footage.</Note>
          </div>
          <Reveal className="mt-14 md:mt-20"><div id="try" className="mx-auto max-w-[1100px] scroll-mt-24"><UploadRun /></div></Reveal>
        </div>
      </section>

      <Section id="transformation" tone="alt">
        <Head eyebrow="The transformation" title={<>42 minutes in, <Glow>5 clips out.</Glow></>} text="Moments light up on the timeline, and each one becomes a vertical clip. Pick any to follow it through." />
        <Reveal><Transformation /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Highlight detection" title={<>How a moment becomes <Glow>a clip.</Glow></>} text="Each moment is scored on how it opens, how it moves and whether it makes sense on its own. Pick one to see the breakdown." />
        <Reveal><Detection /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Clip previews" title={<>Browse the results <Glow>like a contact sheet.</Glow></>} text="These four clips come from the Studio's sample project. Hover a card to play it, and select the ones you would keep." />
        <ClipCards />
      </Section>

      <Section>
        <Head eyebrow="Vertical conversion and captions" title={<>Landscape in. <Glow>Vertical out.</Glow></>} text="Slide the frame to keep the speaker centred and switch the caption style. The preview follows live." />
        <Reveal><ReframeDemo /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Editing" title={<>Every clip is <Glow>yours to adjust.</Glow></>} text="Move the start and end, or rename the clip. The Studio gives you the full editor." />
        <Reveal><TrimDemo /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Features and benefits" title="Less scrubbing. More of your best material." />
        <FeatureGrid items={FEATURES} />
      </Section>

      <Section tone="alt">
        <div className="grid gap-12 min-[1024px]:grid-cols-[1fr_1.2fr] min-[1024px]:gap-20">
          <Head eyebrow="How it works" title={<>From upload to <Glow>ready clips.</Glow></>} text="Four steps, all in one workspace." />
          <Steps items={STEPS} />
        </div>
      </Section>

      <Section>
        <Head eyebrow="The difference" title={<>The same job, <Glow>a lot less of it.</Glow></>} />
        <Reveal><CompareStrip /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Supported formats" title="Bring the recording you already have." />
        <Reveal><Formats /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Use cases" title="Made for talk-led video." />
        <UseCases items={CASES} />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Your next clips are already <Glow>in your footage.</Glow></>} text="Open the Studio and run the sample video to see the whole flow, from upload to a ranked set of clips." label="Upload a video" second={{ label: "Explore Video Repurposing", href: "/products/video-repurposing" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
