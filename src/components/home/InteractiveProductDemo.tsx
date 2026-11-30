"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DEMO_TABS, MOMENTS } from "@/data/home";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ArrowIcon, Em, Eyebrow, HVideo } from "./primitives";
import { BrollScene, CAP_STYLES, CaptionPhone, CropDemo, MomentList, PlatformPreview, WaveCompare, useTick, type CapStyle } from "./visuals";

const PIPELINE = ["Original", "AI detects", "Clips", "Captions", "Vertical", "Ready"];
const STEP_FOR: Record<string, number> = { clips: 2, captions: 3, reframe: 4, broll: 4, audio: 4, publish: 5 };
const DWELL = 8000;

function ClipsScene() {
  const { ref, tick } = useTick(700);
  const [picked, setPicked] = useState(2);
  const reveal = Math.min(MOMENTS.length, tick + 1);
  return (
    <div ref={ref} className="grid items-center gap-5 md:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
          <HVideo name="auto-edit" className="absolute inset-0" />
          <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-hm-ink/80">42:18 source</span>
        </div>
        <div className="relative mt-3 h-10 rounded-xl bg-hm-ink/[0.06]">
          {MOMENTS.map((m, i) => (
            <span key={m.title} className={`absolute inset-y-1.5 w-[6%] -translate-x-1/2 rounded-md transition-all duration-500 ${i === picked ? "bg-hm-lime" : i < reveal ? "bg-hm-lime/40" : "bg-hm-ink/10"}`} style={{ left: `${m.at * 100}%` }} />
          ))}
        </div>
      </div>
      <MomentList active={picked} onPick={setPicked} reveal={reveal} />
    </div>
  );
}

function CaptionsScene() {
  const { ref, tick } = useTick(520);
  const [style, setStyle] = useState<CapStyle>("karaoke");
  return (
    <div ref={ref} className="grid items-center gap-6 sm:grid-cols-[minmax(0,190px)_1fr]">
      <CaptionPhone style={style} active={tick % 5} className="mx-auto w-full max-w-[190px]" />
      <div>
        <p className="m-0 mb-3 font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">Caption style</p>
        <div className="grid grid-cols-2 gap-2">
          {CAP_STYLES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={style === s.id}
              onClick={() => setStyle(s.id)}
              className={`h-12 cursor-pointer rounded-xl text-[14px] font-medium ring-1 transition-colors duration-300 ${style === s.id ? "bg-hm-lime text-hm-bg ring-hm-lime" : "bg-hm-ink/[0.05] text-hm-ink ring-hm-ink/15 hover:bg-hm-ink/10"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="m-0 mt-4 text-[13.5px] leading-relaxed text-hm-ink/55">Words highlight as they are spoken. Pick a style and the clip updates right away.</p>
      </div>
    </div>
  );
}

function AudioScene() {
  const [clean, setClean] = useState(true);
  return (
    <div>
      <WaveCompare clean={clean} />
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="m-0 text-[14px] text-hm-ink/70">Speech enhancement</p>
        <button
          type="button"
          role="switch"
          aria-checked={clean}
          aria-label="Speech enhancement"
          onClick={() => setClean((v) => !v)}
          className={`relative h-8 w-14 cursor-pointer rounded-full transition-colors duration-300 ${clean ? "bg-hm-lime" : "bg-hm-ink/25"}`}
        >
          <span className={`absolute top-1 left-1 size-6 rounded-full bg-hm-bg transition-transform duration-300 ${clean ? "translate-x-6" : ""}`} />
        </button>
      </div>
    </div>
  );
}

function Scene({ id }: { id: string }) {
  switch (id) {
    case "clips":
      return <ClipsScene />;
    case "captions":
      return <CaptionsScene />;
    case "reframe":
      return <CropDemo />;
    case "broll":
      return <BrollScene />;
    case "audio":
      return <AudioScene />;
    default:
      return <PlatformPreview />;
  }
}

/**
 * The tabbed product demo. Each tab swaps the stage for a working demonstration,
 * and the tabs advance on their own while the section is on screen until the
 * visitor picks one.
 */
export function InteractiveProductDemo() {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [taken, setTaken] = useState(false);
  const [visible, setVisible] = useState(false);
  const sec = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = visible && !taken && !reduced;
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setTab((t) => (t + 1) % DEMO_TABS.length), DWELL);
    return () => window.clearTimeout(id);
  }, [auto, tab]);

  const cur = DEMO_TABS[tab];
  const step = STEP_FOR[cur.id];

  return (
    <section id="demo" className="scroll-mt-16 bg-hm-paper py-20 text-hm-paper-ink md:py-32">
      <div ref={sec} className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="max-w-[46rem]">
          <Eyebrow dark={false}>Product tour</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            One video. <Em>Dozens of opportunities.</Em>
          </h2>
          <p className="m-0 mt-5 max-w-[36rem] text-[17px] leading-relaxed text-hm-paper-ink/65">Choose a step and try it. Every tab is a working demonstration on sample footage.</p>
        </div>

        <div className="mt-10 grid gap-5 min-[1024px]:mt-14 min-[1024px]:grid-cols-[360px_1fr] min-[1024px]:gap-8">
          <div role="tablist" aria-label="Product features" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 min-[1024px]:mx-0 min-[1024px]:flex-col min-[1024px]:gap-1 min-[1024px]:overflow-visible min-[1024px]:px-0 [&::-webkit-scrollbar]:hidden">
            {DEMO_TABS.map((t, i) => {
              const on = i === tab;
              return (
                <button
                  key={t.id}
                  id={`demo-tab-${t.id}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls="demo-panel"
                  type="button"
                  onClick={() => {
                    setTab(i);
                    setTaken(true);
                  }}
                  className={`relative flex-none cursor-pointer overflow-hidden rounded-2xl text-left transition-colors duration-300 max-[1023px]:h-11 max-[1023px]:rounded-full max-[1023px]:px-4 max-[1023px]:text-[14px] min-[1024px]:px-5 min-[1024px]:py-4 ${on ? "bg-hm-paper-ink text-hm-paper" : "text-hm-paper-ink/70 hover:bg-hm-paper-ink/[0.06] max-[1023px]:bg-hm-paper-ink/[0.06]"}`}
                >
                  <span className="flex items-center gap-3 font-medium whitespace-nowrap min-[1024px]:text-[17px]">
                    <span className={`font-mono text-[11px] ${on ? "text-hm-lime" : "text-hm-paper-ink/40"} max-[1023px]:hidden`}>0{i + 1}</span>
                    {t.label}
                  </span>
                  <span className={`grid transition-[grid-template-rows] duration-500 max-[1023px]:hidden ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-2 text-[14px] leading-relaxed font-normal text-hm-paper/65">{t.text}</span>
                    </span>
                  </span>
                  {on && auto && !reduced && <span key={`${tab}-bar`} aria-hidden="true" className="hm-fill absolute inset-x-0 bottom-0 h-[3px] origin-left bg-hm-lime" style={{ animation: `hm-fill ${DWELL}ms linear forwards` }} />}
                </button>
              );
            })}
          </div>

          <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${cur.id}`} className="min-w-0 overflow-hidden rounded-[24px] bg-hm-bg text-hm-ink shadow-[0_40px_90px_-40px_rgb(0_0_0/0.6)] md:rounded-[30px]">
            <div className="flex items-center gap-1 overflow-x-auto border-b border-hm-ink/10 px-4 py-3 md:px-6 [&::-webkit-scrollbar]:hidden" aria-label="Pipeline">
              {PIPELINE.map((p, i) => (
                <span key={p} className="flex flex-none items-center gap-1">
                  <span className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] tracking-wide whitespace-nowrap uppercase transition-colors duration-500 ${i === step ? "bg-hm-lime text-hm-bg" : i < step ? "bg-hm-ink/12 text-hm-ink/75" : "text-hm-ink/55"}`}>{p}</span>
                  {i < PIPELINE.length - 1 && <span className="text-hm-ink/20">/</span>}
                </span>
              ))}
            </div>
            <div className="p-4 md:p-7">
              <div key={cur.id} className="hm-rise" style={{ animationDuration: "0.6s" }}>
                <Scene id={cur.id} />
              </div>
            </div>
            <div className="flex flex-col gap-2 border-t border-hm-ink/10 px-4 py-4 min-[640px]:flex-row min-[640px]:items-center min-[640px]:justify-between md:px-7">
              <div>
                <p className="m-0 text-[15px] font-medium">{cur.title}</p>
                <p className="m-0 mt-0.5 text-[13px] leading-snug text-hm-ink/50 min-[1024px]:hidden">{cur.text}</p>
              </div>
              <Link href={cur.href} className="group inline-flex flex-none items-center gap-1.5 text-[14px] font-medium text-hm-lime">
                Explore {cur.label}
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
