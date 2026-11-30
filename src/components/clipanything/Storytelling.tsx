"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ClipVideo } from "./ClipVideo";
import { ReframeDemo } from "./ReframeDemo";

const media = "relative aspect-[677/523] w-full overflow-hidden rounded-2xl bg-[#18181b]";

/** Step 1: boxes drift over a real clip. They are an illustration of what scene analysis looks at, not detections. */
function Analyze() {
  const boxes = [
    { label: "PERSON", cls: "left-[6%] top-[12%] h-[62%] w-[34%]", delay: "0s" },
    { label: "PERSON", cls: "left-[34%] top-[26%] h-[56%] w-[30%]", delay: "1.2s" },
    { label: "CAMERA", cls: "right-[3%] bottom-[10%] h-[34%] w-[24%]", delay: "2.1s" },
  ];
  return (
    <div className={media}>
      <div className="absolute inset-0">
        <ClipVideo name="talk-show" className="size-full" />
      </div>
      {boxes.map((b) => (
        <div key={b.cls} aria-hidden="true" className={`animate-ca-float absolute rounded-lg border-2 border-[#3dd68c] motion-reduce:animate-none ${b.cls}`} style={{ animationDelay: b.delay }}>
          <span className="absolute -top-3 left-2 rounded bg-[#1e6b4a] px-1.5 py-0.5 text-[11px] leading-none font-semibold tracking-wide text-white">{b.label}</span>
        </div>
      ))}
      <div className="pointer-events-none absolute inset-3 rounded-xl border-2 border-[#f5b02e]/80" aria-hidden="true">
        <span className="absolute -bottom-3 left-4 rounded bg-[#f5b02e] px-1.5 py-0.5 text-[11px] leading-none font-semibold tracking-wide text-black">SCENE · VISUAL + AUDIO + SENTIMENT</span>
      </div>
      <p className="absolute right-3 bottom-3 m-0 rounded bg-black/60 px-2 py-1 text-[11px] leading-none text-white/70 backdrop-blur-sm">Illustrative overlay</p>
    </div>
  );
}

/** Step 2: a prompt types over a real clip, highlighting its key words as it goes. */
function CustomPrompt() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const words = "Compile all of the best plays and create a teaser".split(" ");
  const hot = new Set(["Compile", "best", "plays", "teaser"]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setTimeout(() => setN((c) => (c >= words.length ? 0 : c + 1)), n >= words.length ? 2600 : 260);
    return () => window.clearTimeout(t);
  }, [inView, reduced, n, words.length]);

  const shown = reduced ? words.length : n;
  return (
    <div ref={ref} className={media}>
      <div className="absolute inset-0">
        <ClipVideo name="gaming" className="size-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-4 bottom-4 rounded-xl bg-[#18181b]/90 p-4 backdrop-blur-md">
        <p className="m-0 mb-1.5 text-xs leading-4 font-medium text-white/50">Prompt</p>
        <p className="m-0 min-h-[3em] text-lg leading-[1.4] font-medium text-white">
          {words.slice(0, shown).map((w, i) => (
            <span key={i} className={hot.has(w) ? "text-[#f5b02e]" : ""}>
              {w}{" "}
            </span>
          ))}
          <span aria-hidden="true" className="animate-ca-caret inline-block h-5 w-px translate-y-1 bg-white" />
        </p>
      </div>
    </div>
  );
}

/** Step 3: the reframe demo on a real clip, centered in a dark panel. */
function Reframe() {
  return (
    <div className={`${media} grid place-items-center p-5 min-[768px]:p-8`}>
      <ReframeDemo name="hike" center={42} />
    </div>
  );
}

const steps: { n: number; title: string; text: string; visual: ReactNode }[] = [
  {
    n: 1,
    title: "Analyze everything in any video",
    text: "Video understanding that looks at each frame through visual, audio, and sentiment cues, identifying objects, scenes, actions, sounds, emotions, text, and more. Each scene is then rated on its potential to perform.",
    visual: <Analyze />,
  },
  {
    n: 2,
    title: "Clip any video with customized prompts",
    text: "Whether you want to compile all the scoring from a sports game, or highlight the best scene from your travel vlog, just type your prompt and ClipAnything personalizes your clips to match your vision.",
    visual: <CustomPrompt />,
  },
  {
    n: 3,
    title: "ReframeAnything into social-ready clips",
    text: "Whether it's a football soaring across the field, a whale gliding through the ocean, or a host speaking in the newsroom, ReframeAnything tracks the key subject and reframes your clips to 9:16, 1:1, and cinematic 16:9.",
    visual: <Reframe />,
  },
];

/**
 * "Professional-grade storytelling in every clip." A heading and three
 * numbered steps, each a 566px text column beside a 677x523 media block,
 * alternating sides like the reference.
 */
export function Storytelling() {
  return (
    <section id="storytelling" aria-labelledby="story-title" className="py-16 min-[992px]:py-20">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <div className="mx-auto mb-14 flex max-w-[840px] flex-col gap-3 text-center min-[992px]:mb-20">
          <h2 id="story-title" className="m-0 text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[38px] min-[768px]:leading-[40.66px]">
            Professional-grade storytelling in every clip.
          </h2>
          <p className="m-0 text-lg leading-[1.45] text-white/50 min-[768px]:text-2xl min-[768px]:leading-[1.4]">
            All made possible with multimodal AI.
          </p>
        </div>

        <div className="flex flex-col gap-16 min-[992px]:gap-[100px]">
          {steps.map((s, i) => (
            <div key={s.n} className="flex flex-col items-center gap-8 min-[992px]:flex-row min-[992px]:gap-[clamp(32px,6vw,135px)]">
              <Reveal className={`w-full min-w-0 min-[992px]:max-w-[566px] min-[992px]:flex-1 ${i === 1 ? "min-[992px]:order-2" : ""}`}>
                <div className="relative pl-0 min-[992px]:pl-[70px]">
                  <span className="mb-4 grid size-[54px] place-items-center rounded-xl bg-[#18181b] text-[28px] leading-none font-medium text-white min-[992px]:absolute min-[992px]:top-[-4px] min-[992px]:left-0 min-[992px]:mb-0">
                    {s.n}
                  </span>
                  <h3 className="m-0 text-2xl leading-[1.3] font-semibold text-[#fafafa] min-[768px]:text-[28px]">{s.title}</h3>
                  <p className="m-0 mt-3 text-base leading-[1.6] text-white/50">{s.text}</p>
                </div>
              </Reveal>
              <Reveal delay={120} className="w-full min-w-0 min-[992px]:max-w-[677px] min-[992px]:flex-[1.2]">
                {s.visual}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
