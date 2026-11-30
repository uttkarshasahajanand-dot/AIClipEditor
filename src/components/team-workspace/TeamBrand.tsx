"use client";

import { useEffect, useState } from "react";
import { BrandClip, LogoBadge } from "@/components/brand-templates/Brand";
import { PlatformIcon } from "@/components/calendar/Platforms";
import type { CapLook } from "@/components/captions/Cap";

const COLORS = ["#2b6dff", "#ff4f9a", "#35c9b6", "#ff9a3d"];
const FONTS = [
  { id: "sans", name: "Sans", css: "ui-sans-serif, system-ui, Arial, sans-serif" },
  { id: "serif", name: "Serif", css: "Georgia, 'Times New Roman', serif" },
  { id: "cond", name: "Condensed", css: "Impact, 'Arial Narrow', sans-serif" },
];
const LOOKS: { id: CapLook; name: string }[] = [
  { id: "yellow", name: "Yellow" },
  { id: "pink", name: "Pink" },
  { id: "orange", name: "Orange" },
];
const VIDEOS: { n: string; text: string; name: string }[] = [
  { n: "podcast", text: "your own brand", name: "Podcast ep. 42" },
  { n: "studio-vlog", text: "on brand every time", name: "Studio tour" },
  { n: "wall-vlog", text: "the same template", name: "Launch vlog" },
];

const pill = "cursor-pointer rounded-md px-2.5 py-1 text-[11px] leading-4 transition-colors";

/** One shared brand template restyles three different team videos at once. Overlays are React; nothing is rendered or exported. */
export function BrandApplyVisual() {
  const [color, setColor] = useState(COLORS[0]);
  const [font, setFont] = useState(FONTS[0]);
  const [look, setLook] = useState<CapLook>("yellow");
  const [overlay, setOverlay] = useState(true);
  const [cards, setCards] = useState(false);
  const [run, setRun] = useState(-1);

  useEffect(() => {
    if (run < 0 || run > VIDEOS.length) return;
    const t = window.setTimeout(() => setRun((r) => r + 1), 700);
    return () => window.clearTimeout(t);
  }, [run]);

  const applying = run >= 0 && run <= VIDEOS.length;
  return (
    <div className="mx-auto w-full max-w-[526px]">
      <div className="mx-auto grid max-w-[372px] grid-cols-3 gap-2.5">
        {VIDEOS.map((v, i) => (
          <figure key={v.n} className="m-0">
            <div className="aspect-[9/16] overflow-hidden rounded-2xl p-[5px] shadow-[0_14px_40px_rgb(0_0_0/0.5)] transition-colors duration-500" style={{ background: color }}>
              <div className="relative size-full overflow-hidden rounded-[11px]" style={{ fontFamily: font.css }}>
                <BrandClip n={v.n} text={v.text} look={look} size={9} perLine={2} where="bottom-[24%]" className="size-full">
                  <LogoBadge className="absolute top-2 left-2 size-6 transition-all duration-500" />
                  {overlay && (
                    <span className="absolute inset-x-0 bottom-0 flex h-[10%] items-center justify-center gap-1 overflow-hidden whitespace-nowrap bg-black/70 text-[7px] font-bold tracking-wide text-white uppercase">
                      <PlatformIcon id="youtube" size={9} />Subscribe and follow<PlatformIcon id="instagram" size={9} />
                    </span>
                  )}
                  {cards && <span className="animate-fade-in absolute top-0 inset-x-0 bg-[#0d0d12]/90 py-1 text-center text-[7px] font-bold tracking-widest text-white uppercase motion-reduce:animate-none">Intro card</span>}
                  {applying && run <= i && (
                    <span className="absolute inset-0 grid place-items-center bg-black/50"><span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none" /></span>
                  )}
                  {run > i && (
                    <span className="animate-pop-in absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-[#3dd68c] text-[11px] font-bold text-black motion-reduce:animate-none" aria-hidden="true">✓</span>
                  )}
                </BrandClip>
              </div>
            </div>
            <figcaption className="mt-1.5 truncate text-center text-[11px] leading-4 text-white/50">{v.name}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-[#141416] p-3 text-left shadow-[0_16px_50px_rgb(0_0_0/0.45)]">
        <div className="mb-2 flex items-center justify-between">
          <p className="m-0 text-xs leading-4 font-semibold text-white">Team brand template</p>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] leading-none text-white/70">Shared with 3 members</span>
        </div>
        <dl className="m-0 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-[11px] text-white/50">
          <dt>Colors</dt>
          <dd className="m-0 flex gap-1.5">
            {COLORS.map((c) => (
              <button key={c} type="button" aria-label={`Brand color ${c}`} aria-pressed={color === c} onClick={() => setColor(c)} className={`size-5 cursor-pointer rounded-full ring-offset-2 ring-offset-[#141416] transition-shadow ${color === c ? "ring-2 ring-white" : ""}`} style={{ background: c }} />
            ))}
          </dd>
          <dt>Font</dt>
          <dd className="m-0 flex flex-wrap gap-1.5">
            {FONTS.map((f) => <button key={f.id} type="button" aria-pressed={font.id === f.id} onClick={() => setFont(f)} className={`${pill} ${font.id === f.id ? "bg-white text-black" : "bg-white/[0.07] text-white/80 hover:bg-white/15"}`} style={{ fontFamily: f.css }}>{f.name}</button>)}
          </dd>
          <dt>Captions</dt>
          <dd className="m-0 flex flex-wrap gap-1.5">
            {LOOKS.map((l) => <button key={l.id} type="button" aria-pressed={look === l.id} onClick={() => setLook(l.id)} className={`${pill} ${look === l.id ? "bg-white text-black" : "bg-white/[0.07] text-white/80 hover:bg-white/15"}`}>{l.name}</button>)}
          </dd>
          <dt>Extras</dt>
          <dd className="m-0 flex flex-wrap gap-1.5">
            <button type="button" aria-pressed={overlay} onClick={() => setOverlay((v) => !v)} className={`${pill} ${overlay ? "bg-white text-black" : "bg-white/[0.07] text-white/80 hover:bg-white/15"}`}>Graphic overlay</button>
            <button type="button" aria-pressed={cards} onClick={() => setCards((v) => !v)} className={`${pill} ${cards ? "bg-white text-black" : "bg-white/[0.07] text-white/80 hover:bg-white/15"}`}>Intro/outro cards</button>
          </dd>
        </dl>
        <div className="mt-3 flex items-center gap-3">
          <button type="button" disabled={applying} onClick={() => setRun(0)} className="h-9 flex-none cursor-pointer rounded-lg bg-white px-4 text-xs font-semibold text-black hover:bg-white/85 disabled:cursor-wait disabled:opacity-70">{applying ? "Applying…" : "Apply to all videos"}</button>
          <p role="status" className="m-0 text-[11px] leading-4 text-white/40">{run > VIDEOS.length ? "Applied to 3 videos (demo)." : "Demo: restyles these sample clips only."}</p>
        </div>
      </div>
    </div>
  );
}
