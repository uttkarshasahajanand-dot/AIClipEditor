"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { PLATFORMS } from "@/data/home";
import { ArrowIcon, CheckGlyph, Em, Eyebrow, HVideo, HomeMark, PlatformIcon } from "./primitives";
import { BrollScene, CAP_STYLES, CaptionPhone, CropDemo, MomentList, WaveCompare, useTick } from "./visuals";

type CardProps = {
  id?: string;
  className?: string;
  title: ReactNode;
  text: string;
  label: string;
  href: string;
  children: ReactNode;
  tone?: "dark" | "lime" | "paper" | "blue";
  /** Put the visual above the copy (used in narrow cards). */
  stacked?: boolean;
};

const tones = {
  dark: "bg-hm-card text-hm-ink ring-1 ring-hm-ink/10",
  lime: "bg-hm-lime text-hm-bg",
  paper: "bg-hm-paper text-hm-paper-ink",
  blue: "bg-[linear-gradient(160deg,#1b2347,#10131f_70%)] text-hm-ink ring-1 ring-hm-blue/20",
};

function FeatureCard({ id, className = "", title, text, label, href, children, tone = "dark", stacked = false }: CardProps) {
  const sub = tone === "lime" ? "text-hm-bg/70" : tone === "paper" ? "text-hm-paper-ink/65" : "text-hm-ink/60";
  const link = tone === "lime" ? "text-hm-bg" : tone === "paper" ? "text-hm-paper-ink" : "text-hm-lime";
  return (
    <article id={id} className={`group/card scroll-mt-20 overflow-hidden rounded-[26px] p-5 transition-transform duration-500 hover:-translate-y-1 md:rounded-[32px] md:p-8 ${tones[tone]} ${className}`}>
      <div className={`flex h-full gap-6 ${stacked ? "flex-col" : "flex-col min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:gap-10"}`}>
        <div className={stacked ? "" : "min-[1024px]:w-[38%] min-[1024px]:flex-none"}>
          <h3 className="m-0 text-[clamp(1.55rem,2.6vw,2.2rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">{title}</h3>
          <p className={`m-0 mt-3 max-w-[26rem] text-[15.5px] leading-relaxed ${sub}`}>{text}</p>
          <Link href={href} className={`group/l mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold ${link}`}>
            {label}
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover/l:translate-x-0.5" />
          </Link>
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </article>
  );
}

function ClippingVisual() {
  const [picked, setPicked] = useState(2);
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1.05fr_1fr]">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        <HVideo name="scene-sofa-trio" className="absolute inset-0" />
        <div className="absolute inset-x-3 bottom-3 h-6 rounded-md bg-black/55 backdrop-blur-sm" aria-hidden="true">
          {[8, 27, 46, 66, 85].map((p, i) => (
            <span key={p} className={`absolute inset-y-1 w-[5%] -translate-x-1/2 rounded transition-colors duration-300 ${i === picked ? "bg-hm-lime" : "bg-hm-lime/40"}`} style={{ left: `${p}%` }} />
          ))}
        </div>
      </div>
      <MomentList active={picked} onPick={setPicked} reveal={5} />
    </div>
  );
}

function CaptionsVisual() {
  const { ref, tick } = useTick(520);
  const clips = [
    { name: "scene-presenter", pos: "50%" },
    { name: "scene-vlogger", pos: "40%" },
    { name: "podcast", pos: "28%" },
    { name: "wall-teacher", pos: "45%" },
  ];
  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 min-[560px]:grid-cols-4">
      {CAP_STYLES.map((s, i) => (
        <div key={s.id} className={i % 2 ? "min-[560px]:mt-6" : ""}>
          <CaptionPhone style={s.id} active={(tick + i) % 5} name={clips[i].name} pos={clips[i].pos} />
          <p className="m-0 mt-2 text-center font-mono text-[11px] text-hm-bg/70">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

function AudioVisual() {
  const [clean, setClean] = useState(true);
  return (
    <div>
      <WaveCompare clean={clean} />
      <div className="mt-4 inline-flex rounded-full bg-hm-ink/10 p-1" role="group" aria-label="Audio">
        {[
          ["Original", false],
          ["Enhanced", true],
        ].map(([l, v]) => (
          <button key={String(l)} type="button" aria-pressed={clean === v} onClick={() => setClean(v as boolean)} className={`h-9 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors duration-300 ${clean === v ? "bg-hm-ink text-hm-bg" : "text-hm-ink/70 hover:text-hm-ink"}`}>
            {l as string}
          </button>
        ))}
      </div>
    </div>
  );
}

function EditorVisual() {
  const { ref, tick } = useTick(900);
  const head = (tick * 7) % 100;
  return (
    <div ref={ref} className="rounded-2xl bg-hm-bg/80 p-3 ring-1 ring-hm-ink/10">
      <div className="grid gap-3 sm:grid-cols-[130px_1fr]">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[130px] overflow-hidden rounded-xl bg-black">
          <HVideo name="scene-vlogger" className="absolute inset-0" />
          <span className="absolute inset-x-2 bottom-3 text-center text-[11px] font-extrabold text-white uppercase [text-shadow:0_2px_8px_#000]">Edit the words</span>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {["Trim", "Split", "Captions", "Music", "Zoom"].map((t, i) => (
              <span key={t} className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] ${i === tick % 5 ? "bg-hm-lime text-hm-bg" : "bg-hm-ink/10 text-hm-ink/70"} transition-colors duration-300`}>
                {t}
              </span>
            ))}
          </div>
          <div className="relative flex flex-1 flex-col justify-center gap-1.5 rounded-xl bg-hm-ink/[0.05] p-2.5">
            {[
              ["Video", "bg-hm-blue/50"],
              ["Captions", "bg-hm-lime/70"],
              ["Music", "bg-hm-ink/25"],
            ].map(([l, c], r) => (
              <div key={l} className="flex items-center gap-2">
                <span className="w-12 flex-none font-mono text-[10px] text-hm-ink/55">{l}</span>
                <div className="relative h-5 flex-1 rounded bg-hm-ink/[0.06]">
                  <span className={`absolute inset-y-0.5 rounded ${c}`} style={{ left: `${4 + r * 6}%`, width: `${52 - r * 10}%` }} />
                  <span className={`absolute inset-y-0.5 rounded ${c}`} style={{ left: `${62 - r * 4}%`, width: `${28 - r * 4}%` }} />
                </div>
              </div>
            ))}
            <span aria-hidden="true" className="absolute inset-y-1.5 left-[3.75rem] w-px bg-hm-ink transition-[left] duration-700" style={{ marginLeft: `calc((100% - 4.5rem) * ${head / 100})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

const KITS = [
  { id: "lime", label: "Lime", color: "#c8ff3a", text: "#0b0c0a" },
  { id: "blue", label: "Blue", color: "#7b9cff", text: "#0b0c0a" },
  { id: "coral", label: "Coral", color: "#ff7a59", text: "#0b0c0a" },
  { id: "ink", label: "Ink", color: "#12130f", text: "#f1eee5" },
];

function BrandVisual() {
  const [kit, setKit] = useState(0);
  const k = KITS[kit];
  return (
    <div className="flex items-center gap-4">
      <div className="relative aspect-[9/16] w-[120px] flex-none overflow-hidden rounded-xl bg-black" style={{ containerType: "inline-size" }}>
        <HVideo name="scene-speaker" className="absolute inset-0" />
        <span className="absolute top-2 left-2 grid size-6 place-items-center rounded-md transition-colors duration-300" style={{ background: k.color }}>
          <HomeMark className="size-4 opacity-0" />
          <span className="absolute font-display text-[13px] italic" style={{ color: k.text }}>
            C
          </span>
        </span>
        <span className="absolute inset-x-2 bottom-3 rounded-md px-2 py-1 text-center text-[11px] font-bold transition-colors duration-300" style={{ background: k.color, color: k.text }}>
          Your brand, every clip
        </span>
      </div>
      <div className="min-w-0">
        <p className="m-0 mb-2 font-mono text-[11px] text-hm-paper-ink/50">Brand kit</p>
        <div className="flex gap-2">
          {KITS.map((c, i) => (
            <button key={c.id} type="button" aria-label={`${c.label} brand kit`} aria-pressed={i === kit} onClick={() => setKit(i)} className={`size-9 cursor-pointer rounded-full ring-offset-2 ring-offset-hm-paper transition-shadow duration-300 ${i === kit ? "ring-2 ring-hm-paper-ink" : "ring-1 ring-hm-paper-ink/20"}`} style={{ background: c.color }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PublishVisual() {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {PLATFORMS.map((p) => (
        <li key={p.id} className="flex items-center gap-3 rounded-xl bg-hm-ink/[0.05] px-3 py-2.5 ring-1 ring-hm-ink/10">
          <PlatformIcon id={p.id} className="size-[18px] flex-none text-hm-ink/80" />
          <span className="min-w-0 flex-1 truncate text-[13.5px] text-hm-ink">{p.name}</span>
          <span className="font-mono text-[11px] text-hm-ink/55">{p.ratio.split(" ")[0]}</span>
          <CheckGlyph className="size-4 flex-none text-hm-lime" />
        </li>
      ))}
    </ul>
  );
}

/**
 * The feature section. Eight features in four rows of different shapes, each
 * with its own working visual and a link to its page.
 */
export function FeatureShowcase() {
  return (
    <section id="features" className="scroll-mt-16 bg-hm-bg py-20 text-hm-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="max-w-[48rem]">
          <Eyebrow>What is inside</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            A whole edit bay, <Em className="text-hm-lime">folded into one workflow.</Em>
          </h2>
        </div>

        <div className="mt-12 grid gap-4 min-[1024px]:mt-16 min-[1024px]:grid-cols-12 min-[1024px]:gap-5">
          <FeatureCard className="min-[1024px]:col-span-12" title="AI video clipping" text="Automatically detect the most interesting moments in a long video, score them and cut them into short clips." label="Explore AI clips" href="/features/clipanything">
            <ClippingVisual />
          </FeatureCard>

          <FeatureCard id="captions" tone="lime" stacked className="min-[1024px]:col-span-7" title="Captions that feel designed" text="Generate accurate captions and style them in a click. Words light up as they are spoken." label="Explore captions" href="/features/captions">
            <CaptionsVisual />
          </FeatureCard>
          <FeatureCard stacked className="min-[1024px]:col-span-5" title="AI reframe that follows the speaker" text="Turn landscape recordings into vertical video. The frame keeps whoever is talking in view." label="Explore AI reframe" href="/features/ai-reframe">
            <CropDemo compact />
          </FeatureCard>

          <FeatureCard stacked className="min-[1024px]:col-span-6" title="AI B-roll that fits the line" text="Enhance clips with relevant footage laid over the words that need it." label="Explore AI B-roll" href="/features/ai-b-roll">
            <BrollScene />
          </FeatureCard>
          <FeatureCard stacked tone="blue" className="min-[1024px]:col-span-6" title="Audio that sounds like a studio" text="Improve voice clarity and cut background noise without extra equipment." label="Explore audio enhancement" href="/features/enhance-audio">
            <AudioVisual />
          </FeatureCard>

          <FeatureCard id="ai-editor" stacked className="min-[1024px]:col-span-6" title="A simple editor for the last ten percent" text="Edit generated clips with a short, familiar workflow: trim, split, restyle and export." label="Explore the editor" href="/features/ai-video-editor">
            <EditorVisual />
          </FeatureCard>
          <FeatureCard tone="paper" stacked className="min-[1024px]:col-span-3" title="Brand templates" text="Keep every clip on brand with colors and logo set once." label="Explore templates" href="/features/brand-templates">
            <BrandVisual />
          </FeatureCard>
          <FeatureCard stacked className="min-[1024px]:col-span-3" title="Ready for every platform" text="Right ratio and safe zones for each channel." label="Explore the scheduler" href="/features/calendar">
            <PublishVisual />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
