"use client";

/* eslint-disable @next/next/no-img-element -- library stills are plain files in /public */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Clip } from "./Clip";

/** A feature panel as on the reference: a 20px-radius 1377x606 block, a 506px text column and a 553x486 visual. */
export function Block({ title, text, children, tall = false }: { title: string; text: string; children: ReactNode; tall?: boolean }) {
  return (
    <section className="py-[30px]">
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-10 rounded-[20px] bg-[#111113] px-6 py-12 min-[992px]:min-h-[606px] min-[992px]:flex-row min-[992px]:justify-between min-[992px]:gap-0 min-[992px]:px-0 min-[992px]:py-[60px]">
            <div className="flex w-full flex-col items-center min-[992px]:w-[689px] min-[992px]:flex-none">
              <div className="flex w-full max-w-[506px] flex-col gap-[15px]">
                <h2 className="m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">{title}</h2>
                <p className="m-0 text-base leading-[1.6] text-white/50 min-[768px]:text-lg">{text}</p>
              </div>
            </div>
            <div className={`relative w-full max-w-[553px] min-[992px]:mr-[44px] ${tall ? "h-[600px] max-[420px]:h-[540px]" : "h-[486px] max-[420px]:h-[430px]"}`}>{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export const panel = "absolute rounded-xl border border-white/10 bg-[#1a1a1c]/95 p-3 text-left shadow-[0_16px_50px_rgb(0_0_0/0.55)] backdrop-blur-md";

/** Visual 1: a portrait cut with a B-Roll card whose "Auto generate" row can be clicked. */
function AutoVisual() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state !== "busy") return;
    const t = window.setTimeout(() => setState("done"), 1400);
    return () => window.clearTimeout(t);
  }, [state]);
  return (
    <>
      <Clip n="block-ai" className="absolute top-0 left-0 h-full w-[56%] rounded-xl max-[420px]:w-[52%]" />
      <div className={`${panel} top-[40%] right-0 w-[58%] max-[420px]:w-[64%]`}>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">B-Roll</p>
        <button
          type="button"
          onClick={() => setState(state === "idle" ? "busy" : "idle")}
          aria-pressed={state === "done"}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg bg-white/[0.06] p-2 text-left transition-colors duration-200 hover:bg-white/10"
        >
          <img src="/ai-broll/posters/block-ai.jpg" alt="" className="size-8 flex-none rounded object-cover" />
          <span className="min-w-0 flex-1 truncate text-xs leading-4 font-medium text-white">
            {state === "idle" ? "Auto generate AI B-Roll" : state === "busy" ? "Generating…" : "B-Roll added · demo"}
          </span>
          <span className={`size-1.5 flex-none rounded-full ${state === "done" ? "bg-[#3dd68c]" : state === "busy" ? "animate-pulse bg-white" : "bg-white/30"}`} />
        </button>
      </div>
    </>
  );
}

/** Visual 2: upload your own B-Roll. The file list is real state; nothing leaves the browser. */
function UploadVisual() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState(["Box.mp4", "Funny.png", "coolB-Roll.mp4"]);
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <>
      <Clip n="block-upload" className="absolute top-0 left-0 h-full w-[56%] rounded-xl max-[420px]:w-[52%]" />
      <div className={`${panel} top-[33%] right-0 w-[58%] max-[420px]:w-[64%]`}>
        <p className="m-0 mb-2 text-xs leading-4 font-semibold text-white">Upload custom B-Roll</p>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mb-1.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-white/[0.08] px-2 py-2 text-xs leading-4 font-medium text-white/80 transition-colors duration-200 hover:bg-white/15"
        >
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 11V3m0 0L5 6m3-3 3 3M3 13h10" />
          </svg>
          Upload file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="video/*,image/*"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose a B-Roll file"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFiles((l) => [f.name, ...l.filter((n) => n !== f.name)].slice(0, 4));
              setPicked(f.name);
            }
          }}
        />
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {files.map((f) => (
            <li key={f}>
              <button
                type="button"
                onClick={() => setPicked(picked === f ? null : f)}
                aria-pressed={picked === f}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left text-xs leading-4 transition-colors duration-200 ${picked === f ? "bg-white/15 text-white ring-1 ring-white/30" : "bg-white/[0.06] text-white/80 hover:bg-white/10"}`}
              >
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true" className="flex-none">
                  <rect x="2" y="3" width="12" height="10" rx="2" />
                  <path d="m7 6 3 2-3 2Z" />
                </svg>
                <span className="min-w-0 flex-1 truncate">{f}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[11px] leading-4 text-white/40">Demo: file names only, nothing is uploaded.</p>
      </div>
    </>
  );
}

const library: { n: string; label: string }[] = [
  { n: "lib-1", label: "pink flowers" },
  { n: "lib-2", label: "creek at dawn" },
  { n: "lib-3", label: "city skyline" },
  { n: "lib-4", label: "sunflower field" },
  { n: "lib-5", label: "meadow flowers" },
  { n: "lib-6", label: "elephants" },
];

/** One library tile: a still image that plays its clip while hovered or focused. */
function Tile({ n, label }: { n: string; label: string }) {
  const [hot, setHot] = useState(false);
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (hot) {
      if (!el.getAttribute("src")) el.src = `/ai-broll/videos/${n}.mp4`;
      void el.play().catch(() => {});
    } else el.pause();
  }, [hot, n]);
  return (
    <button
      type="button"
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      aria-label={`Stock clip: ${label}`}
      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-[#222]"
    >
      <img src={`/ai-broll/images/${n}.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <video ref={v} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${hot ? "opacity-100" : "opacity-0"}`} />
    </button>
  );
}

/** Visual 3: a searchable stock library. The search box really filters the six tiles. */
function LibraryVisual() {
  const [q, setQ] = useState("");
  const shown = library.filter((l) => l.label.includes(q.trim().toLowerCase()));
  return (
    <div className="absolute top-0 right-0 left-0 mx-auto h-full w-[min(100%,356px)] rounded-xl border border-white/10 bg-[#141416] p-4 min-[992px]:right-auto min-[992px]:left-[18%]">
      <p className="m-0 mb-3 text-xs leading-4 font-semibold text-white">Stock library</p>
      <label className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 focus-within:border-white/30">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="flex-none text-white/50">
          <circle cx="7" cy="7" r="4.500" />
          <path d="m10.500 10.500 3 3" />
        </svg>
        <span className="sr-only">Search the stock library</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="min-w-0 flex-1 bg-transparent text-xs leading-4 text-white outline-none placeholder:text-white/40" />
      </label>
      {shown.length === 0 ? (
        <p className="m-0 py-10 text-center text-xs leading-4 text-white/50">No clips match “{q}”.</p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
          {shown.map((l) => (
            <li key={l.n}>
              <Tile n={l.n} label={l.label} />
            </li>
          ))}
        </ul>
      )}
      <p className="m-0 mt-3 text-[11px] leading-4 text-white/40">Demo: six sample clips. Hover one to preview.</p>
    </div>
  );
}

/** The three feature panels, in the reference's order. */
export function Blocks() {
  return (
    <>
      <Block title="Create stunning videos with AI B-Roll in 1 click" text="ClipForge AI analyzes your content and adds relevant B-Roll to increase watch time. No editing skills required.">
        <AutoVisual />
      </Block>
      <Block title="Upload custom B-Roll for extra personal touch" text="Got something more personalised for your audience? Upload it in just one click.">
        <UploadVisual />
      </Block>
      <Block title="Stock footage at your fingertips" text="ClipForge can add stock footage to your videos once a footage provider is connected, and you will be able to search for what you need. This preview shows a small sample library.">
        <LibraryVisual />
      </Block>
    </>
  );
}
