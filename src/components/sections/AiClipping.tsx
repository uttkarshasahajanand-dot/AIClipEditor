"use client";

import { useState } from "react";
import { CLIP_SETS, ClippingStage } from "@/components/showcase/ClippingStage";
import { ScaledStage } from "@/components/showcase/ScaledStage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShowcaseCard } from "@/components/ui/ShowcaseCard";
import { SceneArt } from "@/components/visuals/SceneArt";

/** Illustrative moments in the 48:30 sample video, one per generated clip. */
const MOMENTS = [
  { start: 412, length: 31 },
  { start: 724, length: 37 },
  { start: 1086, length: 42 },
  { start: 1342, length: 49 },
  { start: 1820, length: 38 },
  { start: 2410, length: 44 },
];

function fmt(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function AiClipping() {
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const [setIndex, setSetIndex] = useState(0);

  const set = CLIP_SETS[setIndex];
  const shown = selected ?? 0;

  const select = (index: number) => {
    setSelected(index);
    setPaused(true);
  };

  const replay = () => {
    setSelected(null);
    setPaused(false);
    setRestartKey((k) => k + 1);
  };

  return (
    <section
      id="features"
      aria-labelledby="ai-clipping-title"
      className="scroll-mt-24 py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          size="large"
          id="ai-clipping-title"
          eyebrow="AI clipping"
          title="Your best moments, found automatically"
          description="Upload one long video and ClipForge picks out the strongest hooks, stories and insights, then cuts each one into a short, ready-to-share clip."
        />

        <ShowcaseCard className="mt-12 p-4 sm:mt-14 sm:p-6 lg:p-8">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8">
            <div className="relative">
              <ScaledStage className="rounded-xl bg-[#141414]">
                <ClippingStage
                  playing={!paused}
                  restartKey={restartKey}
                  interactive
                  selected={selected}
                  onSelect={select}
                  onSetChange={setSetIndex}
                />
              </ScaledStage>
              {paused && (
                <button
                  type="button"
                  onClick={replay}
                  className="absolute top-3 right-3 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black transition-colors duration-200 hover:bg-white/80"
                >
                  Play again
                </button>
              )}
            </div>

            {/* The selected clip, as a vertical preview */}
            <div className="mx-auto w-full max-w-[260px] lg:max-w-none">
              <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#141414]">
                {set.clips.map((clip, i) => (
                  <div
                    key={i}
                    aria-hidden={i !== shown}
                    className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                      i === shown ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <SceneArt scene={clip.scene} align={clip.align} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                    <span className="absolute top-3 left-3 rounded-md bg-black/65 px-2 py-1 text-[12px] font-semibold text-white">
                      Score <span className="text-[#c9f23d]">{set.scores[i]}</span>
                    </span>
                    <div className="absolute inset-x-4 bottom-5 text-center">
                      <p className="text-[22px] leading-tight font-black text-white uppercase [text-shadow:0_2px_0_#000]">
                        {set.titles[i]}
                      </p>
                      <p className="mt-1.5 text-[12px] text-white/70">
                        {fmt(MOMENTS[i].start)}–{fmt(MOMENTS[i].start + MOMENTS[i].length)} · {MOMENTS[i].length}s
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-[13px] text-white/45">
                {selected === null ? "Click a clip to pause and preview it" : `Clip ${selected + 1} of 6`}
              </p>
            </div>
          </div>
          <p className="mt-5 text-[12px] text-white/35">
            Sample interface with illustrative titles, timestamps and scores.
          </p>
        </ShowcaseCard>
      </div>
    </section>
  );
}
