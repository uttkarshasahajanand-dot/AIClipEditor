"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import type { ReactNode } from "react";
import { poster } from "@/data/home";

export type TagKind = "demo" | "mockup" | "planned";

const TAGS: Record<TagKind, { label: string; cls: string; dot: string }> = {
  demo: { label: "Works in the demo", cls: "bg-lp-blue2/15 text-lp-sky ring-lp-blue2/35", dot: "bg-lp-sky" },
  mockup: { label: "Concept mockup", cls: "bg-lp-ink/[0.07] text-lp-text2 ring-lp-line", dot: "bg-lp-ink/40" },
  planned: { label: "Planned", cls: "text-lp-muted ring-lp-line", dot: "border border-lp-muted" },
};

/** Marks whether something on this page is operating in the demo, shown as a concept, or only planned. */
export function Tag({ kind, children }: { kind: TagKind; children?: ReactNode }) {
  const t = TAGS[kind];
  return (
    <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10.5px] whitespace-nowrap ring-1 ${t.cls}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full ${t.dot}`} />
      {children ?? t.label}
    </span>
  );
}

/** A small framed window used by the product mockups. */
export function Window({ title, tag, children, className = "" }: { title: string; tag?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-lp-card ring-1 ring-lp-line shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-lp-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /><span className="size-2.5 rounded-full bg-lp-ink/20" /></div>
        <p className="m-0 min-w-0 flex-1 truncate text-center font-mono text-[11.5px] text-lp-muted">{title}</p>
        <div className="flex-none">{tag}</div>
      </div>
      {children}
    </div>
  );
}

/** A poster frame cropped with object-position, used as a cheap thumbnail. */
export function Thumb({ name, pos = "50%", ratio = "9 / 16", className = "" }: { name: string; pos?: string; ratio?: string; className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-md bg-black ring-1 ring-lp-line ${className}`} style={{ aspectRatio: ratio }}>
      <img src={poster(name)} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" style={{ objectPosition: `${pos} 50%` }} />
    </span>
  );
}
