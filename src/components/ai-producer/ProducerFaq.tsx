"use client";

import { useId, useState } from "react";

const faqs = [
  {
    q: "What is AI Producer?",
    a: "AI Producer is ClipForge's concept for editing a video by chatting with AI: you add raw footage of someone talking to camera, optionally add a style reference, and describe the edit you want. This page is a front-end demonstration, so no editing takes place yet.",
  },
  {
    q: "What footage works best?",
    a: "A video of one person talking to camera, as an MP4, MOV or WebM file with clear speech. The upload box on this page accepts those three formats.",
  },
  {
    q: "What is a reference, and do I need one?",
    a: "A reference is optional. Pick a style preset from the gallery, paste a link to a video from YouTube, TikTok or Instagram, or upload one, and it is shown as the style you want to recreate. In this demonstration it is only recorded in the page, not analyzed.",
  },
  {
    q: "Where does the editing happen?",
    a: "The plan is to open your project in Claude or ChatGPT through a ClipForge plugin, where you ask for the edit in your own words. That plugin does not exist yet, so the Send button here only shows a demo message.",
  },
  {
    q: "Can I use AI Producer as a desktop app?",
    a: "Not yet. The Download for Mac button is a placeholder for a future desktop app, and it does not download anything.",
  },
  {
    q: "Is AI Producer free?",
    a: "There are no accounts or billing in this preview, so nothing here costs anything. Pricing for the real feature has not been decided.",
  },
  {
    q: "What do I get at the end?",
    a: "In this demonstration you do not get an exported video, because nothing is processed. The intended result is a finished video file you can download or share.",
  },
];

/**
 * FAQ, measured on the reference at 1440px: a 48px gap above, a left column
 * with a 24px title and an 18px line, and a list of 24px-radius rows with
 * 24px padding (18px semibold question, 16px/26px answer). The first row is
 * open, only one stays open, the open row is tinted 5% white, rows fill on
 * hover, the answer opens over 0.2s and the chevron flips.
 */
export function ProducerFaq() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <section aria-labelledby="producer-faq-title" className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-9 px-4 pt-12 pb-20 min-[768px]:px-10 min-[1024px]:flex-row min-[1024px]:justify-between">
      <div className="flex w-full flex-col gap-3 min-[1024px]:max-w-[360px] min-[1024px]:flex-1">
        <h2 id="producer-faq-title" className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.6px] text-white">
          Got questions?
        </h2>
        <p className="m-0 text-lg leading-[22px] font-medium text-white/50">Everything you need to know about AI Producer.</p>
      </div>
      <ul className="m-0 flex w-full list-none flex-col p-0 min-[1024px]:max-w-[720px] min-[1024px]:flex-1">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li
              key={f.q}
              className={`relative rounded-3xl p-6 transition-colors duration-150 ${isOpen ? "bg-white/5" : "hover:bg-white/[0.03]"}`}
            >
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="text-lg leading-[21.8px] font-semibold text-white">{f.q}</span>
                <svg
                  viewBox="0 0 18 18"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`shrink-0 text-white transition-transform duration-200 ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none ${isOpen ? "-scale-y-100" : ""}`}
                >
                  <path d="m4.500 7 4.500 4.500L13.500 7" />
                </svg>
              </button>
              <div
                id={`${base}-a${i}`}
                role="region"
                aria-labelledby={`${base}-q${i}`}
                className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                  <p className={`m-0 pt-1.5 text-base leading-[26px] tracking-[-0.12px] text-white/50 transition-opacity duration-150 ${isOpen ? "opacity-100" : "opacity-0"}`}>
                    {f.a}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
