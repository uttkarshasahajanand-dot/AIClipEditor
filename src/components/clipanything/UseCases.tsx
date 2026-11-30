"use client";

import { Marquee } from "@/components/ui/Marquee";
import { toneClass, useCases } from "@/data/clipanything";
import { PROMPT_EVENT } from "./PromptDemo";

function Card({ role, prompt, tone }: (typeof useCases)[number]) {
  const run = () => {
    document.getElementById("prompt")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent(PROMPT_EVENT, { detail: prompt }));
  };
  return (
    <li className="flex-none">
      <button
        type="button"
        onClick={run}
        aria-label={`${role}: ${prompt}. Try this prompt in the demo`}
        className={`group relative flex h-24 w-[300px] cursor-pointer flex-col gap-1 rounded-lg px-4 py-3 text-left text-white transition-[transform,filter] duration-300 ease-out hover:-translate-y-0.5 hover:brightness-110 min-[768px]:w-[340px] ${toneClass[tone]}`}
      >
        <span className="flex items-center justify-between gap-3 text-base leading-6 font-bold tracking-[-0.01em]">
          {role}
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <path d="M4 12 12 4M5.500 4H12v6.500" />
          </svg>
        </span>
        <span className="line-clamp-2 text-base leading-6 whitespace-normal text-white/90">{prompt}</span>
      </button>
    </li>
  );
}

/**
 * "What should I use ClipAnything for?": two rows of colored prompt cards that
 * slide in opposite directions (paused on hover). Clicking a card jumps to the
 * prompt demo and runs that prompt there.
 */
export function UseCases() {
  const first = useCases.slice(0, 6);
  const second = useCases.slice(6);
  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="py-16 min-[992px]:py-20">
      <h2
        id="use-cases-title"
        className="m-0 mb-10 px-6 text-center text-[28px] leading-[1.07] font-semibold text-[#fafafa] min-[768px]:mb-14 min-[768px]:text-[38px] min-[768px]:leading-[40.66px]"
      >
        What should I use ClipAnything for?
      </h2>
      <div className="flex flex-col gap-4">
        <Marquee label="Use cases, first row" listClassName="gap-4 pr-4" className="[&>div]:[animation-duration:70s]">
          {first.map((c) => (
            <Card key={c.role} {...c} />
          ))}
        </Marquee>
        <Marquee label="Use cases, second row" reverse listClassName="gap-4 pr-4" className="[&>div]:[animation-duration:80s]">
          {second.map((c) => (
            <Card key={c.role} {...c} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
