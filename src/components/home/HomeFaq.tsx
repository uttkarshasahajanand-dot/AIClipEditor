"use client";

import { useState } from "react";
import { FAQ } from "@/data/home";
import { Em, Eyebrow } from "./primitives";

export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-16 bg-hm-bg2 py-20 text-hm-ink md:py-32">
      <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-4 min-[1024px]:grid-cols-[minmax(0,420px)_1fr] min-[1024px]:gap-16 min-[1024px]:px-8">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            Good to <Em className="text-hm-lime">know.</Em>
          </h2>
          <p className="m-0 mt-5 max-w-[24rem] text-[16px] leading-relaxed text-hm-ink/60">ClipForge is a product preview, so these answers say what is built and what is still on the way.</p>
        </div>
        <div className="border-t border-hm-ink/12">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-hm-ink/12">
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-6 py-4 text-left text-[clamp(1.05rem,1.6vw,1.3rem)] font-medium tracking-tight"
                  >
                    <span className="transition-colors duration-300 group-hover:text-hm-lime">{f.q}</span>
                    <span aria-hidden="true" className={`relative size-8 flex-none rounded-full ring-1 transition-colors duration-300 ${on ? "bg-hm-lime ring-hm-lime" : "ring-hm-ink/25"}`}>
                      <span className={`absolute top-1/2 left-1/2 h-px w-3 -translate-x-1/2 bg-current transition-transform duration-300 ${on ? "text-hm-bg" : "text-hm-ink"}`} />
                      <span className={`absolute top-1/2 left-1/2 h-3 w-px -translate-y-1/2 bg-current transition-transform duration-300 ${on ? "scale-y-0 text-hm-bg" : "text-hm-ink"}`} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className={`m-0 max-w-[40rem] pb-6 text-[16px] leading-relaxed text-hm-ink/65 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
