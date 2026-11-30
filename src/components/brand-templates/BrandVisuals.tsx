"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Block } from "@/components/ai-broll/BrollBlocks";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { PLATFORMS, PlatformIcon, type PlatformId } from "@/components/calendar/Platforms";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BrandClip, LogoBadge, bv } from "./Brand";

/* ---------- Block 1: one brand, every platform ---------- */

type Tile = "vertical" | "square" | "wide";
const TARGET: Record<PlatformId, Tile> = { youtube: "wide", shorts: "vertical", tiktok: "vertical", instagram: "vertical", facebook: "square", linkedin: "square", x: "square" };

function PlatformsVisual() {
  const [sel, setSel] = useState<PlatformId | null>(null);
  const lit = (t: Tile) => (sel && TARGET[sel] === t ? "ring-2 ring-white" : "ring-1 ring-white/10");
  return (
    <div className="absolute inset-0">
      <div aria-hidden="true" className="absolute inset-[3%] rounded-full border border-dashed border-white/15" />
      <div className={`absolute top-[4%] left-[17%] aspect-[9/16] w-[22%] overflow-hidden rounded-xl shadow-[0_12px_36px_rgb(0_0_0/0.5)] transition-shadow ${lit("vertical")}`}>
        <BrandClip n="ap-desk" text="to get started" look="yellow" size={13} perLine={2} where="bottom-[22%]" className="size-full">
          <span className="absolute inset-x-0 bottom-0 flex h-[11%] items-center justify-center bg-[#6a2cff] text-[8px] font-bold tracking-wide text-white">FOLLOW</span>
        </BrandClip>
      </div>
      <div className={`absolute top-[4%] left-[41%] aspect-square w-[40%] overflow-hidden rounded-xl shadow-[0_12px_36px_rgb(0_0_0/0.5)] transition-shadow ${lit("square")}`}>
        <BrandClip n="ap-desk" text="to get started" look="pill" size={7} perLine={3} where="bottom-[16%]" className="size-full">
          <LogoBadge className="absolute bottom-2 left-2 size-5" />
        </BrandClip>
      </div>
      <div className={`absolute top-[53%] left-[17%] aspect-video w-[64%] overflow-hidden rounded-xl shadow-[0_12px_36px_rgb(0_0_0/0.5)] transition-shadow ${lit("wide")}`}>
        <BrandClip n="ap-desk" text="to get started" look="pink" size={6.5} perLine={3} where="bottom-[14%]" className="size-full">
          <span className="absolute top-2 right-2 rounded bg-[#e11d1d] px-2 py-1 text-[8px] leading-none font-bold text-white">SUBSCRIBE</span>
          <LogoBadge className="absolute top-2 left-2 size-5" />
        </BrandClip>
      </div>
      {PLATFORMS.map((p, i) => {
        const a = ((i / PLATFORMS.length) * 360 - 140) * (Math.PI / 180);
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={sel === p.id}
            aria-label={`${p.name}: ${TARGET[p.id]} format`}
            onClick={() => setSel(sel === p.id ? null : p.id)}
            style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 47 * Math.sin(a)}%`, animationDelay: `${-i * 0.8}s` }}
            className={`animate-ca-float absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#1d1d20] shadow-lg ring-1 transition-[box-shadow,transform] duration-200 hover:scale-110 motion-reduce:animate-none ${sel === p.id ? "ring-2 ring-white" : "ring-white/15"}`}
          >
            <PlatformIcon id={p.id} size={22} />
          </button>
        );
      })}
    </div>
  );
}

export function PlatformsBlock() {
  return (
    <Block tall title="On-brand video editing templates for every platform" text="Choose from 9:16, 16:9, 1:1, and various layouts to create templates for video editing that match your platform and audience. From YouTube Shorts to Instagram Reels and TikTok, our video editing template options help every brand stand out. Tap a platform to see its format.">
      <PlatformsVisual />
    </Block>
  );
}

/* ---------- Block 2: custom brand assets, four tabs ---------- */

const FONTS: { id: string; name: string; css: string; weight: number }[] = [
  { id: "sans", name: "Brand Sans", css: "ui-sans-serif, system-ui, 'Segoe UI', Arial, sans-serif", weight: 900 },
  { id: "serif", name: "Brand Serif", css: "Georgia, 'Times New Roman', serif", weight: 700 },
  { id: "mono", name: "Brand Mono", css: "ui-monospace, 'Cascadia Mono', Consolas, monospace", weight: 700 },
  { id: "cond", name: "Brand Condensed", css: "Impact, 'Arial Narrow', 'Arial Black', sans-serif", weight: 400 },
];
const TABS = ["Graphic overlay", "Custom font", "Intro/outro cards", "Brand vocabulary"] as const;
const panelCls = "rounded-xl border border-white/10 bg-[#141416]/95 p-3 text-left shadow-[0_16px_50px_rgb(0_0_0/0.55)] backdrop-blur-md";
const btn = "flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg bg-white/[0.07] px-3 text-left text-xs leading-4 text-white/85 transition-colors hover:bg-white/[0.14]";

function AssetsVisual({ tab }: { tab: number }) {
  const reduced = useReducedMotion();
  const fileRef = useRef<HTMLInputElement>(null);
  const fontRef = useRef<HTMLInputElement>(null);
  const [fonts, setFonts] = useState(FONTS);
  const [font, setFont] = useState("sans");
  const [logo, setLogo] = useState<{ name: string; url: string } | null>(null);
  const [showLogo, setShowLogo] = useState(true);
  const [text, setText] = useState("");
  const [bg, setBg] = useState(false);
  const [card, setCard] = useState<"intro" | "outro" | null>(null);
  const [words, setWords] = useState<string[]>(["ClipForge", "ReframeAnything"]);
  const [word, setWord] = useState("");
  const [note, setNote] = useState("");
  const id = useId();

  useEffect(() => {
    if (!card) return;
    const t = window.setTimeout(() => setCard(null), reduced ? 1500 : 2600);
    return () => window.clearTimeout(t);
  }, [card, reduced]);

  const f = fonts.find((x) => x.id === font) ?? FONTS[0];
  const last = words[words.length - 1];
  const addFile = (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) return setNote("Choose a PNG, JPG or WebP image.");
    if (logo) URL.revokeObjectURL(logo.url);
    setLogo({ name: file.name, url: URL.createObjectURL(file) });
    setShowLogo(true);
    setNote("");
  };
  const addFont = async (file?: File) => {
    if (!file) return;
    if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) return setNote("Choose a .ttf, .otf, .woff or .woff2 font.");
    try {
      const name = `bt-${Date.now()}`;
      const face = new FontFace(name, await file.arrayBuffer());
      await face.load();
      document.fonts.add(face);
      setFonts((l) => [...l, { id: name, name: file.name.replace(/\.[^.]+$/, ""), css: `'${name}', sans-serif`, weight: 700 }]);
      setFont(name);
      setNote("");
    } catch {
      setNote("That file could not be read as a font.");
    }
  };

  return (
    <div className="absolute inset-0">
      {/* the phone */}
      <div className={`absolute top-0 left-[8%] h-full w-[44%] overflow-hidden rounded-2xl p-2 shadow-[0_20px_60px_rgb(0_0_0/0.55)] transition-colors duration-300 ${bg ? "bg-[linear-gradient(160deg,#ff9a3d,#ff4f9a)]" : "bg-[#2b6dff]"}`}>
        <div className="relative size-full overflow-hidden rounded-xl bg-black" style={{ containerType: "inline-size" }}>
          <ClipVideo {...bv("ap-talk")} className="size-full" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {showLogo &&
            (logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- object URL of the visitor's own file
              <img src={logo.url} alt="Your logo" className="absolute top-2 left-2 size-[22cqw] max-h-16 max-w-16 rounded-md bg-white object-contain p-1" />
            ) : (
              <span className="absolute top-2 left-2 grid size-[22cqw] max-h-14 max-w-14 place-items-center border-2 border-white bg-white/90 text-center text-[9px] leading-[1.1] font-extrabold text-black uppercase">Your logo</span>
            ))}
          {text && <span className="absolute top-2 right-2 max-w-[55%] truncate rounded bg-black/60 px-2 py-1 text-[10px] leading-none font-bold text-white">{text}</span>}
          <div className="absolute inset-x-0 bottom-[16%] px-2 text-center" aria-live="polite">
            <p className="m-0 text-[8.6cqw] leading-[1.1] font-black tracking-tight text-white uppercase [text-shadow:0_2px_6px_rgb(0_0_0/0.8)]" style={{ fontFamily: f.css, fontWeight: f.weight }}>
              Custom <span className="text-[#ffe14a]">brand</span>
              <br />
              text style
            </p>
            {tab === 3 && last && (
              <p className="m-0 mt-1.5 text-[6.4cqw] leading-[1.15] font-bold text-white uppercase" style={{ fontFamily: f.css }}>
                Say hello to <span className="text-[#6ee77a]">{last}</span>
              </p>
            )}
          </div>
          <span className="absolute inset-x-0 bottom-0 flex h-[11%] items-center justify-center gap-1.5 bg-[#d61f1f] text-[7px] font-bold text-white">
            <span aria-hidden="true">▶</span> SUBSCRIBE
          </span>
          {card && (
            <div key={card} className={`animate-fade-in absolute inset-0 grid place-items-center text-center motion-reduce:animate-none ${card === "intro" ? "bg-[#0d0d12]" : "bg-[#6a2cff]"}`}>
              <div className="flex flex-col items-center gap-2 px-3">
                <LogoBadge className="size-11" />
                <p className="m-0 text-[9cqw] leading-tight font-black tracking-tight text-white uppercase" style={{ fontFamily: f.css }}>
                  {card === "intro" ? "Your brand" : "Follow for more"}
                </p>
                <p className="m-0 text-[5.5cqw] text-white/70">{card === "intro" ? "Intro card" : "Outro card"} (demo)</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* the panel for the active tab */}
      <div className={`${panelCls} absolute top-[14%] right-0 w-[47%] max-[420px]:w-[52%]`}>
        {tab === 0 && (
          <div className="flex flex-col gap-1.5">
            <p className="m-0 mb-1 text-xs leading-4 font-semibold text-white">Graphic overlay</p>
            <button type="button" onClick={() => fileRef.current?.click()} className={btn}>
              <span aria-hidden="true">⇪</span> Choose file
            </button>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} aria-label="Choose a logo image" onChange={(e) => addFile(e.target.files?.[0])} />
            <label className="flex h-9 items-center gap-2 rounded-lg bg-white/[0.07] px-3 text-xs text-white/85">
              <span aria-hidden="true">T</span>
              <input value={text} onChange={(e) => setText(e.target.value.slice(0, 24))} placeholder="Text overlay" aria-label="Text overlay" className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-white/50" />
            </label>
            <button type="button" aria-pressed={showLogo} onClick={() => setShowLogo((v) => !v)} className={`${btn} ${showLogo ? "ring-1 ring-white/40" : ""}`}>
              <span aria-hidden="true">▣</span>
              <span className="min-w-0 flex-1 truncate">{logo ? logo.name : "Logo.png"}</span>
            </button>
            <button type="button" aria-pressed={bg} onClick={() => setBg((v) => !v)} className={`${btn} ${bg ? "ring-1 ring-white/40" : ""}`}>
              <span aria-hidden="true">▣</span> background.png
            </button>
          </div>
        )}
        {tab === 1 && (
          <div className="flex flex-col gap-1.5">
            <p className="m-0 mb-1 text-xs leading-4 font-semibold text-white">Custom font</p>
            {fonts.map((x) => (
              <button key={x.id} type="button" aria-pressed={font === x.id} onClick={() => setFont(x.id)} className={`${btn} ${font === x.id ? "bg-white text-black hover:bg-white" : ""}`} style={{ fontFamily: x.css, fontWeight: x.weight }}>
                {x.name}
              </button>
            ))}
            <button type="button" onClick={() => fontRef.current?.click()} className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/30 text-xs text-white/70 transition-colors hover:border-white/60 hover:text-white">
              Upload font
            </button>
            <input ref={fontRef} type="file" accept=".ttf,.otf,.woff,.woff2" className="sr-only" tabIndex={-1} aria-label="Upload a font file" onChange={(e) => void addFont(e.target.files?.[0])} />
          </div>
        )}
        {tab === 2 && (
          <div className="flex flex-col gap-1.5">
            <p className="m-0 mb-1 text-xs leading-4 font-semibold text-white">Intro/outro cards</p>
            <button type="button" onClick={() => setCard("intro")} className={btn}>
              <span aria-hidden="true">▶</span> Preview intro card
            </button>
            <button type="button" onClick={() => setCard("outro")} className={btn}>
              <span aria-hidden="true">▶</span> Preview outro card
            </button>
            <p className="m-0 mt-1 text-[11px] leading-4 text-white/45">Cards use your logo and font and play before and after each clip.</p>
          </div>
        )}
        {tab === 3 && (
          <div className="flex flex-col gap-1.5">
            <p className="m-0 mb-1 text-xs leading-4 font-semibold text-white">Brand vocabulary</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const w = word.trim();
                if (!w) return;
                setWords((l) => (l.includes(w) ? l : [...l, w].slice(-8)));
                setWord("");
              }}
              className="flex gap-1.5"
            >
              <label htmlFor={`${id}-w`} className="sr-only">
                Add a brand word
              </label>
              <input id={`${id}-w`} value={word} onChange={(e) => setWord(e.target.value.slice(0, 24))} placeholder="Add a word" className="h-9 min-w-0 flex-1 rounded-lg bg-white/[0.07] px-3 text-xs text-white outline-none placeholder:text-white/50 focus:ring-1 focus:ring-white/40" />
              <button type="submit" className="h-9 flex-none cursor-pointer rounded-lg bg-white px-3 text-xs font-semibold text-black hover:bg-white/85">
                Add
              </button>
            </form>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {words.map((w) => (
                <li key={w}>
                  <button type="button" onClick={() => setWords((l) => l.filter((x) => x !== w))} aria-label={`Remove ${w}`} className="cursor-pointer rounded-full bg-white/10 px-2.5 py-1 text-[11px] leading-4 text-white transition-colors hover:bg-white/20">
                    {w} ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p role="status" className={`m-0 mt-2 text-[11px] leading-4 text-[#f59e0b] ${note ? "" : "hidden"}`}>
          {note}
        </p>
      </div>
    </div>
  );
}

export function AssetsBlock() {
  const [i, setI] = useState(0);
  const id = useId();
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setI(n);
    document.getElementById(`${id}-tab-${n}`)?.focus();
  };
  return (
    <section className="py-[30px]">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-10 rounded-[20px] bg-[#111113] px-6 py-12 min-[992px]:min-h-[606px] min-[992px]:flex-row min-[992px]:justify-between min-[992px]:gap-0 min-[992px]:px-0 min-[992px]:py-[60px]">
            <div className="flex w-full flex-col items-center min-[992px]:w-[689px] min-[992px]:flex-none">
              <div className="flex w-full max-w-[506px] flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <p className="m-0 flex items-center gap-2 text-base leading-6 font-medium text-[#c8f560]">
                    <span aria-hidden="true">✎</span> Customization
                  </p>
                  <h2 className="m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">Stand out with custom brand assets</h2>
                </div>
                <div role="tablist" aria-label="Brand assets" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col">
                  {TABS.map((t, k) => (
                    <button key={t} id={`${id}-tab-${k}`} role="tab" type="button" aria-selected={i === k} aria-controls={`${id}-panel`} tabIndex={i === k ? 0 : -1} onClick={() => setI(k)} className={`cursor-pointer border-b py-3 text-left text-lg leading-[21.6px] transition-colors duration-200 ${i === k ? "border-white/40 text-white" : "border-white/10 text-white/45 hover:text-white/75"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} className="relative h-[486px] w-full max-w-[553px] min-[992px]:mr-[44px] max-[420px]:h-[460px]">
              <AssetsVisual tab={i} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Block 3: make every clip on brand in one click ---------- */

type Style = { caption: "yellow" | "pink" | "orange"; logo: string; frame: string; label: string };
const STYLES: Style[] = [
  { caption: "yellow", logo: "top-3 left-3", frame: "#8aa83c", label: "9:16" },
  { caption: "pink", logo: "right-3 bottom-[16%]", frame: "#ff4fa3", label: "16:9" },
];
const APPLY_STEPS = ["Brand colors", "Font", "Logo", "Captions", "Intro and outro", "Template saved", "Applied to your clips"];

function OneClickVisual() {
  const [presets, setPresets] = useState<{ name: string; ratio: string; style: Style }[]>([
    { name: "Preset template 1", ratio: "9:16", style: STYLES[0] },
    { name: "Preset template 2", ratio: "16:9", style: STYLES[1] },
  ]);
  const [sel, setSel] = useState(0);
  const [step, setStep] = useState(-1);
  const cur = presets[sel] ?? presets[0];

  useEffect(() => {
    if (step < 0 || step >= APPLY_STEPS.length) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 650);
    return () => window.clearTimeout(t);
  }, [step]);

  const running = step >= 0 && step < APPLY_STEPS.length;
  const done = step >= APPLY_STEPS.length;
  return (
    <div className="absolute inset-0">
      <div className="absolute top-0 left-[8%] h-full w-[43%] overflow-hidden rounded-2xl p-2 shadow-[0_20px_60px_rgb(0_0_0/0.55)] transition-colors duration-500" style={{ background: cur.style.frame }}>
        <BrandClip n="wall-vlog" text="up to your brand and follow" look={cur.style.caption} size={10} perLine={3} where="bottom-[20%]" className="size-full rounded-xl">
          <LogoBadge className={`absolute size-9 transition-all duration-500 ${cur.style.logo}`} />
          <div className="absolute inset-x-0 bottom-0 flex h-[11%] items-center justify-center gap-2 bg-black/70 text-[9px] font-bold tracking-wide text-white uppercase backdrop-blur-sm">
            <PlatformIcon id="youtube" size={14} />
            Subscribe and follow
            <PlatformIcon id="instagram" size={14} />
          </div>
        </BrandClip>
      </div>
      <div className={`${panelCls} absolute top-[10%] right-0 w-[50%] max-[420px]:w-[54%]`}>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Brand templates</p>
        <div className="flex h-9 items-center justify-between rounded-lg bg-white/[0.07] px-3 text-xs text-white/85">
          <span>* Modified template</span>
          <span aria-hidden="true" className="text-white/45">
            ⌄
          </span>
        </div>
        <button type="button" onClick={() => { setPresets((l) => [...l, { name: `Preset template ${l.length + 1}`, ratio: "9:16", style: cur.style }].slice(0, 6)); setSel(presets.length); }} className="mt-2 flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-xs text-white/85 transition-colors hover:bg-white/10">
          <span aria-hidden="true">+</span> Save as new template
        </button>
        <ul className="m-0 mt-1 flex list-none flex-col gap-1 p-0" aria-label="Templates">
          {presets.map((p, k) => (
            <li key={p.name}>
              <button type="button" aria-pressed={sel === k} onClick={() => setSel(k)} className={`flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-xs transition-colors ${sel === k ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10"}`}>
                <span className="text-[10px] text-white/45">{p.ratio}</span>
                <span className="min-w-0 flex-1 truncate">{p.name}</span>
                {k === 0 && <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] leading-none text-white/80">Default</span>}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" disabled={running} onClick={() => setStep(0)} className="mt-2 h-9 w-full cursor-pointer rounded-lg bg-[#fafafa] text-xs font-semibold text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70">
          {running ? "Applying…" : done ? "Apply again" : "Apply to my clips"}
        </button>
        <div className="mt-2" role="status" aria-live="polite">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-[#3dd68c] transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${step < 0 ? 0 : Math.min(1, (step + (done ? 0 : 1)) / APPLY_STEPS.length) * 100}%` }} />
          </div>
          <p className="m-0 mt-1.5 min-h-[28px] text-[10px] leading-[14px] text-white/45">{step < 0 ? "Demo: restyles this sample clip. Nothing is exported." : done ? "Applied to 3 sample clips (demo)." : `${APPLY_STEPS[step]}…`}</p>
        </div>
      </div>
    </div>
  );
}

export function OneClickBlock() {
  return (
    <Block title="Make every clip on brand in 1 click" text="Set up your default video editing template for your brand, and it is designed to apply to all projects automatically. No manual adjustments, no rework. Pick a preset or save your own and the clip restyles.">
      <OneClickVisual />
    </Block>
  );
}
