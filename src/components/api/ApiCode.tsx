"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Backdrop, CopyButton, DevSection } from "@/components/devpages/Common";
import { LANGS, SAMPLES, TOKEN_COLOR, tokenize, type Lang } from "@/data/api-code";

const CLIENTS = ["Claude", "ChatGPT", "Cursor", "Cline", "any MCP client"];

/**
 * "Built for AI agents": the reference's code card. Three language tabs
 * (Python is the default, as on the reference), a copy button that copies
 * exactly the visible code, a scrolling code box with syntax colours and a
 * documentation link. The samples are illustrative: the host is a reserved
 * .example address and ClipForge has no API yet.
 */
export function ApiCode() {
  const id = useId();
  const [lang, setLang] = useState<Lang>("python");
  const tokens = useMemo(() => tokenize(SAMPLES[lang], lang), [lang]);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (LANGS.findIndex((l) => l.id === lang) + d + LANGS.length) % LANGS.length;
    setLang(LANGS[i].id);
    document.getElementById(`${id}-${LANGS[i].id}`)?.focus();
  };
  return (
    <div className="relative overflow-x-clip">
      <Backdrop folder="api" className="max-[767px]:hidden" />
      <DevSection id="api-agents" title="Built for AI agents" className="relative min-[768px]:pb-[126px]">
        <div className="mx-auto flex w-full max-w-[950px] flex-col items-center gap-10">
          <div className="w-full rounded-[20px] border border-white/10 bg-[#141416]/90 p-3 shadow-[0_20px_60px_rgb(0_0_0/0.5)] backdrop-blur-md min-[768px]:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div role="tablist" aria-label="Language" onKeyDown={onKey} className="flex gap-1.5 pl-1">
                {LANGS.map((l) => (
                  <button key={l.id} id={`${id}-${l.id}`} role="tab" type="button" aria-selected={lang === l.id} aria-controls={`${id}-panel`} tabIndex={lang === l.id ? 0 : -1} onClick={() => setLang(l.id)} className={`h-[38px] cursor-pointer rounded-lg px-3 text-[13px] leading-5 font-medium transition-colors ${lang === l.id ? "bg-white/10 text-white" : "text-white/60 hover:text-white"}`}>
                    {l.label}
                  </button>
                ))}
              </div>
              <CopyButton text={() => SAMPLES[lang]} className="pr-2" />
            </div>
            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${lang}`} tabIndex={0} className="h-[263px] overflow-auto rounded-lg bg-black/70 p-4 font-mono text-[12px] leading-[22px] [scrollbar-color:#3f3f46_transparent] [scrollbar-width:thin]">
              <pre key={lang} className="animate-fade-in m-0 motion-reduce:animate-none"><code>{tokens.map((t, i) => <span key={i} style={{ color: TOKEN_COLOR[t.kind] }}>{t.text}</span>)}</code></pre>
            </div>
            <Link href="/mcp" className="mt-3 ml-1 inline-flex items-center gap-1.5 text-[13px] text-white/60 transition-colors hover:text-white">
              View documentation <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="m-0 text-xs leading-4 font-medium text-white/50">Designed for agent clients like</p>
            <ul className="m-0 flex list-none flex-wrap justify-center gap-x-8 gap-y-3 p-0 text-lg leading-6 font-semibold text-white/80">
              {CLIENTS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </DevSection>
    </div>
  );
}
