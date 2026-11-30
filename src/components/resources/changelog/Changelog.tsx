"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { CATEGORIES, ENTRIES, entryText, fmtDate, type Block, type Entry } from "@/data/changelog";
import { LogoMark } from "@/components/ui/Logo";

const INDIGO = "#5d5fef";
const PAGE = 5;

function useNotice() {
  const [n, setN] = useState("");
  useEffect(() => {
    if (!n) return;
    const t = window.setTimeout(() => setN(""), 2600);
    return () => window.clearTimeout(t);
  }, [n]);
  return [n, setN] as const;
}

function BlockView({ b }: { b: Block }) {
  if (b.t === "p") return <p className="m-0 text-[15px] leading-6 text-[#3f3f46]">{b.text}</p>;
  if (b.t === "bullets") return <ul className="m-0 flex list-none flex-col gap-3 p-0">{b.items.map((i) => <li key={i} className="text-[15px] leading-6 text-[#3f3f46]">{i}</li>)}</ul>;
  if (b.t === "steps") return (
    <div className="flex flex-col gap-2">
      <p className="m-0 text-[15px] leading-6 font-semibold text-[#18181b]">{b.title}</p>
      <ol className="m-0 flex list-decimal flex-col gap-1.5 pl-5 text-[15px] leading-6 text-[#3f3f46]">{b.items.map((i) => <li key={i}>{i}</li>)}</ol>
    </div>
  );
  if (b.t === "note") return <p className="m-0 rounded-lg bg-[#f4f4f5] px-4 py-3 text-sm leading-5 text-[#52525b]">{b.text}</p>;
  if (b.t === "poster") return (
    <figure className="m-0">
      <img src={`/resources/changelog/posters/${b.name}.jpg`} alt={b.caption} className="aspect-[680/364] w-full rounded-lg border border-[#e4e4e7] object-cover" />
      <figcaption className="mt-1.5 text-xs text-[#71717a]">{b.caption}</figcaption>
    </figure>
  );
  return (
    <div className="overflow-hidden rounded-lg border border-[#e4e4e7] bg-[#0f0f11] shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2"><i className="size-2 rounded-full bg-[#ff5f57]" /><i className="size-2 rounded-full bg-[#febc2e]" /><i className="size-2 rounded-full bg-[#28c840]" /><span className="ml-2 text-xs text-white/60">{b.title}</span></div>
      <div className="flex flex-col gap-1 px-4 py-4 font-mono text-[12px] leading-5 text-white/80">{b.rows.map((r) => <span key={r} className="rounded bg-white/[0.06] px-2 py-1">{r}</span>)}</div>
    </div>
  );
}

function EntryView({ e, liked, onLike, onNotice }: { e: Entry; liked: boolean; onLike: () => void; onNotice: (s: string) => void }) {
  const [menu, setMenu] = useState(false);
  const link = () => `${window.location.origin}/resources/changelog#${e.id}`;
  const share = (base: string) => window.open(base + encodeURIComponent(link()) + (base.includes("twitter") ? `&text=${encodeURIComponent(e.title)}` : ""), "_blank", "noopener,noreferrer");
  const copy = async () => {
    try { await navigator.clipboard.writeText(link()); onNotice("Link copied"); } catch { onNotice("Copy failed: select the address bar instead"); }
    setMenu(false);
  };
  const ic = "grid size-8 cursor-pointer place-items-center rounded-md border border-[#e4e4e7] text-[#52525b] transition-colors hover:bg-[#f4f4f5]";
  return (
    <article id={e.id} className="animate-fade-in grid scroll-mt-24 grid-cols-1 gap-4 border-b border-[#e4e4e7] py-10 min-[800px]:grid-cols-[180px_minmax(0,1fr)] min-[800px]:gap-x-0 motion-reduce:animate-none">
      <p className="m-0 text-sm leading-5 text-[#3f3f46] min-[800px]:pt-1">{fmtDate(e.date)}</p>
      <div className="relative flex min-w-0 flex-col gap-4 min-[800px]:max-w-[680px]">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#d9f5e8] px-2 py-0.5 text-xs leading-4 font-medium text-[#12805c]" style={e.badge === "Improved" ? { background: "#e0e7ff", color: "#4338ca" } : undefined}>{e.badge}</span>
          <span className="rounded-md bg-[#f4f4f5] px-2 py-0.5 text-xs leading-4 font-medium text-[#52525b]">ClipForge · {e.category}</span>
          <div className="relative ml-auto">
            <button type="button" aria-label="Entry options" aria-expanded={menu} onClick={() => setMenu((m) => !m)} className={ic}>⋯</button>
            {menu && <div className="absolute top-9 right-0 z-10 w-36 rounded-lg border border-[#e4e4e7] bg-white p-1 shadow-lg"><button type="button" onClick={() => void copy()} className="block w-full cursor-pointer rounded px-3 py-2 text-left text-sm text-[#18181b] hover:bg-[#f4f4f5]">Copy link</button></div>}
          </div>
        </div>
        <h2 className="m-0 text-xl leading-7 font-semibold text-[#18181b]">{e.title}</h2>
        {e.blocks.map((b, i) => <BlockView key={i} b={b} />)}
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={liked} onClick={onLike} className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-sm transition-colors ${liked ? "border-[#c7d2fe] bg-[#eef2ff] text-[#4338ca]" : "border-[#e4e4e7] text-[#3f3f46] hover:bg-[#f4f4f5]"}`}>
            <span aria-hidden="true">{liked ? "♥" : "♡"}</span>{e.likes + (liked ? 1 : 0)} likes
          </button>
          <span className="ml-auto flex gap-2">
            <button type="button" aria-label="Copy link" onClick={() => void copy()} className={ic}>🔗</button>
            <button type="button" aria-label="Share on Facebook" onClick={() => share("https://www.facebook.com/sharer/sharer.php?u=")} className={ic}>f</button>
            <button type="button" aria-label="Share on X" onClick={() => share("https://twitter.com/intent/tweet?url=")} className={ic}>𝕏</button>
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * A Canny-style changelog: white page, indigo accents, a date column and a
 * 680px content column per entry, search, a Filters menu, likes, share and
 * more entries as you scroll. Likes live in this browser only (localStorage).
 */
export function Changelog() {
  const id = useId();
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<string[]>([]);
  const [menu, setMenu] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useNotice();
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      try { setLiked(JSON.parse(localStorage.getItem("cf-changelog-likes") ?? "{}")); } catch { /* no storage */ }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  const like = (eid: string) => setLiked((l) => {
    const n = { ...l, [eid]: !l[eid] };
    try { localStorage.setItem("cf-changelog-likes", JSON.stringify(n)); } catch { /* no storage */ }
    return n;
  });

  const list = useMemo(() => ENTRIES.filter((e) => (!filters.length || filters.includes(e.badge)) && (!q.trim() || entryText(e).includes(q.trim().toLowerCase()))), [q, filters]);
  const more = shown < list.length;
  const loadMore = useCallback(() => {
    setLoading(true);
    window.setTimeout(() => { setShown((s) => s + PAGE); setLoading(false); }, 450);
  }, []);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !more || loading) return;
    const io = new IntersectionObserver(([x]) => x.isIntersecting && loadMore(), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [more, loading, loadMore]);

  const hint = (s: string) => () => setNotice(s);
  const tab = "inline-flex h-[41px] cursor-pointer items-center gap-2 border-b-2 px-4 text-sm font-medium";
  return (
    <div className="min-h-screen bg-white font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[#18181b]">
      <header className="border-b border-[#e4e4e7]">
        <div className="mx-auto flex h-[60px] w-full max-w-[1000px] items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-3 text-[15px] font-semibold text-[#18181b]"><span className="grid size-9 place-items-center rounded-lg bg-black text-white"><LogoMark className="size-5" /></span>ClipForge</Link>
          <div className="flex items-center gap-2">
            <button type="button" onClick={hint("Preview only: there are no accounts yet.")} className="h-8 cursor-pointer rounded-md border border-[#d4d4d8] px-3.5 text-sm text-[#18181b] hover:bg-[#f4f4f5]">Log in</button>
            <button type="button" onClick={hint("Preview only: there are no accounts yet.")} className="h-8 cursor-pointer rounded-md px-3.5 text-sm font-medium text-white hover:opacity-90" style={{ background: INDIGO }}>Sign up</button>
          </div>
        </div>
        <nav aria-label="Feedback sections" className="mx-auto flex w-full max-w-[1000px] gap-1 px-2 text-[#52525b]">
          <button type="button" onClick={hint("The roadmap is not part of this preview.")} className={`${tab} border-transparent hover:text-[#18181b]`}>▭ Roadmap</button>
          <button type="button" onClick={hint("Feedback is not part of this preview.")} className={`${tab} border-transparent hover:text-[#18181b]`}>☆ Feedback</button>
          <span aria-current="page" className={`${tab} border-[#5d5fef] text-[#5d5fef]`}>↻ Changelog</span>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-[1000px] px-4 pb-24">
        <h1 className="m-0 pt-10 text-[32px] leading-10 font-bold tracking-[-0.01em]">Changelog</h1>
        <p className="m-0 mt-3 flex items-center gap-3 text-[13px] leading-5 text-[#71717a]">Follow up on the latest improvements and updates. <span className="h-4 w-px bg-[#d4d4d8]" /> <button type="button" onClick={hint("There is no RSS feed in the preview.")} className="cursor-pointer text-[#71717a] hover:text-[#18181b]">◔ RSS</button></p>
        <div className="mt-6 flex items-center gap-3 border-b border-[#e4e4e7] pb-6">
          <label htmlFor={`${id}-q`} className="relative block flex-1">
            <span className="sr-only">Search entries</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="absolute top-1/2 left-3 -translate-y-1/2 text-[#a1a1aa]"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.500-3.500" /></svg>
            <input id={`${id}-q`} type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search Entries..." className="h-10 w-full rounded-lg border border-[#e4e4e7] bg-white pr-3 pl-9 text-sm outline-none placeholder:text-[#71717a] focus:border-[#5d5fef]" />
          </label>
          <div className="relative">
            <button type="button" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu((m) => !m)} className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[#d4d4d8] px-3 text-sm text-[#18181b] hover:bg-[#f4f4f5]">▽ Filters{filters.length ? ` (${filters.length})` : ""}</button>
            {menu && (
              <div role="group" aria-label="Filter by type" className="absolute top-10 right-0 z-10 w-48 rounded-lg border border-[#e4e4e7] bg-white p-2 shadow-lg">
                {CATEGORIES.map((c) => (
                  <label key={c} className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm hover:bg-[#f4f4f5]">
                    <input type="checkbox" checked={filters.includes(c)} onChange={() => { setFilters((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c])); setShown(PAGE); }} className="size-4 accent-[#5d5fef]" />{c}
                  </label>
                ))}
                {filters.length > 0 && <button type="button" onClick={() => setFilters([])} className="mt-1 w-full cursor-pointer rounded px-2 py-2 text-left text-sm text-[#5d5fef] hover:bg-[#f4f4f5]">Clear filters</button>}
              </div>
            )}
          </div>
        </div>
        <p role="status" className="sr-only">{list.length} entries</p>
        {list.slice(0, shown).map((e) => <EntryView key={e.id} e={e} liked={!!liked[e.id]} onLike={() => like(e.id)} onNotice={setNotice} />)}
        {!list.length && <p className="m-0 py-16 text-center text-[15px] text-[#71717a]">No entries match.</p>}
        {more && (
          <div ref={sentinel} className="flex justify-center py-8">
            <button type="button" onClick={loadMore} disabled={loading} className="h-9 cursor-pointer rounded-lg border border-[#d4d4d8] px-4 text-sm text-[#18181b] hover:bg-[#f4f4f5] disabled:cursor-wait">{loading ? "Loading…" : "Load more"}</button>
          </div>
        )}
        {!more && list.length > 0 && <p className="m-0 py-8 text-center text-sm text-[#a1a1aa]">You have reached the first entry.</p>}
        <p className="m-0 pt-6 text-center text-xs text-[#a1a1aa]">Likes are stored in this browser only. This changelog describes the ClipForge preview, not a shipped product. <Link href="/" className="underline">Back to ClipForge</Link></p>
      </main>
      <div role="status" className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#18181b] px-4 py-2 text-sm text-white shadow-xl transition-opacity ${notice ? "opacity-100" : "pointer-events-none opacity-0"}`}>{notice}</div>
    </div>
  );
}
