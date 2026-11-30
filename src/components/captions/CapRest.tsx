"use client";

import Link from "next/link";
import { useId } from "react";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { Eclip } from "@/components/ai-editor/Eclip";
import { CAP_DONE, CAP_STEPS, InputNotes } from "./CapHero";

/** "Drop your video & auto captioning in < 10 minutes": a 24px grey heading over the input demo and its notes. */
export function CapInputBand() {
  return (
    <section aria-label="Try captions" className="py-[90px] max-[767px]:py-14">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-6 px-6">
        <h2 className="m-0 text-center text-xl leading-[1.28] font-medium tracking-[-0.05em] text-white/50 min-[768px]:text-2xl">Drop your video &amp; auto captioning in &lt; 10 minutes</h2>
        <DubInput ctaLabel="Add captions now" steps={CAP_STEPS} doneText={CAP_DONE} />
        <InputNotes />
      </div>
    </section>
  );
}

/* ---------- FAQ (same rows as the AI B-Roll page) ---------- */

import { Item } from "@/components/ai-broll/BrollFaq";

const FAQS: { q: string; a: string[] }[] = [
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with animated captions, automatic reframing and B-Roll.", "This site is a front-end preview: the demos show the experience and do not process any video yet."] },
  { q: "What makes a good captions AI tool?", a: ["Accurate text, captions that follow the speaker's rhythm, templates that grab attention on every platform, and control over fonts and colors for brand consistency. Those are the goals for ClipForge captions; the numbers on this page are goals, not measured results."] },
  { q: "How would an auto caption app save time?", a: ["Instead of typing and timing every line by hand, the app is designed to read your video's audio and produce timed captions in minutes. You then edit words like a document. Nothing is transcribed in this preview."] },
  { q: "Can beginners use this caption app effectively?", a: ["That is the aim: upload a video, get animated captions, change a template if you like. The sample editors on this page (templates, fonts and colors, text editing) show how simple it is meant to feel."] },
  { q: "What video types work with a video captions app?", a: ["Podcasts, vlogs, gaming streams, tutorials, interviews and more are the intended use, from talking-head videos to action footage."] },
  { q: "Does the caption video app support multiple platforms?", a: ["Captions are designed to adapt to TikTok, YouTube Shorts, Instagram Reels, LinkedIn and Facebook layouts, so one video becomes platform-ready content. No publishing is connected yet."] },
  { q: "What types of videos can I upload?", a: ["ClipForge is built for long-form video of all kinds, and ClipAnything extends clipping to sports, TV shows and footage with little or no dialogue."] },
  { q: "Which languages are supported?", a: ["Language support is still being finalized for this preview. The reference plan is English, German, Spanish, French, Portuguese and 20 more; the final list will be published before launch."] },
  { q: "Can I add captions?", a: ["Yes, that is the point: captions are added automatically and every word can be changed, highlighted or removed. Try the text editor on this page."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export function CapFaq({ faqs = FAQS }: { faqs?: { q: string; a: string[] }[] }) {
  const id = useId();
  return (
    <section id="faq" aria-labelledby={`${id}-t`} className="scroll-mt-28 pt-20 pb-24 min-[768px]:pb-40">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col gap-8 px-6 min-[992px]:flex-row min-[992px]:justify-between">
        <h2 id={`${id}-t`} className="m-0 text-[32px] leading-[1.2] font-medium tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px] min-[992px]:w-[300px] min-[992px]:flex-none">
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

/* ---------- Final CTA over a wall of clips ---------- */

const columns: [string, string][] = [
  ["wall-vlog", "wall-gaming"],
  ["wall-podcast", "wall-finance"],
  ["wall-teacher", "wall-robot"],
  ["wall-lecturer", "wall-water"],
  ["wall-coach", "wall-concert"],
  ["wall-pod2", "wall-webinar"],
];

/**
 * A 516px band: a wall of six columns of real vertical clips under a dark
 * gradient, a 352px column with a 40px/500 headline, a 307x56 white pill and a
 * small line.
 */
export function CapCta({ title = "Add captions to your next clip" }: { title?: string }) {
  return (
    <section aria-labelledby="cap-cta-title" className="relative isolate flex min-h-[516px] items-center overflow-hidden bg-[#09090b] py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 flex gap-2 bg-black">
          {columns.map(([a, b], i) => (
            <div key={a} className={`flex min-w-0 flex-1 flex-col gap-2 ${i % 2 ? "-mt-10" : "-mt-3"} max-[767px]:[&:nth-child(n+4)]:hidden`}>
              <Eclip n={a} className="min-h-0 flex-[1.15]" />
              <Eclip n={b} className="min-h-0 flex-1" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(#09090b,rgb(9_9_11/0.7)_50%,#09090b)]" />
      </div>
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center px-6">
        <div className="flex w-full max-w-[352px] flex-col items-center gap-6 text-center">
          <h2 id="cap-cta-title" className="m-0 text-[32px] leading-[1.2] font-medium text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">
            {title}
          </h2>
          <div className="flex flex-col items-center gap-6">
            <Link href="/#get-started" className="inline-flex h-14 w-[307px] max-w-full items-center justify-center rounded-full bg-[#fafafa] px-6 text-base leading-6 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]">
              Get free clips
            </Link>
            <p className="m-0 text-base leading-6 text-white/60">No account needed in this preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
