"use client";

import Link from "next/link";
import { useId, useRef, useEffect, useState, type ReactNode } from "react";
import { capabilityItems } from "@/components/ai-broll/BrollAll";
import { Reveal } from "@/components/ui/Reveal";
import { ThumbCanvas } from "./ThumbCanvas";
import { SPECS } from "./thumbArt";

const spec = (id: string) => SPECS.find((s) => s.id === id) ?? SPECS[0];

/* ---------- The four pictures beside the feature rows (320x231 on the reference) ---------- */

function LinkField({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-9 items-center gap-2 rounded-full bg-[#27272a] px-3 text-[11px] leading-4 text-white/80">
      <span aria-hidden="true" className="grid h-3.5 w-5 place-items-center rounded-[3px] bg-[#ff0000]">
        <span className="ml-px block border-y-[3px] border-l-[5px] border-y-transparent border-l-white" />
      </span>
      <span className="truncate">{children ?? "https://youtu.be/lr1xi2zeuug"}</span>
    </div>
  );
}

const Cursor = () => (
  <svg width="22" height="26" viewBox="0 0 14 18" aria-hidden="true" className="absolute right-6 bottom-1">
    <path d="M1 1v14l4-3.500 2.800 5.500 2.400-1.200-2.700-5.300H13Z" fill="#fff" stroke="#000" strokeWidth="1" />
  </svg>
);

const pictures: ReactNode[] = [
  <div key="a" className="relative flex size-full flex-col justify-center gap-3 rounded-xl bg-black p-5">
    <LinkField />
    <div className="flex h-10 items-center justify-center rounded-full bg-[#fafafa] text-sm font-semibold text-black">Get free thumbnail</div>
    <Cursor />
  </div>,
  <div key="b" className="grid size-full grid-cols-3 content-center gap-1.5 overflow-hidden rounded-xl bg-[#141416] p-2">
    {["hard-mode", "weirdest", "three-steps", "wild-waves", "too-far", "cant-believe", "real-story", "best-trail", "live-tonight"].map((id) => (
      <div key={id} className="overflow-hidden rounded-[5px]">
        <ThumbCanvas spec={spec(id)} w={220} />
      </div>
    ))}
  </div>,
  <div key="c" className="relative flex size-full flex-col justify-between gap-2 rounded-xl bg-black p-3">
    <div className="overflow-hidden rounded-lg">
      <ThumbCanvas spec={spec("grow-faster")} w={300} />
    </div>
    <LinkField>youtube.com/watch?v=3D…</LinkField>
  </div>,
  <div key="d" className="relative size-full overflow-hidden rounded-xl bg-[#141416] p-3">
    <p className="m-0 text-[11px] leading-4 font-semibold text-white">Your thumbnail</p>
    <div className="mt-2 w-[44%] overflow-hidden rounded ring-1 ring-white/20">
      <ThumbCanvas spec={spec("day-12")} w={200} />
    </div>
    <div aria-hidden="true" className="absolute right-3 bottom-3 left-3 flex h-[110px] items-end gap-[3px]">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} className="flex-1 rounded-t-[2px] bg-[#2ea3d6]" style={{ height: `${12 + (i < 14 ? i * 1.2 : (i - 13) * 11)}%` }} />
      ))}
    </div>
    <svg aria-hidden="true" viewBox="0 0 60 40" className="absolute bottom-[34%] left-[34%] w-[26%] text-[#ff4d4d]">
      <path d="M4 4c8 22 22 28 44 30M40 24l10 10-14 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>,
];

const rows: { title: string; text: string }[] = [
  { title: "No design skills needed. Just upload and go", text: "You’re in control of your thumbnail design without needing any expertise. With our AI YouTube thumbnail maker, simply drop your video link and get professional thumbnails that make viewers want to click. Create with confidence, grow your channel effortlessly." },
  { title: "Perfect for creators, marketers, and YouTube beginners", text: "Whether you’re sharing tutorials or promoting content, our AI video thumbnail generator helps everyone create scroll-stopping designs in seconds. Built to help you grow your channel and connect with your audience authentically." },
  { title: "Produce thumbnails like the top YouTubers, effortlessly", text: "With our AI for YouTube thumbnail creation, you can create standout thumbnails with just 1 click. Our AI knows exactly what thumbnail styles work best in your niche, ensuring you get top tier thumbnails every single time." },
  { title: "Turn viewers into subscribers with professional thumbnails", text: "Stand out in crowded feeds and convert viewers into loyal subscribers. Our AI YouTube thumbnail maker creates eye-catching visuals that reflect your unique style and encourage more clicks. Grow your audience organically and authentically." },
];

/** "Get More Clicks with Eye-Catching Thumbnails": four 960px rows, picture right, left, right, left. */
export function ThumbFeatures() {
  return (
    <section aria-labelledby="thumb-features-title" className="w-full pt-16 pb-2 max-[640px]:pt-10">
      <div className="mx-auto w-full max-w-[960px] px-4">
        <h2 id="thumb-features-title" className="m-0 text-center text-[30px] leading-9 font-semibold text-[#fafafa]">
          Get More Clicks with Eye-Catching Thumbnails
        </h2>
      </div>
      <div className="mx-auto mt-4 flex w-full max-w-[960px] flex-col">
        {rows.map((r, i) => (
          <Reveal key={r.title}>
            <div className={`flex items-center justify-between gap-[5vw] px-4 py-16 max-[1023px]:flex-col max-[1023px]:gap-8 max-[1023px]:py-10 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
              <div className="flex max-w-[552px] flex-col gap-3 max-[1023px]:max-w-none">
                <h3 className="m-0 text-xl leading-[26px] font-semibold text-white">{r.title}</h3>
                <p className="m-0 text-sm leading-[22px] text-[#9b9ea3]">{r.text}</p>
              </div>
              <div className="aspect-[320/231] w-[320px] flex-none max-[1023px]:w-full max-[1023px]:max-w-[360px]">{pictures[i]}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- All-in-one platform ---------- */

const art = (t: string) => capabilityItems.find((c) => c.title === t)?.art;
const cards: { title: string; text: string; href?: string; artKey?: string }[] = [
  { title: "AI clipping", text: "Turn long videos into viral YouTube Shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to make your videos more engaging", href: "/features/captions" },
  { title: "Social media calendar", text: "Schedule and manage all your YouTube and social posts", href: "/features/calendar" },
  { title: "AI B-roll", text: "Automatically add B-roll footage to keep viewers watching", href: "/features/ai-b-roll", artKey: "AI B-Roll" },
  { title: "AI voiceover", text: "Generate professional voice-overs to enhance your videos", href: "/features/ai-video-editor" },
  { title: "Analytics", text: "Track your YouTube performance and discover what works" },
  { title: "Audio cleaning", text: "Remove filler words and enhance audio quality instantly", href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Optimize videos for YouTube Shorts, Instagram, and TikTok", href: "/#models" },
];

export function ThumbPlatform() {
  return (
    <section aria-labelledby="thumb-platform-title" className="mx-auto w-full max-w-7xl px-16 pt-16 pb-8 max-lg:px-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 id="thumb-platform-title" className="m-0 text-[30px] leading-9 font-semibold text-[#fafafa]">
          Create, design, publish, grow. All-in-one YouTube creator platform
        </h2>
        <p className="m-0 text-base leading-6 text-[#9b9ea3]">Stop juggling multiple apps and subscriptions. Get everything you need to grow your YouTube channel in one place.</p>
      </div>
      <ul className="m-0 mt-10 grid list-none grid-cols-4 gap-8 p-0 max-[1023px]:grid-cols-2 max-[1023px]:gap-5 max-[480px]:grid-cols-1">
        {cards.map((c, i) => {
          const inner = (
            <>
              <span className="grid h-[208px] w-full place-items-center overflow-hidden">
                <span className="grid size-full origin-center place-items-center transition-transform duration-500 ease-out group-hover:scale-105">{art(c.artKey ?? c.title)}</span>
              </span>
              <span className="flex flex-col gap-1.5 px-5 pb-6">
                <span className="text-lg leading-7 font-semibold text-[#fafafa]">{c.title}</span>
                <span className="text-sm leading-5 text-[#9b9ea3]">{c.text}</span>
              </span>
            </>
          );
          const cls = "group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0f0f11] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/20";
          return (
            <li key={c.title}>
              <Reveal delay={(i % 4) * 60}>
                {c.href ? (
                  <Link href={c.href} className={cls}>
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
    </section>
  );
}

/* ---------- FAQ ---------- */

const faqs: { q: string; a: string }[] = [
  { q: "How can custom AI thumbnails improve my YouTube video views?", a: "Custom thumbnails grab attention and make your videos stand out. A well-designed thumbnail shows what your video is about and encourages viewers to click. A thumbnail maker like this one is meant to help lift click-through rates and grow your audience faster. This preview only shows how that would work with sample images." },
  { q: "What file formats does the thumbnail software support?", a: "The samples on this page download as JPG or PNG at 1280×720, which YouTube accepts. Face photos can be PNG, JPG or WebP." },
  { q: "How does the AI suggest thumbnail designs?", a: "In the full product the AI is designed to read your video link and key content to recommend designs, looking at colors, text placement and imagery. In this preview there is no AI: four designs are picked from a set of sample thumbnails based on your link text." },
  { q: "What styles and themes can users create with your software?", a: "Bold and colorful, neon, split-screen versus, number-led, step-based and more. The 18 samples in the carousel show the styles this preview can draw." },
  { q: "How does your software save time for creators with many videos?", a: "Managing thumbnails for many videos is slow. The idea is to generate options from a video link in seconds so you can choose, download and move on. Nothing is generated from your link in this preview." },
];

function Row({ q, a }: { q: string; a: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = body.current;
    if (el) el.style.maxHeight = open ? `${el.scrollHeight}px` : "0px";
  }, [open]);
  return (
    <div className="border-b border-[#27272a] last:border-b-0">
      <h3 className="m-0">
        <button type="button" id={`${id}-q`} aria-expanded={open} aria-controls={`${id}-a`} onClick={() => setOpen((v) => !v)} className="flex min-h-[92px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-lg leading-7 font-semibold text-[#fafafa] transition-colors duration-200 hover:bg-white/[0.03]">
          <span>{q}</span>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none text-white/60 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
            <path d="m4 7.500 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div ref={body} id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open} style={{ maxHeight: 0 }} className="overflow-hidden transition-[max-height] duration-300 ease-out motion-reduce:transition-none">
        <p className="m-0 px-6 pb-6 text-sm leading-6 text-[#9b9ea3]">{a}</p>
      </div>
    </div>
  );
}

export function ThumbFaq() {
  return (
    <section aria-labelledby="thumb-faq-title" className="mx-auto w-full max-w-[846px] px-4 pt-16 pb-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 id="thumb-faq-title" className="m-0 text-[30px] leading-9 font-semibold text-[#fafafa]">
          Got questions?
        </h2>
        <p className="m-0 text-base leading-6 text-[#9b9ea3]">Everything you need to know about creating viral thumbnails</p>
      </div>
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#27272a]">
        {faqs.map((f) => (
          <Row key={f.q} {...f} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Find more tools ---------- */

const tools: [string, string][] = [
  ["📜", "YouTube Transcript Maker"], ["📋", "AI Video Summarizer"], ["📺", "YouTube Name Generator"], ["📝", "YouTube Description Generator"], ["#️⃣", "YouTube Hashtag Generator"], ["🎬", "YouTube Title Generator"],
  ["🎵", "TikTok Username Generator"], ["🔄", "Video Converter"], ["🔇", "Video Noise Remover"], ["💡", "AI Photo Relighting"], ["📦", "Video Compressor"], ["📝", "AI Show Note Generator"],
  ["🎞️", "Video Script Generator"], ["💬", "TikTok Caption Generator"], ["✍️", "TikTok Bio Generator"], ["🏷️", "TikTok Hashtag Generator"], ["", "MOV to MP4 Converter"], ["", "MP4 to MOV Converter"],
  ["", "AVI to MP4 Converter"], ["", "MKV to MP4 Converter"], ["", "WebM to MP4 Converter"], ["", "MP4 to WebM Converter"],
];

/** "Find more tools": chips (radius 10, 1px border). They are not links: those tools do not exist in ClipForge. */
export function ThumbTools() {
  return (
    <section aria-labelledby="thumb-tools-title" className="mx-auto flex w-full max-w-[800px] flex-col items-center gap-6 px-4 pt-16 pb-16">
      <h2 id="thumb-tools-title" className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.025em] text-white">
        Find more tools
      </h2>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-3 p-0">
        {tools.map(([e, t], i) => (
          <li key={t} title="Not available in this preview" className={`flex h-[38px] items-center gap-2 rounded-[10px] border px-3.5 text-base leading-6 whitespace-nowrap text-white/80 max-[480px]:text-sm ${i < 2 ? "border-white/30 bg-white/5" : "border-white/10"}`}>
            {e && <span aria-hidden="true">{e}</span>}
            {t}
          </li>
        ))}
      </ul>
      <p className="m-0 text-center text-xs leading-4 text-white/35">Preview: these tools are shown for layout and are not available.</p>
    </section>
  );
}
