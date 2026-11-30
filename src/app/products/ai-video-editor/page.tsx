import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { BeforeAfter, SafeZones, TranscriptTrim } from "@/components/products/EditorDemo";
import { AspectCompare, CaptionEditor, EditorMock, TimelineDemo } from "@/components/products/EditorVisuals";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "AI Video Editor: trim, reframe and caption every clip | ClipForge AI",
  description: "Fine-tune generated clips with a timeline, aspect ratios, subject positioning and caption editing. A ClipForge front-end demo with working controls on sample clips.",
};

const FEATURES = [
  { icon: "scissors", title: "Trim by dragging", text: "Move the start and end handles on the timeline, or type exact times. The part that is cut is dimmed." },
  { icon: "grid", title: "Four aspect ratios", text: "Switch between 9:16, 1:1, 4:5 and 16:9 and see the preview change at once." },
  { icon: "film", title: "Fill or fit", text: "Fill the frame, or fit the whole picture over a soft blurred background." },
  { icon: "user", title: "Subject position", text: "Slide the crop sideways so the speaker stays where you want them in the frame." },
  { icon: "edit", title: "Caption editing", text: "Correct the words, then choose karaoke, plain or one-word captions." },
  { icon: "sparkles", title: "Rename the clip", text: "Give every clip a title of your own, ready for the post." },
  { icon: "undo", title: "Revert any time", text: "Original values are kept, so you can undo your changes in one click." },
  { icon: "download", title: "Download a trimmed clip", text: "Record the trimmed range from the player as a video file. Captions are preview only." },
];

const FLOW = [
  { title: "Open a clip", text: "Pick any generated clip from the results and open it in the editor." },
  { title: "Trim and reframe", text: "Set the in and out points, choose a shape and position the subject." },
  { title: "Fix the captions", text: "Edit the words and pick a style so the clip reads the way you want." },
  { title: "Send it on", text: "Download the clip or move straight to the publishing composer." },
];

const FAQ = [
  { q: "Does the editor render a new video?", a: "Not for the preview. Reframing and captions are drawn live in the browser as a preview, so they are not burned into a file. The download records the trimmed range from the player." },
  { q: "Can I edit clips I did not generate?", a: "The editor works on the clips in your project, which come from the sample video or from a file you upload in this browser." },
  { q: "Are my edits saved?", a: "Yes, in this browser. Clips and their edits are stored locally, so they are there when you come back. They are not uploaded anywhere." },
  { q: "Can I undo a change?", a: "Yes. Revert restores the trim, shape, layout, position and title the clip started with." },
  { q: "Does it work on a phone?", a: "Yes. The editor stacks the preview above the controls on small screens, and the trim handles respond to touch." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_20%_20%,rgb(255_255_255/0.05),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="grid items-end gap-8 min-[1024px]:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />AI Video Editor</p>
              <h1 className={H1}>Finish every clip <Glow>without leaving the browser.</Glow></h1>
            </div>
            <div>
              <p className={LEAD}>Trim on a timeline, switch the shape, position the speaker and fix the captions. The controls below are the real editor, running on a sample clip.</p>
              <div className="mt-7 flex flex-col gap-3 min-[520px]:flex-row"><StartCta>Open the editor</StartCta><Ghost href="#before-after">See before and after</Ghost></div>
            </div>
          </div>
          <Reveal className="mt-12 md:mt-16"><EditorMock /></Reveal>
          <Note className="mt-4">Try it: change the shape, drag the subject slider or move the trim handles. Preview only; nothing is uploaded.</Note>
        </div>
      </section>

      <Section id="before-after" tone="alt">
        <Head eyebrow="Before and after" title={<>From raw frame <Glow>to ready to post.</Glow></>} text="Drag the divider to compare the unedited clip with the finished one." />
        <Reveal><BeforeAfter /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Timeline preview" title={<>Trim with <Glow>the timeline.</Glow></>} text="Frames, audio and caption blocks sit on separate tracks. Drag the handles to set where the clip starts and ends." />
        <Reveal><TimelineDemo /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Edit by reading" title={<>Trim by <Glow>choosing lines.</Glow></>} text="Prefer words to waveforms? Click the first and last lines you want to keep and the clip follows." />
        <Reveal><TranscriptTrim /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Aspect ratio and positioning" title={<>One clip, <Glow>four shapes.</Glow></>} text="Pick the shape each platform wants, then slide the subject so it never gets cropped out." center />
        <AspectCompare />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Caption editing" title="Fix a word in seconds." text="Click a line, type, and the preview updates. Switch the style without losing your edits." />
        <CaptionEditor />
      </Section>

      <Section>
        <Head eyebrow="Safe zones" title={<>Ready for <Glow>the feed.</Glow></>} />
        <Reveal><SafeZones /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Editing features" title="Everything you need to finish a clip." />
        <FeatureGrid items={FEATURES} cols={4} />
      </Section>

      <Section>
        <Head eyebrow="Workflow" title="From generated clip to ready to post." />
        <Steps items={FLOW} variant="row" />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Polish your clips <Glow>in one place.</Glow></>} text="Run the sample video in the Studio, open a clip and try the same controls on it." label="Open the editor" second={{ label: "Explore AI Reframe", href: "/products/ai-reframe" }} posters={["scene-sofa-trio", "ed-interview", "scene-speaker"]} />
    </ProductShell>
  );
}
