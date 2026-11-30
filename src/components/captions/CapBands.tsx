"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Benefits } from "@/components/ai-broll/BrollBands";
import { Svg } from "@/components/ai-broll/BrollBands";
import { capabilityItems } from "@/components/ai-broll/BrollAll";
import { Reveal } from "@/components/ui/Reveal";
import { CaptionedClip } from "./Cap";

const goals = [
  { big: "5min", label: "Target wait time", icon: <Svg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg> },
  { big: "99%", label: "Accuracy goal", icon: <Svg><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 8h8M12 8v8" /></Svg> },
  { big: "20+", label: "Languages planned", icon: <Svg><path d="M4 6h9M8.500 4v2M6 6c0 4 3 7 6 8M12 6c-1 4-4 7-7 8M13 20l4-9 4 9M14.500 17h5" /></Svg> },
];

/** The reference's three number cards. ClipForge shows them as goals, not measured results. */
export function Numbers() {
  return (
    <div className="[&>section>div>ul]:min-[1100px]:grid-cols-3 [&>section>div>ul]:mx-auto [&>section>div>ul]:max-w-[1200px] min-[1100px]:[&>section>div>ul]:grid-cols-3">
      <Benefits items={goals} note="These are product goals for the full release, not results measured in this preview." />
    </div>
  );
}

const cards: { title: string; text: string; clip: string; text2: string; look: "pill" | "yellow" | "box" | "orange"; chip?: ReactNode }[] = [
  {
    title: "Get accurate captions automatically",
    text: "Skip manual typing and let the captions AI scan your video's audio to create text instantly. Designed to understand accents and speaker changes while keeping accuracy high, saving you hours of work.",
    clip: "podcast",
    text2: "Skip the typing and get it right",
    look: "pill",
  },
  {
    title: "Make your videos more dynamic and engaging",
    text: "Customize fonts, colors and animation styles to match your brand identity. Turn static clips into scroll-stopping content that keeps viewers engaged from start to finish.",
    clip: "wall-vlog",
    text2: "Make it scroll stopping",
    look: "yellow",
  },
  {
    title: "Easy customization with smart features",
    text: "Create custom caption templates for consistent branding across campaigns. Captions are designed to sync with your video's pacing and tone for professional results every time.",
    clip: "talk-show",
    text2: "Your own brand every time",
    look: "box",
  },
  {
    title: "Generate captions in multiple languages",
    text: "Expand your global reach with subtitles planned for 20+ languages. Reach international audiences without hiring translators while keeping the flow natural.",
    clip: "wall-pod2",
    text2: "Reach every audience",
    look: "orange",
    chip: <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs leading-4 font-semibold text-white backdrop-blur-sm">20+ languages</span>,
  },
];

/** "Adding captions to your videos has never been easier": a 660px heading and four #111113 cards, each with a live captioned clip. */
export function Cards() {
  return (
    <section aria-labelledby="never-title" className="pt-[130px] pb-20 max-[767px]:pt-16">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col items-center gap-10 px-6">
        <h2 id="never-title" className="m-0 max-w-[660px] text-center text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
          Adding captions to your videos has never been easier
        </h2>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-5 p-0 min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {cards.map((c, i) => (
            <li key={c.title} className="min-w-0">
              <Reveal delay={i * 80} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-[20px] bg-[#111113] p-4 ring-1 ring-white/[0.05]">
                  <div className="relative">
                    <CaptionedClip n={c.clip} text={c.text2} look={c.look} size={7} perLine={3} className="aspect-[4/3] w-full rounded-xl" where="bottom-[10%]" />
                    {c.chip}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="m-0 text-xl leading-[1.15] font-bold text-white">{c.title}</h3>
                    <p className="m-0 text-sm leading-[1.5] text-white/55">{c.text}</p>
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

const art = (t: string) => capabilityItems.find((c) => c.title === t)?.art;

export type PlatformItem = { title: string; text: string; href?: string; current?: boolean };

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to boost visual appeal and engagement", href: "/features/captions", current: true },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/#workflow" },
  { title: "AI B-Roll", text: "Automatically add B-Roll footage to boost watch time", href: "/features/ai-b-roll" },
  { title: "AI voiceover", text: "Generate realistic voice-overs to increase reach and video watch time", href: "/features/ai-video-editor" },
  { title: "Analytics", text: "Analyze video performance to unlock growth insights for content optimization" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in one click", href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Automatically reframe videos to 9:16, 16:9, or 1:1 aspect ratios for any platform", href: "/features/ai-reframe" },
];

/** "Clip, edit, post, analyze. All-in-one platform": eight cards in four columns. Cards with a page here are links; AI captioning, this page, is current. */
export function Platform({ items = platform, text = "Handle all your content creation from one place. No more juggling multiple tools or paying for separate subscriptions.", flush = false }: { items?: PlatformItem[]; text?: string; flush?: boolean }) {
  return (
    <section aria-labelledby="cap-all-title" className={flush ? "py-10 min-[768px]:py-0" : "pt-[130px] pb-20 max-[767px]:pt-16"}>
      <div className="mx-auto flex w-full max-w-[1204px] flex-col items-center gap-[38px] px-6">
        <div className="flex max-w-[660px] flex-col gap-4 text-center">
          <h2 id="cap-all-title" className="m-0 text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
            Clip, edit, post, analyze.
            <br />
            All-in-one platform
          </h2>
          <p className="m-0 text-base leading-[1.5] text-white/50 min-[768px]:text-lg">{text}</p>
        </div>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-x-5 gap-y-4 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4">
          {items.map((p, i) => {
            const inner = (
              <>
                <span className="grid h-[190px] w-full place-items-center pt-6">
                  <span className="grid size-full origin-center place-items-center transition-transform duration-500 ease-out group-hover:scale-105">{art(p.title)}</span>
                </span>
                <span className="flex flex-col gap-2 px-5 pb-6 text-center">
                  <span className="text-xl leading-[1.1] font-bold text-white">{p.title}</span>
                  <span className="text-sm leading-[1.4] text-white/55">{p.text}</span>
                </span>
              </>
            );
            const cls = `group flex min-h-[326px] flex-col rounded-2xl bg-[#171718] transition-[transform,background-color] duration-300 ease-out hover:-translate-y-1 ${p.href ? "cursor-pointer hover:bg-[#1d1d1f]" : ""}`;
            return (
              <li key={p.title}>
                <Reveal delay={(i % 4) * 70}>
                  {p.href ? (
                    <Link href={p.href} aria-current={p.current ? "page" : undefined} className={cls}>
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
