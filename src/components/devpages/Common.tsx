"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { Reveal } from "@/components/ui/Reveal";
import { MCP_CLIENTS } from "@/data/mcp-clients";

/** ClipVideo props for a clip in public/<folder>. */
export const clipOf = (folder: "api" | "mcp" | "mcp-inspiration", n: string) => ({ name: `${folder}-${n}`, srcUrl: `/${folder}/videos/${n}.mp4`, posterUrl: `/${folder}/posters/${n}.jpg` });
export const posterOf = (folder: "api" | "mcp" | "mcp-inspiration", n: string) => `/${folder}/posters/${n}.jpg`;

/** Copy text to the clipboard (with a textarea fallback) and report it for 1.8 seconds. */
export function useCopy() {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } finally {
        ta.remove();
      }
    }
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1800);
  }, []);
  return [done, copy] as const;
}

const copyIcon = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
);
const checkIcon = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
);

/** A copy button: copies `text`, then shows a check and "Copied" briefly. `text` can be a getter so it always copies what is visible. */
export function CopyButton({ text, label = "Copy", className = "" }: { text: string | (() => string); label?: string; className?: string }) {
  const [done, copy] = useCopy();
  return (
    <button type="button" onClick={() => void copy(typeof text === "function" ? text() : text)} className={`inline-flex cursor-pointer items-center gap-1.5 text-[13px] leading-5 text-white/70 transition-colors hover:text-white ${className}`}>
      <span className={done ? "text-[#3dd68c]" : ""}>{done ? checkIcon : copyIcon}</span>
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}

/** Heading as on the reference: 48px / 600 / -2.4px on desktop. */
export function H2({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={`m-0 text-center text-[26px] leading-[30px] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px] ${className}`}>
      {children}
    </h2>
  );
}

export function DevSection({ id, title, children, className = "", titleClass = "" }: { id: string; title: ReactNode; children: ReactNode; className?: string; titleClass?: string }) {
  return (
    <section aria-labelledby={id} className={`py-10 min-[768px]:py-[60px] ${className}`}>
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-8 px-6 min-[768px]:gap-[48px]">
        <Reveal className="flex w-full justify-center">
          <H2 id={id} className={titleClass}>{title}</H2>
        </Reveal>
        <Reveal className="w-full">{children}</Reveal>
      </div>
    </section>
  );
}

const btnBase = "inline-flex h-14 items-center justify-center rounded-lg px-8 text-base leading-6 font-medium transition-colors max-[480px]:h-12 max-[480px]:px-6";
export const btnLight = `${btnBase} bg-[#fafafa] text-black hover:bg-white/85`;
export const btnDark = `${btnBase} bg-[#1c1c1e] text-white hover:bg-[#2a2a2d]`;

/** A button that would start sign-up or a connection. ClipForge has neither yet, so it says so instead of doing nothing. */
export function PreviewButton({ children, className = "", notice = "Preview only: ClipForge has no sign-up or connection yet, so nothing happened." }: { children: ReactNode; className?: string; notice?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => setShown(false), 3600);
    return () => window.clearTimeout(t);
  }, [shown]);
  return (
    <span className="relative inline-flex flex-col items-center">
      <button type="button" onClick={() => setShown(true)} className={className}>{children}</button>
      <span role="status" className={`absolute top-full z-10 mt-2 w-max max-w-[260px] rounded-lg bg-[#2a2a2d] px-3 py-2 text-center text-xs leading-4 text-white shadow-xl transition-opacity ${shown ? "opacity-100" : "pointer-events-none opacity-0"}`}>{shown ? notice : ""}</span>
    </span>
  );
}

/** The dimmed, blurred looping clip behind the hero panels and calls to action (the reference loops a dark video there). */
export function Backdrop({ folder, className = "" }: { folder: "api" | "mcp"; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 scale-110 opacity-40 blur-[28px]">
        <ClipVideo {...clipOf(folder, "cta-bg")} className="size-full" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(#09090b,rgb(9_9_11/0.35)_45%,#09090b)]" />
    </div>
  );
}

/** Tabs for the six AI clients with their install steps, a copyable command or config, and a (honest) action button. */
export function ClientPanel({ initial = "vscode", className = "" }: { initial?: string; className?: string }) {
  const [id, setId] = useState(initial);
  const client = MCP_CLIENTS.find((c) => c.id === id) ?? MCP_CLIENTS[0];
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (MCP_CLIENTS.findIndex((c) => c.id === id) + d + MCP_CLIENTS.length) % MCP_CLIENTS.length;
    setId(MCP_CLIENTS[i].id);
    document.getElementById(`mcp-tab-${MCP_CLIENTS[i].id}`)?.focus();
  };
  return (
    <div className={`w-full rounded-[20px] border border-white/10 bg-[linear-gradient(#141416,#0d0d0f)] p-4 text-left shadow-[0_20px_60px_rgb(0_0_0/0.5)] min-[768px]:p-5 ${className}`}>
      <div role="tablist" aria-label="AI client" onKeyDown={onKey} className="flex flex-wrap gap-2">
        {MCP_CLIENTS.map((c) => (
          <button key={c.id} id={`mcp-tab-${c.id}`} role="tab" type="button" aria-selected={id === c.id} aria-controls="mcp-panel" tabIndex={id === c.id ? 0 : -1} onClick={() => setId(c.id)} className={`inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 text-[13px] leading-5 font-medium transition-colors ${id === c.id ? "border-white/25 bg-white/15 text-white" : "border-white/10 bg-white/[0.04] text-white/80 hover:bg-white/10"}`}>
            <span aria-hidden="true" className="grid size-4 place-items-center rounded-[4px] bg-white/20 text-[9px] font-bold">{c.mark}</span>
            {c.label}
          </button>
        ))}
      </div>
      <div id="mcp-panel" role="tabpanel" aria-labelledby={`mcp-tab-${id}`} className="mt-5 flex flex-col gap-3 px-1 pb-1">
        <ol key={id} className="animate-fade-in m-0 flex list-none flex-col gap-3 p-0 motion-reduce:animate-none">
          {client.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-3 text-sm leading-6 text-white/80">
              <span aria-hidden="true" className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-white/10 text-[11px] font-semibold text-white/80">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        {client.snippet && (
          <div key={`${id}-code`} className="animate-fade-in overflow-hidden rounded-lg border border-white/10 bg-black/50 motion-reduce:animate-none">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
              <span className="font-mono text-[11px] text-white/45">{client.snippet.label}</span>
              <CopyButton text={client.snippet.text} label="Copy" />
            </div>
            <pre className="m-0 max-h-[96px] overflow-auto p-3 font-mono text-[12px] leading-5 text-[#9be7b0]"><code>{client.snippet.text}</code></pre>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-5 pt-1">
          {client.action && <PreviewButton className="h-10 cursor-pointer rounded-lg bg-[#fafafa] px-4 text-sm font-medium text-black hover:bg-white/85" notice={`Preview only: ClipForge has no ${client.label} connector yet, so nothing was added.`}>{client.action}</PreviewButton>}
          <Link href="/api" className="inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white">Read the documentation <span aria-hidden="true">↗</span></Link>
        </div>
        <p className="m-0 text-[11px] leading-4 text-white/35">Placeholder steps. ClipForge has no MCP server yet; the host in the examples is a reserved .example address.</p>
      </div>
    </div>
  );
}
