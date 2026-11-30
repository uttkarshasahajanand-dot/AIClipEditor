"use client";

import { useEffect, useState } from "react";
import { useStudio } from "./ProducerContext";

const Glyph = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    {children}
  </svg>
);

/**
 * The floating prompt bar, built like the reference's: a zero-height sticky
 * strip at the bottom of the scrolling panel holding a 600px bar (50% grey,
 * 24px radius, 8px padding): two pill buttons for footage and reference, then
 * a prompt field, the Claude / ChatGPT button and a round send button. A soft
 * fade sits behind it and a round button returns to the top. It appears once
 * the hero panel has scrolled away and shares its state with the hero, so the
 * footage, reference and provider always match. Same demo behavior: nothing
 * is sent.
 */
export function StickyComposer() {
  const { footage, reference, plugin, setPlugin, prompt, setPrompt, send } = useStudio();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const panel = document.getElementById("producer-panel");
    const root = document.querySelector<HTMLElement>("[data-producer-scroll]");
    if (!panel || !root) return;
    const io = new IntersectionObserver(
      ([e]) => setShow(!e.isIntersecting && e.boundingClientRect.bottom < (e.rootBounds?.top ?? 0)),
      { root },
    );
    io.observe(panel);
    return () => io.disconnect();
  }, []);

  const name = plugin === "claude" ? "Claude" : "ChatGPT";
  const toTop = () => {
    const root = document.querySelector<HTMLElement>("[data-producer-scroll]");
    root?.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="pointer-events-none sticky bottom-0 z-10 h-0" aria-hidden={!show} inert={!show}>
      <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 py-4 md:px-16">
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-b from-transparent to-[#121212] transition-opacity duration-300 motion-reduce:transition-none ${show ? "opacity-100" : "opacity-0"}`}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className={`pointer-events-auto relative flex w-full max-w-[600px] flex-col gap-2 rounded-3xl bg-[#444]/50 p-2 backdrop-blur-[40px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none ${
            show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <div className="flex gap-2">
            <a href="#producer-panel" className="relative flex h-9.5 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-white/5 px-1.5 text-sm leading-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10">
              <Glyph>
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M9 4v16M15 4v16" />
              </Glyph>
              <span className="truncate">{footage ? footage.name : "Add raw footage"}</span>
            </a>
            <a href="#producer-panel" className="relative flex h-9.5 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-white/5 px-1.5 text-sm leading-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10">
              <Glyph>
                <rect x="8" y="8" width="12" height="12" rx="2.500" />
                <path d="M16 8V6.500A2.500 2.500 0 0 0 13.500 4h-7A2.500 2.500 0 0 0 4 6.500v7A2.500 2.500 0 0 0 6.500 16H8" />
              </Glyph>
              <span className="truncate">{reference ? reference.label : "Add Reference"}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="producer-prompt" className="sr-only">
              Describe how you would like to edit
            </label>
            <input
              id="producer-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="(Optional) describe how would you like to edit..."
              className="h-9.5 min-w-0 flex-1 bg-transparent px-2 text-sm leading-[22px] text-white placeholder:text-white/40 focus:outline-none max-[420px]:basis-full"
            />
            <div className="ml-auto flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setPlugin(plugin === "claude" ? "chatgpt" : "claude")}
                aria-label={`Edit in ${name}. Press to switch provider`}
                className="flex h-9.5 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-sm leading-[17px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
              >
                <span className={`inline-flex size-[18px] items-center justify-center rounded-[5px] text-[10px] ${plugin === "claude" ? "bg-[#d97757] text-white" : "rounded-full bg-white text-black"}`}>✦</span>
                <span className="px-0.5 whitespace-nowrap">Edit in {name}</span>
                <Glyph>
                  <path d="m7 10 5 5 5-5" />
                </Glyph>
              </button>
              <button
                type="submit"
                aria-label={`Send and start in ${name}`}
                aria-disabled={!footage}
                className={`grid size-9.5 place-items-center rounded-full transition-colors duration-200 ${
                  footage ? "cursor-pointer bg-white text-black hover:bg-[#e0e0e0]" : "cursor-not-allowed bg-white/15 text-white/40"
                }`}
              >
                <Glyph>
                  <path d="M12 19V5m0 0-6 6m6-6 6 6" />
                </Glyph>
              </button>
            </div>
          </div>
        </form>
        <button
          type="button"
          aria-label="Back to top"
          onClick={toTop}
          className={`pointer-events-auto absolute right-4 bottom-4 hidden size-9.5 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-[opacity,background-color] duration-300 hover:bg-white/20 motion-reduce:transition-none md:right-16 md:grid ${show ? "opacity-100" : "opacity-0"}`}
        >
          <Glyph>
            <path d="M12 19V5m0 0-6 6m6-6 6 6" />
          </Glyph>
        </button>
      </div>
    </div>
  );
}
