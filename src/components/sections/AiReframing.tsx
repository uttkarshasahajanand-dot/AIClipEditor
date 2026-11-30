"use client";

import { useState } from "react";
import {
  OutputFrame,
  RATIOS,
  SourceFrame,
  reframeVars,
  useReframe,
  type Ratio,
} from "@/components/showcase/reframe";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShowcaseCard } from "@/components/ui/ShowcaseCard";
import { useInView } from "@/lib/useInView";

export function AiReframing() {
  const [stageRef, inView] = useInView<HTMLDivElement>(0.2);
  const [ratio, setRatio] = useState<Ratio>("9:16");
  const [tracking, setTracking] = useState(true);

  useReframe(stageRef, { playing: inView, ratio, tracking });

  return (
    <section
      id="reframe"
      aria-labelledby="ai-reframe-title"
      className="scroll-mt-24 py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          size="large"
          id="ai-reframe-title"
          eyebrow="AI reframe"
          title="Keep your subject in frame, in any shape"
          description="Turn widescreen footage into vertical, portrait or square video. ClipForge follows the person on screen, so the crop moves with them."
        />

        <ShowcaseCard className="mt-12 p-4 sm:mt-14 sm:p-6 lg:p-8">
          <div
            ref={stageRef}
            className="[--h:300px] sm:[--h:380px] lg:[--h:420px]"
            style={reframeVars}
          >
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
              <div className="min-w-0">
                <div className="mb-3 flex items-center justify-between text-[14px]">
                  <span className="font-medium text-white">Original</span>
                  <span className="text-white/45">16:9 landscape</span>
                </div>
                <SourceFrame ratio={ratio} tracking={tracking} />
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between text-[14px]">
                  <span className="font-medium text-white">Reframed</span>
                  <span className="text-white/45">{ratio} output</span>
                </div>
                <OutputFrame ratio={ratio} tracking={tracking} />
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:mt-8">
              <div role="radiogroup" aria-label="Output aspect ratio" className="flex flex-wrap gap-2.5">
                {RATIOS.map((item) => {
                  const active = item.id === ratio;
                  const scale = 18 / Math.max(item.w, item.h);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRatio(item.id)}
                      className={`inline-flex h-11 items-center gap-2.5 rounded-xl px-4 text-[15px] font-medium transition-colors duration-200 ${
                        active ? "bg-white text-black" : "bg-[#262626] text-white hover:bg-[#2e2e2e]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="rounded-[3px] border-2 border-current"
                        style={{ width: item.w * scale, height: item.h * scale }}
                      />
                      {item.id}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={tracking}
                onClick={() => setTracking((v) => !v)}
                className="inline-flex h-11 items-center gap-3 rounded-xl bg-[#262626] px-4 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#2e2e2e]"
              >
                <span
                  aria-hidden="true"
                  className={`relative h-6 w-10 rounded-full transition-colors duration-200 ${tracking ? "bg-[#7c3aed]" : "bg-white/25"}`}
                >
                  <span
                    className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform duration-200 ${tracking ? "translate-x-4" : ""}`}
                  />
                </span>
                Track subject
              </button>
            </div>
            <p className="mt-4 text-[14px] text-white/50" role="status">
              {tracking
                ? "Tracking on: the crop follows the speaker, so they stay centered."
                : "Tracking off: the crop stays put and the speaker walks out of frame."}
            </p>
          </div>
        </ShowcaseCard>
      </div>
    </section>
  );
}
