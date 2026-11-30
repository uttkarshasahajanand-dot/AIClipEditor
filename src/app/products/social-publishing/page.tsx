import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { NativePreviews, StatusFlow } from "@/components/products/PublishDemo";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { CoverPicker, Dashboard, RuleCards, ScheduleDemo } from "@/components/products/PublishVisuals";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Social Publishing: prepare and schedule posts | ClipForge AI",
  description: "Choose platforms, tune captions, pick a cover and schedule posts from one composer. A ClipForge front-end demo: publishing is simulated and nothing is posted.",
};

const BENEFITS = [
  { icon: "send", title: "One composer, many platforms", text: "Prepare a post for Instagram, TikTok, YouTube, Facebook, LinkedIn and X in a single place." },
  { icon: "alert", title: "Limits shown as you type", text: "The caption counter checks the shortest limit among the platforms you picked and warns you early." },
  { icon: "edit", title: "Captions and hashtags per post", text: "Adjust the wording for each platform instead of pasting one caption everywhere." },
  { icon: "film", title: "A cover that fits", text: "Choose the frame people see first and add a line of cover text." },
  { icon: "calendar", title: "Post now or plan ahead", text: "Send immediately in the demo, or place the post on a day and time." },
  { icon: "history", title: "A clear status for every post", text: "Every post keeps a status, so you can see what is scheduled, sent or needs another try." },
];

const FLOW = [
  { title: "Pick the clips", text: "Select one or more clips from your project to post." },
  { title: "Choose the platforms", text: "Connect demo accounts and switch each platform on or off for this post." },
  { title: "Write and check", text: "Edit the caption and hashtags, pick a cover and read the platform limits." },
  { title: "Publish or schedule", text: "Send it now, or choose a day and time. Each post then shows its status." },
];

const FAQ = [
  { q: "Does ClipForge really post to social media?", a: "No. This is a front-end demo with simulated connections. Nothing is ever sent to Instagram, TikTok, YouTube, Facebook, LinkedIn or X, and every status is labelled Demo." },
  { q: "Do I need to log in to each platform?", a: "Not in the demo. Accounts are switches that simulate a connection, with no password, login or permission requested." },
  { q: "How are the caption limits decided?", a: "They are the limits the Studio's composer uses for each platform, such as 280 characters for X. The counter warns you when a caption is over a limit." },
  { q: "Can I schedule a post for later?", a: "Yes. Choose Schedule, pick a day and time, and the post appears on the content calendar with a Scheduled (Demo) status." },
  { q: "What happens to a scheduled post?", a: "While the page is open, the demo moves scheduled posts through Publishing to Published when their time arrives. Nothing leaves your browser." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_75%_30%,rgb(255_255_255/0.05),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="grid items-end gap-8 min-[1024px]:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Social Publishing</p>
              <h1 className={H1}>Prepare once. <Glow>Post to every feed.</Glow></h1>
            </div>
            <div>
              <p className={LEAD}>Choose where a clip goes, tune the caption for each platform, pick a cover and send it or schedule it. The composer below works; the sending is simulated.</p>
              <div className="mt-7 flex flex-col gap-3 min-[520px]:flex-row"><StartCta>Start publishing</StartCta><Ghost href="#previews">See the previews</Ghost></div>
            </div>
          </div>
          <Reveal className="mt-12 md:mt-16"><Dashboard /></Reveal>
          <Note className="mt-4">Try it: switch platforms, edit the caption past a limit, then press the publish button. Nothing is posted.</Note>
        </div>
      </section>

      <Section id="previews" tone="alt">
        <Head eyebrow="One clip, five posts" title={<>See each post <Glow>before it goes.</Glow></>} text="Write the caption once and watch it laid out the way Reels, TikTok, Shorts, Facebook and LinkedIn each show it." />
        <Reveal><NativePreviews /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Publishing workflow" title={<>From clip to <Glow>posted,</Glow> in four steps.</>} />
        <Steps items={FLOW} variant="row" />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Platform rules" title="Each feed has its own limits." text="The composer knows the shape, caption length and clip length each platform prefers, so you find out before you post." />
        <RuleCards />
      </Section>

      <Section>
        <Head eyebrow="Cover selection" title={<>Choose the frame <Glow>people see first.</Glow></>} text="Pick a still from the clip and add a line of text. The post preview updates as you choose." />
        <Reveal><CoverPicker /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Scheduling" title="Pick a day. Pick a time." text="Dates start from today in your browser. Scheduled posts land on the content calendar." />
        <Reveal><ScheduleDemo /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Post status" title={<>Always know <Glow>where a post is.</Glow></>} text="Every post carries a status from draft to published. In the demo the statuses say Demo, because nothing is actually sent." />
        <Reveal><StatusFlow /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Benefits" title="Everything in one composer." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section>
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Send every clip <Glow>where it belongs.</Glow></>} text="Open the Studio, connect the demo accounts and run a post through the composer, from caption to status." label="Start publishing" second={{ label: "Explore the Content Calendar", href: "/products/content-calendar" }} posters={["scene-vlogger", "podcast", "scene-speaker"]} />
    </ProductShell>
  );
}
