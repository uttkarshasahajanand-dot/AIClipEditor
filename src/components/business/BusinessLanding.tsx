"use client";

import { useEffect, useRef, useState } from "react";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { useSeen } from "@/components/landing/hooks";
import { Note } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { Icon, Segmented } from "@/components/studio/ui";
import { MOMENTS } from "@/data/home";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Tag, Thumb } from "./bizkit";

const FLOAT = [
  { v: "scene-presenter", pos: "50%", title: "The launch decision", score: 94, plat: "linkedin" as PlatformId, cls: "right-[-3%] top-[6%] w-[19%]", depth: 22 },
  { v: "ed-interview", pos: "40%", title: "What customers asked", score: 91, plat: "instagram" as PlatformId, cls: "right-[8%] bottom-[-9%] w-[17%]", depth: 36 },
  { v: "scene-speaker", pos: "50%", title: "The one-line summary", score: 88, plat: "tiktok" as PlatformId, cls: "left-[-3%] bottom-[-7%] w-[15%]", depth: 14 },
];

/** Hero visual: one cinematic long video, with finished clips floating off its edges. It leans gently with the pointer and the scroll. */
export function HeroVisual() {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });
  const [sy, setSy] = useState(0);
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setSy(Math.min(1, window.scrollY / 700))); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [reduced]);
  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = box.current!.getBoundingClientRect();
    setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  return (
    <div ref={box} onPointerMove={move} onPointerLeave={() => setP({ x: 0, y: 0 })} className="relative mx-auto max-w-[1040px]">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-black ring-1 ring-lp-line shadow-[0_60px_120px_-40px_rgb(0_0_0/0.95)]" style={{ transform: `perspective(1400px) rotateY(${p.x * -3}deg) rotateX(${p.y * 3}deg)`, transition: "transform 0.4s ease-out" }}>
        <HVideo name="wall-webinar" className="absolute inset-0" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[11px] text-lp-ink backdrop-blur-sm">launch-webinar.mp4 / 52:10</span>
        <div className="absolute inset-x-5 bottom-5">
          <div className="relative h-8"><span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-lp-ink/25" />
            {MOMENTS.map((m, i) => <span key={m.title} aria-hidden="true" className="hm-rise absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lp-blue font-mono text-[10px] font-semibold text-lp-bg" style={{ left: `${m.at * 100}%`, animationDuration: "0.5s", animationDelay: `${500 + i * 160}ms` }}>{m.score}</span>)}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="hidden min-[900px]:block">
        {FLOAT.map((f, i) => (
          <div key={f.title} className={`absolute ${f.cls}`} style={{ transform: `translate(${p.x * f.depth}px, ${p.y * f.depth - sy * f.depth * 2}px)`, transition: "transform 0.35s ease-out" }}>
            <div className="hm-rise" style={{ animationDuration: "0.7s", animationDelay: `${700 + i * 180}ms` }}>
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-lp-ink/20 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.95)]"><Thumb name={f.v} pos={f.pos} className="w-full !rounded-2xl !ring-0" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><span className="absolute top-2 left-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10.5px] text-lp-sky">{f.score}</span><span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-black/65 text-white"><PlatformIcon id={f.plat} className="size-3" /></span><span className="absolute inset-x-2 bottom-2 text-[10.5px] leading-tight font-semibold text-white">{f.title}</span></div>
            </div>
          </div>
        ))}
      </div>
      <ul className="m-0 mt-4 grid list-none grid-cols-3 gap-3 p-0 min-[900px]:hidden">
        {FLOAT.map((f) => <li key={f.title} className="relative"><Thumb name={f.v} pos={f.pos} className="w-full" /><span className="absolute top-1.5 left-1.5 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10.5px] text-lp-sky">{f.score}</span></li>)}
      </ul>
    </div>
  );
}

const KINDS: { id: string; label: string; img: string; pos: string; meta: string; clips: string[] }[] = [
  { id: "webinars", label: "Webinars", img: "wall-webinar", pos: "30%", meta: "52 min recording", clips: ["The opening hook", "The audience question", "The key takeaway"] },
  { id: "demos", label: "Product demonstrations", img: "scene-presenter", pos: "50%", meta: "28 min walkthrough", clips: ["Set up in one minute", "The feature people miss", "A faster workflow"] },
  { id: "interviews", label: "Interviews", img: "ed-interview", pos: "40%", meta: "41 min conversation", clips: ["Why they started", "The hard decision", "Advice to others"] },
  { id: "presentations", label: "Presentations", img: "scene-speaker", pos: "50%", meta: "35 min talk", clips: ["The big idea", "One slide worth sharing", "What happens next"] },
  { id: "testimonials", label: "Testimonials", img: "wall-teacher", pos: "45%", meta: "12 min customer story", clips: ["Before and after", "What changed", "Would they recommend it"] },
  { id: "marketing", label: "Marketing videos", img: "scene-lifestyle", pos: "50%", meta: "6 min campaign film", clips: ["The headline moment", "The product in use", "The call to action"] },
];

/** Six kinds of business video. Pick one to see the clips it could give you. Sample footage and titles. */
export function Repurposing() {
  const [open, setOpen] = useState("webinars");
  return (
    <div>
      <ul className="m-0 grid list-none gap-3 p-0 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
        {KINDS.map((k) => {
          const on = open === k.id;
          return (
            <li key={k.id}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(k.id)} className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-black text-left outline-none ring-1 transition-[box-shadow,transform] duration-500 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "ring-2 ring-lp-blue" : "ring-lp-line hover:ring-lp-ink/30"}`}>
                <Thumb name={k.img} pos={k.pos} ratio="4 / 3" className="absolute inset-0 size-full !rounded-none !ring-0 transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
                <span aria-hidden="true" className={`absolute inset-0 transition-colors duration-500 ${on ? "bg-black/70" : "bg-gradient-to-t from-black/85 via-black/20 to-transparent"}`} />
                <span className="absolute inset-x-4 top-4 flex items-center justify-between"><span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2 backdrop-blur-sm">{k.meta}</span><span className={`grid size-7 place-items-center rounded-full transition-colors ${on ? "bg-lp-blue text-lp-bg" : "bg-black/60 text-white"}`}><Icon name={on ? "check" : "chevR"} className="size-3.5" /></span></span>
                <span className="absolute inset-x-4 bottom-4">
                  <span className="block text-[19px] font-semibold tracking-tight text-white">{k.label}</span>
                  {on ? (
                    <span className="mt-3 block"><span className="mb-2 block font-mono text-[10.5px] tracking-[0.14em] text-lp-sky uppercase">Clips from one recording</span>
                      {k.clips.map((c, i) => <span key={c} className="hm-rise mb-1.5 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[12.5px] text-white backdrop-blur-sm" style={{ animationDuration: "0.4s", animationDelay: `${i * 90}ms` }}><span className="font-mono text-[10.5px] text-lp-sky">0{i + 1}</span>{c}</span>)}
                    </span>
                  ) : <span className="mt-1 block text-[13px] text-white/60">See the clips inside</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <Note className="mt-4">Sample footage and sample clip titles. In the demo, finding the clips is simulated.</Note>
    </div>
  );
}

const STEPS: { t: string; d: string; v: React.ReactNode }[] = [
  { t: "Upload a video", d: "Drop in a webinar, interview, demo or campaign film.", v: <span className="grid size-14 place-items-center rounded-2xl bg-lp-blue text-lp-bg"><Icon name="upload" className="size-7" /></span> },
  { t: "AI analyzes it", d: "The recording is read from start to finish for its strongest moments.", v: <span className="relative block h-14 w-full max-w-[150px]"><span className="absolute inset-0 flex items-center gap-[2px]">{Array.from({ length: 26 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-lp-ink/25" style={{ height: `${Math.round(22 + Math.abs(Math.sin(i * 0.6)) * 70)}%` }} />)}</span><span className="lp-scan absolute inset-y-0 left-0 w-[24%] bg-gradient-to-r from-transparent via-lp-ink/30 to-transparent" /></span> },
  { t: "Clips are generated", d: "Each moment becomes its own short clip, ranked by score.", v: <span className="flex items-end gap-1.5">{["scene-presenter", "ed-interview", "scene-speaker"].map((n, i) => <Thumb key={n} name={n} className={i === 1 ? "w-10" : "w-8"} />)}</span> },
  { t: "Edit the clips", d: "Adjust the trim, captions and framing until each one is right.", v: <span className="flex w-full max-w-[150px] flex-col gap-2"><span className="relative h-2 rounded-full bg-lp-ink/15"><span className="absolute inset-y-0 left-[14%] w-[62%] rounded-full bg-lp-blue2" /></span><span className="rounded-md bg-black px-2 py-1.5 text-center text-[11px] font-extrabold text-white uppercase">Say it <span className="text-lp-sky">clearly</span></span></span> },
  { t: "Publish or schedule", d: "Send it to your channels now, or line it up for later.", v: <span className="flex gap-1.5">{["instagram", "youtube", "tiktok", "linkedin"].map((p) => <span key={p} className="grid size-9 place-items-center rounded-lg bg-lp-card2 text-lp-text2 ring-1 ring-lp-line"><PlatformIcon id={p} className="size-4" /></span>)}</span> },
];

/** Five steps that draw themselves in as the section scrolls into view. */
export function FiveStepFlow() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute top-[3.1rem] right-[10%] left-[10%] hidden h-px bg-lp-line min-[1000px]:block"><span className="block h-full origin-left bg-lp-blue2 transition-transform duration-[2200ms] ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${seen ? 1 : 0})` }} /></div>
      <ol className="m-0 grid list-none gap-3 p-0 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-5">
        {STEPS.map((s, k) => (
          <li key={s.t} className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${k === 4 ? "min-[700px]:col-span-2 min-[1000px]:col-span-1" : ""}`} style={{ transitionDelay: seen ? `${k * 260}ms` : "0ms" }}>
            <div className={`${CARD} group flex h-full flex-col gap-5 p-5 transition-colors duration-300 hover:bg-lp-card2`}>
              <div className="flex h-[88px] items-center justify-center rounded-xl bg-lp-bg ring-1 ring-lp-line">{s.v}</div>
              <div><p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky">STEP {k + 1}</p><h3 className="m-0 mt-1.5 text-[17px] font-semibold tracking-tight">{s.t}</h3><p className="m-0 mt-2 text-[14px] leading-relaxed text-lp-muted">{s.d}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const SHOW: PlatformId[] = ["instagram", "youtube", "tiktok", "facebook", "linkedin"];
const POSTS: Record<string, { v: string; pos: string; when: string }> = {
  instagram: { v: "scene-vlogger", pos: "50%", when: "Mon 09:00" }, youtube: { v: "scene-speaker", pos: "50%", when: "Tue 12:30" }, tiktok: { v: "podcast", pos: "30%", when: "Wed 18:00" },
  facebook: { v: "auto-edit", pos: "50%", when: "Thu 09:00" }, linkedin: { v: "ed-interview", pos: "40%", when: "Fri 12:30" },
};

/** Choose platforms and publish now or schedule, then see the posts line up. Everything here is simulated. */
export function PublishChoice() {
  const [on, setOn] = useState<PlatformId[]>(["linkedin", "instagram", "youtube"]);
  const [mode, setMode] = useState<"now" | "later">("later");
  const [sent, setSent] = useState(false);
  const [cur, setCur] = useState<PlatformId>("linkedin");
  const toggle = (id: PlatformId) => { setSent(false); setOn((l) => { const n = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]; if (!l.includes(id)) setCur(id); else if (cur === id && n[0]) setCur(n[0]); return n; }); };
  const active = on.includes(cur) ? cur : on[0];
  const p = PLATFORM_LIST.find((x) => x.id === active);
  const [aw, ah] = (p?.bestAspect ?? "9:16").split(":").map(Number);
  const status = sent ? (mode === "now" ? "Published (Demo)" : "Scheduled (Demo)") : "Ready";
  return (
    <div className={`${CARD} grid gap-8 p-5 min-[900px]:grid-cols-[1fr_1.1fr] md:p-10`}>
      <div className="flex flex-col items-center justify-center rounded-2xl bg-lp-bg p-6 ring-1 ring-lp-line">
        {p ? (
          <div className="relative w-full overflow-hidden rounded-2xl bg-black ring-1 ring-lp-line transition-[aspect-ratio] duration-500" style={{ aspectRatio: `${aw} / ${ah}`, maxWidth: aw > ah ? 320 : aw === ah ? 250 : 190 }}>
            <HVideo name={POSTS[p.id].v} pos={POSTS[p.id].pos} className="absolute inset-0" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            <span className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-1 text-[10.5px] text-white"><PlatformIcon id={p.id} className="size-3" />{p.handle}</span>
            <span className="absolute inset-x-3 bottom-3 text-[11px] leading-snug text-white">What our customers asked, answered in 40 seconds.</span>
          </div>
        ) : <p className="m-0 py-20 text-[14px] text-lp-muted">Choose a platform</p>}
        <p className="m-0 mt-4 font-mono text-[11px] text-lp-muted">{p ? `${p.name} / ${p.bestAspect}` : ""}</p>
      </div>
      <div className="flex flex-col justify-center">
        <p className="m-0 mb-3 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Choose platforms</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Platforms">
          {SHOW.map((id) => { const s = on.includes(id); const x = PLATFORM_LIST.find((q) => q.id === id)!; return <button key={id} type="button" aria-pressed={s} onClick={() => toggle(id)} className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${s ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><PlatformIcon id={id} className="size-3.5" />{x.short}</button>; })}
        </div>
        <div className="mt-6"><Segmented label="When" value={mode} onChange={(v) => { setSent(false); setMode(v); }} options={[{ value: "now", label: "Publish now" }, { value: "later", label: "Schedule" }]} /></div>
        <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0">
          {on.length === 0 && <li className="rounded-xl bg-lp-bg px-4 py-4 text-[13.5px] text-lp-muted ring-1 ring-lp-line">Pick at least one platform.</li>}
          {on.map((id) => (
            <li key={id} className="flex items-center gap-3 rounded-xl bg-lp-bg px-4 py-3 ring-1 ring-lp-line"><PlatformIcon id={id} className="size-4 flex-none text-lp-text2" /><span className="min-w-0 flex-1 truncate text-[13.5px] font-medium">{PLATFORM_LIST.find((x) => x.id === id)?.name}</span><span className="font-mono text-[11px] text-lp-muted">{mode === "now" ? "Now" : POSTS[id].when}</span><span className={`font-mono text-[10.5px] ${sent ? "text-lp-sky" : "text-lp-muted"}`}>{status}</span></li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" disabled={!on.length} onClick={() => setSent(true)} className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card disabled:cursor-default disabled:opacity-40"><Icon name={mode === "now" ? "send" : "calendar"} className="size-4" />{mode === "now" ? "Publish to " : "Schedule for "}{on.length || 0} platform{on.length === 1 ? "" : "s"}</button>
          <Tag kind="mockup">Simulated, nothing is posted</Tag>
        </div>
      </div>
    </div>
  );
}
