"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Dv, LANGUAGES } from "./Dv";

/** Ticks while `run` is true (reduced motion never ticks). */
function useTick(ms: number, run: boolean) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduced) return;
    const t = window.setInterval(() => setN((v) => v + 1), ms);
    return () => window.clearInterval(t);
  }, [ms, run, reduced]);
  return n;
}

const glass = "bg-[rgb(40_40_44/0.62)] backdrop-blur-xl ring-1 ring-white/15 shadow-[0_16px_40px_rgb(0_0_0/0.4)]";

/**
 * One feature block, measured on the reference at 1440px: a 1200x480 card
 * (radius 20) with a 450px text column 100px from the left edge (lime eyebrow,
 * 36px/600 title with -1.1px tracking, a grey paragraph) and a 500px visual
 * column on the right. Cards are 100px apart. Below 900px the visual stacks
 * under the text.
 */
function Feature({ id, eyebrow, title, text, link, children }: { id: string; eyebrow: string; title: string; text: string; link?: { href: string; label: string }; children: ReactNode }) {
  return (
    <Reveal>
      <article aria-labelledby={id} className="flex flex-col gap-8 rounded-[20px] bg-[#191919] px-5 py-8 ring-1 ring-white/[0.05] min-[900px]:h-[480px] min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-8 min-[900px]:px-[clamp(32px,7vw,100px)] min-[900px]:py-0">
        <div className="flex min-w-0 flex-col gap-4 min-[900px]:max-w-[450px] min-[900px]:flex-1">
          <p className="m-0 text-sm leading-5 font-semibold tracking-[0.04em] text-[#c8f560] uppercase">{eyebrow}</p>
          <h3 id={id} className="m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#fafafa] min-[768px]:text-4xl min-[768px]:leading-[39.6px]">
            {title}
          </h3>
          <p className="m-0 text-base leading-6 text-white/55">{text}</p>
          {link && (
            <a href={link.href} className="mt-1 w-fit text-base leading-6 font-semibold text-white underline-offset-4 hover:underline">
              {link.label}
            </a>
          )}
        </div>
        <div className="relative h-[360px] w-full min-w-0 flex-none min-[900px]:h-[420px] min-[900px]:w-[min(500px,46%)]">{children}</div>
      </article>
    </Reveal>
  );
}

/* ---------- 1. Voice cloning: language picker ---------- */

const PICK = ["Norwegian", "French", "German", "Greek", "Italian", "Japanese"];

function VoiceVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [picked, setPicked] = useState<number | null>(null);
  const tick = useTick(1700, inView && picked === null);
  const sel = picked ?? (tick + 1) % PICK.length;
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute top-0 left-[4%] h-[88%] w-[52%] overflow-hidden rounded-[20px] shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
        <Dv n="ap-portrait" className="size-full" />
        <span className="absolute inset-x-3 bottom-3 truncate rounded-full bg-black/55 px-3 py-1.5 text-center text-xs leading-4 font-medium text-white backdrop-blur-md">Your voice, in {PICK[sel]}</span>
      </div>
      <div className={`absolute top-[10%] right-0 w-[64%] rounded-2xl p-2 ${glass}`}>
        <div className="flex items-center gap-2 px-2.5 py-2 text-xs leading-4 text-white/80">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <circle cx="8" cy="8" r="6.2" />
            <path d="M1.800 8h12.400M8 1.800c2 2 2 10.400 0 12.400M8 1.800c-2 2-2 10.400 0 12.400" />
          </svg>
          <span className="min-w-0 flex-1 truncate">Select a language (25)</span>
        </div>
        <ul role="listbox" aria-label="Pick a language to preview" className="m-0 flex list-none flex-col gap-1 p-0">
          {PICK.map((l, i) => (
            <li key={l} role="option" aria-selected={i === sel}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                className={`w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm leading-5 font-medium transition-colors duration-300 ${i === sel ? "bg-white text-black" : "text-white/45 hover:text-white/80"}`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 2. Multi-speaker ---------- */

function SpeakerPill({ label, on, onPick, className }: { label: string; on: boolean; onPick: () => void; className: string }) {
  return (
    <button type="button" onClick={onPick} aria-pressed={on} className={`absolute flex cursor-pointer flex-col gap-2 rounded-2xl px-4 py-3 text-left transition-[background-color,transform] duration-300 ${on ? "scale-100 bg-[rgb(70_70_76/0.78)]" : "scale-[0.96] bg-[rgb(40_40_44/0.6)]"} backdrop-blur-xl ring-1 ring-white/15 ${className}`}>
      <span className={`text-sm leading-5 font-medium transition-colors duration-300 ${on ? "text-white" : "text-white/55"}`}>{label}</span>
      <span aria-hidden="true" className="flex h-5 items-center gap-[3px]">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className={`h-full w-[3px] rounded-full ${on ? "animate-wave bg-white" : "scale-y-[0.3] bg-white/40"}`} style={on ? { animationDelay: `${(i % 6) * 110}ms` } : undefined} />
        ))}
      </span>
    </button>
  );
}

function SpeakerVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [picked, setPicked] = useState<number | null>(null);
  const tick = useTick(2600, inView && picked === null);
  const active = picked ?? tick % 2;
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute inset-y-0 left-1/2 flex w-[52%] -translate-x-1/2 flex-col overflow-hidden rounded-[20px] shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
        <Dv n="ap-talk" className="min-h-0 flex-1" />
        <Dv n="ap-desk" className="min-h-0 flex-1" />
      </div>
      <SpeakerPill label="Speaker 1" on={active === 0} onPick={() => setPicked(0)} className="top-[16%] left-0 w-[46%]" />
      <SpeakerPill label="Speaker 2" on={active === 1} onPick={() => setPicked(1)} className="right-0 bottom-[14%] w-[46%]" />
    </div>
  );
}

/* ---------- 3. Transcript editing ---------- */

const START = ["Oui, vous aviez déjà dix mille clients", "avant le lancement de la nouvelle offre,", "et tout a changé en quelques semaines."];

const toolBtn = "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm leading-5 font-medium transition-colors duration-200";

function TranscriptVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [lines, setLines] = useState(START);
  const [touched, setTouched] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [sel, setSel] = useState(0);
  const tick = useTick(2400, inView && !touched && !editing);
  const active = touched ? Math.min(sel, lines.length - 1) : tick % lines.length;

  const begin = () => {
    setTouched(true);
    setSel(active);
    setDraft(lines[active]);
    setEditing(true);
  };
  const save = () => {
    const t = draft.trim();
    if (t) setLines((ls) => ls.map((l, i) => (i === active ? t : l)));
    setEditing(false);
  };
  const add = () => {
    setTouched(true);
    setLines((ls) => [...ls.slice(0, active + 1), "Nouvelle ligne", ...ls.slice(active + 1)]);
    setSel(active + 1);
    setDraft("Nouvelle ligne");
    setEditing(true);
  };
  const remove = () => {
    if (lines.length < 2) return;
    setTouched(true);
    setLines((ls) => ls.filter((_, i) => i !== active));
    setSel(Math.max(active - 1, 0));
    setEditing(false);
  };

  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute top-0 left-[4%] h-[88%] w-[50%] overflow-hidden rounded-[20px] shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
        <Dv n="laughing" className="size-full" />
        <span className="absolute inset-x-2 bottom-4 text-center text-[13px] leading-tight font-black text-white uppercase [text-shadow:0_2px_6px_rgb(0_0_0/0.85)]">{lines[active]}</span>
      </div>
      <div className={`absolute top-[8%] right-0 w-[64%] rounded-2xl p-3 ${glass}`}>
        <p className="m-0 mb-2 px-1 text-[11px] leading-4 font-medium tracking-wide text-white/45 uppercase">Translated transcript (sample)</p>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {lines.map((l, i) => (
            <li key={`${i}-${l}`}>
              {editing && i === active ? (
                <input
                  autoFocus
                  value={draft}
                  aria-label="Edit this line"
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") save();
                    if (e.key === "Escape") setEditing(false);
                  }}
                  className="w-full rounded-lg bg-white px-2 py-1.5 text-sm leading-5 font-medium text-black outline-none"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTouched(true);
                    setSel(i);
                  }}
                  aria-current={i === active}
                  className={`w-full cursor-pointer rounded-lg px-2 py-1.5 text-left text-sm leading-5 transition-colors duration-300 ${i === active ? "bg-white/[0.16] text-white" : "text-white/45 hover:text-white/75"}`}
                >
                  {l}
                </button>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {editing ? (
            <>
              <button type="button" onClick={save} className={`${toolBtn} bg-white text-black hover:bg-white/85`}>
                Save
              </button>
              <button type="button" onClick={() => setEditing(false)} className={`${toolBtn} bg-white/10 text-white hover:bg-white/20`}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={begin} className={`${toolBtn} bg-white text-black hover:bg-white/85`}>
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.500 2.500 13.500 5.500 5.500 13.500 2 14l.5-3.500Z" />
                </svg>
                Edit
              </button>
              <button type="button" onClick={add} className={`${toolBtn} bg-white/10 text-white hover:bg-white/20`}>
                + Add
              </button>
              <button type="button" onClick={remove} disabled={lines.length < 2} aria-label="Delete this line" className={`${toolBtn} bg-white/10 px-2.5 text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40`}>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.5 8h6l.5-8" />
                </svg>
              </button>
            </>
          )}
        </div>
        <p className="m-0 mt-2 px-1 text-[11px] leading-4 text-white/40">Demo: edits stay on this page.</p>
      </div>
    </div>
  );
}

/* ---------- 4. Bulk dubbing ---------- */

const CLIPS = [
  { n: "ed-interview", label: "Clip 1" },
  { n: "vlog", label: "Clip 2" },
  { n: "studio-vlog", label: "Clip 3" },
  { n: "laughing", label: "Clip 4" },
];
const DEMO_COST = 3;
type Phase = "idle" | "running" | "done";

function BulkVisual() {
  const [chosen, setChosen] = useState<number[]>([0, 1]);
  const [lang, setLang] = useState("Spanish");
  const [phase, setPhase] = useState<Phase>("idle");
  const [done, setDone] = useState<number[]>([]);
  const queue = chosen.filter((i) => !done.includes(i));
  const current = phase === "running" ? queue[0] : undefined;

  useEffect(() => {
    if (phase !== "running") return;
    const t = window.setTimeout(() => {
      if (current === undefined) setPhase("done");
      else setDone((d) => [...d, current]);
    }, current === undefined ? 300 : 1100);
    return () => window.clearTimeout(t);
  }, [phase, current]);

  const toggle = (i: number) => {
    if (phase === "running") return;
    setPhase("idle");
    setDone([]);
    setChosen((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i].sort()));
  };

  return (
    <div className={`absolute inset-0 flex flex-col gap-3 rounded-[20px] p-3 min-[900px]:inset-y-auto min-[900px]:top-1/2 min-[900px]:-translate-y-1/2 min-[900px]:p-4 ${glass}`}>
      <div className="flex items-center justify-between gap-2">
        <label className="flex min-w-0 items-center gap-2 text-sm leading-5 text-white/70">
          <span className="flex-none">Dub into</span>
          <select
            value={lang}
            disabled={phase === "running"}
            onChange={(e) => {
              setLang(e.target.value);
              setPhase("idle");
              setDone([]);
            }}
            className="h-9 min-w-0 cursor-pointer rounded-lg bg-white/10 px-2 text-sm text-white outline-none disabled:opacity-60 [&>option]:text-black"
          >
            {LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        <span className="flex-none text-xs leading-4 text-white/50">{chosen.length} selected</span>
      </div>
      <ul className="m-0 grid min-h-0 flex-1 list-none grid-cols-2 gap-2.5 p-0">
        {CLIPS.map((c, i) => {
          const on = chosen.includes(i);
          const finished = done.includes(i);
          const working = current === i;
          return (
            <li key={c.n} className="min-h-0">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                aria-label={`${c.label}${on ? ", selected" : ""}`}
                className={`relative block size-full min-h-[64px] cursor-pointer overflow-hidden rounded-xl transition-[box-shadow,opacity] duration-200 ${on ? "opacity-100 ring-2 ring-white" : "opacity-60 ring-1 ring-white/15 hover:opacity-90"}`}
              >
                <span className="absolute inset-0">
                  <Dv n={c.n} className="size-full" />
                </span>
                <span className={`absolute top-1.5 left-1.5 grid size-5 place-items-center rounded-md ${on ? "bg-white text-black" : "bg-black/50 text-transparent ring-1 ring-white/40"}`} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3.500 8.500 3 3 6-7" />
                  </svg>
                </span>
                <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[11px] leading-none font-semibold text-white">{c.label}</span>
                {finished && <span className="absolute right-1.5 bottom-1.5 rounded bg-[#3dd68c] px-1.5 py-0.5 text-[11px] leading-none font-semibold text-black">Dubbed · {lang}</span>}
                {working && (
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                    <span className="animate-fill block h-full bg-white" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          disabled={chosen.length === 0 || phase === "running"}
          onClick={() => {
            if (phase === "done") {
              setPhase("idle");
              setDone([]);
              return;
            }
            setDone([]);
            setPhase("running");
          }}
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#fafafa] px-6 text-sm leading-5 font-semibold text-black transition-[transform,background-color,opacity] duration-200 hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {phase === "running" ? `Dubbing ${done.length + 1} of ${chosen.length}…` : phase === "done" ? "Done. Dub again" : `Bulk dub ${chosen.length || ""} ${chosen.length === 1 ? "clip" : "clips"}`}
        </button>
        <p className="m-0 text-center text-[11px] leading-4 text-white/45">
          {phase === "done" ? `${chosen.length} sample clips marked dubbed. ` : `Sample cost: ${chosen.length * DEMO_COST} demo credits (${DEMO_COST} per clip). `}
          Demo only: nothing is dubbed or charged.
        </p>
      </div>
    </div>
  );
}

/** The four feature blocks, 100px apart. */
export function Features() {
  return (
    <section aria-label="Features" className="py-10 min-[768px]:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-6 min-[768px]:gap-[100px]">
        <Feature id="f-voice" eyebrow="Voice cloning" title="Your voice, in 25 languages" text="ClipForge is designed to clone the voice from your source video while it dubs. There would be no training step, no consent recording and no voice library to pick through: your dub sounds like you because it is you." link={{ href: "#languages", label: "See all 25 languages" }}>
          <VoiceVisual />
        </Feature>
        <Feature id="f-speakers" eyebrow="Multi-speaker detection" title="Built for videos with more than one person in them" text="Multi-speaker detection is meant to be on for every plan. ClipForge finds each speaker in your footage and dubs them all, so interviews and podcasts do not collapse into one flat voiceover.">
          <SpeakerVisual />
        </Feature>
        <Feature id="f-transcript" eyebrow="Transcript editing" title="Fix a translation without redoing the dub" text="The translated transcript sits in the editor, editable line by line. Change a line and your subtitles update instantly. Apply a fix to a name or a term everywhere at once. Your dubbed audio stays exactly as it was.">
          <TranscriptVisual />
        </Feature>
        <Feature id="f-bulk" eyebrow="Bulk dubbing" title="Dub every clip from one video at once" text="Select the clips you want, pick a language, and ClipForge dubs the whole batch. You see the credit cost before it runs, each clip processes on its own, and anything that fails refunds automatically.">
          <BulkVisual />
        </Feature>
      </div>
    </section>
  );
}
