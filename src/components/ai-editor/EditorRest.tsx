"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { capabilityItems } from "@/components/ai-broll/BrollAll";
import { Reveal } from "@/components/ui/Reveal";
import { Eclip } from "./Eclip";

const h2 = "m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]";

/* ---------- Benefits: four 285x354 cards ---------- */

const social = ["TikTok", "YouTube", "Reels", "Shorts", "X"];

const benefits: { title: string; text: string; visual: ReactNode }[] = [
  {
    title: "Easy for everyone",
    text: "AI video editing with intuitive tools to trim, add text overlays, and edit clips with no experience needed.",
    visual: (
      <>
        <Eclip n="ben-1" className="absolute inset-0" />
        <span className="absolute inset-x-3 bottom-3 flex justify-center gap-1.5 rounded-lg bg-black/55 px-2 py-1.5 text-[11px] leading-4 font-medium text-white backdrop-blur-md">
          <span>Trim</span>·<span>Text</span>·<span>Layout</span>
        </span>
      </>
    ),
  },
  {
    title: "Share everywhere instantly",
    text: "Get platform-ready videos in one click. Auto-resize clips for TikTok, YouTube Shorts, and Instagram Reels.",
    visual: (
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#2b2b2e,#171718_70%)]">
        <div className="flex flex-wrap justify-center gap-2 px-4">
          {social.map((s) => (
            <span key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-xs leading-4 font-medium text-white/85">
              {s}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Connect with your audience",
    text: "ClipForge is designed to find your most engaging moments and turn them into short clips that grow your reach.",
    visual: (
      <>
        <Eclip n="ben-3" className="absolute inset-0" />
        <span className="absolute top-3 left-3 rounded-md bg-black/55 px-2 py-1 text-[11px] leading-4 font-semibold text-[#3dd68c] backdrop-blur-md">Best moment</span>
      </>
    ),
  },
  {
    title: "Look professional every time",
    text: "ClipForge applies your brand colors, fonts, and logo to every video: studio quality, no studio budget.",
    visual: (
      <>
        <Eclip n="ben-4" className="absolute inset-0" />
        <span className="absolute top-3 left-3 grid size-12 place-items-center rounded-lg border-2 border-white/80 bg-white/10 text-center text-[9px] leading-3 font-bold text-white backdrop-blur-sm">YOUR LOGO</span>
      </>
    ),
  },
];

export function EditorBenefits() {
  return (
    <section aria-labelledby="benefits-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-12 px-6">
        <h2 id="benefits-title" className={`${h2} mx-auto max-w-[800px] text-center`}>
          The easiest AI video editor.
          <br />
          No technical skills required
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4">
          {benefits.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={(i % 4) * 70}>
                <div className="flex flex-col gap-3">
                  <div className="relative h-[240px] overflow-hidden rounded-[20px] bg-[#171718]">{b.visual}</div>
                  <div className="flex flex-col gap-[2px] min-[992px]:min-h-[102px]">
                    <h3 className="m-0 text-lg leading-[21.9px] font-semibold tracking-[-0.0075em] text-white">{b.title}</h3>
                    <p className="m-0 text-sm leading-[1.5] text-white/50">{b.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Two video players ---------- */

/**
 * Two 590x332 players, 20px apart, radius 20, with the browser's own controls
 * (not autoplaying, not muted by script: you press play). The reference shows
 * burned-in titles; here the title is an overlay, and the clips are stock.
 */
export function EditorVideos() {
  const players: { n: string; a: string; b: string; color: string }[] = [
    { n: "ed-studio", a: "EDITING", b: "ClipForge", color: "text-white" },
    { n: "ed-pod", a: "EDITING WITH", b: "ClipForge", color: "text-[#b583ff]" },
  ];
  return (
    <section aria-label="Editing videos" className="py-12 min-[768px]:py-20">
      <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 gap-5 px-6 min-[768px]:grid-cols-2">
        {players.map((p) => (
          <Reveal key={p.n}>
            <div className="relative aspect-[590/332] w-full overflow-hidden rounded-[20px] bg-black">
              <video
                controls
                playsInline
                preload="none"
                poster={`/ai-video-editor/posters/${p.n}.jpg`}
                src={`/ai-video-editor/videos/${p.n}.mp4`}
                aria-label={`Sample video: ${p.a} ${p.b}`}
                className="absolute inset-0 size-full object-cover"
              />
              <p aria-hidden="true" className={`pointer-events-none absolute top-5 left-6 m-0 text-[44px] leading-[0.95] font-black tracking-tight drop-shadow-[0_4px_12px_rgb(0_0_0/0.6)] min-[1100px]:text-[56px] ${p.color}`}>
                {p.a}
                <br />
                <span className="text-white">{p.b}</span>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Capabilities: eight 285x356 cards ---------- */

const capText: Record<string, string> = {
  "AI clipping": "Turn long videos into viral shorts in 1 click",
  "AI captioning": "Add animated captions to boost visual appeal and accessibility.",
  "Social media calendar": "Publish, schedule & manage all your social posts in one central location.",
  "AI B-Roll": "Automatically add relevant B-roll footage to boost watch time and engagement.",
  "AI voiceover": "Generate realistic speech to increase viewer retention.",
  Analytics: "Unlock growth insights by analyzing your video performance across platforms.",
  "Audio cleaning": "Remove filler words, pauses & enhance audio quality in 1 click.",
  "AI reframe": "Automatically reframe your videos to 9:16, 16:9, or 1:1 aspect ratios for any platform.",
};

export function EditorCapabilities() {
  return (
    <section aria-labelledby="cap-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-9 px-6">
        <div className="mx-auto flex max-w-[800px] flex-col gap-4 text-center">
          <h2 id="cap-title" className={h2}>
            Clip, edit, post, analyze.
            <br />
            All-in-one AI video editing software
          </h2>
          <p className="m-0 text-base leading-[26px] text-white/50">Stop juggling multiple apps. Get everything you need in one workflow, from clipping and captions to publishing and analytics, so a single tool handles your entire process.</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4">
          {capabilityItems.map((it, i) => {
            const inner = (
              <>
                <span className="grid h-[214px] w-full place-items-center">{it.art}</span>
                <span className="flex flex-col gap-1.5 px-4 pt-0 pb-6">
                  <span className="text-lg leading-[21.9px] font-semibold text-[#fafafa]">{it.title}</span>
                  <span className="text-sm leading-[22px] text-white/50">{capText[it.title] ?? it.text}</span>
                </span>
              </>
            );
            const cls = "flex min-h-[356px] flex-col rounded-2xl bg-[#191919] transition-[transform,background-color] duration-300 ease-out hover:-translate-y-1";
            return (
              <li key={it.title}>
                <Reveal delay={(i % 4) * 70}>
                  {it.href ? (
                    <Link href={it.href === "/features/ai-b-roll" ? it.href : it.href} className={`${cls} hover:bg-[#1f1f1f]`}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Which do I need ---------- */

const Check = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 flex-none text-[#3dd68c]">
    <path d="m3 8.500 3.200 3L13 4.500" />
  </svg>
);

function Product({ eyebrow, title, sub, points, cta, href }: { eyebrow: string; title: string; sub: string; points: string[]; cta: string; href: string }) {
  return (
    <li className="flex flex-col gap-9 rounded-[20px] bg-[#191919] p-7 min-[768px]:min-h-[337px]">
      <div className="flex flex-col gap-2">
        <p className="m-0 text-xs leading-4 font-semibold tracking-[0.08em] text-white/50 uppercase">{eyebrow}</p>
        <h3 className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.025em] text-white">{title}</h3>
        <p className="m-0 text-base leading-6 text-white/60">{sub}</p>
        <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
          {points.map((p) => (
            <li key={p} className="flex gap-2 text-sm leading-5 text-white/85">
              <Check />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <Link href={href} className="mt-auto inline-flex h-11 w-fit items-center justify-center rounded-full bg-white/10 px-5 text-sm leading-5 font-medium text-white transition-colors duration-200 hover:bg-white/20">
        {cta}
      </Link>
    </li>
  );
}

export function EditorProducts() {
  return (
    <section aria-labelledby="which-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-9 px-6">
        <div className="mx-auto flex max-w-[800px] flex-col gap-3 text-center">
          <h2 id="which-title" className={h2}>
            Which do I need
          </h2>
          <p className="m-0 text-base leading-[26px] text-white/50">AI Producer doesn&apos;t replace the editor: pick what fits the job. Same account, both included.</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[768px]:grid-cols-2">
          <Product
            eyebrow="Editing agent"
            title="ClipForge AI Producer"
            sub="Start with raw footage. Edit it into a publish-ready video"
            points={["Real footage in, no avatars or generated speakers", "Full edit with captions, b-roll, charts, and motion", "You direct the changes, it explains every decision"]}
            cta="Use AI Producer"
            href="/features/ai-producer"
          />
          <Product
            eyebrow="AI video editor"
            title="ClipForge Editor"
            sub="Start with any video. Edit and clip it yourself with AI-powered tools"
            points={["A full editor you drive: text-based editing, trim, and arrange", "AI captions, B-roll, auto-reframe, and filler-word removal built in", "Turn long videos into clips, then refine and publish anywhere"]}
            cta="Use ClipForge"
            href="/#ai-editor"
          />
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ: ten 800px rows ---------- */

const faqs: { q: string; a: string }[] = [
  { q: "What is an AI video editor agent?", a: "An AI video editor agent is an assistant that makes the edit for you from a plain-language request and explains what it changed, instead of leaving you to work every tool by hand. ClipForge AI Producer is designed around that idea. This site is a front-end preview, so the demos do not process video." },
  { q: "Does ClipForge have an AI that edits my raw footage?", a: "That is what AI Producer is designed to do: raw talking-head footage in, a finished video out, with captions, B-Roll, music and motion applied. In this preview it is a demonstration only." },
  { q: "What's the difference between ClipForge's video editor and ClipForge AI Producer?", a: "The editor is the one you drive yourself, with text-based editing, a timeline and AI tools. AI Producer is the agent that starts from raw footage and makes the edit for you; you then direct changes in chat." },
  { q: "How does ClipForge work?", a: "ClipForge AI is designed to analyze your video, pick the most engaging moments, rearrange them into a short clip and polish it with captions, automatic reframing and B-Roll. The preview shows the experience without processing anything." },
  { q: "Does ClipForge AI Producer use AI avatars or generate fake speakers?", a: "No. It works with your real footage and does not generate speakers or avatars." },
  { q: "What does ClipForge AI Producer edit, and how much time does it save?", a: "It is designed to apply captions, B-Roll, motion design, music and sound effects in one pass. No time savings are measured or promised in this preview." },
  { q: "What kinds of videos work best?", a: "Talking-head footage such as podcasts, interviews, tutorials and vlogs works best. ClipAnything extends clipping to other kinds of video." },
  { q: "How can I change my video layout?", a: "In the editor you will be able to switch layouts and crop ratios for each clip, for example 9:16, 1:1 or 16:9, and move the subject within the frame." },
  { q: "Can I add emojis to my video, and how?", a: "Yes, that is planned: add emojis to captions from the caption editor, or ask AI Producer to place them. The editor in this preview is a demonstration." },
  { q: "What's the easiest way to add B-Roll?", a: "Use the one-click Auto generate option, or upload your own footage. See the AI B-Roll page for the full flow." },
];

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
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
    <div className="rounded-[20px] border border-white/[0.08] bg-[rgb(20_20_20/0.24)] transition-colors duration-200 hover:bg-white/[0.05]">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-[24px] text-left text-lg leading-[1.3] font-semibold tracking-[-0.03em] text-white min-[768px]:px-6 min-[768px]:text-2xl min-[768px]:leading-[26.88px]"
        >
          <span>{q}</span>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true" className={`flex-none transition-transform duration-200 ease-[ease] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.200" d="m4 7.500 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div ref={content} id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open} style={{ maxHeight: 0 }} className="overflow-hidden transition-[max-height] duration-300 ease-[ease] motion-reduce:transition-none">
        <p className="m-0 px-5 pb-6 text-base leading-6 text-white/55 min-[768px]:px-6">{a}</p>
      </div>
    </div>
  );
}

export function EditorFaq() {
  return (
    <section id="faq" aria-labelledby="ed-faq-title" className="scroll-mt-28 pt-12 pb-24 min-[768px]:pt-20 min-[768px]:pb-40">
      <div className="mx-auto flex w-full max-w-[848px] flex-col items-center gap-9 px-6">
        <h2 id="ed-faq-title" className={h2}>
          Got questions?
        </h2>
        <div className="flex w-full flex-col gap-4">
          {faqs.map((f) => (
            <Faq key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
