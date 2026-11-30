"use client";


import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Mini, Solution } from "@/data/solutions";

export const FOLDER_CLIPS: Record<string, string[]> = {
  creators: ["wall-vlog", "ap-portrait", "gaming", "street-eating", "guitar", "surf"],
  "media-entertainment": ["talk-show", "ed-pod", "wall-pod2", "concert", "interview", "basketball"],
  marketers: ["wall-webinar", "wall-lecturer", "ed-interview", "ap-desk", "podcast", "wall-teacher"],
  podcasters: ["podcast", "wall-pod2", "ed-pod", "ed-interview", "studio-vlog", "ap-talk"],
  agencies: ["wall-vlog", "ap-talk", "studio-vlog", "laughing", "ap-portrait", "wall-teacher"],
  livestreamers: ["gaming", "wall-gaming", "concert", "basketball", "soccer", "studio-vlog"],
  advertisers: ["ap-portrait", "laughing", "street-eating", "ap-desk", "wall-vlog", "guitar"],
  church: ["wall-lecturer", "wall-teacher", "concert", "ap-desk", "hike", "laughing"],
  ecommerce: ["street-eating", "ap-portrait", "laughing", "wall-vlog", "ap-talk", "guitar"],
  "real-estate": ["aerial", "hike", "wall-water", "ap-desk", "ap-talk", "ed-interview"],
};

const H1: Record<string, number> = { creators: 68, "media-entertainment": 64, podcasters: 64, agencies: 60, marketers: 48 };

const MIN_H: Record<string, number> = { agencies: 741, marketers: 519, "media-entertainment": 1000, creators: 720, podcasters: 817 };

export const sc = (slug: string, n: string, key = "") => ({ name: `sol-${slug}-${n}${key}`, srcUrl: `/solutions/${slug}/videos/${n}.mp4`, posterUrl: `/solutions/${slug}/posters/${n}.jpg` });
const clip = (slug: string, n: string, key = "", cls = "") => <ClipVideo {...sc(slug, n, key)} className={`size-full ${cls}`} />;

const h2 = "m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.04em] text-white min-[768px]:text-[42px] min-[768px]:leading-[46px]";
const note = "m-0 text-center text-xs leading-4 text-white/35";

export function SolHero({ s }: { s: Solution }) {
  const { hero } = s;
  const size = H1[s.slug] ?? 48;
  const slug = s.slug;
  const input = <DubInput ctaLabel={hero.button ?? "Get free clips"} steps={["Reading your link", "Choosing clips (sample)", "Preparing a preview (sample)"]} doneText="Demo only: this preview does not fetch your video or make clips. Browse the examples below." />;
  const title = <h1 className="animate-fade-up m-0 font-semibold tracking-[-0.045em] text-white motion-reduce:animate-none" style={{ fontSize: `clamp(30px, 8.6vw, ${size}px)`, lineHeight: 1.08 }}>{hero.title}</h1>;
  if (hero.variant === "center") {
    return (
      <header className="flex flex-col justify-center pt-12 pb-10 min-[768px]:min-h-[var(--hero-h)] min-[768px]:pt-[72px] min-[768px]:pb-[60px]" style={{ ["--hero-h" as string]: `${MIN_H[slug] ?? 0}px` }}>
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-6 text-center">
          {hero.eyebrow && <p className="animate-fade-up m-0 text-sm leading-5 font-bold tracking-wide text-white uppercase motion-reduce:animate-none">{hero.eyebrow}</p>}
          <div className="max-w-[900px]">{title}</div>
          {hero.text && <p className="animate-fade-up m-0 max-w-[640px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-7" style={{ animationDelay: "80ms" }}>{hero.text}</p>}
          <div className="animate-fade-up mt-2 flex w-full justify-center motion-reduce:animate-none" style={{ animationDelay: "140ms" }}>{input}</div>
          {hero.clips.length > 0 && (
            <ul className="m-0 mt-8 flex w-full list-none justify-center gap-3 overflow-hidden p-0 max-[900px]:justify-start max-[900px]:overflow-x-auto" aria-label="Sample clips">
              {hero.clips.map((n, i) => (
                <li key={n} className="aspect-[9/16] w-[150px] flex-none overflow-hidden rounded-2xl shadow-[0_14px_40px_rgb(0_0_0/0.5)] ring-1 ring-white/10 min-[1100px]:w-[176px]" style={{ marginTop: i % 2 ? 28 : 0 }}>{clip(slug, n, "-h")}</li>
              ))}
            </ul>
          )}
        </div>
      </header>
    );
  }
  const [a, b, c] = hero.clips;
  return (
    <header className="flex flex-col justify-center pt-10 pb-10 min-[768px]:min-h-[var(--hero-h)] min-[768px]:pt-[64px] min-[768px]:pb-[80px]" style={{ ["--hero-h" as string]: `${MIN_H[slug] ?? 0}px` }}>
      <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-6 min-[992px]:grid-cols-[minmax(0,1fr)_584px] min-[992px]:gap-[40px]">
        <div className="flex min-w-0 flex-col gap-6">
          {hero.eyebrow && <p className="animate-fade-up m-0 text-sm leading-5 font-bold tracking-wide text-white uppercase motion-reduce:animate-none">{hero.eyebrow}</p>}
          {title}
          {hero.text && <p className="animate-fade-up m-0 max-w-[520px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-7" style={{ animationDelay: "80ms" }}>{hero.text}</p>}
          <div className="animate-fade-up min-w-0 motion-reduce:animate-none" style={{ animationDelay: "140ms" }}>{input}</div>
        </div>
        <div className="animate-fade-up grid aspect-[584/430] w-full grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          <div className="row-span-2 overflow-hidden rounded-2xl ring-1 ring-white/10">{clip(slug, a, "-h")}</div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">{clip(slug, b, "-h")}</div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">{clip(slug, c, "-h")}</div>
        </div>
      </div>
    </header>
  );
}

/** A heading, tab chips and four vertical 282x386 videos that change with the tab. */
export function SolExamples({ slug, title, tabs, note: n }: { slug: string; title: string; tabs: string[]; note?: string }) {
  const [i, setI] = useState(0);
  const list = FOLDER_CLIPS[slug];
  const four = [0, 1, 2, 3].map((k) => list[(i + k) % list.length]);
  return (
    <section aria-label={title} className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-8 px-6">
        <Reveal><h2 className={`${h2} max-w-[820px] text-center min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2></Reveal>
        <div role="tablist" aria-label={title} className="flex flex-wrap justify-center gap-2">
          {tabs.map((t, k) => (
            <button key={t} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={`h-10 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors ${i === k ? "bg-white text-black" : "bg-white/10 text-white/75 hover:bg-white/20"}`}>{t}</button>
          ))}
        </div>
        <ul key={i} className="animate-fade-in m-0 grid w-full list-none grid-cols-2 gap-4 p-0 motion-reduce:animate-none min-[900px]:grid-cols-4 min-[900px]:gap-6">
          {four.map((n2, k) => (
            <li key={`${n2}-${k}`} className="aspect-[282/386] overflow-hidden rounded-2xl bg-[#18181b] shadow-[0_14px_40px_rgb(0_0_0/0.4)]">{clip(slug, n2, `-e${k}`)}</li>
          ))}
        </ul>
        {n && <p className={note}>{n}</p>}
      </div>
    </section>
  );
}

export function SolStats({ title, items }: { title?: string; items: [string, string][] }) {
  return (
    <section aria-label="Goals" className="py-10 min-[768px]:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        {title && <Reveal><h2 className={`${h2} max-w-[820px] text-center min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2></Reveal>}
        <ul className="m-0 grid w-full list-none gap-8 p-0 min-[768px]:gap-6" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${items.length > 3 ? 200 : 240}px, 1fr))` }}>
          {items.map(([big, label]) => (
            <li key={label} className="flex flex-col items-center gap-2 text-center"><span className="text-[44px] leading-[1.05] font-bold text-white min-[768px]:text-[64px] min-[768px]:leading-[70px]">{big}</span><span className="text-base leading-6 text-white/50 min-[768px]:text-lg">{label}</span></li>
          ))}
        </ul>
        <p className={note}>Goals for the full release, not results measured in this preview.</p>
      </div>
    </section>
  );
}

export function SolQuote({ quote, who }: { quote: string; who: string }) {
  return (
    <section aria-label="Quote" className="py-10 min-[768px]:py-[70px]">
      <Reveal>
        <figure className="m-0 mx-auto flex max-w-[760px] flex-col items-center gap-5 px-6 text-center">
          <blockquote className="m-0 text-xl leading-8 font-medium tracking-[-0.03em] text-white min-[768px]:text-[30px] min-[768px]:leading-[42px]">“{quote}”</blockquote>
          <figcaption className="text-sm leading-5 text-white/55">{who} <span className="text-white/35">· invented sample quote</span></figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

function Collage({ slug, clips, chips = [] }: { slug: string; clips: string[]; chips?: string[] }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[linear-gradient(145deg,#1d1d20,#121214)] p-5">
      <div className="relative size-full">
        <div className="absolute top-0 left-0 h-[62%] w-[72%] overflow-hidden rounded-xl shadow-[0_14px_40px_rgb(0_0_0/0.5)] ring-1 ring-white/10">{clip(slug, clips[0], "-f")}</div>
        <div className="absolute right-0 bottom-0 h-[62%] w-[58%] overflow-hidden rounded-xl shadow-[0_14px_40px_rgb(0_0_0/0.5)] ring-1 ring-white/10">{clip(slug, clips[1] ?? clips[0], "-g")}</div>
        {clips[2] && <div className="absolute bottom-[8%] left-[6%] aspect-[9/16] h-[40%] overflow-hidden rounded-lg ring-1 ring-white/10">{clip(slug, clips[2], "-i")}</div>}
        {chips.map((c, i) => <span key={c} className="absolute rounded-full bg-black/60 px-3 py-1.5 text-xs leading-none font-medium text-white backdrop-blur-md" style={{ top: `${[8, 44, 74][i % 3]}%`, [i % 2 ? "right" : "left"]: "4%" }}>{c}</span>)}
      </div>
    </div>
  );
}

export function SolFeature({ slug, title, text, eyebrow, minis, side, clips, chips, link }: { slug: string; title: string; text?: string; eyebrow?: string; minis?: Mini[]; side: "left" | "right"; clips: string[]; chips?: string[]; link?: { href: string; label: string } }) {
  return (
    <section aria-label={title} className="py-8 min-[768px]:py-[80px]">
      <div className="mx-auto w-full max-w-[1248px] px-6">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[24px] bg-[#111113] p-6 min-[992px]:grid-cols-2 min-[992px]:gap-14 min-[992px]:p-[44px]">
            <div className={`flex flex-col gap-5 ${side === "right" ? "min-[992px]:order-1" : "min-[992px]:order-2"}`}>
              {eyebrow && <p className="m-0 text-sm leading-5 font-semibold tracking-wide text-[#c8f560] uppercase">{eyebrow}</p>}
              <h2 className="m-0 text-[28px] leading-[1.12] font-semibold tracking-[-0.04em] text-white min-[768px]:text-[36px] min-[768px]:leading-[41px]">{title}</h2>
              {text && <p className="m-0 text-base leading-6 text-white/55 min-[768px]:text-lg min-[768px]:leading-7">{text}</p>}
              {minis && (
                <dl className="m-0 mt-2 grid grid-cols-1 gap-x-8 gap-y-6 min-[560px]:grid-cols-2">
                  {minis.map((m) => <div key={m.h}><dt className="text-base leading-6 font-semibold text-white">{m.h}</dt><dd className="m-0 mt-1 text-sm leading-6 text-white/50">{m.p}</dd></div>)}
                </dl>
              )}
              {link && <Link href={link.href} className="w-fit text-base font-medium text-white underline underline-offset-4 hover:text-white/70">{link.label} →</Link>}
            </div>
            <div className={side === "right" ? "min-[992px]:order-2" : "min-[992px]:order-1"}><Collage slug={slug} clips={clips} chips={chips} /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SolWorkflow({ slug, title, text, items }: { slug: string; title: string; text: string; items: { h: string; p: string; clips: string[] }[] }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!inView || reduced || manual) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % items.length), 4200);
    return () => window.clearInterval(t);
  }, [inView, reduced, manual, items.length]);
  const cur = items[i];
  return (
    <section aria-label={title} className="py-10 min-[768px]:py-[60px]">
      <div ref={ref} className="mx-auto flex w-full max-w-[1248px] flex-col gap-10 px-6">
        <Reveal><div className="flex flex-col gap-3 text-center"><h2 className={`${h2} min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2><p className="m-0 mx-auto max-w-[640px] text-base leading-6 text-white/55 min-[768px]:text-lg">{text}</p></div></Reveal>
        <div className="grid items-center gap-8 min-[992px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div role="tablist" aria-orientation="vertical" aria-label={title} className="flex flex-col">
            {items.map((it, k) => (
              <button key={it.h} role="tab" type="button" aria-selected={i === k} onClick={() => { setManual(true); setI(k); }} className="cursor-pointer border-b border-white/10 py-4 text-left first:pt-0">
                <span className={`block text-lg leading-6 font-semibold transition-colors ${i === k ? "text-white" : "text-white/40 hover:text-white/70"}`}>{it.h}</span>
                <span className={`mt-1 block text-sm leading-5 transition-all ${i === k ? "text-white/70" : "hidden"}`}>{it.p}</span>
              </button>
            ))}
          </div>
          <div key={i} className="animate-fade-in grid aspect-[16/10] grid-cols-2 gap-3 overflow-hidden rounded-[20px] bg-[#111113] p-4 motion-reduce:animate-none">
            {cur.clips.map((n, k) => <div key={n} className="overflow-hidden rounded-xl ring-1 ring-white/10">{clip(slug, n, `-w${k}`)}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolCards({ slug, title, text, cards }: { slug: string; title: string; text?: string; cards: { kicker: string; h: string; p: string; clip: string }[] }) {
  return (
    <section aria-label={title} className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <Reveal><div className="flex flex-col items-center gap-3 text-center"><h2 className={`${h2} min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2>{text && <p className="m-0 text-base leading-6 text-white/55">{text}</p>}</div></Reveal>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-6 p-0 min-[640px]:grid-cols-2 min-[992px]:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {cards.map((c, k) => (
            <li key={c.h} className="group flex flex-col gap-4 rounded-[20px] border border-white/[0.06] bg-[#111113] p-4 transition-transform duration-300 hover:-translate-y-1">
              <div className="aspect-[16/10] overflow-hidden rounded-xl">{clip(slug, c.clip, `-c${k}`)}</div>
              <p className="m-0 px-1 text-xs leading-4 font-semibold tracking-wide text-[#c8f560] uppercase">{c.kicker}</p>
              <h3 className="m-0 px-1 text-lg leading-6 font-semibold text-white">{c.h}</h3>
              <p className="m-0 px-1 pb-1 text-sm leading-5 text-white/50">{c.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SolPrompts({ slug, title, text, prompts }: { slug: string; title: string; text: string; prompts: string[] }) {
  const [i, setI] = useState(0);
  const list = FOLDER_CLIPS[slug];
  return (
    <section aria-label={title} className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-8 px-6">
        <Reveal><div className="flex flex-col items-center gap-3 text-center"><h2 className={`${h2} max-w-[820px] min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2><p className="m-0 max-w-[560px] text-base leading-6 text-white/55 min-[768px]:text-lg">{text}</p></div></Reveal>
        <div role="tablist" aria-label="Example prompts" className="flex flex-wrap justify-center gap-2">
          {prompts.map((p, k) => <button key={p} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={`h-10 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors ${i === k ? "bg-white text-black" : "bg-white/10 text-white/75 hover:bg-white/20"}`}>{p}</button>)}
        </div>
        <p role="status" className="m-0 rounded-xl border border-white/10 bg-[#141416] px-5 py-3 text-sm leading-5 text-white/70">Prompt: “{prompts[i]} in this video” (illustration: nothing is clipped)</p>
        <ul key={i} className="animate-fade-in m-0 grid w-full max-w-[900px] list-none grid-cols-3 gap-4 p-0 motion-reduce:animate-none">
          {[0, 1, 2].map((k) => <li key={k} className="aspect-[9/14] overflow-hidden rounded-2xl ring-1 ring-white/10">{clip(slug, list[(i + k) % list.length], `-p${k}`)}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function SolSupport({ title, items }: { title: string; items: Mini[] }) {
  return (
    <section aria-label={title} className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6">
        <Reveal><h2 className={`${h2} text-center min-[768px]:text-5xl min-[768px]:leading-[51.84px]`}>{title}</h2></Reveal>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-6 p-0 min-[768px]:grid-cols-3">
          {items.map((m) => <li key={m.h} className="flex flex-col gap-2 rounded-[20px] border border-white/[0.06] bg-[#111113] p-6"><h3 className="m-0 text-xl leading-7 font-semibold text-white">{m.h}</h3><p className="m-0 text-base leading-6 text-white/55">{m.p}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function SolCta({ slug, title, text, button }: { slug: string; title: string; text: string; button: string }): ReactNode {
  return (
    <section aria-label="Get started" className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto w-full max-w-[1348px] px-6">
        <Reveal>
          <div className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[24px] bg-[#111] px-6 py-16 min-[768px]:min-h-[493px]">
            <div aria-hidden="true" className="absolute inset-0 scale-110 opacity-45 blur-[22px]">{clip(slug, FOLDER_CLIPS[slug][0], "-cta")}</div>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgb(0_0_0/0.2),rgb(0_0_0/0.7))]" />
            <div className="relative flex max-w-[760px] flex-col items-center gap-6 text-center">
              <h2 className="m-0 text-[30px] leading-[1.1] font-medium tracking-[-0.04em] text-white min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">{title}</h2>
              <p className="m-0 text-base leading-6 text-white/60">{text}</p>
              <Link href="/#get-started" className="grid h-14 place-items-center rounded-full bg-white px-8 text-base font-medium text-black transition-colors hover:bg-white/85">{button}</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
