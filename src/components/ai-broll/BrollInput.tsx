"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Clip } from "./Clip";

type Phase = "idle" | "loading" | "done";

const steps = ["Reading your link", "Finding moments that need B-Roll", "Placing sample B-Roll"];

function isHttpUrl(v: string) {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * The reference's video input: a 482x64 pill (link field, white "Add B-Roll now"
 * button), then "or" and an outlined "Upload files" button (hidden on small
 * phones). This is an honest demo: it checks the link or file type, walks
 * through three loading steps and shows sample footage. Nothing is fetched,
 * uploaded or processed, and the result says so.
 */
export function BrollInput({ ctaLabel = "Add B-Roll now" }: { ctaLabel?: string }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [source, setSource] = useState("");
  const [error, setError] = useState<string | null>(null);

  /* Walk through the three steps, then show the result. */
  useEffect(() => {
    if (phase !== "loading") return;
    const t = window.setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
      else setPhase("done");
    }, 900);
    return () => window.clearTimeout(t);
  }, [phase, step]);

  const start = (label: string) => {
    setError(null);
    setSource(label);
    setStep(0);
    setPhase("loading");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return setError("Paste a video link or choose a file first.");
    if (!isHttpUrl(v)) return setError("That does not look like a link. Try one that starts with https://");
    start(v);
  };

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("video/") && !/\.(mp4|mov|webm)$/i.test(file.name)) return setError("Please choose a video file (MP4, MOV or WebM).");
    setValue("");
    start(file.name);
  };

  const reset = () => {
    setPhase("idle");
    setValue("");
    setSource("");
    setError(null);
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full max-w-[680px] items-center justify-center gap-3">
        <form onSubmit={submit} noValidate className="relative min-w-0 flex-1 min-[640px]:w-[482px] min-[640px]:flex-none">
          <div className="flex h-16 items-center gap-2 rounded-full border border-white/10 bg-[#1c1c1c] p-1.5 pl-5 transition-colors duration-200 focus-within:border-white/30">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="flex-none text-white/50">
              <circle cx="8" cy="8" r="6.200" />
              <path d="M8 5v6M5 8h6" />
            </svg>
            <label htmlFor={id} className="sr-only">
              Drop a video link or upload a file
            </label>
            <input
              id={id}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(null);
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Drop a video link or upload a file"
              autoComplete="off"
              inputMode="url"
              className="h-full min-w-0 flex-1 bg-transparent text-sm leading-5 font-medium text-white outline-none placeholder:text-white/50 min-[480px]:text-base"
            />
            <button
              type="submit"
              disabled={phase === "loading"}
              className="inline-flex h-[52px] flex-none cursor-pointer items-center justify-center rounded-full bg-[#fafafa] px-4 text-sm leading-5 font-medium whitespace-nowrap text-black transition-[transform,background-color] duration-200 hover:bg-white active:scale-[0.97] disabled:cursor-wait disabled:opacity-70 min-[480px]:px-6 min-[480px]:text-base"
            >
              {ctaLabel}
            </button>
          </div>
          {focused && phase === "idle" && !error && (
            <p role="note" className="animate-fade-up absolute top-[72px] left-1/2 z-10 m-0 w-[min(420px,90vw)] -translate-x-1/2 rounded-xl border border-white/10 bg-[#1c1c1c]/95 px-4 py-3 text-left text-xs leading-[1.5] text-white/60 shadow-[0_12px_40px_rgb(0_0_0/0.5)] backdrop-blur-md motion-reduce:animate-none">
              Demo input: paste any video link, or upload a file, to see a sample B-Roll result. This preview does not fetch or process your video.
            </p>
          )}
        </form>
        <div className="flex flex-none items-center gap-3 max-[479px]:hidden">
          <span className="text-base leading-5 font-medium text-white/50">or</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-16 cursor-pointer items-center justify-center rounded-full border border-white/20 px-6 text-base leading-6 font-medium text-white transition-colors duration-200 hover:bg-white/10"
          >
            Upload files
          </button>
          <input ref={fileRef} type="file" accept="video/*,.mp4,.mov,.webm" className="sr-only" tabIndex={-1} aria-label="Upload a video file" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
      </div>

      <div className="min-[480px]:hidden">
        <button type="button" onClick={() => fileRef.current?.click()} className="cursor-pointer text-sm font-medium text-white/60 underline underline-offset-4 hover:text-white">
          or upload a file
        </button>
      </div>

      <p role="alert" className={`m-0 text-sm leading-5 text-[#ff8a8a] ${error ? "" : "hidden"}`}>
        {error}
      </p>

      {phase !== "idle" && (
        <div role="status" aria-live="polite" className="animate-fade-up w-full max-w-[632px] rounded-2xl border border-white/10 bg-[#141416] p-4 text-left motion-reduce:animate-none min-[480px]:p-5">
          {phase === "loading" ? (
            <div className="flex flex-col gap-3">
              <p className="m-0 truncate text-sm leading-5 text-white/50">{source}</p>
              <ol className="m-0 flex list-none flex-col gap-2 p-0">
                {steps.map((s, i) => (
                  <li key={s} className={`flex items-center gap-2 text-sm leading-5 transition-colors duration-300 ${i <= step ? "text-white" : "text-white/30"}`}>
                    <span className={`size-2 rounded-full ${i < step ? "bg-[#3dd68c]" : i === step ? "animate-pulse bg-white" : "bg-white/20"}`} />
                    {s}
                    {i === step ? "…" : ""}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="flex flex-col gap-4 min-[480px]:flex-row">
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="m-0 text-xs leading-4 font-medium text-white/50">Your video</p>
                <div className="grid aspect-video place-items-center rounded-lg bg-[#1c1c1c] px-3 text-center text-xs leading-4 text-white/50">
                  <span className="line-clamp-3 break-all">{source}</span>
                </div>
                <p className="m-0 text-xs leading-4 text-white/40">Not fetched or analysed.</p>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="m-0 text-xs leading-4 font-medium text-[#3dd68c]">Sample B-Roll result</p>
                <div className="relative">
                  <Clip n="hero-stock-water" className="aspect-video w-full rounded-lg" />
                  <span className="absolute top-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] leading-none font-semibold text-white backdrop-blur-sm">B-ROLL</span>
                </div>
                <p className="m-0 text-xs leading-4 text-white/40">Demo: sample stock footage, nothing was processed.</p>
              </div>
            </div>
          )}
          {phase === "done" && (
            <button type="button" onClick={reset} className="mt-4 cursor-pointer text-sm font-medium text-white/60 underline underline-offset-4 hover:text-white">
              Try another
            </button>
          )}
        </div>
      )}
    </div>
  );
}
