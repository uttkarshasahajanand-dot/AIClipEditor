"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Eyebrow, Glow, H2 } from "./shared";
import { useLoop } from "./hooks";

const bars = (n: number) => Array.from({ length: n }, (_, i) => Math.round(16 + Math.abs(Math.sin(i * 0.5) * 38 + Math.sin(i * 1.5) * 20)));

function Frame({ children }: { children: ReactNode }) {
  return <div className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-[28px] bg-lp-card p-5 ring-1 ring-lp-ink/10 md:min-h-[440px] md:p-8"><div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" /><div className="relative w-full">{children}</div></div>;
}

function Upload() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 400, 16);
  const p = Math.min(1, t / 10);
  return (
    <div ref={ref} className="mx-auto max-w-[460px]">
      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-lp-ink/25 px-6 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-lp-blue text-lp-bg"><svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></svg></span>
        <p className="m-0 mt-4 font-lp text-[22px] font-semibold tracking-tight">Drop a long video</p>
        <div className="mt-5 w-full rounded-xl bg-lp-ink/[0.06] p-3 ring-1 ring-lp-ink/10 transition-[transform,opacity] duration-700" style={{ transform: `translateY(${t > 1 ? 0 : 14}px)`, opacity: t > 1 ? 1 : 0 }}>
          <div className="flex items-center justify-between gap-3 text-[13px]"><span className="min-w-0 truncate font-mono">founder-interview.mp4</span><span className="font-mono text-lp-ink/55">{Math.round(p * 100)}%</span></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className="h-full rounded-full bg-lp-blue transition-[width] duration-500" style={{ width: `${p * 100}%` }} /></div>
        </div>
      </div>
    </div>
  );
}

function Find() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 450, 14);
  const b = useMemo(() => bars(70), []);
  const marks = [[0.1, 94], [0.3, 88], [0.52, 91], [0.78, 86]];
  return (
    <div ref={ref}>
      <div className="relative h-32 overflow-hidden rounded-2xl bg-lp-ink/[0.05] ring-1 ring-lp-ink/10">
        <div className="absolute inset-0 flex items-center gap-[3px] px-3" aria-hidden="true">{b.map((h, k) => <span key={k} className="flex-1 rounded-full transition-colors duration-300" style={{ height: `${h}%`, background: k / 70 < t / 12 ? "rgb(255 255 255/0.08)" : "rgb(244 241 234 / 0.2)" }} />)}</div>
        {marks.map(([at, s], k) => <span key={k} className="absolute inset-y-3 w-[11%] -translate-x-1/2 rounded-lg bg-lp-blue/30 ring-1 ring-lp-blue transition-opacity duration-500" style={{ left: `${(at as number) * 100 + 5}%`, opacity: t / 12 > (at as number) ? 1 : 0 }}><span className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-full bg-lp-blue px-2 py-0.5 font-mono text-[10px] text-lp-bg">{s}</span></span>)}
      </div>
      <p className="m-0 mt-4 text-center font-mono text-[12px] text-lp-sky">{Math.min(4, Math.round((t / 12) * 5))} moments found</p>
    </div>
  );
}

function Generate() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 500, 10);
  const l = [["scene-vlogger", "50%"], ["podcast", "30%"], ["scene-speaker", "50%"], ["ed-interview", "40%"]] as const;
  return (
    <div ref={ref} className="grid grid-cols-4 gap-2.5 md:gap-3">
      {l.map(([n, p], k) => (
        <div key={n} className="aspect-[9/16] overflow-hidden rounded-xl bg-black ring-1 ring-lp-ink/15 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translateY(${t > k ? 0 : 24}px) scale(${t > k ? 1 : 0.92})`, opacity: t > k ? 1 : 0 }}>
          <HVideo name={n} pos={p} className="size-full" />
        </div>
      ))}
    </div>
  );
}

function Edit() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 600, 8);
  const words = ["Edit", "the", "words", "you", "want"];
  const s = [12, 24, 18, 30][t % 4];
  return (
    <div ref={ref} className="grid items-center gap-5 min-[560px]:grid-cols-[150px_1fr]">
      <div className="relative mx-auto aspect-[9/16] w-[150px] overflow-hidden rounded-2xl bg-black ring-1 ring-lp-ink/15" style={{ containerType: "inline-size" }}>
        <HVideo name="scene-presenter" className="absolute inset-0" />
        <p className="absolute inset-x-[5cqw] bottom-[14cqw] m-0 text-center text-[10cqw] leading-tight font-black uppercase text-white">{words.map((w, k) => <span key={k} className={`mx-[0.6cqw] inline-block ${k === t % 5 ? "text-lp-sky" : ""}`}>{w}</span>)}</p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="relative h-14 overflow-hidden rounded-xl bg-lp-ink/[0.05] ring-1 ring-lp-ink/10"><div className="absolute inset-y-0 border-x-4 border-y-2 border-lp-sky bg-lp-sky/12 transition-[left,width] duration-700" style={{ left: `${s}%`, width: "52%" }} /></div>
        <div className="flex flex-wrap gap-2">{["9:16", "1:1", "4:5", "16:9"].map((a, k) => <span key={a} className={`rounded-full px-3 py-1.5 font-mono text-[11px] ring-1 transition-colors duration-500 ${k === t % 4 ? "bg-lp-blue2 text-lp-bg ring-lp-blue2" : "text-lp-ink/55 ring-lp-ink/15"}`}>{a}</span>)}</div>
        <div className="rounded-xl bg-lp-ink/[0.06] px-3 py-2.5 font-mono text-[12px] text-lp-ink/70 ring-1 ring-lp-ink/10">Title: The mistake almost everyone makes</div>
      </div>
    </div>
  );
}

function Publish() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoop(ref, 700, 10);
  return (
    <div ref={ref} className="mx-auto grid max-w-[460px] grid-cols-2 gap-3">
      {["youtube", "instagram", "tiktok", "facebook"].map((p, k) => (
        <div key={p} className={`flex items-center gap-3 rounded-2xl p-4 ring-1 transition-colors duration-500 ${t > k * 1.5 ? "bg-lp-blue/15 ring-lp-blue/60" : "bg-lp-ink/[0.05] ring-lp-ink/10"}`}>
          <PlatformIcon id={p} className="size-6" />
          <div className="min-w-0"><p className="m-0 text-[13px] font-medium capitalize">{p === "youtube" ? "Shorts" : p}</p><p className="m-0 font-mono text-[10.5px] text-lp-ink/50">{t > k * 1.5 ? "Scheduled (demo)" : "Pick a time"}</p></div>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  { n: "01", title: "Upload your video", text: "Drop in a podcast, interview, webinar or stream. It opens right in the browser with its length and size.", v: <Upload /> },
  { n: "02", title: "AI finds the best moments", text: "The recording is scanned and every moment is scored, so the hooks, stories and takeaways rise to the top.", v: <Find /> },
  { n: "03", title: "Generate short clips", text: "Each strong moment is cut, framed for vertical and captioned, ready to review.", v: <Generate /> },
  { n: "04", title: "Edit and customize", text: "Trim by dragging, change the aspect ratio, restyle the captions and rename the clip.", v: <Edit /> },
  { n: "05", title: "Publish to social media", text: "Choose platforms, tune the caption for each, then publish or put it on the calendar.", v: <Publish /> },
];

/** Sticky storytelling: the steps scroll on the left, the picture on the right follows the step in view. On small screens each step carries its own picture. */
export function Steps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: "-42% 0px -42% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="how-it-works" className="relative scroll-mt-20 bg-lp-bg py-20 text-lp-ink md:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className="max-w-[48rem]">
          <Eyebrow>How it works</Eyebrow>
          <h2 className={H2}>Five steps from recording to <Glow>posted.</Glow></h2>
        </div>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 min-[1024px]:mt-16 min-[1024px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[1024px]:gap-16">
          <div className="relative">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[19px] w-px bg-lp-ink/12" />
            <span aria-hidden="true" className="absolute top-3 left-[19px] w-px bg-[linear-gradient(#B9A57F,#D6C3A0)] transition-[height] duration-700" style={{ height: `calc((100% - 24px) * ${active / (STEPS.length - 1)})` }} />
            <ol className="relative m-0 flex list-none flex-col p-0">
              {STEPS.map((s, i) => (
                <li key={s.n} ref={(el) => { refs.current[i] = el; }} data-i={i} className="flex gap-5 py-5 min-[1024px]:min-h-[62vh] min-[1024px]:items-center">
                  <span className={`relative z-10 grid size-10 flex-none place-items-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-500 ${i <= active ? "bg-lp-blue text-lp-bg" : "bg-lp-card text-lp-ink/50 ring-1 ring-lp-ink/15"}`}>{s.n}</span>
                  <div className={`min-w-0 flex-1 transition-opacity duration-500 ${i === active ? "opacity-100" : "min-[1024px]:opacity-45"}`}>
                    <h3 className="m-0 font-lp text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.035em]">{s.title}</h3>
                    <p className="m-0 mt-2 max-w-[28rem] text-[16px] leading-relaxed text-lp-ink/60">{s.text}</p>
                    <div className="mt-5 min-[1024px]:hidden"><Frame>{s.v}</Frame></div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative hidden min-[1024px]:block">
            <div className="sticky top-28">
              {STEPS.map((s, i) => (
                <div key={s.n} aria-hidden={i !== active} className={`transition-[opacity,transform] duration-600 ease-out ${i === active ? "relative translate-y-0 opacity-100" : "pointer-events-none absolute inset-x-0 top-0 translate-y-4 opacity-0"}`}><Frame>{i === active ? s.v : null}</Frame></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
