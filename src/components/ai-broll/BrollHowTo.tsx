"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Clip } from "./Clip";

const card = "absolute left-1/2 top-1/2 w-[min(84%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-[#1c1c1c]/90 p-2.5 shadow-[0_16px_50px_rgb(0_0_0/0.45)] backdrop-blur-md";

/** 1-click mode: one row that generates (in the demo) and confirms. */
function OneClick() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state !== "busy") return;
    const t = window.setTimeout(() => setState("done"), 1400);
    return () => window.clearTimeout(t);
  }, [state]);
  return (
    <div className={card}>
      <button
        type="button"
        onClick={() => setState(state === "idle" ? "busy" : "idle")}
        className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-1 text-left transition-colors duration-200 hover:bg-white/[0.06]"
      >
        <span className="size-9 flex-none rounded bg-[linear-gradient(135deg,#f59e0b,#ec4899)]" />
        <span className="min-w-0 flex-1 truncate text-sm leading-5 font-medium text-white">
          {state === "idle" ? "Auto generate AI B-Roll" : state === "busy" ? "Generating…" : "B-Roll added · demo"}
        </span>
        <span aria-hidden="true" className={`size-2 flex-none rounded-full ${state === "done" ? "bg-[#3dd68c]" : state === "busy" ? "animate-pulse bg-white" : "bg-white/30"}`} />
      </button>
    </div>
  );
}

/** Custom mode: choose your own file, or select a sentence and generate B-Roll for it. */
function Custom() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState("CustomB-Roll.mp4");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state !== "busy") return;
    const t = window.setTimeout(() => setState("done"), 1400);
    return () => window.clearTimeout(t);
  }, [state]);
  return (
    <div className={`${card} flex flex-col gap-2`}>
      <button type="button" onClick={() => fileRef.current?.click()} className="flex cursor-pointer items-center gap-2 rounded-lg bg-white/[0.07] px-3 py-2 text-xs leading-4 font-medium text-white/80 transition-colors duration-200 hover:bg-white/12">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 11V3m0 0L5 6m3-3 3 3M3 13h10" />
        </svg>
        Upload file
      </button>
      <input ref={fileRef} type="file" accept="video/*,image/*" className="sr-only" tabIndex={-1} aria-label="Choose a B-Roll file" onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0].name)} />
      <p className="m-0 flex items-center gap-2 rounded-lg bg-white/[0.07] px-3 py-2 text-xs leading-4 text-white/80">
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true" className="flex-none">
          <rect x="2" y="3" width="12" height="10" rx="2" />
          <path d="m7 6 3 2-3 2Z" />
        </svg>
        <span className="truncate">{file}</span>
      </p>
      <p className="m-0 text-center text-xs leading-4 text-white/40">or</p>
      <div className="rounded-lg bg-white/[0.07] p-3 text-xs leading-[1.5] text-white/80">
        Select <mark className="rounded-sm bg-[#2f6bff] px-0.5 text-white">a sentence in your video</mark> that you want highlighted with B-Roll
        <div className="mt-2 flex items-center justify-end gap-2">
          {state === "done" && <span className="text-[#3dd68c]">Generated · demo</span>}
          <button
            type="button"
            disabled={state === "busy"}
            onClick={() => setState("busy")}
            className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-xs leading-4 font-medium text-black transition-colors duration-200 hover:bg-white/85 disabled:cursor-wait disabled:opacity-70"
          >
            {state === "busy" ? "Generating…" : "Generate"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Mode({ title, clip, steps, children }: { title: string; clip: string; steps: string[]; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-[22px]">
      <h3 className="m-0 text-2xl leading-[1.1] font-bold text-[#fafafa]">{title}</h3>
      <div className="relative aspect-[551/349] w-full overflow-hidden rounded-[20px]">
        <Clip n={clip} className="absolute inset-0 size-full scale-110 blur-md" />
        <div className="absolute inset-0 bg-black/10" />
        {children}
      </div>
      <ol className="m-0 flex w-full list-decimal flex-col gap-1.5 pl-6 text-base leading-6 font-semibold text-white">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

/** "How to use ClipForge AI B-Roll": two 551px columns, 50px apart, each a blurred clip with its control card. */
export function HowTo() {
  return (
    <section id="how-to" aria-labelledby="howto-title" className="scroll-mt-28 py-20">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col gap-[50px] px-6">
        <h2 id="howto-title" className="m-0 text-center text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
          How to use ClipForge AI B-Roll
        </h2>
        <Reveal>
          <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-12 min-[992px]:flex-row min-[992px]:gap-[50px]">
            <Mode title="1-click mode" clip="howto-1click" steps={["Upload your video", "Click “Auto generate B-Roll”"]}>
              <OneClick />
            </Mode>
            <Mode title="Custom mode" clip="howto-custom" steps={["Upload your video", "Upload your B-Roll, or select a sentence to generate B-Roll with AI"]}>
              <Custom />
            </Mode>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
