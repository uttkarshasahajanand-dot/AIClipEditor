"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { PLATFORMS, PlatformIcon } from "@/components/calendar/Platforms";
import { Backdrop, ClientPanel, DevSection, PreviewButton, clipOf, posterOf } from "@/components/devpages/Common";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

const clip = (n: string, cls = "") => <ClipVideo {...clipOf("mcp", n)} className={`size-full ${cls}`} />;

export function McpHero() {
  return (
    <header className="relative overflow-hidden pt-12 pb-10 min-[768px]:pt-[64px] min-[768px]:pb-[80px]">
      <Backdrop folder="mcp" className="max-[767px]:hidden" />
      <div className="relative mx-auto flex w-full max-w-[1008px] flex-col items-center gap-6 px-6 text-center">
        <p className="animate-fade-up m-0 text-[11px] leading-4 font-medium tracking-[0.12em] text-white/80 uppercase motion-reduce:animate-none">Model Context Protocol</p>
        <h1 className="animate-fade-up m-0 max-w-[686px] text-[clamp(32px,9vw,64px)] leading-[1.08] font-semibold tracking-[-0.05em] text-white motion-reduce:animate-none min-[768px]:leading-[69.2px]" style={{ animationDelay: "80ms" }}>Video MCP for any agent</h1>
        <p className="animate-fade-up m-0 max-w-[560px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-7" style={{ animationDelay: "140ms" }}>
          The ClipForge MCP server lets any AI agent — Claude, Cursor, ChatGPT, and more — clip, caption, reframe, edit, and repurpose video.
        </p>
        <p className="animate-fade-up m-0 rounded-full bg-[#1c1c1e] px-3 py-1.5 text-xs leading-4 text-white/70 motion-reduce:animate-none" style={{ animationDelay: "170ms" }}>Preview: the ClipForge MCP server is planned and does not exist yet</p>
        <div className="animate-fade-up mt-4 w-full motion-reduce:animate-none" style={{ animationDelay: "220ms" }}><ClientPanel initial="vscode" /></div>
      </div>
    </header>
  );
}

const card = "flex flex-col gap-5 overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#141416] p-5";
const art = "relative h-[260px] w-full overflow-hidden rounded-xl bg-[linear-gradient(#1b1b1d,#101012)]";

function PromptBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-3 rounded-xl border border-white/10 bg-[#222225]/95 p-3 text-sm leading-5 text-white/90 shadow-lg backdrop-blur-md ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true" className="grid size-7 flex-none place-items-center rounded-full bg-white/15 text-white">↑</span>
    </div>
  );
}

function Bento({ title, text, children, className = "" }: { title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <li className={`${card} ${className}`}>
      {children}
      <div className="flex flex-col gap-1.5">
        <h3 className="m-0 text-base leading-6 font-semibold text-white">{title}</h3>
        <p className="m-0 text-sm leading-5 text-white/50">{text}</p>
      </div>
    </li>
  );
}

export function McpBento() {
  return (
    <DevSection id="mcp-bento" title="Clip and edit from any agent" className="min-[768px]:pb-[100px]">
      <ul className="m-0 grid w-full list-none grid-cols-1 gap-5 p-0 min-[768px]:grid-cols-6">
        <Bento className="min-[768px]:col-span-3" title="The video MCP server" text="Turns long videos into short, ready-to-post clips right inside your AI assistant.">
          <div className={`${art} h-[320px]`}>
            <div className="absolute top-3 left-3 h-[58%] w-[48%] overflow-hidden rounded-lg opacity-60">{clip("ap-portrait")}</div>
            <div className="absolute top-8 left-[18%] h-[56%] w-[68%] overflow-hidden rounded-lg shadow-xl ring-1 ring-white/10">{clip("podcast")}</div>
            <PromptBox className="absolute right-3 bottom-3 left-[34%]">Use <b className="rounded bg-white/10 px-1.5 py-0.5 font-medium">ClipForge</b> to turn this video into 10 viral clips</PromptBox>
          </div>
        </Bento>
        <Bento className="min-[768px]:col-span-3" title="For developers and agent users" text="Your agent calls ClipForge like any other tool. No custom integration, no extra app.">
          <div className={`${art} h-[320px]`}>
            <div className="absolute top-4 left-1/2 h-[52%] w-[62%] -translate-x-1/2 overflow-hidden rounded-lg shadow-xl ring-1 ring-white/10">{clip("ed-pod")}</div>
            <PromptBox className="absolute right-4 bottom-4 left-4">Find the best moment in this podcast and translate it to Spanish.</PromptBox>
          </div>
        </Bento>
        <Bento className="min-[768px]:col-span-2" title="Quick setup" text="Planned: connect once and sign in. Nothing to download or configure.">
          <div className={`${art} grid place-items-center`}><span className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm text-white"><span aria-hidden="true">✓</span> Sign in</span></div>
        </Bento>
        <Bento className="min-[768px]:col-span-2" title="Free to start" text="Planned: try it for free and pay only for what you make. No pricing is final.">
          <div className={`${art} grid place-items-center`}><PreviewButton className="h-10 cursor-pointer rounded-lg bg-white/15 px-5 text-sm font-medium text-white hover:bg-white/25" notice="Preview only: there is no free tier or sign-up yet.">Start for free</PreviewButton></div>
        </Bento>
        <Bento className="min-[768px]:col-span-2" title="Works in Claude, Cursor, ChatGPT, VS Code" text="The same setup is planned for every AI tool you already use, with no extra steps.">
          <div className={`${art} grid grid-cols-2 place-items-center gap-3 p-6`}>
            {["C", "G", "▲", "‹›"].map((m) => <span key={m} aria-hidden="true" className="grid size-[68px] place-items-center rounded-2xl border border-white/10 bg-[#26262a] text-xl font-bold text-white shadow-lg">{m}</span>)}
          </div>
        </Bento>
      </ul>
    </DevSection>
  );
}

const TOOLS: { id: string; title: string; text: string; pic: ReactNode }[] = [
  { id: "clip", title: "Clip viral moments", text: "Score a long video and cut the highest-engagement moments", pic: (
    <div className="relative size-full">
      <div className="absolute top-[8%] left-1/2 h-[52%] w-[46%] -translate-x-1/2 overflow-hidden rounded-xl ring-1 ring-white/15">{clip("ap-portrait")}</div>
      {[["podcast", "left-[8%]"], ["ed-pod", "right-[8%]"]].map(([n, p]) => <div key={n} className={`absolute bottom-[8%] h-[34%] w-[34%] overflow-hidden rounded-lg ring-1 ring-white/15 ${p}`}>{clip(n)}</div>)}
      <span className="absolute top-[64%] left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-2 py-1 text-[10px] text-white">Top moment</span>
    </div>) },
  { id: "caption", title: "Caption", text: "Burn in animated, styled subtitles", pic: (
    <div className="relative grid size-full place-items-center">
      <div className="relative h-[86%] aspect-[9/16] overflow-hidden rounded-xl ring-1 ring-white/15">{clip("ap-portrait")}<span className="absolute inset-x-2 bottom-[16%] text-center text-sm font-extrabold text-[#ffe14a] uppercase [text-shadow:0_2px_6px_#000]">turn long videos<br />into shorts</span></div>
    </div>) },
  { id: "reframe", title: "Reframe", text: "Convert to 9:16 / 1:1 / 16:9 with subject tracking", pic: (
    <div className="relative flex size-full items-center justify-center gap-4 p-4">
      <div className="relative h-[60%] aspect-video overflow-hidden rounded-lg ring-1 ring-white/15">{clip("wall-pod2")}<span className="absolute top-0 bottom-0 left-[34%] w-[26%] border-2 border-[#9be84a]" /></div>
      <span aria-hidden="true" className="text-2xl text-white/60">→</span>
      <div className="relative h-[78%] aspect-[9/16] overflow-hidden rounded-lg ring-1 ring-white/15">{clip("ap-desk")}</div>
    </div>) },
  { id: "edit", title: "Edit", text: "Trim to the millisecond, fix caption text, cut filler words", pic: (
    <div className="relative flex size-full flex-col gap-3 p-5">
      <div className="min-h-0 flex-1 overflow-hidden rounded-lg ring-1 ring-white/15">{clip("studio-vlog")}</div>
      <p className="m-0 rounded-lg bg-[#eeeaea] p-2.5 text-[13px] leading-5 text-[#2b2523]">So <s className="bg-[#f4b4b4] text-[#c0262d]">um, like</s> the idea is <span className="rounded bg-black/10 px-1 text-[10px]">0.4s</span> simple.</p>
    </div>) },
  { id: "repurpose", title: "Repurpose", text: "Re-edit a clip for TikTok / Reels / Shorts / LinkedIn", pic: (
    <div className="relative grid size-full place-items-center">
      <div className="h-[60%] aspect-[9/16] overflow-hidden rounded-xl ring-1 ring-white/15">{clip("ap-portrait")}</div>
      {[[PLATFORMS[3], "left-[10%] top-[16%]"], [PLATFORMS[1], "right-[10%] top-[16%]"], [PLATFORMS[2], "left-[10%] bottom-[16%]"], [PLATFORMS[5], "right-[10%] bottom-[16%]"]].map(([p, pos]) => (
        <span key={(p as (typeof PLATFORMS)[number]).id} aria-hidden="true" className={`absolute grid size-10 place-items-center rounded-full bg-[#26262a] ring-1 ring-white/15 ${pos as string}`}><PlatformIcon id={(p as (typeof PLATFORMS)[number]).id} size={20} /></span>
      ))}
    </div>) },
  { id: "schedule", title: "Schedule", text: "Queue finished clips to connected social accounts", pic: (
    <div className="relative flex size-full items-center justify-center gap-5 p-5">
      <div className="h-[72%] aspect-[9/16] overflow-hidden rounded-xl ring-1 ring-white/15">{clip("ap-talk")}</div>
      <div className="flex flex-col gap-2">
        {["Mon 9:00", "Wed 12:30", "Fri 17:00"].map((t) => <span key={t} className="flex items-center gap-2 rounded-lg bg-[#26262a] px-3 py-2 text-xs text-white"><img src={posterOf("mcp", "ap-talk")} alt="" className="size-5 rounded object-cover" />{t}</span>)}
      </div>
    </div>) },
];

/** "Six tools your agent can call": a picture that changes with the selected tool and a list to pick from (click, or arrow keys). It also steps through the tools by itself until you choose one. */
export function McpTools() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (!inView || reduced || manual) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % TOOLS.length), 4200);
    return () => window.clearInterval(t);
  }, [inView, reduced, manual]);
  const pick = (n: number) => { setManual(true); setI(n); refs.current[n]?.focus(); };
  return (
    <DevSection id="mcp-tools" title="Six tools your agent can call" className="min-[768px]:pb-[114px]">
      <div ref={ref} className="grid w-full grid-cols-1 items-center gap-8 min-[992px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] min-[992px]:gap-6">
        <div className="relative h-[320px] overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#6b4a3a,#3a2a2a_70%)] min-[768px]:h-[420px]" role="img" aria-label={`Picture for the ${TOOLS[i].title} tool`}>
          <div key={TOOLS[i].id} className="animate-fade-in absolute inset-0 motion-reduce:animate-none">{TOOLS[i].pic}</div>
        </div>
        <div role="tablist" aria-orientation="vertical" aria-label="Tools" className="flex flex-col" onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); pick((i + (e.key === "ArrowDown" ? 1 : -1) + TOOLS.length) % TOOLS.length); } }}>
          {TOOLS.map((t, n) => (
            <button key={t.id} ref={(el) => { refs.current[n] = el; }} role="tab" type="button" aria-selected={i === n} tabIndex={i === n ? 0 : -1} onClick={() => pick(n)} className="cursor-pointer border-b border-white/10 py-4 text-left transition-colors first:pt-0">
              <span className={`block text-lg leading-6 font-semibold transition-colors ${i === n ? "text-white" : "text-white/40 hover:text-white/70"}`}>{t.title}</span>
              <span className={`mt-1 block text-sm leading-5 transition-colors ${i === n ? "text-white/80" : "text-white/35"}`}>{t.text}</span>
            </button>
          ))}
        </div>
      </div>
    </DevSection>
  );
}
