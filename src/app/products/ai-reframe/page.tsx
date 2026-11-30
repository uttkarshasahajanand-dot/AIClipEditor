import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { LayoutLab, TrackingViz } from "@/components/products/ReframeDemo";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps, UseCases } from "@/components/products/kit";
import { FormatTable, FramingSteps, PositionLab, ReframeHero, Triptych } from "@/components/products/ReframeVisuals";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "AI Reframe: landscape to vertical and square | ClipForge AI",
  description: "Turn landscape recordings into vertical, square or portrait clips and keep the speaker in frame. A ClipForge front-end demo with a simulated, adjustable crop.",
};

const BENEFITS = [
  { icon: "grid", title: "Every shape you need", text: "Vertical 9:16, square 1:1, portrait 4:5 and landscape 16:9 from the same clip." },
  { icon: "user", title: "Speaker kept in frame", text: "Position the crop over the person talking, so they are never cut off at the edge." },
  { icon: "film", title: "Fill or fit", text: "Fill the frame for impact, or fit the whole shot over a soft blurred background." },
  { icon: "scissors", title: "No re-editing", text: "Reframing changes the crop, not the cut, so your trim and captions stay as they were." },
  { icon: "send", title: "Ready for each platform", text: "Choose the shape a platform prefers when you prepare the post." },
  { icon: "undo", title: "Easy to adjust", text: "Move the crop whenever you like, and revert to the original framing in one click." },
];

const FLOW = [
  { title: "Start from a clip", text: "Open any generated clip. It begins in the shape the platform prefers." },
  { title: "Choose the shape", text: "Pick 9:16, 1:1, 4:5 or 16:9, and fill the frame or fit the shot." },
  { title: "Check the position", text: "Watch where the crop sits and slide it over the speaker if it needs a nudge." },
  { title: "Send it on", text: "Move to captions and the composer. Your framing travels with the clip." },
];

const CASES = [
  { title: "Interviews and panels", text: "Turn a wide two-shot into a close vertical clip on whoever is speaking.", img: "ed-interview" },
  { title: "Webinars and talks", text: "Crop a recorded presentation down to the presenter for short posts.", img: "wall-webinar" },
  { title: "Podcasts on video", text: "Bring a wide studio shot into the frame of a phone.", img: "podcast" },
  { title: "Lessons", text: "Keep the teacher centred when a classroom recording becomes a clip.", img: "wall-teacher" },
  { title: "Vlogs and streams", text: "Re-frame a landscape stream for the vertical feeds your audience uses.", img: "scene-vlogger" },
  { title: "Events", text: "Pull a vertical highlight from a wide event recording.", img: "scene-presenter" },
];

const FAQ = [
  { q: "Does ClipForge track faces or bodies?", a: "Not in this preview. The crop in the demo follows a simulated path or the position you set by hand. There is no face or body tracking in this front-end demo." },
  { q: "Which shapes can I choose?", a: "9:16 vertical, 1:1 square, 4:5 portrait and 16:9 landscape. Each one can fill the frame or fit with a blurred background." },
  { q: "Will reframing change my trim or captions?", a: "No. Reframing only changes how the picture is cropped. The start, end and captions stay as you set them." },
  { q: "Is the reframed video a new file?", a: "The preview is drawn live in your browser. The demo does not render a new video file for the reframed shape." },
  { q: "Can I reposition the crop later?", a: "Yes. Open the clip in the editor and slide the subject position whenever you like." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_100%,rgb(255_255_255/0.05),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[54rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />AI Reframe</p>
            <h1 className={H1}>Landscape in. <Glow>Vertical out,</Glow> speaker kept in frame.</h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Turn a wide recording into a clip for phones. Watch the crop move with the speaker, then take over and place it yourself.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Reframe a video</StartCta><Ghost href="#tracking">See the subject path</Ghost></div>
          </div>
          <Reveal className="mx-auto mt-14 max-w-[1100px] md:mt-20"><ReframeHero /></Reveal>
          <Note className="mt-4 text-center">The crop follows a simulated path in this demo. Nothing is analyzed or uploaded.</Note>
        </div>
      </section>

      <Section tone="alt">
        <Head eyebrow="One moment, three shapes" title={<>16:9, 9:16 and 1:1 <Glow>from the same clip.</Glow></>} text="Pick the shape each platform prefers without going back to the original recording." center />
        <Triptych />
      </Section>

      <Section>
        <Head eyebrow="Subject positioning" title={<>Put the crop <Glow>exactly where you want it.</Glow></>} text="Drag the frame on the source and watch the vertical, square and portrait versions follow." />
        <PositionLab />
      </Section>

      <Section id="tracking" tone="alt">
        <Head eyebrow="Subject tracking" title={<>See where the crop <Glow>goes and why.</Glow></>} text="The speaker moves, the detection wobbles, and the crop glides. Change the smoothing to feel the difference." />
        <Reveal><TrackingViz /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Smart framing" title="How the framing works." text="Three ideas sit behind a good reframe. In this demo the position is simulated or set by hand." />
        <FramingSteps />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Layout" title={<>Fill the frame, <Glow>or fit the shot.</Glow></>} text="Two ways to put a wide scene in a narrow frame. Switch the shape and compare them directly." />
        <Reveal><LayoutLab /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Platform formats" title="The right shape for each feed." />
        <Reveal><FormatTable /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Benefits" title="A cleaner crop, with no re-editing." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section>
        <Head eyebrow="Workflow" title="From wide shot to vertical clip." />
        <Steps items={FLOW} variant="row" />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Use cases" title="Wide footage, narrow screens." />
        <UseCases items={CASES} />
      </Section>

      <Section>
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Make wide footage <Glow>fit every screen.</Glow></>} text="Open a clip in the Studio editor and slide the subject position to try the same crop yourself." label="Reframe a video" second={{ label: "Explore Social Publishing", href: "/products/social-publishing" }} posters={["scene-sofa-trio", "ed-interview", "wall-webinar"]} />
    </ProductShell>
  );
}
