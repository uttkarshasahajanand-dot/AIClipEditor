import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { StatusBoard, UpcomingList } from "@/components/products/CalendarBoard";
import { CalendarDemo, PostCards } from "@/components/products/CalendarVisuals";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Content Calendar: plan and schedule your posts | ClipForge AI",
  description: "Plan a week of posts on a month, week and day calendar and drag them between days. A ClipForge front-end demo: scheduling is simulated and nothing is posted.",
};

const FEATURES = [
  { icon: "calendar", title: "Month, week and day", text: "Zoom out to see the whole month, or in on a single day with every post listed in order." },
  { icon: "drag", title: "Drag to reschedule", text: "Pick up a scheduled post and drop it on another day. Keyboard users get Earlier day and Later day buttons." },
  { icon: "grid", title: "Platform at a glance", text: "Every post carries its platform icon and a colour edge, so a full week stays easy to read." },
  { icon: "clock", title: "A status on every post", text: "Scheduled, Publishing, Published and Failed, each clearly labelled as a demo." },
  { icon: "history", title: "History alongside", text: "A history view keeps every post and its result together, with search and filters." },
  { icon: "retry", title: "Retry what failed", text: "A failed post can be tried again, or cancelled, from its detail view." },
];

const FLOW = [
  { title: "Create the posts", text: "Send clips to the composer and choose platforms, captions and a time." },
  { title: "See them on the calendar", text: "Each scheduled post appears on its day, ready to review with the rest of the week." },
  { title: "Rearrange the plan", text: "Drag posts between days until the week is balanced across platforms." },
  { title: "Let the statuses update", text: "While the page is open, the demo moves posts through Publishing to Published." },
];

const FAQ = [
  { q: "Does the calendar publish my posts?", a: "No. ClipForge is a front-end demo. Scheduled posts are stored in your browser and their status changes are simulated. Nothing is sent to a real social network." },
  { q: "Can I drag posts to another day?", a: "Yes. Scheduled posts can be dragged onto any day in the month and week views. Selecting a post also gives you Earlier day and Later day buttons." },
  { q: "Why can't I move some posts?", a: "Only posts that are still Scheduled can be moved. Published and failed posts are part of history." },
  { q: "Where are my scheduled posts kept?", a: "In this browser's local storage. They are not uploaded, and they stay until you reset the demo data." },
  { q: "Do the dates on this page change?", a: "Yes. The sample calendar starts from today's date in your browser, so it always shows a current week." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_40%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[52rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Content Calendar</p>
            <h1 className={H1}>See the whole week. <Glow>Plan it in a drag.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Every scheduled post on one calendar. Switch between month, week and day, then drag posts to the day that works.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Plan your content</StartCta><Ghost href="#board">See the status board</Ghost></div>
          </div>
          <Reveal className="mt-14 md:mt-20"><CalendarDemo /></Reveal>
          <Note className="mt-4 text-center">Try it: switch views, filter by platform, drag a Scheduled post to another day, or select one and use the buttons. Nothing is posted.</Note>
        </div>
      </section>

      <Section id="board" tone="alt">
        <Head eyebrow="Status board" title={<>Draft, scheduled, <Glow>published, failed.</Glow></>} text="The same posts, grouped by where they are. Schedule a draft, retry a failed post or send one back, and filter by platform." />
        <Reveal><StatusBoard /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Scheduled posts" title={<>Every post, <Glow>one clear status.</Glow></>} text="A post is Scheduled, Publishing, Published or Failed, and every label says Demo where it could be mistaken for a real result." />
        <PostCards />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Up next" title={<>Your next posts, <Glow>in order.</Glow></>} text="Change a date and the list reorders itself. This list is separate from the calendar above." />
        <Reveal><UpcomingList /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Scheduling workflow" title="From idea to a full week." />
        <Steps items={FLOW} variant="row" />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Content organization" title="A calendar that stays readable." text="Platform colours, statuses and history keep a busy plan easy to scan." />
        <FeatureGrid items={FEATURES} />
      </Section>

      <Section>
        <Head eyebrow="Benefits" title="Plan once, then stop thinking about it." />
        <div className="grid gap-3 min-[768px]:grid-cols-3">
          {[["One view for every platform", "Instagram, TikTok, YouTube, Facebook, LinkedIn and X sit side by side on the same days."], ["Balance the week", "Spot two posts landing on the same day and move one with a drag."], ["Less guesswork", "Statuses and history show what went out, what is waiting and what needs another try."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}><div className="h-full rounded-2xl bg-lp-card p-7 ring-1 ring-lp-line"><h3 className="m-0 text-[19px] font-semibold tracking-tight">{t}</h3><p className="m-0 mt-3 text-[15px] leading-relaxed text-lp-muted">{d}</p></div></Reveal>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Give every clip <Glow>a day to land.</Glow></>} text="Open the Studio calendar, which runs on the same posts and the same drag-and-drop, and plan a week of your own." label="Plan your content" second={{ label: "Explore AI Clip Generator", href: "/products/ai-clip-generator" }} posters={["scene-vlogger", "scene-presenter", "podcast"]} />
    </ProductShell>
  );
}
