"use client";

import Link from "next/link";
import { useState } from "react";
import { USE_CASES } from "@/data/home";
import { ArrowIcon, Em, Eyebrow, HVideo } from "./primitives";

/**
 * Seven audiences as panels that open on hover, focus or tap. Only the open
 * panel plays video; the rest rest on their poster. Each links to its page.
 */
export function UseCases() {
  const [on, setOn] = useState(0);
  return (
    <section id="teams" className="scroll-mt-16 bg-hm-paper py-20 text-hm-paper-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="grid gap-6 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-8">
            <Eyebrow dark={false}>Who it is for</Eyebrow>
            <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
              Built for how you <Em>actually make video.</Em>
            </h2>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-hm-paper-ink/65 min-[1024px]:col-span-4">Whatever you record, there is a long video in it waiting to become short ones.</p>
        </div>

        <ul className="m-0 mt-10 flex list-none flex-col gap-2 p-0 min-[768px]:h-[500px] min-[768px]:flex-row min-[768px]:gap-3 min-[1024px]:mt-14">
          {USE_CASES.map((u, i) => {
            const open = i === on;
            return (
              <li
                key={u.id}
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onClick={() => setOn(i)}
                className={`relative min-w-0 overflow-hidden rounded-[22px] bg-hm-bg text-hm-ink transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] max-[767px]:cursor-pointer min-[768px]:basis-0 ${open ? "max-[767px]:h-[360px] min-[768px]:grow-[5]" : "max-[767px]:h-[76px] min-[768px]:grow-[1]"}`}
              >
                <HVideo name={u.video} pos={u.pos} active={open} className="absolute inset-0" />
                <div aria-hidden="true" className={`absolute inset-0 transition-colors duration-700 ${open ? "bg-gradient-to-t from-black/85 via-black/10 to-black/30" : "bg-black/55"}`} />

                {/* collapsed label */}
                <button
                  type="button"
                  onClick={() => setOn(i)}
                  aria-expanded={open}
                  className={`absolute inset-0 z-10 flex cursor-pointer items-center gap-3 px-5 text-left transition-opacity duration-500 min-[768px]:flex-col min-[768px]:justify-end min-[768px]:px-0 min-[768px]:pb-6 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
                  tabIndex={open ? -1 : 0}
                >
                  <span className="font-mono text-[11px] text-hm-lime">0{i + 1}</span>
                  <span className="text-[16px] font-medium min-[768px]:[writing-mode:vertical-rl] min-[768px]:rotate-180 min-[768px]:text-[17px]">{u.label}</span>
                </button>

                {/* open content */}
                <div className={`absolute inset-x-0 bottom-0 z-10 p-5 transition-[opacity,transform] duration-700 min-[768px]:p-8 ${open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-4 opacity-0"}`}>
                  <p className="m-0 font-mono text-[11px] text-hm-lime">0{i + 1} / 0{USE_CASES.length}</p>
                  <h3 className="m-0 mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-none italic">{u.label}</h3>
                  <p className="m-0 mt-3 max-w-[26rem] text-[15.5px] leading-relaxed text-hm-ink/75">{u.line}</p>
                  <Link href={u.href} tabIndex={open ? 0 : -1} className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-hm-lime px-5 text-[14px] font-semibold text-hm-bg transition-transform duration-300 active:scale-[0.97]">
                    See how it works
                    <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
