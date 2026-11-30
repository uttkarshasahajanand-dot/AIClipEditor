"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { capabilityItems } from "@/components/ai-broll/BrollAll";
import { Reveal } from "@/components/ui/Reveal";
import { Dv } from "./Dv";

/* ---------- Platform: eight cards ---------- */

const art = (title: string) => capabilityItems.find((c) => c.title === title)?.art;

const dubbingArt = (
  <span className="relative flex h-28 w-40 items-center justify-center" aria-hidden="true">
    <span className="absolute left-3 h-24 w-16 rounded-xl bg-[#2a2a2c] shadow-lg ring-1 ring-white/10" />
    <span className="absolute right-6 h-24 w-16 rounded-xl bg-[#333336] shadow-lg ring-1 ring-white/10" />
    <span className="absolute top-2 right-0 rounded-full bg-[#2a2a2c] px-2.5 py-1 text-[10px] leading-none font-medium text-white ring-1 ring-white/20">한국어</span>
    <span className="absolute bottom-2 left-0 rounded-full bg-[#2a2a2c] px-2.5 py-1 text-[10px] leading-none font-medium text-white ring-1 ring-white/20">English</span>
  </span>
);

type Card = { title: string; text: string; art: ReactNode; href?: string; current?: boolean };

const CARDS: Card[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", art: art("AI clipping"), href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", art: art("AI captioning"), href: "/#demo" },
  { title: "AI B-Roll", text: "Automatically add AI B-Roll to boost watch time", art: art("AI B-Roll"), href: "/features/ai-b-roll" },
  { title: "AI Dubbing", text: "Dub your video in your own voice", art: dubbingArt, href: "/features/ai-dubbing", current: true },
  { title: "AI voiceover", text: "Generate realistic speech with AI to increase video watch time", art: art("AI voiceover"), href: "/features/ai-video-editor" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in 1 click", art: art("Audio cleaning"), href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Automatically reframe your videos to 9:16, 16:9, or 1:1", art: art("AI reframe"), href: "/features/ai-reframe" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", art: art("Social media calendar"), href: "/#workflow" },
];

/** Eight cards in four columns (two rows); each links to an existing page or section. AI Dubbing, this page, is marked current. */
export function Platform() {
  return (
    <section aria-labelledby="dub-all-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col items-center gap-10 px-6">
        <Reveal className="flex max-w-[660px] flex-col gap-4 text-center">
          <h2 id="dub-all-title" className="m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.04em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
            Clip, edit, post, analyze.
            <br />
            All in one platform
          </h2>
          <p className="m-0 text-base leading-[1.5] text-white/50 min-[768px]:text-lg">No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform.</p>
        </Reveal>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-x-5 gap-y-4 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4">
          {CARDS.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={(i % 4) * 70}>
                <Link
                  href={c.href ?? "/"}
                  aria-current={c.current ? "page" : undefined}
                  className={`group flex min-h-[300px] flex-col rounded-2xl transition-[transform,background-color] duration-300 ease-out hover:-translate-y-1 ${c.current ? "bg-[#202022] ring-1 ring-white/15" : "bg-[#171718] hover:bg-[#1d1d1f]"}`}
                >
                  <span className="grid h-[180px] w-full place-items-center pt-6">
                    <span className="grid size-full origin-center place-items-center transition-transform duration-500 ease-out group-hover:scale-105">{c.art}</span>
                  </span>
                  <span className="flex flex-col gap-2 px-5 pb-6 text-center">
                    <span className="text-lg leading-[1.2] font-semibold text-white">{c.title}</span>
                    <span className="text-sm leading-[1.4] text-white/55">{c.text}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const FAQS: { q: string; a: string }[] = [
  { q: "Does voice cloning happen automatically?", a: "That is how ClipForge dubbing is designed to work: your voice is cloned from the source video with nothing to record or train. This page is a front-end preview, so no voice is cloned here." },
  { q: "What if my video has several speakers?", a: "Multi-speaker detection is meant to find each speaker in your footage and dub them all, so interviews and podcasts keep a distinct voice for each person. The demo above only shows the idea." },
  { q: "Can I edit the translation after dubbing?", a: "Yes, that is the plan: the translated transcript opens in the editor, editable line by line, and your subtitles update as you change it. Your dubbed audio stays as it was. Try the sample editor on this page." },
  { q: "How many languages can I dub into?", a: "The design covers 25 languages, listed on this page. Which of them ship first will be confirmed before launch." },
  { q: "What does dubbing cost?", a: "No pricing is final. Plans and credit costs will be announced at launch, and the credit numbers in the bulk demo are samples only." },
  { q: "What if my audio is too noisy to clone?", a: "Clean speech clones best. ClipForge is planned to offer audio cleaning first, so background noise does not carry into the cloned voice. Nothing is processed in this preview." },
  { q: "Can I dub a YouTube video?", a: "Pasting a link, uploading a file or pulling one from Google Drive is the intended flow. The input on this page checks the link and shows a demo: it does not fetch or dub anything." },
];

function Item({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  const content = useRef<HTMLDivElement>(null);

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
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left text-lg leading-[1.4] font-semibold tracking-[-0.025em] text-white min-[768px]:px-6 min-[768px]:py-6 min-[768px]:text-2xl min-[768px]:leading-[28.8px]"
        >
          <span>{q}</span>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true" className={`flex-none transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="m4 7.5 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div ref={content} id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open} style={{ maxHeight: open ? undefined : 0 }} className="overflow-hidden transition-[max-height] duration-300 ease-[ease] motion-reduce:transition-none">
        <p className="m-0 px-5 pb-6 text-base leading-6 text-white/55 min-[768px]:px-6">{a}</p>
      </div>
    </div>
  );
}

/** "Got questions?" centred over seven 704px rows, 20px radius; the first starts open. */
export function DubFaq() {
  return (
    <section id="faq" aria-labelledby="dub-faq-title" className="scroll-mt-28 py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[704px] flex-col gap-10 px-6 min-[768px]:px-0">
        <h2 id="dub-faq-title" className="m-0 text-center text-[28px] leading-[1.1] font-semibold tracking-[-0.04em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
          Got questions?
        </h2>
        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <Item key={f.q} {...f} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */

/** A rounded dark panel over a looping clip, with the closing line and one button back to the hero input. */
export function DubCta() {
  return (
    <section aria-labelledby="dub-cta-title" className="px-4 pt-6 pb-20 min-[768px]:px-6 min-[768px]:pb-[120px]">
      <div className="relative isolate mx-auto flex min-h-[460px] w-full max-w-[1324px] items-center justify-center overflow-hidden rounded-[24px] bg-[#111] px-6 py-16 min-[768px]:min-h-[567px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0">
            <Dv n="studio-vlog" className="size-full" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(rgb(9_9_11/0.78),rgb(9_9_11/0.62)_50%,rgb(9_9_11/0.82))]" />
        </div>
        <div className="flex w-full max-w-[640px] flex-col items-center gap-6 text-center">
          <h2 id="dub-cta-title" className="m-0 text-[36px] leading-[1.08] font-semibold tracking-[-0.053em] text-[#fafafa] min-[768px]:text-[64px] min-[768px]:leading-[69px]">
            Your voice. Every language. One click.
          </h2>
          <p className="m-0 text-base leading-6 text-white/65 min-[768px]:text-xl min-[768px]:leading-[30px]">Dub your next video in your own voice and publish it everywhere.</p>
          <div className="flex flex-col items-center gap-3">
            <a href="#dub-hero" className="inline-flex h-14 items-center justify-center rounded-full bg-[#fafafa] px-8 text-base leading-6 font-medium text-black transition-[transform,background-color] duration-200 hover:bg-white active:scale-[0.97]">
              Dub a video free
            </a>
            <p className="m-0 text-sm leading-5 text-white/60">No credit card required (preview: nothing is charged)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
