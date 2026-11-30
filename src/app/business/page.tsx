import type { Metadata } from "next";
import { BeforeAfter } from "@/components/business/BusinessFlow";
import { FiveStepFlow, HeroVisual, PublishChoice, Repurposing } from "@/components/business/BusinessLanding";
import { BusinessCta, WorkflowCompare } from "@/components/business/BusinessMore";
import { Glow } from "@/components/landing/shared";
import { PresetGallery } from "@/components/products/CaptionDemo";
import { Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "ClipForge for business: turn long videos into short clips | ClipForge AI",
  description: "Upload a webinar, interview or product video, generate short clips, edit them and publish or schedule them. A front-end demo on sample footage: analysis and publishing are simulated, and the page says so.",
};

const BENEFITS = [
  { icon: "history", title: "Save hours of editing", text: "Reviewing a ranked list of clips is quicker than searching a long timeline for the good parts." },
  { icon: "film", title: "Publish more from the same video", text: "One recording becomes a set of clips in the shapes each platform wants." },
  { icon: "calendar", title: "Post consistently", text: "Line clips up ahead of time, so your channels keep moving week after week." },
  { icon: "scissors", title: "A simpler workflow", text: "Upload, clip, edit and schedule in one place instead of across several tools." },
  { icon: "sparkles", title: "Reuse what you already have", text: "Webinars, demos and interviews already hold the next month of posts." },
  { icon: "undo", title: "Stay in control", text: "Edit the trim, captions and framing of any clip, and revert it whenever you like." },
];

const FAQ = [
  { q: "How does ClipForge help businesses repurpose long videos?", a: "You upload a webinar, interview, demo or campaign film, and ClipForge turns it into a ranked set of short clips you can edit, caption and prepare for each platform. In this demo, the analysis that finds the clips is simulated and runs on sample footage." },
  { q: "How are the clips chosen?", a: "The workflow scores moments and ranks them, so the strongest ones come first. In the demo these scores are sample data, so treat them as an illustration of how ranking would look." },
  { q: "Can I edit a clip before it goes out?", a: "Yes. You can trim it, change the caption style and words, switch the aspect ratio and move the framing, and you can revert a clip to how it started." },
  { q: "Which platforms can I publish to?", a: "Instagram Reels, YouTube Shorts, TikTok, Facebook and LinkedIn, each with its own shape and caption limit shown in the composer." },
  { q: "Does it really post to my social accounts?", a: "Not in this demo. Connections are simulated switches and nothing is ever sent to a social network, so every status on the site reads Demo." },
  { q: "Can I schedule posts for later?", a: "Yes. Choose a day and time and the post appears on the content calendar. Scheduling is simulated in the demo." },
  { q: "What kinds of video work best?", a: "Talk-led recordings such as webinars, interviews, presentations, product demonstrations and testimonials hold the most clips worth pulling out." },
  { q: "Where do my videos go?", a: "Nowhere. In the demo a video is previewed in your own browser and your project is stored in this browser only." },
  { q: "How can I talk to the team?", a: "Use the Talk to our team button, which opens the contact form." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-20 md:pt-24 md:pb-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[56rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />ClipForge for business</p>
            <h1 className={H1}>One long video. <Glow>A month of social content.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[40rem]`}>Upload a webinar, interview or product video. ClipForge finds the strongest moments, cuts them into short clips, and helps you publish or schedule them across your channels.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Start creating clips</StartCta><Ghost href="#repurposing">See how it works</Ghost></div>
            <Note className="mt-5">Product demo on sample footage. Analysis and publishing are simulated.</Note>
          </div>
          <Reveal className="mt-14 md:mt-20"><HeroVisual /></Reveal>
        </div>
      </section>

      <Section tone="alt">
        <Head eyebrow="One video, many pieces" title={<>One recording becomes <Glow>a whole set of clips.</Glow></>} text="Choose a kind of video and drag the divider to see a single long recording turn into short, platform-ready clips." center />
        <BeforeAfter />
      </Section>

      <Section id="repurposing">
        <Head eyebrow="Business video repurposing" title={<>The videos you already make <Glow>hold the next posts.</Glow></>} text="Webinars, demonstrations, interviews, presentations, testimonials and campaign films all have moments worth sharing on their own." />
        <Reveal><Repurposing /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="The workflow" title={<>From upload to <Glow>scheduled post.</Glow></>} text="Five steps, in one place." center />
        <FiveStepFlow />
      </Section>

      <Section>
        <Head eyebrow="Content production" title={<>More content, <Glow>without cutting every clip by hand.</Glow></>} text="Press the button to run both workflows side by side on the same job." />
        <WorkflowCompare />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Ready to post" title={<>Every clip arrives <Glow>captioned and framed.</Glow></>} text="Pick a caption look and the sample clip restyles at once. Framing and platform shapes are set for you, and you can change any of it." />
        <Reveal><PresetGallery /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Social media publishing" title={<>Publish now, <Glow>or line it up for later.</Glow></>} text="Choose the platforms, pick a time and see the posts lined up for Instagram, YouTube, TikTok, Facebook and LinkedIn." />
        <Reveal><PublishChoice /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Benefits" title={<>Why teams turn long videos <Glow>into clips.</Glow></>} text="Qualitative benefits only. No customer results or percentages are claimed on this page." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section>
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." text="Plain answers about what works in the demo." center />
          <Reveal><Faq items={FAQ} /></Reveal>
          <Note className="mt-6 text-center">No customers, logos, testimonials or statistics appear on this page, because there are none to show.</Note>
        </div>
      </Section>

      <BusinessCta />
    </ProductShell>
  );
}
