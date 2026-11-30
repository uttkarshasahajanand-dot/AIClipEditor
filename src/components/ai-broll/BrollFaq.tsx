"use client";

import { useEffect, useId, useRef, useState } from "react";

const faqs: { q: string; a: string[] }[] = [
  {
    q: "How does ClipForge work?",
    a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, automatic reframing and B-Roll so the clip feels coherent and ends on a clear call to action.", "This site is a front-end preview: the demos show the experience and do not process any video yet."],
  },
  {
    q: "What types of videos can I upload?",
    a: ["ClipForge is built for long-form video of all kinds: talking-head content like podcasts and interviews, vlogs, webinars and streams. ClipAnything extends this to sports, TV shows and footage with little or no dialogue."],
  },
  {
    q: "Which languages are supported?",
    a: ["Language support is still being finalized for this preview. The full list of supported languages will be published here before launch."],
  },
  {
    q: "Can I edit generated B-Roll?",
    a: ["That is the plan: drag and reframe the B-Roll, move it along the timeline by clicking and holding, and extend or trim it. Stock footage can never be extended past the length of the original clip. The editor in this preview is a demonstration."],
  },
  {
    q: "Can I regenerate AI B-Roll?",
    a: ["Yes, that is how it is designed to work: click the B-Roll you want to change, open the regeneration panel, revise the prompt and press Regenerate to get a fresh clip."],
  },
  {
    q: "Is the AI B-Roll copyright free?",
    a: ["Not in this preview. No B-Roll is generated here, and the footage on this page is licensed stock used only as illustration. Licensing for generated and stock B-Roll will be explained clearly before launch."],
  },
  {
    q: "Can I use stock B-Roll for commercial purposes?",
    a: ["Stock footage always follows the terms of the library it comes from, and you are responsible for reviewing those terms for anything you publish. ClipForge will link to the provider's licence once a footage provider is connected."],
  },
  {
    q: "Is ClipForge free to use?",
    a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final. Plans will be announced at launch."],
  },
  {
    q: "I have more questions!",
    a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."],
  },
];

export function Item({ q, a }: { q: string; a: string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const content = useRef<HTMLDivElement>(null);

  /* Open to the measured height, close back to 0. */
  useEffect(() => {
    const el = content.current;
    if (!el) return;
    el.style.maxHeight = open ? `${el.scrollHeight}px` : "0px";
    if (!open) return;
    const onResize = () => {
      el.style.maxHeight = `${el.scrollHeight}px`;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <div className="rounded-[20px] border border-white/[0.06] bg-[rgb(20_20_20/0.24)] transition-colors duration-200 hover:bg-white/[0.05]">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-6 text-left text-lg leading-[1.4] font-semibold text-white min-[768px]:px-6 min-[768px]:text-2xl min-[768px]:leading-9"
        >
          <span>{q}</span>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true" className={`flex-none transition-transform duration-200 ease-[ease] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.200" d="m4 7.500 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div ref={content} id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open} style={{ maxHeight: 0 }} className="overflow-hidden transition-[max-height] duration-300 ease-[ease] motion-reduce:transition-none">
        <div className="flex flex-col gap-3 px-5 pb-6 min-[768px]:px-6">
          {a.map((p) => (
            <p key={p} className="m-0 text-base leading-6 text-white/55">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * FAQ as on the reference: "Got questions?" (40px/500) on the left and nine
 * 802px rows on the right, each a 20px-radius 86px bar with a 24px/600
 * question, 16px apart. Several answers can be open at once, as there.
 */
export function BrollFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 pt-20 pb-24 min-[768px]:pb-40">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col gap-8 px-6 min-[992px]:flex-row min-[992px]:justify-between">
        <h2 id="faq-title" className="m-0 text-[32px] leading-[1.2] font-medium tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px] min-[992px]:w-[300px] min-[992px]:flex-none">
          Got questions?
        </h2>
        <div className="flex w-full min-w-0 flex-col gap-4 min-[992px]:max-w-[802px]">
          {faqs.map((f) => (
            <Item key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
