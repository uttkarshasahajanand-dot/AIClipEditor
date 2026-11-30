"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Eclip } from "./Eclip";

const pill = "inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base leading-5 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white/85 active:scale-[0.97]";

const prompt = "Edit this video, add captions, music, b-roll, transitions, effects, and bra";

/** The 1200x700 showcase: a soft blurred backdrop, a raw and an edited portrait side by side, and a prompt box that types itself. */
function Showcase() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setTimeout(() => setN((c) => (c >= prompt.length ? 0 : c + 1)), n >= prompt.length ? 2600 : 55);
    return () => window.clearTimeout(t);
  }, [inView, reduced, n]);

  const text = reduced ? prompt : prompt.slice(0, n);
  return (
    <div ref={ref} className="relative h-[560px] w-full overflow-hidden rounded-[20px] bg-[#171718] min-[768px]:h-[700px]">
      <div className="absolute inset-0 scale-125 opacity-60 blur-3xl">
        <Eclip n="ap-talk" className="size-full" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(86_113_153/0.55),rgb(31_41_58/0.65))]" />
      <div className="absolute top-[28px] left-1/2 flex -translate-x-1/2 gap-4 min-[768px]:gap-[36px]">
        <Eclip n="ap-talk" className="aspect-[169/300] w-[38vw] max-w-[169px] rounded-2xl shadow-[0_20px_60px_rgb(0_0_0/0.35)] min-[768px]:w-[236px] min-[768px]:max-w-[236px]" />
        <div className="relative">
          <Eclip n="ap-talk" className="aspect-[169/300] w-[38vw] max-w-[169px] rounded-2xl shadow-[0_20px_60px_rgb(0_0_0/0.35)] min-[768px]:w-[236px] min-[768px]:max-w-[236px]" />
          <span className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xl font-bold text-white drop-shadow-[0_2px_6px_rgb(0_0_0/0.7)] min-[768px]:text-2xl">Think about</span>
        </div>
      </div>
      <div className="absolute right-4 bottom-[28px] left-4 mx-auto flex h-[168px] max-w-[560px] flex-col justify-between rounded-3xl bg-white/20 p-5 backdrop-blur-xl min-[768px]:bottom-[34px] min-[768px]:h-[190px]">
        <p className="m-0 min-h-[56px] text-xl leading-7 font-medium text-white min-[768px]:text-[26px] min-[768px]:leading-[34px]">
          {text}
          <span aria-hidden="true" className="animate-ca-caret ml-0.5 inline-block h-6 w-px translate-y-1 bg-white" />
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/70">Demo prompt: nothing is sent</span>
          <Link href="/features/ai-producer" aria-label="Open AI Producer" className="grid size-11 place-items-center rounded-full bg-white/80 text-black transition-colors duration-200 hover:bg-white">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5m0 0-6 6m6-6 6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Feature 1: a raw portrait, an arrow, the edited portrait, and the edit log underneath. */
function EditVisual() {
  const log = ["@00:12 select area · swap the B-roll", "Captions added · emphasis on key words", "Music and SFX placed under speech"];
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setI((c) => (c + 1) % log.length), 2200);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- log is constant
  }, [inView, reduced]);
  return (
    <div ref={ref} className="flex size-full flex-col items-center justify-center gap-5">
      <div className="flex items-center gap-4">
        <Eclip n="ap-portrait" className="aspect-[169/300] w-[34vw] max-w-[169px] rounded-2xl min-[1100px]:w-[203px] min-[1100px]:max-w-[203px]" />
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-white/50">
          <path d="M3 8h10m-4-4 4 4-4 4" />
        </svg>
        <div className="relative">
          <Eclip n="ap-portrait" className="aspect-[169/300] w-[34vw] max-w-[169px] rounded-2xl min-[1100px]:w-[203px] min-[1100px]:max-w-[203px]" />
          <span className="absolute inset-x-3 bottom-6 text-center text-lg leading-[1.1] font-black tracking-wide text-white uppercase drop-shadow-[0_2px_6px_rgb(0_0_0/0.8)]">
            Stay visible <span className="text-[#f5b02e]">save time</span>
          </span>
        </div>
      </div>
      <div role="status" aria-live="polite" className="w-full max-w-[420px] rounded-xl border border-white/10 bg-[#1f1f21] px-4 py-3 text-left text-sm leading-5 text-white/85 shadow-[0_16px_50px_rgb(0_0_0/0.4)]">
        <span className="mr-2 text-[#3dd68c]">Edit log</span>
        <span key={i} className="animate-fade-up inline-block motion-reduce:animate-none">
          {log[i]}
        </span>
      </div>
    </div>
  );
}

/** Feature 2: a timeline with a moving playhead over a strip of real frames and two effect chips. */
function TimelineVisual() {
  const frames = ["ap-talk", "ap-portrait", "ap-desk", "ed-pod", "ed-interview", "ed-studio", "ap-talk", "ap-desk"];
  return (
    <div className="flex size-full flex-col justify-center gap-4 px-2 min-[1100px]:px-6">
      <div className="flex items-center justify-between text-xs leading-4 text-white/60">
        <span className="flex items-center gap-3">
          <span className="grid size-6 place-items-center rounded-full bg-white/10">▶</span>
          01:50
        </span>
        <span className="h-1 w-24 rounded-full bg-white/20">
          <span className="block h-full w-2/3 rounded-full bg-white" />
        </span>
      </div>
      <div className="relative">
        <div className="mb-2 flex gap-2 text-xs leading-4 font-medium text-white">
          <span className="rounded-md bg-[#3a4a68] px-2.5 py-1.5">Frame</span>
          <span className="rounded-md bg-[#3a4a68] px-2.5 py-1.5 ring-1 ring-white/40">Frame</span>
          <span className="rounded-md bg-[#3a4a68] px-2.5 py-1.5">Frame animation</span>
        </div>
        <div className="flex h-16 overflow-hidden rounded-lg">
          {frames.map((f, i) => (
            <Eclip key={i} n={f} className="h-full min-w-0 flex-1" />
          ))}
        </div>
        <span aria-hidden="true" className="absolute top-0 -bottom-2 left-[38%] w-0.5 animate-playhead [--travel:240px] bg-white motion-reduce:animate-none">
          <span className="absolute -top-1 left-1/2 size-3 -translate-x-1/2 rounded-full bg-white" />
        </span>
      </div>
      <p className="m-0 text-center text-xs leading-4 text-white/45">Illustrative timeline. The editor in this preview is a demonstration.</p>
    </div>
  );
}

function Feature({ eyebrow, title, text, visual, dark = true }: { eyebrow: string; title: string; text: string; visual: ReactNode; dark?: boolean }) {
  return (
    <Reveal>
      <div className={`flex flex-col gap-8 rounded-[20px] px-6 py-10 min-[992px]:min-h-[629px] min-[992px]:flex-row min-[992px]:items-center min-[992px]:gap-6 min-[992px]:px-0 min-[992px]:py-0 ${dark ? "bg-[#171718]" : "bg-[#171718]"}`}>
        <div className="flex w-full flex-col gap-4 min-[992px]:w-[548px] min-[992px]:flex-none min-[992px]:pl-[81px]">
          <p className="m-0 flex items-center gap-2 text-sm leading-6 font-semibold text-[#3dd68c]">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12 2l1.800 6.200L20 10l-6.200 1.800L12 18l-1.800-6.200L4 10l6.200-1.800Z" />
            </svg>
            {eyebrow}
          </p>
          <h3 className="m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-white min-[768px]:text-4xl min-[768px]:leading-[39.6px]">{title}</h3>
          <p className="m-0 text-base leading-[26px] text-white/50">{text}</p>
        </div>
        <div className="relative min-h-[420px] w-full min-w-0 min-[992px]:h-[589px] min-[992px]:flex-1 min-[992px]:max-w-[692px]">{visual}</div>
      </div>
    </Reveal>
  );
}

/**
 * The AI Producer section: a header (800px text block, 48px headline, 169x56
 * pill), the 1200x700 showcase, and two 1377x629 feature cards with a 548px
 * text column and a 692x589 visual, spaced 120px apart.
 */
export function EditorAip() {
  return (
    <section id="ai-producer" aria-labelledby="aip-title" className="py-12 min-[768px]:py-20">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col gap-20 px-6 min-[768px]:gap-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="flex max-w-[800px] flex-col gap-3">
              <h2 id="aip-title" className="m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
                Meet ClipForge AI Producer: the AI video editor agent
              </h2>
              <p className="m-0 text-base leading-[26px] text-white/50">
                ClipForge AI Producer is designed as an AI video editor agent that turns raw talking-head footage into a publish-ready video. Real footage in, finished video out. No avatars, no generated speakers. It makes the edit and explains every decision; you direct the changes. This preview demonstrates the flow.
              </p>
            </div>
            <Link href="/features/ai-producer" className={`${pill} w-[169px]`}>
              Try AI Producer
            </Link>
          </div>
          <Reveal>
            <Showcase />
          </Reveal>
        </div>
        <div className="flex flex-col gap-10 min-[768px]:gap-[120px]">
          <Feature eyebrow="ClipForge AI Producer" title="The AI makes the edit" text="One pass applies captions, B-Roll, motion design, music, and SFX, with an edit log explaining what changed and why. Tell it what to adjust in plain language and it changes that, not the whole video." visual={<EditVisual />} />
          <Feature eyebrow="ClipForge AI Producer" title="You keep the last word" text="A real editor for the last mile. Effect-level selection, undo, restore, and targeted regeneration. Chat for intent, timeline for precision." visual={<TimelineVisual />} />
        </div>
      </div>
    </section>
  );
}
