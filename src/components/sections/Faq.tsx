"use client";

import { useEffect, useId, useRef, useState } from "react";

const faqs = [
  {
    q: "How does ClipForge AI work?",
    a: "ClipForge AI analyzes your video, picks the most engaging moments from the long recording, rearranges them into a short clip and polishes it with dynamic captions, automatic reframing and smooth transitions so the clip feels coherent and ends on a clear call to action.",
  },
  {
    q: "What types of videos can I upload?",
    a: "ClipForge AI is built for long-form video of all kinds: talking-head content like podcasts and interviews, webinars, vlogs and streams. It looks at the speech, the visuals and the tone of the whole video to find the best moments, and you can describe a specific moment in plain language to clip it.",
  },
  {
    q: "Which languages are supported?",
    a: "Language support is still being finalized for this preview. The full list of supported languages will be published here before launch.",
  },
  {
    q: "Can I add captions?",
    a: "Yes. ClipForge AI adds captions to your clips automatically, and you can edit the text, timing and style freely in the editor.",
  },
  {
    q: "Is ClipForge AI free to use?",
    a: "This site is a frontend preview of ClipForge AI. Accounts, billing and plans are not live yet, and the pricing shown on this page is illustrative. Final plans will be announced at launch.",
  },
  {
    q: "I have more questions!",
    a: "ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available.",
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const content = useRef<HTMLDivElement>(null);

  /* Open to the measured height, close back to 0: a max-height transition. */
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
    <div className="group rounded-[10.08px] border border-white/10 bg-transparent transition-[border-color,background-color] duration-200 ease-[ease] hover:border-transparent hover:bg-white/[0.18] motion-reduce:transition-none sm:rounded-[20px]">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-2 p-4 text-left text-[14.08px] leading-[17px] font-medium text-white sm:gap-6 sm:p-6 sm:text-[24px] sm:leading-[27px] sm:font-semibold"
        >
          <span className="sm:max-w-[38.44rem]">{q}</span>
          <svg
            viewBox="0 0 20 21"
            fill="none"
            aria-hidden="true"
            className={`size-[0.88rem] flex-none transition-transform duration-200 ease-[ease] motion-reduce:transition-none sm:size-5 ${open ? "rotate-180" : ""}`}
          >
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M3.75 7.82 10 14.07l6.25-6.25" />
          </svg>
        </button>
      </h3>
      <div
        ref={content}
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        style={{ maxHeight: 0 }}
        className="overflow-hidden transition-[max-height] duration-200 ease-[ease] motion-reduce:transition-none"
      >
        <div className="px-4 pb-4 sm:px-6 sm:pb-6">
          <p className="m-0 text-[14.08px] leading-[normal] text-white/50 sm:text-base sm:leading-6 sm:tracking-[-0.03125em]">{a}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Measured on the reference at 1440px: 80px section padding, a 48px centered
 * headline, and a 800px list 60px below it with 16px between items. Each item
 * is an outlined 20px-radius row (1px border at 10% white, 24px padding, 24px
 * semibold question, chevron 20px). All items start closed and several can be
 * open at once. Hover fills the row with 18% white and hides its border; the
 * answer opens with a 0.2s max-height transition and the chevron turns 180
 * degrees in 0.2s. On phones the padding is 16px, the radius 10px, the
 * question 14px medium and the gap under the headline 16px.
 */
export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 py-[30px] sm:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
        <div className="flex flex-col gap-4 text-center sm:gap-[60px]">
          <h2
            id="faq-title"
            className="text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-white sm:text-[48px] sm:leading-[51.84px] sm:tracking-[-0.528px]"
          >
            Got questions?
          </h2>
          <div className="mx-auto flex w-full max-w-[50rem] flex-col gap-4 text-left">
            {items.map((f) => (
              <Item key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
