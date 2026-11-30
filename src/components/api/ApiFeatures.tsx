"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useState, type ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { PLATFORMS, PlatformIcon } from "@/components/calendar/Platforms";
import { DevSection, clipOf, posterOf } from "@/components/devpages/Common";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

const clip = (n: string, cls = "") => <ClipVideo {...clipOf("api", n)} className={`size-full ${cls}`} />;
const tile = "relative overflow-hidden rounded-xl shadow-[0_10px_30px_rgb(0_0_0/0.5)] ring-1 ring-white/10";

/** 1. A wide clip, a sync badge and a collage of reframed vertical clips. */
function ReframeArt() {
  return (
    <div className="relative mx-auto h-[407px] w-full max-w-[465px] max-[480px]:h-[330px]">
      <div className={`${tile} absolute top-0 left-[8%] h-[34%] w-[56%]`}>{clip("podcast")}<span className="absolute inset-0 border-2 border-[#e6b32e]/70" /></div>
      <span className="absolute top-[34%] left-[40%] z-10 grid size-11 place-items-center rounded-full bg-[#3a3a3d] text-white shadow-lg"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5" /></svg></span>
      <div className="absolute inset-x-0 bottom-0 flex h-[52%] items-end justify-center gap-1.5">
        {[["wall-pod2", 78, "SO GOOD"], ["ed-pod", 88, ""], ["ap-portrait", 100, "WOMAN TO BE"], ["podcast", 88, ""], ["laughing", 78, "WHEN YOU"]].map(([n, h, cap]) => (
          <div key={n as string} className={`${tile} relative aspect-[9/16] min-w-0 flex-1`} style={{ height: `${h}%` }}>
            {clip(n as string)}
            {cap && <span className="absolute inset-x-1 bottom-2 text-center text-[8px] leading-3 font-extrabold text-[#ffe14a] uppercase [text-shadow:0_1px_3px_#000]">{cap}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

const ORBIT = [
  { d: "M6 6l12 12M6 18 18 6", pos: [50, 6] },
  { d: "M9 9h10v10H9zM5 15V5h10", pos: [93, 30] },
  { d: "M7 3v14h14M3 7h14v14", pos: [90, 80] },
  { d: "M12 16V5M7 10l5-5 5 5M5 19h14", pos: [50, 100] },
  { d: "M5 12h10M12 7l5 5-5 5M3 4v16", pos: [8, 66] },
  { d: "M4 6h16v12H4zM8 10h3M13 10h3M8 14h8", pos: [8, 28] },
];

/** 2. A dashed circle of six steps around a looping vertical video; the active step moves around the ring. */
function OrbitArt() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setOn((n) => (n + 1) % ORBIT.length), 1100);
    return () => window.clearInterval(t);
  }, [inView, reduced]);
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[330px]">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-[3%] size-[94%]"><circle cx="50" cy="50" r="48" fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="0.5" strokeDasharray="2 2" /></svg>
      <div className={`${tile} absolute top-1/2 left-1/2 aspect-[9/16] w-[34%] -translate-x-1/2 -translate-y-1/2`}>{clip("studio-vlog")}</div>
      {ORBIT.map((o, i) => (
        <span key={i} aria-hidden="true" className={`absolute grid size-[13%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white transition-all duration-500 ${on === i ? "scale-110 bg-white text-black shadow-[0_0_24px_rgb(255_255_255/0.4)]" : "bg-[#2a2a2d]"}`} style={{ left: `${o.pos[0]}%`, top: `${o.pos[1] * 0.96 + 2}%` }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={o.d} /></svg>
        </span>
      ))}
    </div>
  );
}

/** 3. Portrait clips above a news-style wide card: a feed fed by an always-on pipeline. */
function FeedArt() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[465px] max-[480px]:h-[300px]">
      <div className="absolute inset-x-0 top-0 flex h-[62%] items-end justify-center gap-1.5">
        {[["ap-talk", 78], ["wall-pod2", 88], ["ap-portrait", 100], ["ed-pod", 88], ["laughing", 78]].map(([n, h]) => (
          <div key={n as string} className={`${tile} aspect-[9/16] min-w-0 flex-1`} style={{ height: `${h}%` }}>{clip(n as string)}</div>
        ))}
      </div>
      <div className={`${tile} absolute inset-x-[4%] bottom-0 h-[44%] border-2 border-[#4c8dff]/60`}>
        {clip("talk-show")}
        <span className="absolute bottom-2 left-2 rounded bg-[#c8102e] px-2 py-1 text-[9px] leading-none font-extrabold tracking-wide text-white uppercase">Special report</span>
        <span className="absolute right-2 bottom-2 rounded bg-white/90 px-1.5 py-1 text-[8px] leading-none font-bold text-[#c8102e]">NEWS</span>
      </div>
      <span className="absolute top-[56%] left-1/2 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-[#3a3a3d] text-white shadow-lg" aria-hidden="true">↑</span>
    </div>
  );
}

/** 4. Three tilted vertical clips with captions in different languages. */
function LanguagesArt() {
  const caps = ["ПРИВЕТ", "BIENVENIDOS", "你好"];
  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-[465px] items-center justify-center gap-3 max-[480px]:h-[270px]">
      {[["ap-portrait", -6], ["ap-talk", 0], ["laughing", 6]].map(([n, r], i) => (
        <div key={n as string} className={`${tile} relative aspect-[9/16] w-[30%] ${i === 1 ? "z-10 scale-110" : ""}`} style={{ transform: `rotate(${r}deg)${i === 1 ? " scale(1.1)" : ""}` }}>
          {clip(n as string)}
          <span className="absolute inset-x-1 bottom-3 text-center text-[11px] leading-4 font-extrabold text-white uppercase [text-shadow:0_1px_4px_#000]">{caps[i]}</span>
        </div>
      ))}
    </div>
  );
}

/** 5. A phone with social icons around it and a timeline of scenes underneath. */
function LiveArt() {
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[465px] max-[480px]:h-[320px]">
      <div className={`${tile} absolute top-0 left-1/2 aspect-[9/16] h-[62%] -translate-x-1/2`}>{clip("studio-vlog")}</div>
      {[[PLATFORMS[2], "left-[6%] top-[22%]"], [PLATFORMS[0], "left-[22%] top-[10%]"], [PLATFORMS[3], "right-[22%] top-[10%]"], [PLATFORMS[1], "right-[6%] top-[22%]"]].map(([p, pos]) => (
        <span key={(p as (typeof PLATFORMS)[number]).id} aria-hidden="true" className={`absolute grid size-9 place-items-center rounded-full bg-[#1d1d20] ring-1 ring-white/15 ${pos as string}`}><PlatformIcon id={(p as (typeof PLATFORMS)[number]).id} size={18} /></span>
      ))}
      <div className="absolute inset-x-0 bottom-[6%] rounded-2xl border border-white/10 bg-[#1b1b1d] p-2">
        <div className="flex h-10 gap-0.5 overflow-hidden rounded-lg" aria-hidden="true">
          {["studio-vlog", "ap-portrait", "wall-pod2", "ap-talk", "podcast", "laughing", "ed-pod"].map((n) => <img key={n} src={posterOf("api", n)} alt="" className="h-full w-[14.28%] flex-none object-cover" />)}
        </div>
        <div className="mt-1.5 flex justify-around text-[10px] text-white/50"><span>Scene 1</span><span>Scene 2</span></div>
      </div>
    </div>
  );
}

type Feature = { title: string; text: string; stat: { big: string; label: string; lead: string; text: string }; art: ReactNode };
const FEATURES: Feature[] = [
  { title: "Auto caption & reframe", text: "Auto-generate branded captions in multiple languages and reframe for any aspect ratio to maintain consistency across every platform.", stat: { big: "9:16", label: "1:1 · 16:9", lead: "One request,", text: " every aspect ratio. Reframing and captions are planned parameters of the same call." }, art: <ReframeArt /> },
  { title: "Automate your editing workflow", text: "Automatically ingest, clip, and export your videos through a fully integrated workflow.", stat: { big: "6", label: "steps in one call", lead: "Ingest, clip, caption, reframe, export,", text: " publish: the pipeline the API is designed to run end to end." }, art: <OrbitArt /> },
  { title: "Turn your footage into feeds", text: "Clip and publish videos straight to your app’s feed, keeping it stocked with an always-on pipeline of fresh content.", stat: { big: "24/7", label: "pipeline", lead: "A feed that fills itself:", text: " submit long recordings and collect finished clips as they complete. Planned." }, art: <FeedArt /> },
  { title: "Scale distribution across channels and languages", text: "Create videos that you can post faster across multiple channels to gain more views and revenue streams.", stat: { big: "20+", label: "languages planned", lead: "Captions and dubbing", text: " in many languages from one source video. The language list is not final." }, art: <LanguagesArt /> },
  { title: "Clip live moments in real time", text: "Automatically detect, clip and post key moments from your livestream instantly.", stat: { big: "Live", label: "moments", lead: "Highlights while the stream is still on:", text: " detection of live moments is a planned capability, not available in this preview." }, art: <LiveArt /> },
];

export function ApiFeatures() {
  return (
    <DevSection id="api-build" title={<span className="block max-w-[600px]">What you can build with ClipForge API</span>} className="min-[768px]:pt-[80px] min-[768px]:pb-[117px]">
      <ul className="m-0 flex w-full list-none flex-col gap-6 p-0 min-[768px]:gap-[49px]">
        {FEATURES.map((f) => (
          <li key={f.title} className="flex min-h-[507px] flex-col items-center gap-8 rounded-[28px] border border-white/[0.06] bg-[linear-gradient(135deg,#232022,#111113_70%)] px-6 py-10 min-[992px]:flex-row min-[992px]:justify-between min-[992px]:gap-0 min-[992px]:px-[50px] min-[992px]:py-[50px]">
            <div className="flex w-full max-w-[540px] flex-col gap-5 min-[992px]:w-[540px]">
              <h3 className="m-0 max-w-[420px] text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-white min-[768px]:text-[32px]">{f.title}</h3>
              <p className="m-0 text-base leading-6 text-white/50">{f.text}</p>
              <div className="flex items-center gap-5 rounded-xl bg-white/[0.07] p-4">
                <div className="flex w-[110px] flex-none flex-col items-center text-center">
                  <span className="text-[28px] leading-8 font-bold text-white">{f.stat.big}</span>
                  <span className="text-xs leading-4 text-white/60">{f.stat.label}</span>
                </div>
                <p className="m-0 text-sm leading-5 text-white/55"><span className="font-semibold text-white">{f.stat.lead}</span>{f.stat.text}</p>
              </div>
              <span className="w-fit rounded-full bg-white/10 px-2.5 py-1 text-[11px] leading-none font-semibold text-white/70">Planned: not available in this preview</span>
            </div>
            <div className="w-full min-[992px]:w-[465px] min-[992px]:flex-none">{f.art}</div>
          </li>
        ))}
      </ul>
    </DevSection>
  );
}
