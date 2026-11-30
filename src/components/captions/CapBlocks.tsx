"use client";

import { useRef, useState } from "react";
import { Block, panel } from "@/components/ai-broll/BrollBlocks";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CaptionedClip, CaptionText, Cv, lineAt, useCaptionClock, type CapLook, type CustomLook } from "./Cap";

const icon = "size-4 flex-none";

/* ---------- 1. Speed: a clip with a live caption beside a transcript that follows it ---------- */

/* A word starting with * is a key word, shown in colour in the transcript. */
const SPEED = [
  "Most viewers decide in about *three *seconds whether to stay",
  "so your first line has to *stand *out",
  "Add your *brand *words with the right spelling",
  "and every caption stays *consistent",
];
const SPEED_WORDS = SPEED.map((s) => s.split(" ").map((w) => ({ t: w.replace("*", ""), key: w.startsWith("*") })));
const SPEED_FLAT = SPEED_WORDS.flat();

function SpeedVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const g = useCaptionClock(ref, SPEED_FLAT.length, inView && !reduced);
  const { line, active } = lineAt(SPEED_FLAT.map((w) => w.t), g, 3);
  let at = 0;
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute top-[4%] left-0 h-[90%] w-[58%] overflow-hidden rounded-xl" style={{ containerType: "inline-size" }}>
        <Cv n="wall-podcast" className="size-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute inset-x-[6%] bottom-[10%] flex justify-center">
          <CaptionText key={Math.floor(g / 3)} words={line} active={active} look="yellow" size={9.5} />
        </div>
      </div>
      <div className="absolute top-[8%] right-0 h-[80%] w-[52%] overflow-hidden rounded-xl border border-white/10 bg-[#0f0f11]/95 p-3 shadow-[0_16px_50px_rgb(0_0_0/0.55)] max-[420px]:w-[56%]">
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {SPEED_WORDS.map((sentence, si) => (
            <li key={si}>
              {si % 2 === 0 && <p className="m-0 mb-1.5 text-[10px] leading-3 text-white/35">+ Add a section</p>}
              <p className="m-0 text-[12px] leading-[1.7] text-white/85 min-[420px]:text-[13px]">
                {sentence.map((w, wi) => {
                  const idx = at++;
                  return (
                    <span key={wi} className={`rounded px-[2px] transition-colors duration-150 ${idx === g ? "bg-white/25 text-white" : w.key ? (si % 2 ? "text-[#ffe14a]" : "text-[#6ee77a]") : ""}`}>
                      {w.t}{" "}
                    </span>
                  );
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 2. Virality: caption templates, one per clip, switchable ---------- */

const LOOKS: { id: CapLook; name: string }[] = [
  { id: "pill", name: "Pill" },
  { id: "box", name: "Box" },
  { id: "pink", name: "Neon" },
  { id: "yellow", name: "Bold" },
  { id: "orange", name: "Fire" },
];

function Template({ n, text, start, size, className }: { n: string; text: string; start: number; size: number; className: string }) {
  const [i, setI] = useState(start);
  const look = LOOKS[i];
  return (
    <button type="button" onClick={() => setI((v) => (v + 1) % LOOKS.length)} aria-label={`Caption template: ${look.name}. Click for the next template.`} className={`group absolute cursor-pointer overflow-hidden rounded-xl text-left shadow-[0_12px_36px_rgb(0_0_0/0.5)] ring-1 ring-white/10 transition-shadow duration-200 hover:ring-white/40 ${className}`}>
      <CaptionedClip n={n} text={text} look={look.id} size={size} perLine={3} className="size-full" where="bottom-[10%]" />
      <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] leading-4 font-semibold text-white backdrop-blur-sm">{look.name}</span>
    </button>
  );
}

const PLATFORMS: { g: string; label: string; pos: string; delay: string }[] = [
  { g: "X", label: "X", pos: "left-[3%] top-[16%]", delay: "0s" },
  { g: "in", label: "LinkedIn", pos: "left-[40%] -top-[1%]", delay: "-1.4s" },
  { g: "▶", label: "Shorts", pos: "right-[0%] top-[28%]", delay: "-2.4s" },
  { g: "▷", label: "YouTube", pos: "left-[0%] top-[64%]", delay: "-3.1s" },
  { g: "f", label: "Facebook", pos: "right-[4%] top-[68%]", delay: "-0.8s" },
  { g: "♪", label: "TikTok", pos: "left-[44%] bottom-[-1%]", delay: "-3.8s" },
];

function ViralVisual() {
  return (
    <div className="absolute inset-0">
      <div aria-hidden="true" className="absolute inset-[4%] rounded-full border border-dashed border-white/15" />
      <Template n="ap-talk" text="To get started pick a style" start={0} size={8.5} className="top-[6%] left-[18%] aspect-square w-[31%]" />
      <Template n="wall-teacher" text="To get started pick a style" start={1} size={8.5} className="top-[6%] left-[51%] aspect-square w-[31%]" />
      <Template n="ap-desk" text="Young and profitable and ready to learn" start={2} size={6} className="top-[42%] left-[18%] aspect-[16/10] w-[64%]" />
      {PLATFORMS.map((p) => (
        <span key={p.label} role="img" aria-label={p.label} style={{ animationDelay: p.delay }} className={`animate-ca-float absolute grid size-11 place-items-center rounded-full bg-[#1d1d20] text-base font-bold text-white shadow-lg ring-1 ring-white/15 motion-reduce:animate-none ${p.pos}`}>
          {p.g}
        </span>
      ))}
    </div>
  );
}

/* ---------- 3. Customization: real controls drive the caption ---------- */

const FAMILIES: { id: string; name: string; css: string }[] = [
  { id: "sans", name: "Sans (system)", css: "ui-sans-serif, system-ui, 'Segoe UI', Arial, sans-serif" },
  { id: "serif", name: "Serif", css: "Georgia, 'Times New Roman', serif" },
  { id: "mono", name: "Mono", css: "ui-monospace, 'Cascadia Mono', Consolas, monospace" },
  { id: "impact", name: "Condensed", css: "Impact, 'Arial Narrow', 'Arial Black', sans-serif" },
];
const WEIGHTS = [
  { v: 400, name: "Regular" },
  { v: 700, name: "Bold" },
  { v: 900, name: "Black" },
];
const HEX = /^#?[0-9a-f]{6}$/i;
const field = "h-8 w-full min-w-0 rounded-md border border-white/10 bg-white/[0.04] px-2 text-xs leading-4 text-white outline-none focus:border-white/40";

function CustomVisual() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [families, setFamilies] = useState(FAMILIES);
  const [fam, setFam] = useState("impact");
  const [weight, setWeight] = useState(900);
  const [hex, setHex] = useState("05FB27");
  const [px, setPx] = useState(45);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [upper, setUpper] = useState(true);
  const [note, setNote] = useState("");

  const color = HEX.test(hex) ? `#${hex.replace("#", "")}` : "#05fb27";
  const custom: CustomLook = { family: families.find((f) => f.id === fam)?.css ?? FAMILIES[0].css, weight, color, italic, underline, upper };

  const onFont = async (file: File | undefined) => {
    if (!file) return;
    if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) return setNote("Please choose a .ttf, .otf, .woff or .woff2 font.");
    try {
      const name = `cf-${Date.now()}`;
      const face = new FontFace(name, await file.arrayBuffer());
      await face.load();
      document.fonts.add(face);
      setFamilies((f) => [...f, { id: name, name: file.name.replace(/\.[^.]+$/, ""), css: `'${name}', sans-serif` }]);
      setFam(name);
      setNote(`Loaded ${file.name}. It stays in this browser tab only.`);
    } catch {
      setNote("That file could not be read as a font.");
    }
  };

  return (
    <div className="absolute inset-0">
      <div className="absolute top-0 right-[2%] flex h-full w-[44%] flex-col overflow-hidden rounded-xl" style={{ containerType: "inline-size" }}>
        <Cv n="wall-lecturer" className="min-h-0 flex-1" />
        <Cv n="ed-interview" className="min-h-0 flex-1" />
        <div className="pointer-events-none absolute inset-x-[4%] top-1/2 flex -translate-y-1/2 justify-center">
          <CaptionText words={["fonts and", "colors"]} active={-1} look="custom" custom={custom} size={(px / 45) * 11} />
        </div>
      </div>
      <button type="button" onClick={() => fileRef.current?.click()} className="absolute top-[8%] right-0 flex h-[16%] w-[36%] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/30 bg-[#0f0f11]/90 text-[10px] leading-3 text-white/60 backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:text-white">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 11V3m0 0L5 6m3-3 3 3M3 13h10" />
        </svg>
        Upload Custom Fonts
      </button>
      <input ref={fileRef} type="file" accept=".ttf,.otf,.woff,.woff2" className="sr-only" tabIndex={-1} aria-label="Upload a custom font" onChange={(e) => void onFont(e.target.files?.[0])} />
      <div className={`${panel} top-[30%] left-0 flex w-[58%] flex-col gap-2 p-3 max-[420px]:w-[62%]`}>
        <label className="flex flex-col gap-1 text-[10px] leading-3 text-white/50">
          Font
          <select value={fam} onChange={(e) => setFam(e.target.value)} className={`${field} cursor-pointer [&>option]:text-black`}>
            {families.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        <label className="sr-only" htmlFor="cap-weight">
          Weight
        </label>
        <select id="cap-weight" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className={`${field} cursor-pointer [&>option]:text-black`}>
          {WEIGHTS.map((w) => (
            <option key={w.v} value={w.v}>
              {w.name}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <label className="relative size-8 flex-none cursor-pointer overflow-hidden rounded-md ring-1 ring-white/20" style={{ background: color }}>
            <span className="sr-only">Pick a colour</span>
            <input type="color" value={color} onChange={(e) => setHex(e.target.value.slice(1).toUpperCase())} className="absolute inset-0 size-full cursor-pointer opacity-0" />
          </label>
          <label className="sr-only" htmlFor="cap-hex">
            Hex colour
          </label>
          <input id="cap-hex" value={hex} onChange={(e) => setHex(e.target.value.replace("#", "").slice(0, 6))} aria-invalid={!HEX.test(hex)} className={`${field} ${HEX.test(hex) ? "" : "border-[#ff8a8a]"}`} />
        </div>
        <div className="flex items-center gap-1.5">
          <label className="sr-only" htmlFor="cap-size">
            Size in pixels
          </label>
          <input id="cap-size" type="number" min={20} max={80} value={px} onChange={(e) => setPx(Math.min(80, Math.max(20, Number(e.target.value) || 20)))} className={`${field} w-14 flex-none`} />
          <span className="text-[10px] text-white/40">px</span>
          <button type="button" aria-pressed={italic} aria-label="Italic" onClick={() => setItalic((v) => !v)} className={`ml-auto grid h-8 w-8 cursor-pointer place-items-center rounded-md text-xs italic transition-colors ${italic ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
            I
          </button>
          <button type="button" aria-pressed={underline} aria-label="Underline" onClick={() => setUnderline((v) => !v)} className={`grid h-8 w-8 cursor-pointer place-items-center rounded-md text-xs underline transition-colors ${underline ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
            U
          </button>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] leading-3 text-white/50">Font case</span>
          <div className="flex gap-1.5">
            {[true, false].map((u) => (
              <button key={String(u)} type="button" aria-pressed={upper === u} onClick={() => setUpper(u)} className={`h-7 cursor-pointer rounded-md px-2.5 text-[11px] leading-4 font-medium transition-colors ${upper === u ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {u ? "Uppercase" : "As typed"}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="m-0 min-h-[12px] text-[10px] leading-3 text-white/45">
          {note}
        </p>
      </div>
    </div>
  );
}

/* ---------- 4. Ease of use: a transcript you edit like a document ---------- */

type W = { t: string; hl?: boolean; rm?: boolean; emoji?: string; broll?: boolean };

const TEXT = [
  "It is normal to feel doubt, but it can be overcome by focusing on the goal.",
  "But that small step might make progress, and one clear caption can move the whole video forward.",
  "So we keep editing the words, not the timeline.",
];

function fresh() {
  const words: W[] = [];
  const starts: number[] = [];
  TEXT.forEach((s) => {
    starts.push(words.length);
    s.split(" ").forEach((t) => words.push({ t }));
  });
  return { words, starts };
}

function EditVisual() {
  const [{ words, starts }, setDoc] = useState(fresh);
  const [sel, setSel] = useState<{ a: number; b: number } | null>(null);
  const [anchor, setAnchor] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const pick = (i: number, shift: boolean) => {
    setEditing(false);
    if (shift && sel) setSel({ a: Math.min(anchor, i), b: Math.max(anchor, i) });
    else {
      setAnchor(i);
      setSel({ a: i, b: i });
    }
  };
  const mutate = (fn: (w: W, i: number) => W) => {
    if (!sel) return;
    setDoc((d) => ({ ...d, words: d.words.map((w, i) => (i >= sel.a && i <= sel.b ? fn(w, i) : w)) }));
  };
  const range = sel ? words.slice(sel.a, sel.b + 1) : [];
  const all = (f: (w: W) => boolean | undefined) => range.length > 0 && range.every((w) => f(w));

  const saveEdit = () => {
    if (!sel) return;
    const next = draft.split(/\s+/).filter(Boolean).map((t) => ({ t }));
    const delta = next.length - (sel.b - sel.a + 1);
    setDoc((d) => ({ words: [...d.words.slice(0, sel.a), ...next, ...d.words.slice(sel.b + 1)], starts: d.starts.map((s) => (s > sel.b ? s + delta : s)) }));
    setSel(next.length ? { a: sel.a, b: sel.a + next.length - 1 } : null);
    setEditing(false);
  };
  const removeAll = () => {
    if (!sel) return;
    const n = sel.b - sel.a + 1;
    setDoc((d) => {
      const w = [...d.words.slice(0, sel.a), ...d.words.slice(sel.b + 1)];
      if (w.length === 0) return fresh();
      const s = [...new Set(d.starts.map((x) => (x > sel.b ? x - n : x > sel.a ? sel.a : x)))].filter((x) => x < w.length);
      return { words: w, starts: s.length ? s : [0] };
    });
    setSel(null);
  };

  const items: { label: string; glyph: string; danger?: boolean; on?: boolean; run: () => void }[] = [
    { label: "Edit words", glyph: "✎", run: () => { setDraft(range.map((w) => w.t).join(" ")); setEditing(true); } },
    { label: "Split & Trim", glyph: "⇥", run: () => sel && sel.a > 0 && setDoc((d) => ({ ...d, starts: [...new Set([...d.starts, sel.a])].sort((x, y) => x - y) })) },
    { label: "Add emoji", glyph: "☺", on: !!range[range.length - 1]?.emoji, run: () => sel && setDoc((d) => ({ ...d, words: d.words.map((w, i) => (i === sel.b ? { ...w, emoji: w.emoji ? undefined : "🔥" } : w)) })) },
    { label: "Highlight", glyph: "●", on: all((w) => w.hl), run: () => { const off = all((w) => w.hl); mutate((w) => ({ ...w, hl: !off })); } },
    { label: "Add AI B-Roll", glyph: "▤", on: all((w) => w.broll), run: () => { const off = all((w) => w.broll); mutate((w) => ({ ...w, broll: !off })); } },
    { label: "Remove caption", glyph: "✕", danger: true, on: all((w) => w.rm), run: () => { const off = all((w) => w.rm); mutate((w) => ({ ...w, rm: !off })); } },
    { label: "Remove caption & video", glyph: "⌫", danger: true, run: removeAll },
  ];

  const sections = starts.map((s, i) => ({ from: s, to: (starts[i + 1] ?? words.length) - 1 }));

  return (
    <div className="absolute inset-0">
      <div className="absolute top-[4%] left-0 flex h-[88%] w-[72%] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f11]/95 p-3 shadow-[0_16px_50px_rgb(0_0_0/0.55)] max-[420px]:w-[78%]">
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:thin]">
          {sections.map((s) => (
            <div key={s.from}>
              <p className="m-0 mb-1 text-[10px] leading-3 text-white/35">+ Add a section</p>
              <p className="m-0 text-[12px] leading-[1.75] text-white/85 min-[420px]:text-[13px]">
                {words.slice(s.from, s.to + 1).map((w, k) => {
                  const i = s.from + k;
                  const on = !!sel && i >= sel.a && i <= sel.b;
                  return (
                    <span key={i}>
                      <button
                        type="button"
                        aria-pressed={on}
                        title={w.broll ? "AI B-Roll added (demo)" : undefined}
                        onClick={(e) => pick(i, e.shiftKey)}
                        className={`cursor-pointer rounded px-[2px] text-left transition-colors duration-150 ${on ? "bg-[#2b6dff] text-white" : w.hl ? "bg-[#6ee77a]/25 text-[#6ee77a]" : "hover:bg-white/10"} ${w.rm ? "line-through opacity-40" : ""} ${w.broll ? "underline decoration-dotted underline-offset-4" : ""}`}
                      >
                        {w.t}
                        {w.emoji}
                      </button>{" "}
                    </span>
                  );
                })}
              </p>
            </div>
          ))}
        </div>
        <p className="m-0 mt-2 text-[10px] leading-3 text-white/35">
          Click a word, shift-click to extend. Demo: edits stay on this page.{" "}
          <button type="button" onClick={() => { setDoc(fresh()); setSel(null); setEditing(false); }} className="cursor-pointer underline underline-offset-2 hover:text-white">
            Reset
          </button>
        </p>
      </div>
      <div className={`${panel} top-[10%] right-0 w-[46%] p-1.5 max-[420px]:w-[52%]`}>
        {sel ? (
          editing ? (
            <div className="flex flex-col gap-2 p-1.5">
              <label className="text-[10px] leading-3 text-white/50" htmlFor="cap-edit">
                Edit words
              </label>
              <textarea id="cap-edit" autoFocus rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); saveEdit(); } if (e.key === "Escape") setEditing(false); }} className="w-full resize-none rounded-md border border-white/20 bg-white/[0.05] p-1.5 text-xs leading-4 text-white outline-none focus:border-white/50" />
              <div className="flex gap-1.5">
                <button type="button" onClick={saveEdit} className="h-7 cursor-pointer rounded-md bg-white px-2.5 text-[11px] font-medium text-black hover:bg-white/85">
                  Save
                </button>
                <button type="button" onClick={() => setEditing(false)} className="h-7 cursor-pointer rounded-md bg-white/10 px-2.5 text-[11px] text-white hover:bg-white/20">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <ul role="menu" aria-label="Caption actions" className="m-0 flex list-none flex-col p-0">
              {items.map((it) => (
                <li key={it.label} role="none">
                  <button type="button" role="menuitem" onClick={it.run} className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11px] leading-4 transition-colors duration-150 hover:bg-white/10 min-[420px]:text-xs ${it.danger ? "text-[#ff7a7a]" : "text-white/90"} ${it.on ? "bg-white/[0.08]" : ""}`}>
                    <span aria-hidden="true" className={icon + " grid place-items-center text-[12px]"}>
                      {it.glyph}
                    </span>
                    <span className="min-w-0 flex-1">{it.label}</span>
                    {it.on && <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-[#3dd68c]" />}
                  </button>
                </li>
              ))}
            </ul>
          )
        ) : (
          <p className="m-0 p-2 text-[11px] leading-4 text-white/50">Select words in the transcript to edit, highlight or remove them.</p>
        )}
      </div>
    </div>
  );
}

/** The four feature blocks, in the reference's order (the input band sits between the second and the third). */
export function SpeedBlock() {
  return (
  <Block title="The fastest & most accurate AI auto captioning" text="Get dynamic and accurate captions added to your videos in minutes with an auto caption app. Add your brand vocabulary with correct spellings to keep every piece of content consistent.">
    <SpeedVisual />
  </Block>
  );
}
export function ViralBlock() {
  return (
  <Block title="Animated caption templates optimized for all platforms" text="Stand out with custom fonts and colors. Captions adapt to every aspect ratio and layout for optimal viewing on any platform. Click a clip to try the next template.">
    <ViralVisual />
  </Block>
  );
}
export function CustomBlock() {
  return (
  <Block title="Stand out with custom fonts and colors" text="Personalize your videos and add video captions with your own font styles and colors. Change the controls and the caption on the video follows.">
    <CustomVisual />
  </Block>
  );
}
export function EditBlock() {
  return (
  <Block title="Intuitive text-based editing" text="Edit your animated video captions the same way as you edit a document. No technical skills required.">
    <EditVisual />
  </Block>
  );
}
