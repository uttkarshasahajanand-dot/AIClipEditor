import type { Metadata } from "next";
import { ContactForm } from "@/components/business/ContactForm";
import { Tag } from "@/components/business/bizkit";
import { Glow } from "@/components/landing/shared";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "Contact ClipForge AI: questions, demos and sales",
  description: "Get in touch about ClipForge AI. This is a preview of the contact form: it checks your entries in your browser and nothing is sent.",
};

const TOPICS = [
  ["Questions about the product", "What works in the demo today, and what is planned."],
  ["Teams and agencies", "How a shared workflow could fit the way you produce video."],
  ["Enterprise and volume", "Custom plans are a proposal, so tell us what you would need."],
];

export default function ContactPage() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg py-14 md:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_20%_0%,rgb(255_255_255/0.05),transparent)]" />
        <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-4 min-[960px]:grid-cols-[1fr_1.1fr] min-[960px]:gap-16 min-[1024px]:px-8">
          <div>
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Contact</p>
            <h1 className={H1}>Talk to the <Glow>ClipForge team.</Glow></h1>
            <p className={`${LEAD} mt-6 max-w-[34rem]`}>Tell us what you want to make and how your team works. This is a preview: the form checks your entries in the browser and does not send them.</p>
            <ul className="m-0 mt-10 flex list-none flex-col gap-3 p-0">
              {TOPICS.map(([t, d]) => <li key={t} className="rounded-xl bg-lp-card p-5 ring-1 ring-lp-line"><p className="m-0 text-[15px] font-semibold">{t}</p><p className="m-0 mt-1 text-[14px] leading-relaxed text-lp-muted">{d}</p></li>)}
            </ul>
            <p className="m-0 mt-6"><Tag kind="mockup">Preview form: nothing is sent</Tag></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </ProductShell>
  );
}
