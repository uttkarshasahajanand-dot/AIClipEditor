import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Reveal, Section, StartCta, Steps } from "@/components/products/kit";
import { ConnectFlow, PublishPrep, SecurityPanel } from "@/components/products/ConnectedDemo";
import { AccountsPanel } from "@/components/products/ConnectedVisuals";
import { RuleCards } from "@/components/products/PublishVisuals";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Connected Accounts: choose where your clips go | ClipForge AI",
  description: "Link your social accounts once, then choose where each clip is published or scheduled. A ClipForge front-end demo: connections are simulated and nothing is ever posted.",
};

const STEPS = [
  { title: "Pick your platforms", text: "Instagram, TikTok, YouTube, Facebook, LinkedIn and X, each with its own shape and limits." },
  { title: "Connect each one", text: "In the demo this is a simulated switch. A real version would send you to the platform to approve access." },
  { title: "Choose per clip", text: "In the composer, switch each connected platform on or off for the clip you are posting." },
  { title: "Publish or schedule", text: "Send it now, or place it on the calendar. Disconnect a platform whenever you want." },
];

const CONTROL = [
  { icon: "send", title: "You choose every destination", text: "A connection only makes a platform available. Each post still asks where it should go." },
  { icon: "undo", title: "Disconnect in one click", text: "Switch a platform off and it disappears from the composer straight away." },
  { icon: "info", title: "Limits shown up front", text: "Caption length, clip length and the best shape are listed for each platform before you post." },
  { icon: "alert", title: "Honest about the demo", text: "No password, sign-in or permission is requested, and nothing is sent to any social network." },
];

const FAQ = [
  { q: "Does ClipForge really connect to my social accounts?", a: "No. ClipForge is a front-end demo, so a connection is a simulated switch saved in your browser. It never asks for a password or permission, and it cannot post anywhere." },
  { q: "Where are my connections stored?", a: "In this browser only. They are the same switches as the Accounts screen in the Studio, so connecting here shows up there." },
  { q: "Which platforms can I connect?", a: "Instagram Reels, TikTok, YouTube Shorts, Facebook Reels, LinkedIn and X. Each one has its own caption and length limits in the composer." },
  { q: "What would a real connection do?", a: "The plan is that you approve access on the platform itself, and ClipForge could then publish or schedule posts you choose. None of that exists in the demo." },
  { q: "Can I connect more than one account per platform?", a: "Not in the demo. Each platform has a single connection switch." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Connected Accounts</p>
            <h1 className={H1}>Connect once. <Glow>Choose where every clip goes.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Link your social accounts, then publish or schedule each clip to the platforms you pick. Try the connection switches below.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Open the Studio</StartCta><Ghost href="#connect-flow">See the connection flow</Ghost></div>
          </div>
          <Reveal className="mt-12 md:mt-16"><AccountsPanel /></Reveal>
        </div>
      </section>

      <Section id="connect-flow" tone="alt">
        <Head eyebrow="Connection flow" title={<>Add an account <Glow>in three steps.</Glow></>} text="Choose a platform, review what would be approved, then allow. This mock does what the Studio does: it flips the demo switch." />
        <Reveal><ConnectFlow /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="How it works" title={<>From connected to <Glow>published.</Glow></>} text="Four steps. The connection step is simulated in the demo, and the page says so." />
        <Steps items={STEPS} variant="row" />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Multi-platform publishing" title={<>Only what you connect <Glow>can be chosen.</Glow></>} text="Connected platforms can be ticked for a post. The others offer a Connect button right there." />
        <Reveal><PublishPrep /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="What each platform expects" title="Know the limits before you post." text="Once a platform is connected, the composer checks your post against these." />
        <RuleCards />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Control" title={<>You stay in <Glow>charge.</Glow></>} />
        <FeatureGrid items={CONTROL} cols={4} />
      </Section>

      <Section>
        <Head eyebrow="Permissions and security" title={<>Honest about <Glow>what is real.</Glow></>} text="What this demo does, and what a real connection would do." />
        <Reveal><SecurityPanel /></Reveal>
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Reveal><Faq items={FAQ} /></Reveal>
        </div>
      </Section>

      <CtaBand title={<>Connect, then <Glow>schedule the week.</Glow></>} text="Open the Studio, connect a demo account and run a clip through the composer to the calendar." label="Open the Studio" second={{ label: "Explore the Content Calendar", href: "/products/content-calendar" }} posters={["scene-vlogger", "podcast", "scene-presenter"]} />
    </ProductShell>
  );
}
