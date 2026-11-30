import type { Metadata } from "next";
import { Faq, Head, Reveal, Section } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { Glow } from "@/components/landing/shared";
import { PricingTop } from "@/components/pricing/PricingTop";
import { HowItWorks, PricingCta, Upgrade } from "@/components/pricing/PricingSections";

export const metadata: Metadata = {
  title: "Pricing: plans measured in source hours | ClipForge AI",
  description: "Proposed ClipForge AI plans from Free to Enterprise, with monthly and yearly billing and a full feature comparison. A front-end demo: nothing can be bought and limits are not enforced.",
};

const FAQ = [
  { q: "Is ClipForge AI free to use?", a: "Yes. The Studio demo is free and runs entirely in your browser. The Free plan on this page describes a proposed tier with 1 source hour a month, and it needs no card." },
  { q: "What is included in the Free plan?", a: "Up to 6 clips per video, 9:16 and 1:1 shapes, karaoke captions, the trim and caption editor, 720p export with a ClipForge mark, and projects kept for 7 days. These are proposed limits." },
  { q: "Can I actually subscribe today?", a: "No. ClipForge is a front-end demo. There is no payment, no billing and no subscription. The plan buttons open a free demo account, and the pricing here is a proposal for how the product could be offered." },
  { q: "What happens when I reach my source-hour limit?", a: "In the proposed design, new uploads would wait until your hours reset next month, or until you move to a larger plan. Clips you have already made stay available for as long as your plan keeps projects." },
  { q: "Can I upload long videos?", a: "Yes. The Studio accepts files up to 4 GB today. Proposed plans raise the per-file upload size from 2 GB on Free to 10 GB on Pro and Business." },
  { q: "Can I download clips without a watermark?", a: "In the proposal, Free exports carry a small ClipForge mark and paid plans do not. In the demo, downloads are a recording of the player and do not include captions." },
  { q: "Which social platforms can I publish to?", a: "The composer prepares posts for Instagram, TikTok, YouTube, Facebook, LinkedIn and X, with each platform's caption and length limits. Connections in the demo are simulated." },
  { q: "Does ClipForge generate captions automatically?", a: "The captions in the demo are sample text on sample clips, which you can edit and restyle. Automatic transcription from your own audio is not part of the demo." },
  { q: "Can I change plans later?", a: "In the proposal you could move up or down at any time, with the change applying from the next billing period. Because nothing is billed in the demo, there is nothing to switch yet." },
  { q: "Is yearly billing cheaper?", a: "In the proposal, yes: paying yearly saves 17% to 25% depending on the plan. Use the Monthly and Yearly switch at the top to see both prices." },
  { q: "Do you offer team plans?", a: "The proposed Business plan is priced per seat with a shared workspace, roles, brand kits and a team calendar. Larger organizations would use Enterprise, which is sized to the team." },
  { q: "Does ClipForge publish videos automatically?", a: "Not today. The scheduler and the publishing statuses are simulated in your browser, and nothing is ever sent to a real social network." },
];

export default function Page() {
  return (
    <ProductShell>
      <PricingTop />

      <Section tone="alt">
        <Head eyebrow="How pricing works" title={<>Pay for the video <Glow>you bring.</Glow></>} text="Only the first step is metered. Analysis and editing are included on every plan, and publishing is limited by accounts and scheduling." />
        <HowItWorks />
      </Section>

      <Section>
        <Head eyebrow="Why upgrade" title={<>More hours is the <Glow>smaller reason.</Glow></>} text="Most people move up for the workflow around the clips: more shapes, more platforms, a calendar and a team." />
        <Upgrade />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." text="Short, honest answers about the plans and about what the demo does today." center />
          <Reveal><Faq items={FAQ} /></Reveal>
        </div>
      </Section>

      <PricingCta />
    </ProductShell>
  );
}
