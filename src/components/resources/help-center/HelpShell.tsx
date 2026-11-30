"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DOCS, HELP_GROUPS, searchDocs } from "@/data/help-docs";
import { LogoMark } from "@/components/ui/Logo";

const TABS: { label: string; href: string }[] = [
  { label: "Help Center", href: "/resources/help/docs/getting-started" },
  { label: "Learning Center", href: "/resources/learning-center" },
  { label: "API Reference", href: "/api" },
  { label: "MCP", href: "/mcp" },
  { label: "Changelog", href: "/resources/changelog" },
];

function SearchModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  const res = useMemo(() => searchDocs(q, 8), [q]);
  useEffect(() => { ref.current?.focus(); }, []);
  const go = (slug: string) => { onClose(); router.push(`/resources/help/docs/${slug}`); };
  return (
    <div className="fixed inset-0 z-[90] grid place-items-start justify-items-center bg-black/40 p-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Search the help center" className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[var(--hc-border)] bg-[var(--hc-bg)] text-[var(--hc-fg)] shadow-2xl" onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(res.length - 1, n + 1)); }
        if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(0, n - 1)); }
        if (e.key === "Enter" && res[i]) go(res[i].slug);
      }}>
        <div className="flex items-center gap-3 border-b border-[var(--hc-border)] px-4">
          <span aria-hidden="true" className="text-[var(--hc-muted)]">⌕</span>
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Search the help center" aria-label="Search" className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[var(--hc-muted)]" />
          <kbd className="rounded border border-[var(--hc-border)] px-1.5 py-0.5 text-[11px] text-[var(--hc-muted)]">Esc</kbd>
        </div>
        <ul role="listbox" aria-label="Results" className="m-0 max-h-[50vh] list-none overflow-y-auto p-2">
          {res.map((d, n) => (
            <li key={d.slug} role="option" aria-selected={n === i}>
              <button type="button" onMouseEnter={() => setI(n)} onClick={() => go(d.slug)} className={`block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left ${n === i ? "bg-[var(--hc-hover)]" : ""}`}>
                <span className="block text-sm leading-5 font-semibold">{d.title}</span>
                <span className="block text-xs leading-4 text-[var(--hc-muted)]">{d.group} · {d.summary.slice(0, 80)}{d.summary.length > 80 ? "…" : ""}</span>
              </button>
            </li>
          ))}
          {q.trim() && !res.length && <li className="px-3 py-6 text-center text-sm text-[var(--hc-muted)]">No articles match “{q.trim()}”.</li>}
          {!q.trim() && <li className="px-3 py-6 text-center text-sm text-[var(--hc-muted)]">Type to search {DOCS.length} articles.</li>}
        </ul>
      </div>
    </div>
  );
}

function Sidebar({ current, onNavigate }: { current: string; onNavigate?: () => void }) {
  const groups = HELP_GROUPS.map((g) => ({ g, docs: DOCS.filter((d) => d.group === g) })).filter((x) => x.docs.length);
  const currentGroup = DOCS.find((d) => d.slug === current)?.group;
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(groups.map(({ g }) => [g, true])));
  void currentGroup;
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-5 pb-10">
      {groups.map(({ g, docs }) => (
        <div key={g} className="flex flex-col gap-1">
          <button type="button" aria-expanded={open[g]} onClick={() => setOpen((o) => ({ ...o, [g]: !o[g] }))} className="flex w-full cursor-pointer items-center justify-between px-3 py-1 text-left text-sm leading-6 font-semibold text-[var(--hc-fg)]">
            {g}
            <span aria-hidden="true" className={`text-xs text-[var(--hc-muted)] transition-transform ${open[g] ? "rotate-90" : ""}`}>›</span>
          </button>
          {open[g] && (
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
              {docs.map((d) => (
                <li key={d.slug}>
                  <Link href={`/resources/help/docs/${d.slug}`} onClick={onNavigate} aria-current={d.slug === current ? "page" : undefined} className={`block rounded-lg px-3 py-2 text-sm leading-5 transition-colors ${d.slug === current ? "bg-[var(--hc-active)] font-medium text-[var(--hc-fg)]" : "text-[var(--hc-muted)] hover:bg-[var(--hc-hover)] hover:text-[var(--hc-fg)]"}`}>{d.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </nav>
  );
}

/** The documentation chrome: top bar with search (Ctrl or Cmd K) and a theme toggle, a tab row, a fixed sidebar (a drawer on phones) and the article slot. */
export function HelpShell({ current, children }: { current: string; children: ReactNode }) {
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState(false);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const t = window.setTimeout(() => setDrawer(false), 0);
    return () => window.clearTimeout(t);
  }, [path]);
  const vars = dark
    ? { "--hc-bg": "#0b0b0d", "--hc-fg": "#fafafa", "--hc-muted": "#a1a1aa", "--hc-border": "#27272a", "--hc-hover": "#18181b", "--hc-active": "#27272a", "--hc-card": "#111113" }
    : { "--hc-bg": "#ffffff", "--hc-fg": "#18181b", "--hc-muted": "#71717a", "--hc-border": "#e4e4e7", "--hc-hover": "#f4f4f5", "--hc-active": "#e9e9ec", "--hc-card": "#ffffff" };
  return (
    <div style={vars as React.CSSProperties} className="min-h-screen bg-[var(--hc-bg)] font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[var(--hc-fg)]">
      <header className="sticky top-0 z-40 border-b border-[var(--hc-border)] bg-[var(--hc-bg)]/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-4 px-4 min-[1100px]:px-8">
          <button type="button" aria-label="Open the documentation menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-[var(--hc-hover)] min-[1100px]:hidden">☰</button>
          <Link href="/" aria-label="ClipForge home" className="grid size-8 place-items-center rounded-lg bg-[var(--hc-fg)] text-[var(--hc-bg)]"><LogoMark className="size-5" /></Link>
          <button type="button" onClick={() => setSearch(true)} className="mx-auto flex h-10 w-full max-w-[480px] cursor-pointer items-center gap-3 rounded-full border border-[var(--hc-border)] px-4 text-left text-sm text-[var(--hc-muted)] hover:bg-[var(--hc-hover)]">
            <span aria-hidden="true">⌕</span><span className="flex-1">Search...</span><kbd className="hidden rounded border border-[var(--hc-border)] px-1.5 py-0.5 text-[11px] min-[640px]:block">Ctrl K</kbd>
          </button>
          <Link href="/" className="hidden h-9 items-center rounded-full bg-[var(--hc-fg)] px-4 text-sm font-medium text-[var(--hc-bg)] hover:opacity-85 min-[640px]:inline-flex">Dashboard ›</Link>
          <button type="button" onClick={() => setDark((d) => !d)} aria-pressed={dark} aria-label="Toggle dark mode" className="grid size-9 cursor-pointer place-items-center rounded-lg text-[var(--hc-muted)] hover:bg-[var(--hc-hover)]">{dark ? "☀" : "☾"}</button>
        </div>
        <nav aria-label="Sections" className="mx-auto flex w-full max-w-[1440px] gap-6 overflow-x-auto px-4 min-[1100px]:px-8">
          {TABS.map((t, i) => (
            <Link key={t.label} href={t.href} aria-current={i === 0 ? "page" : undefined} className={`flex-none border-b-2 py-3 text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? "border-[var(--hc-fg)] text-[var(--hc-fg)]" : "border-transparent text-[var(--hc-muted)] hover:text-[var(--hc-fg)]"}`}>{t.label}</Link>
          ))}
        </nav>
      </header>
      <div className="mx-auto flex w-full max-w-[1440px]">
        <aside className="sticky top-[104px] hidden h-[calc(100vh-104px)] w-[320px] flex-none overflow-y-auto px-8 pt-6 min-[1100px]:block"><Sidebar current={current} /></aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      {drawer && (
        <div className="fixed inset-0 z-[80] bg-black/40 min-[1100px]:hidden" onMouseDown={(e) => e.target === e.currentTarget && setDrawer(false)}>
          <div role="dialog" aria-modal="true" aria-label="Documentation menu" className="h-full w-[320px] max-w-[88vw] overflow-y-auto bg-[var(--hc-bg)] p-4 shadow-2xl" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}>
            <div className="mb-4 flex items-center justify-between"><span className="text-sm font-semibold">Documentation</span><button type="button" aria-label="Close the menu" onClick={() => setDrawer(false)} className="grid size-8 cursor-pointer place-items-center rounded-lg hover:bg-[var(--hc-hover)]">✕</button></div>
            <Sidebar current={current} onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
      {search && <SearchModal onClose={() => setSearch(false)} />}
    </div>
  );
}
