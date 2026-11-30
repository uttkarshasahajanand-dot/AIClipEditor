import type { Metadata } from "next";
import { ClientBoard, ClientWeek, ClientLanes, ClientSwitcher, OutputMultiplier, UseCaseIndex } from "@/components/agencies/AgencyVisuals";
import { PublishChoice } from "@/components/business/BusinessLanding";
import { Glow } from "@/components/landing/shared";
import { UploadRun } from "@/components/products/ClipGenDemo";
import { BeforeAfter } from "@/components/products/EditorDemo";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta } from "@/components/products/kit";
import { CropWall } from "@/components/products/RepurposeDemo";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Agencies: turn client videos into short clips | ClipForge AI",
  description: "Turn your clients' long videos into short clips, edit them and publish or schedule them. A front-end demo on sample footage: analysis and publishing are simulated, and client organization is a concept.",
};

const BENEFITS = [
  { icon: "history", title: "Save editing time", text: "Review a ranked list of moments instead of searching every client recording by hand." },
  { icon: "film", title: "Produce more for every client", text: "One long video becomes a set of clips, and the same steps repeat for the next client." },
  { icon: "retry", title: "Simpler repurposing", text: "Clip, caption, frame and schedule in one place instead of across several tools." },
  { icon: "calendar", title: "Consistent posting schedules", text: "Line clips up ahead of time so each channel keeps moving, week after week." },
  { icon: "sparkles", title: "Reuse what clients already have", text: "Webinars, podcasts and campaign films already hold the next month of posts." },
  { icon: "scissors", title: "Streamlined production", text: "The same trims, captions and shapes, applied the same way on every project." },
];

const FAQ = [
  { q: "How does ClipForge help agencies repurpose client videos?", a: "You upload a client's long video and ClipForge turns it into a ranked set of short clips you can edit, caption and prepare for each platform. In this demo the analysis is simulated and runs on sample footage." },
  { q: "Can I manage several clients?", a: "You can organize your own projects today, one per source video. Dedicated client workspaces, separate libraries per client and approval steps are planned ideas, and the workflow section on this page is a concept mockup." },
  { q: "Is there a client approval or review step?", a: "Not yet. The Studio is a single-user demo that stores its data in your browser. Sharing clips with clients for approval is not part of it." },
  { q: "Can I edit the clips before they go out?", a: "Yes. Trim them, restyle the captions, switch between vertical, square and portrait and move the frame. Any clip can be reverted to how it started." },
  { q: "Which platforms can I publish to?", a: "Instagram Reels, YouTube Shorts, TikTok, Facebook and LinkedIn, each with its caption limit shown in the composer." },
  { q: "Does it post to client accounts?", a: "No. Connections and publishing are simulated in this front-end demo, and nothing is ever sent to a social network." },
  { q: "Can I schedule posts across the week?", a: "Yes. Pick a day and time and the post appears on the content calendar, where you can drag it between days. Scheduling is simulated in the demo." },
  { q: "Where do client videos go?", a: "Nowhere. In the demo a video is previewed in your own browser and your project is stored in this browser only." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="grid items-end gap-8 min-[1024px]:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />For agencies</p>
              <h1 className={H1}>Every client video, <Glow>a month of clips.</Glow></h1>
            </div>
            <div>
              <p className={LEAD}>Turn long client recordings into short, captioned clips, then publish or schedule them. The same steps, for every client on your roster.</p>
              <div className="mt-7 flex flex-col gap-3 min-[520px]:flex-row"><StartCta>Start repurposing</StartCta><Ghost href="#clients">See the clips</Ghost></div>
            </div>
          </div>
          <Reveal className="mt-12 md:mt-16"><ClientLanes /></Reveal>
          <Note className="mt-4">Sample footage and invented clients. Analysis is simulated in this demo.</Note>
        </div>
      </section>

      <Section id="clients" tone="alt">
        <Head eyebrow="More clients, more content" title={<>Different clients, <Glow>the same fast route to clips.</Glow></>} text="Pick a client to see the clips their video becomes." />
        <ClientSwitcher />
      </Section>

      <Section>
        <Head eyebrow="Agency use cases" title={<>Whatever the client <Glow>sends you.</Glow></>} text="Podcasts, webinars, product videos, interviews, campaigns, testimonials and lessons each have clips worth pulling out." />
        <UseCaseIndex />
      </Section>

      <Section tone="alt">
        <Head eyebrow="AI clip generation" title={<>Drop in a client video. <Glow>Get ranked clips.</Glow></>} text="Try it with a sample video, or choose a file. A file you pick is only read for its name, size and length, in your browser." center />
        <Reveal><div className="mx-auto max-w-[1100px]"><UploadRun /></div></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Clip editing" title={<>Edit once. <Glow>Deliver every shape.</Glow></>} text="Slide the speaker and every format follows. Then compare the raw clip with the finished one." />
        <div className="flex flex-col gap-12 md:gap-16">
          <Reveal><CropWall /></Reveal>
          <Reveal><BeforeAfter /></Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Multi-client workflow" title={<>Keep every client <Glow>moving.</Glow></>} text="One row per client, one column per stage. Move a client's clips along, a step at a time." />
        <Reveal><ClientBoard /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Social media publishing" title={<>Publish now, <Glow>or schedule the week.</Glow></>} text="Choose the platforms and a time, and see the posts line up for Instagram, YouTube, TikTok, Facebook and LinkedIn." />
        <Reveal><PublishChoice /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Content calendar" title={<>Every client, <Glow>one week at a glance.</Glow></>} text="Filter by client and pick a post to see what goes out and when. Each cell is a scheduled clip." />
        <Reveal><ClientWeek /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Agency content production" title={<>One video becomes a set. <Glow>Repeat for every client.</Glow></>} text="Set how many clients you serve, how many videos each sends and how many clips you cut, and see the monthly total." />
        <OutputMultiplier />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Benefits" title={<>More output, <Glow>less repetition.</Glow></>} text="Qualitative benefits only. No client results or percentages are claimed on this page." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section>
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Reveal><Faq items={FAQ} /></Reveal>
        </div>
      </Section>

      <CtaBand title={<>Put your clients&apos; videos <Glow>to work.</Glow></>} text="Open the Studio, run the sample video and walk the whole way from upload to a scheduled clip." label="Start repurposing" second={{ label: "Talk to our team", href: "/contact" }} posters={["ed-interview", "wall-webinar", "scene-lifestyle"]} />
    </ProductShell>
  );
}
