"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";

/** A clip from public/ai-dubbing: lazy, muted, looping, plays only while visible (shared ClipVideo). */
export function Dv({ n, className = "", active, videoClassName }: { n: string; className?: string; active?: boolean; videoClassName?: string }) {
  return <ClipVideo name={n} srcUrl={`/ai-dubbing/videos/${n}.mp4`} posterUrl={`/ai-dubbing/posters/${n}.jpg`} className={className} active={active} videoClassName={videoClassName} />;
}

/** The 25 languages, in the reference's order. */
export const LANGUAGES = [
  "English", "German", "Spanish", "French", "Portuguese", "Italian", "Dutch", "Russian", "Polish", "Indonesian", "Ukrainian", "Swedish", "Turkish",
  "Norwegian", "Croatian", "Romanian", "Slovak", "Greek", "Danish", "Finnish", "Hungarian", "Czech", "Japanese", "Korean", "Vietnamese",
];

type Phase = "idle" | "loading" | "done";
const defaultSteps = ["Reading your link", "Choosing a language", "Preparing a sample preview"];
const defaultDone = "Demo only: this preview does not upload, clone a voice or dub anything. Pick a language on the sample video above to see what the result would look like.";

function isHttpUrl(v: string) {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * The reference's input pill (632x64: link field, white "Dub a video free"
 * button, "or", outlined "Upload files"). A demonstration only: it checks the
 * link or file type, walks through three steps and points at the sample
 * previews. Nothing is fetched, uploaded, cloned or dubbed, and it says so.
 */
export function DubInput({ ctaLabel = "Dub a video free", steps = defaultSteps, doneText = defaultDone }: { ctaLabel?: string; steps?: string[]; doneText?: string }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [source, setSource] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (phase !== "loading") return;
    const t = window.setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
      else setPhase("done");
    }, 800);
    return () => window.clearTimeout(t);
  }, [phase, step, steps.length]);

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

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full max-w-[632px] flex-col items-center gap-3 min-[640px]:flex-row min-[640px]:justify-center">
        <form onSubmit={submit} noValidate className="min-w-0 w-full min-[640px]:flex-1">
          <div className="flex h-16 items-center gap-2 rounded-full border border-white/10 bg-[#1c1c1c] p-1.5 pl-5 transition-colors duration-200 focus-within:border-white/30">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="flex-none text-white/50">
              <circle cx="8" cy="8" r="6.2" />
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
        </form>
        <div className="flex flex-none items-center gap-3">
          <span className="text-base leading-5 font-medium text-white/50 max-[639px]:hidden">or</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-white/20 px-6 text-base leading-6 font-medium text-white transition-colors duration-200 hover:bg-white/10 min-[640px]:h-16"
          >
            Upload files
          </button>
          <input ref={fileRef} type="file" accept="video/*,.mp4,.mov,.webm" className="sr-only" tabIndex={-1} aria-label="Upload a video file" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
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
            <div className="flex flex-col gap-2">
              <p className="m-0 truncate text-sm leading-5 text-white/50">{source}</p>
              <p className="m-0 text-sm leading-6 text-white/80">
                {doneText}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPhase("idle");
                  setValue("");
                  setSource("");
                }}
                className="w-fit cursor-pointer text-sm font-medium text-white/60 underline underline-offset-4 hover:text-white"
              >
                Try another
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
