"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** "On this page": headings from the article, a highlight that follows the scroll, a button that copies the link, and a card that opens the Studio. */
export function ArticleRail({ headings, title }: { headings: string[]; title: string }) {
  const [active, setActive] = useState(slug(headings[0] ?? ""));
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const els = headings.map((h) => document.getElementById(slug(h))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (v) setActive(v.target.id);
    }, { rootMargin: "-100px 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [headings]);
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch { /* nothing to do */ }
  };
  return (
    <aside className="sticky top-28 hidden w-[340px] flex-none flex-col gap-4 self-start min-[1100px]:flex">
      <nav aria-label="On this page" className="rounded-2xl bg-lp-card p-6 ring-1 ring-lp-line">
        <h2 className="m-0 mb-3 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">On this page</h2>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {headings.map((h) => (
            <li key={h}><a href={`#${slug(h)}`} aria-current={active === slug(h) ? "true" : undefined} className={`block rounded-lg px-3 py-2 text-[14px] leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${active === slug(h) ? "bg-lp-card2 font-medium text-lp-ink" : "text-lp-muted hover:text-lp-text2"}`}>{h}</a></li>
          ))}
        </ul>
        <button type="button" onClick={() => void copy()} className="mt-4 h-10 w-full cursor-pointer rounded-full text-[13.5px] text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2" aria-label={`Copy a link to ${title}`}>{copied ? "Link copied" : "Copy link"}</button>
      </nav>
      <div className="rounded-2xl bg-lp-card2 p-6 ring-1 ring-lp-line">
        <h2 className="m-0 text-[16px] font-semibold">Try the ClipForge preview</h2>
        <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-lp-muted">Explore the demos on licensed sample footage. Nothing is processed yet.</p>
        <Link href="/app" className="mt-4 grid h-11 place-items-center rounded-full bg-lp-blue text-[14px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2">Open the Studio</Link>
      </div>
    </aside>
  );
}
