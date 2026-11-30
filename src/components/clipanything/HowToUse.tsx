"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const paint =
  "bg-[radial-gradient(circle_at_18%_20%,#ffb86b_0,transparent_45%),radial-gradient(circle_at_80%_30%,#7cc7ff_0,transparent_48%),radial-gradient(circle_at_50%_90%,#ff7eb3_0,transparent_50%),linear-gradient(135deg,#ffd9a0,#a8d8ff)]";
const paintDark =
  "bg-[radial-gradient(circle_at_20%_25%,#d9602b_0,transparent_46%),radial-gradient(circle_at_78%_70%,#8a4a2c_0,transparent_55%),linear-gradient(135deg,#a4492a,#5a3a2e)]";

const cardClass = "flex min-w-0 flex-1 flex-col rounded-2xl bg-[#18181b] p-5 min-[768px]:p-8";

function Cursor() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" className="animate-ca-cursor pointer-events-none absolute right-[18%] bottom-[18%] z-10 drop-shadow-[0_2px_4px_rgb(0_0_0/0.4)] motion-reduce:animate-none">
      <path d="M5 3v16l4.500-4 3 6.500 2.600-1.200-3-6.300H18Z" fill="#fff" stroke="#222" strokeWidth="1.200" strokeLinejoin="round" />
    </svg>
  );
}

/** Hands-Free Mode: click the bar to walk through the three states of the one-click flow. */
function HandsFree() {
  const [step, setStep] = useState(0);
  const label = ["Paste video link or upload file", "Video added: sample-episode.mp4", "Genre detected: Podcast · best prompts applied"][step];
  return (
    <div className={cardClass}>
      <h3 className="m-0 text-center text-2xl leading-[1.2] font-semibold text-[#fafafa] min-[768px]:text-[28px]">Hands-Free Mode</h3>
      <div className={`relative mt-6 flex aspect-[525/237] items-center justify-center overflow-hidden rounded-2xl p-4 ${paint}`}>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % 3)}
          className="flex w-full max-w-[90%] cursor-pointer items-center gap-3 rounded-lg bg-[#27272a]/95 px-4 py-4 text-left text-sm leading-5 font-medium text-white shadow-[0_8px_30px_rgb(0_0_0/0.25)] transition-transform duration-200 hover:scale-[1.02] min-[768px]:text-base"
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" className="flex-none text-white/70">
            <rect x="2" y="3" width="12" height="10" rx="2" />
            <path d="m7 6.500 3 1.500-3 1.500Z" />
          </svg>
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {step === 2 && <span className="flex-none rounded bg-[#3dd68c] px-1.5 py-0.5 text-[11px] leading-none font-semibold text-black">DEMO</span>}
        </button>
        {step === 0 && <Cursor />}
      </div>
      <ol className="mx-auto my-6 flex list-decimal flex-col gap-1 pl-6 text-sm leading-6 text-white/85 min-[768px]:text-base">
        <li>Just drop your video</li>
        <li>Click “Get clips in 1 click”</li>
      </ol>
      <p className="m-0 mt-auto text-center text-sm leading-6 text-white/50 min-[768px]:text-base">
        Our AI will automatically detect your video genre, and apply the best prompts for your clips.
      </p>
    </div>
  );
}

const chips = [
  { id: "podcast", emoji: "🎙️", label: "Podcast" },
  { id: "vlog", emoji: "😎", label: "Vlog" },
  { id: "entertainment", emoji: "🍿", label: "Entertainment" },
];

/** Custom Mode: pick a genre, type a prompt and press the button to see what would be requested. */
function Custom() {
  const [genre, setGenre] = useState("podcast");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  return (
    <div className={cardClass}>
      <h3 className="m-0 text-center text-2xl leading-[1.2] font-semibold text-[#fafafa] min-[768px]:text-[28px]">Custom Mode</h3>
      <form
        className={`relative mt-6 flex aspect-[525/237] min-h-[237px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl p-4 ${paintDark}`}
        onSubmit={(e) => {
          e.preventDefault();
          const g = chips.find((c) => c.id === genre)?.label ?? genre;
          setResult(`Demo: this would clip moments for “${prompt.trim() || "your prompt"}” (genre: ${g}). Nothing was processed.`);
        }}
      >
        <div role="radiogroup" aria-label="Video genre" className="flex flex-wrap justify-center gap-2">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={genre === c.id}
              onClick={() => setGenre(c.id)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm leading-[17px] font-medium transition-[background-color,box-shadow] duration-200 ${
                genre === c.id ? "bg-[#27272a] text-white ring-2 ring-white/80" : "bg-[#27272a]/85 text-white/80 hover:bg-[#27272a]"
              }`}
            >
              <span aria-hidden="true">{c.emoji} </span>
              {c.label}
            </button>
          ))}
        </div>
        <label className="w-full max-w-[90%]">
          <span className="sr-only">Type your prompt</span>
          <input
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              setResult(null);
            }}
            maxLength={100}
            placeholder="Type your prompt"
            className="h-12 w-full rounded-lg bg-[#27272a]/95 px-4 text-base text-white outline-none placeholder:text-white/50 focus:ring-2 focus:ring-white/60"
          />
        </label>
        <button type="submit" className="inline-flex h-11 w-full max-w-[90%] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#27272a]/95 text-base font-medium text-white transition-colors duration-200 hover:bg-[#3a3a3e]">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
            <path d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2" />
          </svg>
          Get clips in 1 click
        </button>
      </form>
      <p role="status" aria-live="polite" className={`m-0 mt-3 min-h-0 rounded-lg bg-white/[0.06] px-3 py-2 text-sm leading-5 text-white/80 ${result ? "" : "hidden"}`}>
        {result}
      </p>
      <ol className="mx-auto my-6 flex list-decimal flex-col gap-1 pl-6 text-sm leading-6 text-white/85 min-[768px]:text-base">
        <li>Drop your video</li>
        <li>Select your video genre</li>
        <li>Type your prompt</li>
        <li>Click “Get clips in 1 click”</li>
      </ol>
      <p className="m-0 mt-auto text-center text-sm leading-6 text-white/50 min-[768px]:text-base">We will create clips based on what you want.</p>
    </div>
  );
}

/**
 * "How to use ClipAnything": two 16px-radius dark cards joined by "or". Both
 * are interactive demos only; nothing is uploaded or processed.
 */
export function HowToUse() {
  return (
    <section id="how-to-use" aria-labelledby="how-title" className="scroll-mt-28 py-16 min-[992px]:py-20">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <h2 id="how-title" className="m-0 mb-10 text-center text-[28px] leading-[1.1] font-semibold text-[#fafafa] min-[768px]:mb-14 min-[768px]:text-[38px] min-[768px]:leading-[40.66px]">
          How to use ClipAnything
        </h2>
        <Reveal>
          <div className="flex flex-col items-stretch gap-6 min-[992px]:flex-row min-[992px]:gap-10">
            <HandsFree />
            <div aria-hidden="true" className="flex items-center justify-center min-[992px]:flex-none">
              <span className="flex items-center gap-2 text-xl font-medium text-white">
                <span className="hidden h-px w-3 bg-white/30 min-[992px]:block" />
                or
                <span className="hidden h-px w-3 bg-white/30 min-[992px]:block" />
              </span>
            </div>
            <Custom />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
