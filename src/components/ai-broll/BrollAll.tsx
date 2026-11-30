"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

const tile = "grid size-full place-items-center";
const bar = "rounded-sm bg-white/70";

export const capabilityItems: { title: string; text: string; art: ReactNode; href?: string; current?: boolean }[] = [
  {
    title: "AI clipping",
    text: "Turn long videos into viral shorts in 1 click",
    href: "/#demo",
    art: (
      <div className="flex items-center gap-2">
        <span className="h-20 w-12 rounded-lg bg-white/[0.07]" />
        <span className="grid h-28 w-24 place-items-center rounded-xl bg-[#2a2a2c] text-white shadow-lg">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="7" cy="17" r="2.500" /><circle cx="17" cy="17" r="2.500" /><path d="m8.500 15 8-10M15.500 15l-8-10" /></svg>
        </span>
        <span className="h-20 w-12 rounded-lg bg-white/[0.07]" />
      </div>
    ),
  },
  {
    title: "AI captioning",
    text: "Add animated captions to your video to boost visual appeal",
    href: "/#demo",
    art: (
      <span className="flex h-28 w-24 flex-col justify-end gap-1.5 rounded-xl bg-[#2a2a2c] p-3 shadow-lg">
        <span className={`h-2 w-full ${bar}`} />
        <span className={`h-2 w-3/5 ${bar}`} />
        <span className="h-2.5 w-9 rounded-full bg-white" />
      </span>
    ),
  },
  {
    title: "Social media calendar",
    text: "Publish, schedule & manage all your social posts in one place",
    art: (
      <span className="flex gap-1.5 rounded-xl bg-[#2a2a2c] p-2.5 shadow-lg">
        {["W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className={`flex w-6 flex-col items-center gap-1 rounded-full py-1.5 text-[10px] leading-none ${i === 2 ? "bg-white text-black" : "bg-white/10 text-white/70"}`}>
            {d}
            <span className="font-bold">{9 + i}</span>
          </span>
        ))}
      </span>
    ),
  },
  {
    title: "AI B-Roll",
    text: "Automatically add AI B-Roll to boost watch time",
    href: "/features/ai-b-roll",
    current: true,
    art: (
      <span className="grid h-20 w-32 place-items-center rounded-xl bg-[#2a2a2c] text-white shadow-lg ring-1 ring-white/25">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="3" /><path d="m10 9.500 4.500 2.500-4.500 2.500Z" /></svg>
      </span>
    ),
  },
  {
    title: "AI voiceover",
    text: "Generate realistic speech with AI to increase video watch time",
    art: (
      <span className="grid h-24 w-24 place-items-center rounded-full bg-[#2a2a2c] shadow-lg">
        <span className="flex h-12 items-center gap-[3px]">
          {[10, 22, 34, 44, 34, 22, 10].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-white/80" style={{ height: h }} />
          ))}
        </span>
      </span>
    ),
  },
  {
    title: "Analytics",
    text: "Analyze your video performance to unlock growth insights",
    art: (
      <span className="flex h-24 w-32 items-end gap-2 rounded-xl bg-[#2a2a2c] p-3 shadow-lg">
        {[40, 62, 90, 52].map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-white/75" style={{ height: `${h}%` }} />
        ))}
      </span>
    ),
  },
  {
    title: "Audio cleaning",
    text: "Remove filler words, pauses & enhance audio in 1 click",
    art: (
      <span className="grid h-28 w-20 place-items-center rounded-full bg-[#2a2a2c] shadow-lg">
        <span className="flex h-14 items-center gap-[2px]">
          {[8, 16, 28, 40, 28, 16, 8].map((h, i) => (
            <span key={i} className="w-[2px] rounded-full bg-white/80" style={{ height: h }} />
          ))}
        </span>
      </span>
    ),
  },
  {
    title: "AI reframe",
    text: "Automatically reframe your videos to 9:16, 16:9, or 1:1",
    href: "/#demo",
    art: (
      <span className="flex items-center gap-2 text-[10px] font-medium text-white/80">
        <span className="grid h-24 w-14 place-items-center rounded-lg bg-[#2a2a2c] shadow-lg">9:16</span>
        <span className="flex flex-col gap-2">
          <span className="grid h-12 w-20 place-items-center rounded-lg bg-[#2a2a2c] shadow-lg">16:9</span>
          <span className="grid size-10 place-items-center rounded-lg bg-[#2a2a2c] shadow-lg">1:1</span>
        </span>
      </span>
    ),
  },
];

/**
 * "Clip, edit, post, analyze. All in one platform": a 660px heading block and
 * eight 274x326 cards (#171718, 16px radius) in four columns with 16px / 20px
 * gaps. Each card has a small drawn preview, a 20px/700 title and a grey line.
 * Cards that have a page here are links; the rest are not clickable. AI B-Roll,
 * this page, is marked as current.
 */
export function AllInOne() {
  return (
    <section aria-labelledby="all-title" className="pt-[130px] pb-20 max-[767px]:pt-16">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col items-center gap-[38px] px-6">
        <div className="flex max-w-[660px] flex-col gap-4 text-center">
          <h2 id="all-title" className="m-0 text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
            Clip, edit, post, analyze.
            <br />
            All in one platform
          </h2>
          <p className="m-0 text-base leading-[1.5] text-white/50 min-[768px]:text-lg">
            No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform.
          </p>
        </div>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-x-5 gap-y-4 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4">
          {capabilityItems.map((it, i) => {
            const inner = (
              <>
                <span className="grid h-[190px] w-full place-items-center pt-6">
                  <span className={`${tile} origin-center transition-transform duration-500 ease-out group-hover:scale-105`}>{it.art}</span>
                </span>
                <span className="flex flex-col gap-2 px-5 pb-6 text-center">
                  <span className="text-xl leading-[1.1] font-bold text-white">{it.title}</span>
                  <span className="text-sm leading-[1.4] text-white/55">{it.text}</span>
                </span>
              </>
            );
            const cls = `group flex min-h-[326px] flex-col rounded-2xl bg-[#171718] transition-[transform,background-color] duration-300 ease-out hover:-translate-y-1 ${it.href ? "cursor-pointer hover:bg-[#1d1d1f]" : ""}`;
            return (
              <li key={it.title}>
                <Reveal delay={(i % 4) * 70}>
                  {it.href ? (
                    <Link href={it.href} aria-current={it.current ? "page" : undefined} className={cls}>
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
