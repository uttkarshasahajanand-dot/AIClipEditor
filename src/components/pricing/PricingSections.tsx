"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { Cta, Glow, useStartHref } from "@/components/landing/shared";
import { Icon } from "@/components/studio/ui";
import { Note, Reveal } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { poster } from "@/data/home";
import { PLANS } from "@/data/clipforge-plans";
import { useAuth } from "@/lib/auth";

const STEPS = [
  { icon: "upload", title: "Upload your long video", text: "Bring a podcast, interview, webinar or stream. It opens in your browser with its length and size.", tag: "Uses source hours", tone: "meter" },
  { icon: "sparkles", title: "ClipForge finds the moments", text: "Every moment is scored and ranked so the strongest ones rise to the top. In this demo the analysis is simulated.", tag: "Included", tone: "free" },
  { icon: "film", title: "Clips are generated", text: "Each moment is cut into a short clip with captions already on.", tag: "Clips per video", tone: "limit" },
  { icon: "scissors", title: "Edit and customize", text: "Trim, restyle captions and choose a shape. Editing is never metered.", tag: "Included", tone: "free" },
  { icon: "send", title: "Publish or schedule", text: "Prepare a post per platform, then send it now or place it on the calendar.", tag: "Accounts and scheduling", tone: "limit" },
];

/** Five steps on the left, a small calculator on the right showing how far each plan's hours go. */
export function HowItWorks() {
  const [mins, setMins] = useState(45);
  const rows = PLANS.filter((p) => p.hours);
  return (
    <div className="grid items-start gap-6 min-[1024px]:grid-cols-[1.1fr_1fr]">
      <ol className="relative m-0 list-none p-0">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-[23px] w-px bg-lp-line" />
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative pb-3 pl-16 last:pb-0">
            <Reveal delay={i * 70}>
              <span className="absolute top-4 -left-16 grid size-12 place-items-center rounded-full bg-lp-bg2 text-lp-sky ring-1 ring-lp-line"><Icon name={s.icon} className="size-5" /></span>
              <div className={`${CARD} p-5`}>
                <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="m-0 text-[17px] font-semibold tracking-tight">{s.title}</h3>
                  <span className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] ring-1 ${s.tone === "free" ? "text-lp-muted ring-lp-line" : "bg-lp-blue2/15 text-lp-sky ring-lp-blue2/35"}`}>{s.tag}</span></div>
                <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="min-[1024px]:sticky min-[1024px]:top-24">
        <div className={`${CARD} p-6 md:p-8`}>
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">What counts toward your hours</p>
          <h3 className="m-0 mt-2 text-[22px] leading-tight font-semibold tracking-tight">How far do your hours go?</h3>
          <label htmlFor="hw-len" className="mt-6 flex items-baseline justify-between text-[14px] text-lp-text2">Length of one long video<span className="font-mono text-[18px] font-semibold text-lp-ink">{mins} min</span></label>
          <input id="hw-len" type="range" min={10} max={180} step={5} value={mins} onChange={(e) => setMins(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
          <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
            {rows.map((p) => {
              const n = Math.floor(((p.hours ?? 0) * 60) / mins);
              return (
                <li key={p.id} className="flex items-center gap-3 text-[13.5px]">
                  <span className="w-[4.6rem] flex-none text-lp-text2">{p.name}</span>
                  <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-lp-ink/10"><span className="absolute inset-y-0 left-0 rounded-full bg-lp-blue2 transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${Math.min(100, (n / 60) * 100)}%` }} /></span>
                  <span className="w-[5.4rem] flex-none text-right font-mono text-[12px] text-lp-muted">{n} {n === 1 ? "video" : "videos"}</span>
                </li>
              );
            })}
          </ul>
          <Note className="mt-5">Videos per month a plan would cover at this length. Business is per seat.</Note>
        </div>
      </Reveal>
    </div>
  );
}

function MiniTimeline() {
  return <div aria-hidden="true" className="flex h-12 items-end gap-[3px]">{Array.from({ length: 28 }, (_, i) => <span key={i} className={`flex-1 rounded-full ${[5, 12, 19, 24].includes(i) ? "bg-lp-blue2" : "bg-lp-ink/20"}`} style={{ height: `${Math.round(30 + Math.abs(Math.sin(i * 0.7) * 60))}%` }} />)}</div>;
}
function MiniPosts() {
  return <div aria-hidden="true" className="flex items-end gap-2">{[["scene-vlogger", "9/16"], ["podcast", "9/16"], ["ed-interview", "1/1"], ["auto-edit", "4/5"], ["scene-speaker", "9/16"]].map(([n, a]) => <img key={n} src={poster(n)} alt="" loading="lazy" className="h-14 w-auto min-w-0 flex-1 rounded-md object-cover ring-1 ring-lp-line" style={{ aspectRatio: a.replace("/", " / ") }} />)}</div>;
}
function MiniPlatforms() {
  return <div aria-hidden="true" className="flex flex-wrap gap-2">{["instagram", "tiktok", "youtube", "facebook", "linkedin"].map((p) => <span key={p} className="grid size-10 place-items-center rounded-lg bg-lp-ink/10 text-lp-text2"><PlatformIcon id={p} className="size-5" /></span>)}</div>;
}
function MiniCaption() {
  return <div aria-hidden="true" className="rounded-lg bg-black px-3 py-4 text-center text-[15px] font-extrabold tracking-tight text-white uppercase">Write it <span className="text-lp-sky">down</span>, then cut</div>;
}
function MiniReframe() {
  return <div aria-hidden="true" className="flex items-center gap-3"><span className="relative block h-12 w-[86px] rounded-md bg-lp-ink/10 ring-1 ring-lp-line"><span className="absolute inset-y-0 left-[34%] w-[27%] rounded-sm border-2 border-lp-blue2" /></span><Icon name="chevR" className="size-4 text-lp-muted" /><span className="block h-12 w-[27px] rounded-md bg-lp-ink/20 ring-1 ring-lp-blue2" /></div>;
}
function MiniWeek() {
  return <div aria-hidden="true" className="grid grid-cols-7 gap-1.5">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="flex flex-col items-center gap-1.5 text-[10px] text-lp-muted">{d}<span className={`h-9 w-full rounded-md ${[0, 2, 3, 5].includes(i) ? "bg-lp-blue2/30 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} /></span>)}</div>;
}

const VALUE = [
  { t: "Hours back", d: "Review a ranked list of moments instead of scrubbing through a two-hour timeline.", v: <MiniTimeline />, span: "min-[900px]:col-span-2" },
  { t: "One video, many posts", d: "A single recording becomes several clips in different shapes.", v: <MiniPosts /> },
  { t: "Every platform", d: "Prepare a post for each feed with its own caption and limits.", v: <MiniPlatforms /> },
  { t: "Captions you can restyle", d: "Edit the words and choose karaoke, plain or one-word styles.", v: <MiniCaption /> },
  { t: "Reframe once", d: "Turn landscape into vertical and keep the speaker in frame.", v: <MiniReframe /> },
  { t: "Plan ahead", d: "Place posts on a calendar and drag them between days.", v: <MiniWeek />, span: "min-[900px]:col-span-2" },
];

const PATHS = [
  { from: "Free", to: "Starter", points: ["You post every week", "You want clean 1080p exports with no mark", "You want to connect accounts and schedule"] },
  { from: "Starter", to: "Pro", points: ["You record more than 5 hours a month", "You want 4K and custom caption fonts", "You schedule without a queue limit"] },
  { from: "Pro", to: "Business", points: ["More than one person edits and posts", "You need a shared calendar and brand kits", "You want shared storage and roles"] },
];

export function Upgrade() {
  return (
    <>
      <div className="grid gap-3 min-[640px]:grid-cols-2 min-[900px]:grid-cols-4">
        {VALUE.map((c, i) => (
          <Reveal key={c.t} delay={(i % 4) * 70} className={c.span ?? ""}>
            <div className={`${CARD} flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-300 hover:bg-lp-card2`}>
              <div className="min-h-[56px]">{c.v}</div>
              <div><h3 className="m-0 text-[17px] font-semibold tracking-tight">{c.t}</h3><p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-lp-muted">{c.d}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="m-0 mt-14 mb-5 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Upgrade when you...</p>
      <div className="grid gap-3 min-[900px]:grid-cols-3">
        {PATHS.map((p, i) => (
          <Reveal key={p.to} delay={i * 80}>
            <div className={`${CARD} h-full p-6`}>
              <p className="m-0 flex items-center gap-3 text-[15px] font-semibold"><span className="text-lp-text2">{p.from}</span><Icon name="chevR" className="size-4 text-lp-sky" /><span>{p.to}</span></p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">{p.points.map((x) => <li key={x} className="flex items-start gap-2.5 text-[14px] leading-snug text-lp-text2"><span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-lp-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{x}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

const STRIP_A = ["scene-vlogger", "podcast", "ed-interview", "scene-speaker", "gaming", "wall-teacher", "scene-presenter", "scene-lifestyle"];
const STRIP_B = ["scene-sofa-trio", "auto-edit", "wall-webinar", "scene-island", "soccer", "scene-dunes", "clipanything-card", "reframe-card"];

function Strip({ names, reverse }: { names: string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden">
      <div className="lp-marquee flex w-max gap-3" style={{ animationDirection: reverse ? "reverse" : "normal", animationDuration: reverse ? "90s" : "75s" }}>
        {[...names, ...names].map((n, i) => <div key={i} className="h-[110px] w-[180px] flex-none overflow-hidden rounded-xl bg-lp-card ring-1 ring-lp-ink/10 min-[768px]:h-[140px] min-[768px]:w-[240px]"><img src={poster(n)} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-80" /></div>)}
      </div>
    </div>
  );
}

/** Closing call to action over two slow rows of sample frames. */
export function PricingCta() {
  const start = useStartHref();
  const { user } = useAuth();
  return (
    <section className="relative isolate overflow-hidden bg-lp-bg py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-3 opacity-40 [mask-image:radial-gradient(60%_70%_at_50%_50%,transparent,#000_80%)]"><Strip names={STRIP_A} /><Strip names={STRIP_B} reverse /><Strip names={[...STRIP_A].reverse()} /></div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_50%,rgb(20_20_20/0.94),rgb(20_20_20/0.55)_60%,transparent)]" />
      <div className="mx-auto max-w-[860px] px-4 text-center">
        <h2 className="m-0 font-lp text-[clamp(2.6rem,7.5vw,5.8rem)] leading-[0.94] font-semibold tracking-[-0.055em] text-balance">Start with one video. <Glow>See what it becomes.</Glow></h2>
        <p className="mx-auto m-0 mt-6 max-w-[32rem] text-[18px] leading-relaxed text-lp-text2">Open the Studio, run the sample video and try every step of the workflow before you decide on a plan.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row">
          <Cta href={start} size="lg">{user ? "Start a new project" : "Start creating"}</Cta>
          <Link href="/app" className="inline-flex h-14 items-center justify-center rounded-full px-7 text-[16px] font-medium ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.08]">Explore the Studio</Link>
        </div>
        <p className="m-0 mt-5 font-mono text-[11.5px] text-lp-muted">Demo account stays in your browser. No card, no server.</p>
      </div>
    </section>
  );
}

