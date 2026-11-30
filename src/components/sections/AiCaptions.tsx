"use client";

import { useState } from "react";
import { CaptionVideo } from "@/components/showcase/CaptionVideo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Segmented } from "@/components/ui/Segmented";
import { ShowcaseCard } from "@/components/ui/ShowcaseCard";
import {
  renderWord,
  styleOptions,
  swatches,
  type Position,
  type StyleId,
} from "./captionStyles";

// The video editor imports these from here, so keep them available.
export { positionClass, renderWord, styleOptions, swatches } from "./captionStyles";
export type { Position, StyleId } from "./captionStyles";

export function AiCaptions() {
  /** The visitor's pick. While it is null the demo changes styles on its own. */
  const [picked, setPicked] = useState<StyleId | null>(null);
  const [auto, setAuto] = useState<StyleId>("clean");
  const [highlight, setHighlight] = useState(swatches[0].value);
  const [position, setPosition] = useState<Position>("bottom");

  const current = picked ?? auto;

  return (
    <section
      id="captions"
      aria-labelledby="ai-captions-title"
      className="scroll-mt-24 py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          size="large"
          id="ai-captions-title"
          eyebrow="AI captions"
          title="Captions that follow every word"
          description="Accurate subtitles are generated for you and light up word by word. Pick a style, choose a color and the video changes right away."
        />

        <ShowcaseCard className="mt-12 p-4 sm:mt-14 sm:p-6 lg:p-8">
          <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
            {/* The video is the main event */}
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <CaptionVideo
                playing
                style={picked}
                highlight={highlight}
                position={position}
                onAutoStyle={setAuto}
              />
            </div>

            {/* Controls */}
            <div className="flex flex-col gap-7 lg:justify-center">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-medium text-white/50">Caption style</h3>
                  <button
                    type="button"
                    aria-pressed={picked === null}
                    onClick={() => setPicked(null)}
                    className={`rounded-full px-3 py-1 text-[13px] font-medium transition-colors duration-200 ${
                      picked === null
                        ? "bg-white text-black"
                        : "bg-[#262626] text-white/70 hover:bg-[#2e2e2e] hover:text-white"
                    }`}
                  >
                    Auto
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                  {styleOptions.map((option) => {
                    const active = option.id === current;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={option.id === picked}
                        onClick={() => setPicked(option.id)}
                        className={`flex h-[84px] flex-col items-center justify-center gap-2 rounded-xl outline-2 transition-[background-color,outline-color] duration-200 ${
                          active
                            ? "bg-[#2a2a2a] outline-white"
                            : "bg-[#222] outline-transparent hover:bg-[#292929]"
                        }`}
                      >
                        <span className="flex gap-[0.45em] text-[16px] leading-none">
                          <span>{renderWord(option.id, "Every", true, highlight)}</span>
                          <span>{renderWord(option.id, "word", false, highlight)}</span>
                        </span>
                        <span className="text-[13px] text-white/50">{option.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-[15px] font-medium text-white/50">Highlight color</h3>
                <div className="mt-3 flex gap-3" role="radiogroup" aria-label="Highlight color">
                  {swatches.map((swatch) => (
                    <button
                      key={swatch.value}
                      type="button"
                      role="radio"
                      aria-checked={swatch.value === highlight}
                      aria-label={swatch.name}
                      onClick={() => setHighlight(swatch.value)}
                      className={`size-10 rounded-full outline-2 outline-offset-2 transition-[outline-color] duration-200 ${
                        swatch.value === highlight ? "outline-white" : "outline-transparent hover:outline-white/40"
                      }`}
                      style={{ background: swatch.value }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[15px] font-medium text-white/50">Position</h3>
                <Segmented
                  className="mt-3"
                  label="Caption position"
                  value={position}
                  onChange={setPosition}
                  options={[
                    { value: "top", label: "Top" },
                    { value: "middle", label: "Middle" },
                    { value: "bottom", label: "Bottom" },
                  ]}
                />
              </div>
            </div>
          </div>
        </ShowcaseCard>
      </div>
    </section>
  );
}
