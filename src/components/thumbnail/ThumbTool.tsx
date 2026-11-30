"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ThumbCanvas } from "./ThumbCanvas";
import { SPECS, downloadThumb, loadImage, type ThumbSpec } from "./thumbArt";

const PLACES = ["TikTok", "Zoom", "Twitter", "Instagram", "Rumble", "Vimeo", "Dropbox", "YouTube"];
const STEPS = ["Reading your link", "Picking the best frames", "Designing thumbnails", "Adding the finishing touches"];
const TOTAL = 4800;

type Phase = "idle" | "checking" | "error" | "working" | "done";

function validUrl(v: string) {
  try {
    const u = new URL(v.trim());
    return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

/** Four sample designs chosen from the link text, so the same link always gives the same four. */
function pick(url: string): ThumbSpec[] {
  let h = 7;
  for (const ch of url) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const out: ThumbSpec[] = [];
  for (let i = 0; out.length < 4; i++) {
    const s = SPECS[(h + i * 5) % SPECS.length];
    if (!out.includes(s)) out.push(s);
  }
  return out;
}

const icon = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function ThumbTool() {
  const inputId = useId();
  const faceRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [place, setPlace] = useState(0);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<ThumbSpec[]>([]);
  const [sel, setSel] = useState<string>("");
  const [face, setFace] = useState<{ name: string; img: HTMLImageElement; url: string } | null>(null);
  const [faceErr, setFaceErr] = useState("");
  const [example, setExample] = useState(false);
  const [exampleFace, setExampleFace] = useState<HTMLImageElement | null>(null);
  const [saved, setSaved] = useState("");
  const [busy, setBusy] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  /* The placeholder names a different service every second and a half, as the reference's does. */
  useEffect(() => {
    if (phase !== "idle" || value) return;
    const t = window.setInterval(() => setPlace((p) => (p + 1) % PLACES.length), 1500);
    return () => window.clearInterval(t);
  }, [phase, value]);

  useEffect(() => {
    if (!example || exampleFace) return;
    let alive = true;
    loadImage("/youtube-thumbnail-maker/images/frames/ap-portrait.jpg").then((i) => alive && setExampleFace(i));
    return () => {
      alive = false;
    };
  }, [example, exampleFace]);

  /* Progress for the simulated generation. */
  useEffect(() => {
    if (phase !== "working") return;
    const t0 = performance.now();
    const t = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / TOTAL);
      setProgress(p);
      if (p >= 1) {
        window.clearInterval(t);
        setPhase("done");
      }
    }, 80);
    return () => window.clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase === "checking" || phase === "working") return;
    setPhase("checking");
    window.setTimeout(() => {
      if (!validUrl(value)) return setPhase("error");
      const r = pick(value.trim());
      setResults(r);
      setSel(r[0].id);
      setSaved("");
      setProgress(0);
      setPhase("working");
    }, 650);
  };

  const onFace = (f: File | undefined) => {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) return setFaceErr("Please choose a PNG, JPG or WebP image.");
    if (f.size > 8 * 1024 * 1024) return setFaceErr("That image is over 8MB.");
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setFace((old) => {
        if (old) URL.revokeObjectURL(old.url);
        return { name: f.name, img, url };
      });
      setFaceErr("");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setFaceErr("That image could not be read.");
    };
    img.src = url;
  };

  const reset = () => {
    setPhase("idle");
    setValue("");
    setResults([]);
    setSaved("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chosen = results.find((r) => r.id === sel) ?? results[0];
  const save = async (type: "image/jpeg" | "image/png") => {
    if (!chosen || busy) return;
    setBusy(true);
    try {
      const b = await downloadThumb(chosen, type, face?.img);
      setSaved(`Saved a 1280×720 ${type === "image/png" ? "PNG" : "JPG"} (${Math.round(b.size / 1024)} KB)`);
    } catch {
      setSaved("The image could not be made in this browser.");
    }
    setBusy(false);
  };

  const loading = phase === "checking";
  const working = phase === "working";
  const idx = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));

  return (
    <>
      <div className="relative flex w-full max-w-2xl flex-col gap-4 rounded-3xl bg-[#2C2C2E] px-6 pt-2 pb-6 max-[640px]:px-4">
        {working ? (
          <div className="animate-fade-in flex flex-col gap-4 pt-4 motion-reduce:animate-none" role="status" aria-live="polite">
            <p className="m-0 flex items-center gap-2.5 text-sm leading-5 font-medium text-white">
              <span className="size-4 animate-spin rounded-full border-2 border-white/25 border-t-white motion-reduce:animate-none" aria-hidden="true" />
              {STEPS[idx]}…
            </p>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Making sample thumbnails" className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-white transition-[width] duration-100 ease-linear" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="relative aspect-video overflow-hidden rounded-md bg-[#18181b]">
                  {progress > 0.35 + i * 0.14 ? (
                    <div className="animate-fade-in size-full motion-reduce:animate-none">
                      <ThumbCanvas spec={results[i]} face={face?.img} w={320} />
                    </div>
                  ) : (
                    <span className="animate-shimmer absolute inset-0 bg-[linear-gradient(90deg,rgb(255_255_255/0.03),rgb(255_255_255/0.1),rgb(255_255_255/0.03))] bg-[length:200%_100%]" />
                  )}
                </div>
              ))}
            </div>
            <p className="m-0 text-xs leading-4 text-white/45">Simulation: sample thumbnails are being drawn from stock frames. Your link is not fetched and no AI model runs.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <div className="flex justify-center">
              <div className="flex flex-row items-center gap-4 max-sm:gap-1">
                <button
                  type="button"
                  onClick={() => faceRef.current?.click()}
                  className="flex h-9 cursor-pointer items-center gap-2 rounded-md px-3 text-sm leading-5 font-medium text-[#fafafa] transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white/60"
                >
                  <svg {...icon}>
                    <path d="M8 10.500V2.500m0 0L5 5.500m3-3 3 3M2.500 11v1.500a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V11" />
                  </svg>
                  <span className="max-w-[140px] truncate">{face ? face.name : "Include face"}</span>
                  {face && <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-[#3dd68c]" />}
                </button>
                <input ref={faceRef} type="file" accept="image/png,image/jpg,image/jpeg,image/webp" className="sr-only" tabIndex={-1} aria-label="Upload a face photo" onChange={(e) => { onFace(e.target.files?.[0]); e.target.value = ""; }} />
                <button
                  type="button"
                  aria-expanded={example}
                  onClick={() => setExample((v) => !v)}
                  className={`flex h-9 cursor-pointer items-center gap-2 rounded-md px-3 text-sm leading-5 font-medium transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white/60 ${example ? "bg-black/60 text-white" : "text-[#a1a1aa]"}`}
                >
                  <svg {...icon}>
                    <circle cx="8" cy="8" r="6" />
                    <path d="M6.200 6.300a1.900 1.900 0 1 1 2.700 1.700c-.5.300-.9.600-.9 1.200M8 11.600v.1" />
                  </svg>
                  See example
                </button>
              </div>
            </div>
            {faceErr && (
              <p role="alert" className="-mt-2 mb-0 text-center text-xs leading-4 text-[#f59e0b]">
                {faceErr}
              </p>
            )}
            {example && (
              <div className="animate-fade-up flex items-center gap-4 rounded-2xl bg-black/30 p-3 motion-reduce:animate-none max-sm:flex-col" role="note">
                <div className="w-[190px] flex-none overflow-hidden rounded-lg max-sm:w-full">
                  <ThumbCanvas spec={SPECS[14]} face={exampleFace} w={380} />
                </div>
                <p className="m-0 text-xs leading-[1.6] text-[#a1a1aa]">A clear, front-facing photo of you works best. With “Include face” on, your photo sits in a round frame in the corner of every thumbnail. Your photo stays in this browser tab.</p>
              </div>
            )}
            <div>
              <label htmlFor={inputId} className="sr-only">
                Video link
              </label>
              <div className={`flex h-[48px] items-center gap-2 rounded-md border bg-[#18181b] px-4 transition-[border-color,opacity] duration-200 ${phase === "error" ? "border-[#f59e0b]" : "border-[#27272a] focus-within:border-white/40"} ${loading ? "pointer-events-none opacity-50" : ""}`}>
                {loading ? (
                  <span className="size-4 flex-none animate-spin rounded-full border-2 border-white/25 border-t-white motion-reduce:animate-none" aria-hidden="true" />
                ) : (
                  <svg {...icon} className="flex-none text-[#9b9ea3]">
                    <path d="M6.500 9.500a2.800 2.800 0 0 0 4 0l2-2a2.800 2.800 0 0 0-4-4L7.500 4.500M9.500 6.500a2.800 2.800 0 0 0-4 0l-2 2a2.800 2.800 0 0 0 4 4l1-1" />
                  </svg>
                )}
                <input
                  id={inputId}
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  value={value}
                  disabled={loading}
                  aria-invalid={phase === "error"}
                  aria-describedby={phase === "error" ? `${inputId}-err` : undefined}
                  onChange={(e) => {
                    setValue(e.target.value);
                    if (phase === "error") setPhase("idle");
                  }}
                  placeholder={`Drop link to your ${PLACES[place]} video`}
                  className="min-w-0 flex-1 bg-transparent text-sm leading-5 text-[#fafafa] outline-none placeholder:text-[#9b9ea3]"
                />
              </div>
              {phase === "error" && (
                <p id={`${inputId}-err`} role="alert" className="m-0 mt-2 text-xs leading-4 text-[#f59e0b]">
                  Please enter a valid URL
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-12 w-full cursor-pointer rounded-[10px] bg-[#fafafa] text-sm leading-5 font-semibold text-[#09090b] transition-[background-color,transform,opacity] duration-200 hover:bg-white active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
            >
              {loading ? "Checking…" : "Generate Thumbnail"}
            </button>
          </form>
        )}
      </div>
      {phase === "idle" && <p className="m-0 -mt-4 text-center text-xs leading-4 text-white/35">Demo: makes sample thumbnails from stock frames. Your link is not fetched.</p>}

      {phase === "done" && chosen && (
        <div ref={resultsRef} className="w-full max-w-[960px] scroll-mt-24 text-left">
          <div className="animate-fade-up rounded-3xl border border-white/10 bg-[#141416] p-4 motion-reduce:animate-none min-[640px]:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="m-0 text-xl leading-7 font-semibold text-[#fafafa]">Your thumbnails</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs leading-4 text-white/70">Simulated results · stock frames, not your video</span>
            </div>
            <div className="mt-4 grid gap-4 min-[860px]:grid-cols-[1.7fr_1fr]">
              <div className="min-w-0">
                <div key={chosen.id} className="animate-fade-in overflow-hidden rounded-xl ring-1 ring-white/10 motion-reduce:animate-none">
                  <ThumbCanvas spec={chosen} face={face?.img} w={960} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button type="button" disabled={busy} onClick={() => save("image/jpeg")} className="h-10 cursor-pointer rounded-[10px] bg-[#fafafa] px-5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-white disabled:opacity-60">
                    Download JPG
                  </button>
                  <button type="button" disabled={busy} onClick={() => save("image/png")} className="h-10 cursor-pointer rounded-[10px] border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-60">
                    Download PNG
                  </button>
                  <button type="button" onClick={reset} className="ml-auto h-10 cursor-pointer rounded-[10px] px-4 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                    Start over
                  </button>
                </div>
                <p role="status" aria-live="polite" className="m-0 mt-2 min-h-4 text-xs leading-4 text-white/45">
                  {saved}
                </p>
              </div>
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[860px]:grid-cols-1 min-[860px]:content-start" aria-label="Choose a thumbnail">
                {results.map((r, i) => (
                  <li key={r.id} className="animate-fade-up motion-reduce:animate-none" style={{ animationDelay: `${i * 90}ms` }}>
                    <button type="button" aria-pressed={sel === r.id} onClick={() => setSel(r.id)} className={`group relative block w-full cursor-pointer overflow-hidden rounded-lg ring-2 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 ${sel === r.id ? "ring-white" : "ring-transparent hover:ring-white/40"}`}>
                      <ThumbCanvas spec={r} face={face?.img} w={420} />
                      {sel === r.id && (
                        <span aria-hidden="true" className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-white text-[11px] font-bold text-black">
                          ✓
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
