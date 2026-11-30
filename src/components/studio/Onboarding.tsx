"use client";

/* eslint-disable @next/next/no-img-element -- posters are small local files */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type DragEvent, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { poster } from "@/data/home";
import { useAuth } from "@/lib/auth";
import { fmtSize, fmtTime, readVideoMeta, validateFile, ACCEPT } from "@/lib/studio/media";
import { finishOnboarding, saveProfile, useOnboarding } from "@/lib/studio/onboarding";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { selectSample, setAccount, setUpload } from "@/lib/studio/store";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Btn, Icon } from "./ui";

const STEPS = ["Welcome", "Your goals", "Platforms", "First video", "All set"] as const;
const GOALS: { id: string; label: string; text: string; icon: string }[] = [
  { id: "creation", label: "Content creation", text: "Grow a channel with a steady flow of Shorts, Reels and TikToks.", icon: "user" },
  { id: "podcasting", label: "Podcasting", text: "Turn each episode into quotable clips people share.", icon: "sound" },
  { id: "business", label: "Business", text: "Turn webinars, demos and interviews into posts for your company.", icon: "grid" },
  { id: "marketing", label: "Marketing", text: "Get more campaign content out of the video you already have.", icon: "send" },
  { id: "agency", label: "Agency work", text: "Repurpose clients' videos and keep every channel moving.", icon: "film" },
];
const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";
const FRAMES: [string, string][] = [["wall-webinar", "10%"], ["scene-presenter", "30%"], ["ed-interview", "40%"], ["podcast", "50%"], ["scene-speaker", "50%"], ["scene-vlogger", "50%"]];
const CLIPS = ["podcast", "scene-vlogger", "ed-interview"];

type Picked = { kind: "upload" | "sample"; name: string; size?: number; duration?: number };

/** A long strip of frames, then three vertical clips rising out of it. */
function Strip() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[520px]">
      <div className="grid grid-cols-6 gap-1.5">
        {FRAMES.map(([n, p], i) => <span key={i} className="hm-rise block aspect-[16/10] overflow-hidden rounded-md bg-black ring-1 ring-lp-line" style={{ animationDuration: "0.6s", animationDelay: `${i * 80}ms` }}><img src={poster(n)} alt="" className="size-full object-cover opacity-80" style={{ objectPosition: `${p} 50%` }} /></span>)}
      </div>
      <p className="m-0 my-3 flex items-center justify-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase"><span className="h-px w-8 bg-lp-line" />becomes<span className="h-px w-8 bg-lp-line" /></p>
      <div className="flex items-end justify-center gap-3">
        {CLIPS.map((n, i) => <span key={n} className="hm-rise block aspect-[9/16] w-[26%] overflow-hidden rounded-xl bg-black ring-1 ring-lp-ink/20 shadow-[0_24px_40px_-20px_rgb(0_0_0/0.9)]" style={{ animationDuration: "0.7s", animationDelay: `${600 + i * 140}ms`, marginBottom: i === 1 ? 14 : 0 }}><img src={poster(n)} alt="" className="size-full object-cover" /></span>)}
      </div>
    </div>
  );
}

function Choice({ on, onClick, children, label }: { on: boolean; onClick: () => void; children: ReactNode; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} onClick={onClick} className={`group relative flex w-full cursor-pointer items-start gap-4 rounded-2xl p-4 text-left ring-1 transition-[background-color,box-shadow,transform] duration-300 active:scale-[0.99] motion-reduce:transition-none ${ring} ${on ? "bg-lp-blue2/10 ring-2 ring-lp-blue2" : "bg-hm-card ring-lp-line hover:-translate-y-0.5 hover:bg-hm-bg2 hover:ring-lp-ink/25 motion-reduce:hover:translate-y-0"}`}>
      {children}
      <span aria-hidden="true" className={`absolute top-3.5 right-3.5 grid size-6 place-items-center rounded-full transition-[background-color,transform] duration-300 ${on ? "scale-100 bg-lp-blue text-hm-bg" : "scale-90 ring-1 ring-lp-ink/25"}`}>{on && <Icon name="check" className="size-3.5" />}</span>
    </button>
  );
}

export function Onboarding() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { user } = useAuth();
  const ob = useOnboarding(user?.id);
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState<string[]>(() => ob.profile?.goals ?? []);
  const [platforms, setPlatforms] = useState<PlatformId[]>(() => ob.profile?.platforms ?? []);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    head.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, [step, reduced]);

  if (!user) return null;
  const first = user.name.split(" ")[0] || "there";
  const last = STEPS.length - 1;

  const toggle = <T extends string>(set: Dispatch<SetStateAction<T[]>>, v: T) => set((l) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]));
  const goalLabels = GOALS.filter((g) => goals.includes(g.id)).map((g) => g.label);

  const take = async (file: File | undefined) => {
    if (!file) return;
    const bad = validateFile(file);
    if (bad) return setError(bad);
    setError(null);
    setBusy(true);
    const url = URL.createObjectURL(file);
    try {
      const meta = await readVideoMeta(url);
      setUpload(file, url, meta);
      setPicked({ kind: "upload", name: file.name, size: file.size, duration: meta.duration });
    } catch (e) {
      URL.revokeObjectURL(url);
      setError(e instanceof Error ? e.message : "Could not open that video.");
    }
    setBusy(false);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    void take(e.dataTransfer.files[0]);
  };

  const next = () => {
    if (step === 1) saveProfile(user.id, { goals });
    if (step === 2) {
      saveProfile(user.id, { platforms });
      platforms.forEach((p) => setAccount(p, true));
    }
    setStep((s) => Math.min(last, s + 1));
  };
  const enter = () => { finishOnboarding(user.id); router.push("/app"); };
  const skip = () => { finishOnboarding(user.id, true); router.push("/app"); };
  const canNext = step === 1 ? goals.length > 0 : step === 2 ? platforms.length > 0 : true;
  const hint = step === 1 && !goals.length ? "Pick at least one to continue." : step === 2 && !platforms.length ? "Pick at least one platform to continue." : null;

  return (
    <div className="flex min-h-dvh flex-col bg-hm-bg text-hm-ink">
      <header className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4 px-4 py-5 min-[768px]:px-8">
        <Link href="/app" aria-label="ClipForge Studio" className={`inline-flex items-center gap-2.5 rounded-lg ${ring}`}>
          <span className="grid size-8 place-items-center rounded-lg bg-lp-blue text-hm-bg"><svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg></span>
          <span className="text-[16px] font-semibold tracking-[-0.02em]">ClipForge</span>
        </Link>
        {step < last && <button type="button" onClick={skip} className={`h-10 cursor-pointer rounded-lg px-3 text-[13.5px] text-lp-muted transition-colors hover:text-hm-ink ${ring}`}>Skip for now</button>}
      </header>

      <div className="mx-auto w-full max-w-[860px] px-4 min-[768px]:px-8">
        <ol aria-label="Onboarding progress" className="m-0 flex list-none gap-1.5 p-0">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className="flex-1">
              <span className={`block h-1 rounded-full transition-colors duration-500 motion-reduce:transition-none ${i <= step ? "bg-lp-blue2" : "bg-hm-ink/12"}`} />
              <span className={`mt-2 hidden font-mono text-[10.5px] tracking-wide uppercase min-[600px]:block ${i === step ? "text-lp-sky" : "text-lp-muted"}`}>{s}</span>
              <span className="sr-only">{s}{i < step ? ", done" : i === step ? ", current step" : ""}</span>
            </li>
          ))}
        </ol>
      </div>

      <main className="mx-auto flex w-full max-w-[860px] flex-1 flex-col px-4 py-8 min-[768px]:px-8 min-[768px]:py-12">
        <div key={step} className="hm-rise flex flex-1 flex-col" style={{ animationDuration: "0.5s" }}>
          {step === 0 && (
            <div className="grid flex-1 items-center gap-10 min-[900px]:grid-cols-[1.05fr_1fr]">
              <div>
                <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Welcome</p>
                <h1 ref={head} tabIndex={-1} className="m-0 mt-3 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance outline-none">Welcome to ClipForge, <span className="text-lp-sky">{first}.</span></h1>
                <p className="m-0 mt-4 max-w-[30rem] text-[16.5px] leading-relaxed text-lp-text2">One long video goes in. ClipForge finds the strongest moments, cuts them into short vertical clips with captions, and helps you line them up for every platform.</p>
                <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 text-[14.5px] text-lp-text2">
                  {["Upload a video, or try the sample", "Review a ranked set of clips", "Edit, caption and schedule them"].map((t) => <li key={t} className="flex items-center gap-3"><span className="grid size-5 place-items-center rounded-full bg-hm-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{t}</li>)}
                </ul>
                <p className="m-0 mt-6 font-mono text-[11.5px] text-lp-muted">About a minute. Demo only: nothing is uploaded or posted.</p>
              </div>
              <Strip />
            </div>
          )}

          {step === 1 && (
            <div>
              <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Step 2 of {STEPS.length}</p>
              <h1 ref={head} tabIndex={-1} className="m-0 mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] outline-none">What will you use ClipForge for?</h1>
              <p className="m-0 mt-3 max-w-[34rem] text-[15.5px] leading-relaxed text-lp-text2">Choose everything that fits. This only tailors the demo, and you can change it later.</p>
              <div role="group" aria-label="Your goals" className="mt-8 grid gap-3 min-[640px]:grid-cols-2">
                {GOALS.map((g) => (
                  <Choice key={g.id} label={g.label} on={goals.includes(g.id)} onClick={() => toggle(setGoals, g.id)}>
                    <span className={`grid size-12 flex-none place-items-center rounded-xl transition-colors duration-300 ${goals.includes(g.id) ? "bg-lp-blue text-hm-bg" : "bg-hm-ink/[0.07] text-lp-sky"}`}><Icon name={g.icon} className="size-5" /></span>
                    <span className="min-w-0 pr-8"><span className="block text-[16px] font-semibold tracking-tight">{g.label}</span><span className="mt-1 block text-[13.5px] leading-snug text-lp-muted">{g.text}</span></span>
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Step 3 of {STEPS.length}</p>
              <h1 ref={head} tabIndex={-1} className="m-0 mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] outline-none">Where do you post?</h1>
              <p className="m-0 mt-3 max-w-[34rem] text-[15.5px] leading-relaxed text-lp-text2">We will switch these on as demo connections, so they are ready in the publishing screen. No real account is linked.</p>
              <div role="group" aria-label="Your platforms" className="mt-8 grid gap-3 min-[560px]:grid-cols-2">
                {PLATFORM_LIST.map((p) => (
                  <Choice key={p.id} label={p.name} on={platforms.includes(p.id)} onClick={() => toggle(setPlatforms, p.id)}>
                    <span className="grid size-12 flex-none place-items-center rounded-xl text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-6" /></span>
                    <span className="min-w-0 pr-8"><span className="block text-[16px] font-semibold tracking-tight">{p.name}</span><span className="mt-1 block font-mono text-[11px] text-lp-muted">Best at {p.bestAspect} / captions to {p.captionMax.toLocaleString()}</span></span>
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Step 4 of {STEPS.length}</p>
              <h1 ref={head} tabIndex={-1} className="m-0 mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.04em] outline-none">Add your first video.</h1>
              <p className="m-0 mt-3 max-w-[34rem] text-[15.5px] leading-relaxed text-lp-text2">Pick a long recording, or use the sample. You will run the analysis in the Studio next, and you can skip this and do it later.</p>
              <input ref={input} type="file" accept={ACCEPT} hidden onChange={(e) => { void take(e.target.files?.[0]); e.target.value = ""; }} />
              <div className="mt-8 grid gap-5 min-[900px]:grid-cols-[1.2fr_1fr]">
                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={onDrop}
                  className={`flex min-h-[270px] flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition-[border-color,background-color] duration-300 motion-reduce:transition-none ${drag ? "border-lp-blue2 bg-lp-blue2/10" : "border-hm-ink/20 bg-hm-card"}`}
                >
                  {picked ? (
                    <div className="hm-rise flex flex-col items-center" style={{ animationDuration: "0.4s" }}>
                      <span className="grid size-14 place-items-center rounded-full bg-lp-blue text-hm-bg"><Icon name="check" className="size-7" /></span>
                      <p className="m-0 mt-4 max-w-[18rem] truncate text-[16px] font-semibold">{picked.name}</p>
                      <p className="m-0 mt-1 font-mono text-[12px] text-lp-muted">{picked.kind === "upload" && picked.duration ? `${fmtTime(picked.duration)} / ${fmtSize(picked.size ?? 0)} / stays in this browser` : "Bundled demo footage"}</p>
                      <p className="m-0 mt-3 text-[13.5px] text-lp-text2">Ready. You will analyze it in the Studio.</p>
                      <button type="button" onClick={() => input.current?.click()} className={`mt-4 cursor-pointer rounded-lg text-[13.5px] text-lp-sky underline underline-offset-4 ${ring}`}>Choose a different video</button>
                    </div>
                  ) : (
                    <>
                      <span className={`grid size-14 place-items-center rounded-2xl bg-lp-blue text-hm-bg transition-transform duration-300 ${drag ? "-translate-y-1 scale-110" : ""}`}><Icon name="upload" className="size-7" /></span>
                      <p className="m-0 mt-4 text-[18px] font-semibold tracking-tight">{busy ? "Opening your video..." : drag ? "Release to add it" : "Drop a long video here"}</p>
                      <p className="m-0 mt-1.5 max-w-[20rem] text-[13.5px] leading-snug text-lp-muted">MP4, MOV, WebM, MKV or AVI, up to 4 GB. It opens in your browser and is never uploaded.</p>
                      <div className="mt-5 flex flex-col gap-2.5 min-[420px]:flex-row">
                        <Btn variant="lime" icon="upload" disabled={busy} onClick={() => input.current?.click()}>Choose a video</Btn>
                        <Btn variant="ghost" icon="film" onClick={() => { selectSample(); setPicked({ kind: "sample", name: "Sample video" }); setError(null); }}>Use the sample</Btn>
                      </div>
                    </>
                  )}
                  {error && <p role="alert" className="m-0 mt-4 max-w-[24rem] rounded-xl bg-[#ff5b5b]/15 px-4 py-2.5 text-[13px] text-[#ff9b9b]">{error}</p>}
                </div>
                <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-label="How it works">
                  {[["upload", "Add a video", "A long recording goes in."], ["sparkles", "Analyze it", "A simulated scan finds the moments."], ["scissors", "Edit your clips", "Trim, reframe and fix captions."], ["calendar", "Plan your posts", "Pick platforms and a time."]].map(([ic, t, d], i) => (
                    <li key={t} className="hm-rise flex items-center gap-3.5 rounded-xl bg-hm-card p-3.5 ring-1 ring-lp-line" style={{ animationDuration: "0.5s", animationDelay: `${i * 90}ms` }}>
                      <span className="grid size-10 flex-none place-items-center rounded-lg bg-hm-ink/[0.07] text-lp-sky"><Icon name={ic} className="size-5" /></span>
                      <span className="min-w-0"><span className="block text-[14.5px] font-medium">{i + 1}. {t}</span><span className="block text-[12.5px] text-lp-muted">{d}</span></span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <span className="relative grid size-24 place-items-center">
                {!reduced && <span aria-hidden="true" className="hm-glow absolute inset-0 rounded-full bg-lp-blue2/25" />}
                <span className="relative grid size-20 place-items-center rounded-full bg-lp-blue text-hm-bg shadow-[0_20px_50px_-12px_rgb(214_195_160/0.5)]"><Icon name="check" className="size-10" /></span>
              </span>
              <h1 ref={head} tabIndex={-1} className="m-0 mt-8 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance outline-none">You are all set, <span className="text-lp-sky">{first}.</span></h1>
              <p className="m-0 mt-4 max-w-[30rem] text-[16.5px] leading-relaxed text-lp-text2">{picked ? "Your video is waiting in the Studio. Run the analysis and your clips will appear." : "Head into the Studio to add a video, or start with the sample."}</p>
              <ul className="m-0 mt-7 flex max-w-[34rem] list-none flex-wrap justify-center gap-2 p-0" aria-label="Your setup">
                {goalLabels.map((g) => <li key={g} className="rounded-full bg-hm-ink/10 px-3.5 py-1.5 text-[13px] text-lp-text2">{g}</li>)}
                {platforms.map((p) => <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-hm-ink/10 px-3.5 py-1.5 text-[13px] text-lp-text2"><PlatformIcon id={p} className="size-3.5" />{PLATFORM_LIST.find((x) => x.id === p)?.short}</li>)}
                {picked && <li className="inline-flex items-center gap-1.5 rounded-full bg-lp-blue2/15 px-3.5 py-1.5 text-[13px] text-lp-sky"><Icon name="film" className="size-3.5" />{picked.kind === "sample" ? "Sample video" : "1 video added"}</li>}
              </ul>
              <div className="mt-9"><Btn variant="lime" size="lg" icon="sparkles" onClick={enter} className="min-w-[220px]">Enter the Studio</Btn></div>
              <p className="m-0 mt-4 font-mono text-[11.5px] text-lp-muted">Demo mode: nothing is uploaded, analyzed by AI or posted.</p>
            </div>
          )}
        </div>
      </main>

      {step < last && (
        <footer className="sticky bottom-0 z-10 border-t border-lp-line bg-hm-bg/90 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-[860px] items-center gap-3 px-4 py-4 min-[768px]:px-8">
            {step > 0 ? <Btn variant="ghost" icon="chevL" onClick={() => setStep((s) => s - 1)}>Back</Btn> : <span />}
            <p aria-live="polite" className="m-0 hidden min-w-0 flex-1 truncate text-center text-[12.5px] text-lp-muted min-[560px]:block">{hint}</p>
            <Btn variant="lime" size="lg" disabled={!canNext || busy} onClick={next} className="ml-auto min-w-[150px]">{step === 0 ? "Get started" : step === 3 ? (picked ? "Continue" : "Skip this step") : "Continue"}</Btn>
          </div>
          {hint && <p aria-live="polite" className="m-0 pb-3 text-center text-[12.5px] text-lp-muted min-[560px]:hidden">{hint}</p>}
        </footer>
      )}
    </div>
  );
}
