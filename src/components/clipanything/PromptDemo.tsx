"use client";

/* eslint-disable @next/next/no-img-element -- timeline frames are plain files in /public */

import { useCallback, useEffect, useMemo, useState } from "react";
import { examplePrompts, genres } from "@/data/clipanything";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ClipVideo, clipPoster } from "./ClipVideo";

type Phase = "idle" | "scanning" | "done";

const hashSeg = (text: string) => [...text].reduce((n, c) => n + c.charCodeAt(0), 0) % 5;

/** Other parts of the page (the use-case cards) ask the demo to run a prompt with this event. */
export const PROMPT_EVENT = "clipanything:prompt";

/**
 * "Just type your prompt." A genre list on the left (each a playing clip) and a
 * prompt panel on the right: the prompt field, example prompts, keyword chips,
 * the chosen scene and a five-frame timeline of the real clip with one scene
 * highlighted. Choosing a genre, clicking an example or typing your own prompt
 * types it into the field, "scans", then moves the highlight and jumps the clip
 * there. This is a front-end demo: the scene is picked from a fixed list and
 * nothing is analysed.
 */
export function PromptDemo() {
  const reduced = useReducedMotion();
  const [gi, setGi] = useState(0);
  const genre = genres[gi];
  const [text, setText] = useState<string>(genre.prompt);
  const [target, setTarget] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("done");
  const [seg, setSeg] = useState<number>(genre.seg);
  const [token, setToken] = useState(0);

  const run = useCallback(
    (prompt: string, segment: number) => {
      setSeg(segment);
      setToken((t) => t + 1);
      setPhase("scanning");
      if (reduced) {
        setText(prompt);
        setTarget(null);
      } else {
        setText("");
        setTarget(prompt);
      }
    },
    [reduced],
  );

  /* Type the prompt in, one character at a time. */
  useEffect(() => {
    if (target === null) return;
    if (text.length >= target.length) {
      const t = window.setTimeout(() => setTarget(null), 120);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setText(target.slice(0, text.length + 1)), 16);
    return () => window.clearTimeout(t);
  }, [target, text]);

  /* "Scan" for a moment, then show the result. */
  useEffect(() => {
    if (phase !== "scanning" || target !== null) return;
    const t = window.setTimeout(() => setPhase("done"), reduced ? 0 : 1100);
    return () => window.clearTimeout(t);
  }, [phase, target, reduced]);

  /* Use-case cards elsewhere on the page can run a prompt here. */
  useEffect(() => {
    const onPrompt = (e: Event) => {
      const prompt = (e as CustomEvent<string>).detail;
      if (typeof prompt === "string") run(prompt, hashSeg(prompt));
    };
    window.addEventListener(PROMPT_EVENT, onPrompt);
    return () => window.removeEventListener(PROMPT_EVENT, onPrompt);
  }, [run]);

  const chooseGenre = (i: number) => {
    setGi(i);
    run(genres[i].prompt, genres[i].seg);
  };

  const frames = useMemo(() => genre.frames, [genre]);
  const fraction = (seg + 0.5) / 5;
  const busy = phase === "scanning";

  return (
    <section id="prompt" aria-labelledby="prompt-title" className="scroll-mt-28 py-16 min-[992px]:py-20">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <h2
          id="prompt-title"
          className="m-0 mb-10 text-center text-[28px] leading-[1.07] font-semibold text-[#fafafa] min-[768px]:mb-14 min-[768px]:text-[38px] min-[768px]:leading-[40.66px]"
        >
          Just type your prompt.
          <br />
          <span className="text-white/50">We will clip the right moments for you from any video.</span>
        </h2>

        <div className="flex flex-col gap-6 min-[992px]:flex-row min-[992px]:gap-10">
          {/* Genres */}
          <div className="min-[992px]:w-[212px] min-[992px]:flex-none">
            <h3 className="m-0 mb-4 hidden text-center text-xl leading-5 font-medium text-[#fafafa] min-[992px]:block">Source video</h3>
            <div role="tablist" aria-label="Video genre" className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] min-[992px]:flex-col min-[992px]:gap-4 min-[992px]:overflow-visible min-[992px]:px-4">
              {genres.map((g, i) => {
                const on = gi === i;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => chooseGenre(i)}
                    className="group flex w-[132px] flex-none cursor-pointer flex-col items-center gap-1.5 min-[992px]:w-full"
                  >
                    <ClipVideo
                      name={g.clip}
                      className={`aspect-[180/104] w-full rounded-lg transition-[opacity,transform,box-shadow] duration-300 ease-out ${
                        on ? "opacity-100 ring-2 ring-white/80" : "opacity-55 group-hover:opacity-90"
                      }`}
                    />
                    <span className={`text-base leading-6 font-medium transition-colors duration-200 ${on ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                      {g.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt panel */}
          <div className="min-w-0 flex-1 rounded-[20px] border border-white/[0.08] bg-[#18181b] p-4 min-[768px]:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const t = text.trim();
                if (t) run(t, hashSeg(t));
              }}
              className="flex flex-col gap-3"
            >
              <label htmlFor="ca-prompt" className="text-xl leading-6 font-medium text-[#fafafa]">
                Prompt
              </label>
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#27272a] py-2 pr-2 pl-4 focus-within:border-white/30">
                <input
                  id="ca-prompt"
                  value={text}
                  onChange={(e) => {
                    setTarget(null);
                    setText(e.target.value);
                  }}
                  maxLength={140}
                  autoComplete="off"
                  className="h-9 min-w-0 flex-1 bg-transparent text-base leading-6 font-medium text-[#f5b02e] outline-none placeholder:text-white/30 min-[768px]:text-xl"
                  placeholder="Describe the moment you want"
                />
                {target !== null && <span aria-hidden="true" className="animate-ca-caret -ml-1 h-5 w-px bg-[#f5b02e]" />}
                <button
                  type="submit"
                  disabled={!text.trim() || busy}
                  className="inline-flex h-9 flex-none cursor-pointer items-center rounded-full bg-[#fafafa] px-4 text-sm leading-[17px] font-medium text-black transition-[background-color,opacity] duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Clip it
                </button>
              </div>
              <div className="flex flex-wrap gap-2" aria-label="Example prompts">
                {examplePrompts.map((p) => (
                  <button
                    key={p.text}
                    type="button"
                    onClick={() => run(p.text, p.seg)}
                    className="cursor-pointer rounded-full bg-white/[0.07] px-3 py-1.5 text-left text-xs leading-4 font-medium text-white/80 transition-colors duration-200 hover:bg-white/15 hover:text-white min-[768px]:text-sm min-[768px]:leading-[17px]"
                  >
                    {p.text}
                  </button>
                ))}
              </div>
            </form>

            <div className="my-6 h-px bg-white/10" />

            <div className="flex flex-col items-center gap-6">
              <ul aria-label="Detected keywords" className="m-0 flex list-none flex-wrap justify-center gap-3 p-0">
                {genre.keywords.map((k, i) => (
                  <li
                    key={`${genre.id}-${k}`}
                    className="animate-fade-up rounded-md bg-[#27272a] px-4 py-2 text-base leading-6 font-medium text-[#3dd68c] motion-reduce:animate-none"
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    {k}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col items-center gap-2">
                <div className="w-[min(100%,300px)] border-t-2 border-r-2 border-l-2 border-[#3dd68c] pt-2 [border-radius:10px_10px_0_0]">
                  <ClipVideo key={genre.clip} name={genre.clip} seek={{ fraction, token }} className="aspect-video w-full rounded-md" />
                </div>
                <p role="status" aria-live="polite" className="m-0 min-h-5 text-sm leading-5 text-white/60">
                  {busy ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="size-1.5 animate-pulse rounded-full bg-[#3dd68c]" />
                      Scanning scenes…
                    </span>
                  ) : (
                    <>
                      <span className="text-[#3dd68c]">Scene {seg + 1} of 5</span> highlighted · demo, nothing is analysed
                    </>
                  )}
                </p>
              </div>

              {/* Timeline of real frames from the clip, one scene highlighted. */}
              <div className="relative w-full overflow-hidden rounded-lg">
                <div className="flex h-[52px] min-[768px]:h-[68px]">
                  {frames.map((f) => (
                    <img key={f} src={clipPoster(f)} alt="" loading="lazy" decoding="async" className="h-full min-w-0 flex-1 object-cover" />
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-0 bg-black/45" />
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 w-1/5 border-2 border-[#3dd68c] bg-[#3dd68c]/45 transition-[left,opacity] duration-500 ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none ${busy ? "opacity-50" : "opacity-100"}`}
                  style={{ left: `${seg * 20}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
