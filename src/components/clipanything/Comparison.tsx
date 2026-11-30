"use client";

import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { comparison } from "@/data/clipanything";

/**
 * ClipAnything against ClipBasic, one capability at a time. A segmented bar of
 * seven topics (arrow keys move between them) switches the pair of cards:
 * ClipAnything in green on the left, ClipBasic muted on the right, with "vs"
 * between them.
 */
export function Comparison() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const row = comparison[i];

  const onKey = (e: React.KeyboardEvent, k: number) => {
    const next = e.key === "ArrowRight" ? (k + 1) % comparison.length : e.key === "ArrowLeft" ? (k - 1 + comparison.length) % comparison.length : -1;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="comparison" aria-labelledby="cmp-title" className="py-16 min-[992px]:py-20">
      <div className="mx-auto w-full max-w-[1377px] px-6">
        <h2 id="cmp-title" className="m-0 mb-8 text-center text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:mb-10 min-[768px]:text-[38px] min-[768px]:leading-[40.66px]">
          ClipAnything vs ClipBasic
        </h2>

        <div className="mx-auto mb-8 max-w-full overflow-x-auto rounded-md [scrollbar-width:none] min-[1100px]:max-w-[1031px]">
          <div role="tablist" aria-label="Compare" className="mx-auto flex w-max min-w-full gap-0 rounded-md bg-[#27272a] px-2 py-1.5">
            {comparison.map((c, k) => (
              <button
                key={c.tab}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`cmp-tab-${k}`}
                aria-selected={i === k}
                aria-controls="cmp-panel"
                tabIndex={i === k ? 0 : -1}
                onClick={() => setI(k)}
                onKeyDown={(e) => onKey(e, k)}
                className={`cursor-pointer rounded px-4 py-2 text-base leading-5 font-medium whitespace-nowrap transition-[background-color,color] duration-200 ${
                  i === k ? "bg-[#09090b] text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>
        </div>

        <Reveal>
          <div id="cmp-panel" role="tabpanel" aria-labelledby={`cmp-tab-${i}`} className="flex flex-col items-stretch gap-4 min-[992px]:flex-row min-[992px]:gap-0">
            <div key={`a-${i}`} className="animate-fade-up flex min-h-[220px] flex-1 flex-col gap-4 rounded-2xl bg-[#18181b] p-6 text-[#3dd68c] ring-1 ring-[#3dd68c]/25 shadow-[0_0_60px_-20px_rgb(61_214_140/0.5)] motion-reduce:animate-none min-[768px]:p-12">
              <h3 className="m-0 text-2xl leading-[1.2] font-semibold min-[768px]:text-[30px]">ClipAnything</h3>
              <div className="flex flex-col gap-2 text-base leading-6">
                {row.anything.map((line) => (
                  <p key={line} className="m-0">
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="flex items-center justify-center min-[992px]:w-32 min-[992px]:flex-none">
              <span className="flex items-center gap-3 text-base font-semibold text-white">
                <span className="hidden h-px w-5 bg-white/30 min-[992px]:block" />
                vs
                <span className="hidden h-px w-5 bg-white/30 min-[992px]:block" />
              </span>
            </div>
            <div key={`b-${i}`} className="animate-fade-up flex min-h-[220px] flex-1 flex-col gap-4 rounded-2xl bg-[#18181b] p-6 motion-reduce:animate-none min-[768px]:p-12">
              <h3 className="m-0 text-2xl leading-[1.2] font-semibold text-white/80 min-[768px]:text-[30px]">ClipBasic</h3>
              <p className="m-0 text-base leading-6 text-white/70">{row.basic}</p>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
