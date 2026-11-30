"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { initials } from "@/lib/auth";
import { PLATFORMS, STATUS_LABEL } from "@/lib/studio/platforms";
import { useStudio } from "@/lib/studio/store";
import type { Clip, Post } from "@/lib/studio/types";
import { Icon } from "./ui";

/* ---------- icons: the Studio set, plus a few the dashboard needs ---------- */
const EXTRA: Record<string, ReactNode> = {
  home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" /></>,
  bell: <><path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H3" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
};
export function Glyph({ name, className = "size-[18px]" }: { name: string; className?: string }) {
  if (!EXTRA[name]) return <Icon name={name} className={className} />;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`} aria-hidden="true">{EXTRA[name]}</svg>;
}

/* ---------- navigation model ---------- */
export type NavItem = { key: string; label: string; icon: string; href: string; group: "Workspace" | "Publishing" | "Account"; anchor?: "create" | "projects" };

/** Every link goes to a page that already exists. Create and Projects are sections of Home, and the editor opens your top clip. */
export function buildNav(topClip: string | undefined): NavItem[] {
  return [
    { key: "home", label: "Home", icon: "home", href: "/app", group: "Workspace" },
    { key: "create", label: "Create Clips", icon: "sparkles", href: "/app#create", group: "Workspace", anchor: "create" },
    { key: "projects", label: "My Projects", icon: "folder", href: "/app#projects", group: "Workspace", anchor: "projects" },
    { key: "clips", label: "All Clips", icon: "film", href: "/app/clips", group: "Workspace" },
    { key: "editor", label: "Video Editor", icon: "scissors", href: topClip ? `/app/clips/${topClip}` : "/app/clips", group: "Workspace" },
    { key: "calendar", label: "Content Calendar", icon: "calendar", href: "/app/calendar", group: "Publishing" },
    { key: "publish", label: "Publishing", icon: "send", href: "/app/publish", group: "Publishing" },
    { key: "accounts", label: "Connected Accounts", icon: "link", href: "/app/accounts", group: "Publishing" },
    { key: "analytics", label: "Analytics", icon: "chart", href: "/app/analytics", group: "Publishing" },
    { key: "settings", label: "Settings", icon: "gear", href: "/app/settings", group: "Account" },
  ];
}

export function isActive(n: NavItem, path: string, anchor: string): boolean {
  if (n.key === "home") return path === "/app" && !anchor;
  if (n.anchor) return path === "/app" && anchor === n.anchor;
  if (n.key === "clips") return path === "/app/clips";
  if (n.key === "editor") return path.startsWith("/app/clips/");
  if (n.key === "publish") return path === "/app/publish" || path === "/app/history";
  return path === n.href || path.startsWith(n.href + "/");
}

/* ---------- small helpers ---------- */
function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [ref, open, close]);
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";
const iconBtn = `grid size-10 flex-none cursor-pointer place-items-center rounded-xl text-lp-text2 ring-1 ring-lp-line transition-colors duration-200 hover:bg-hm-ink/[0.08] hover:text-hm-ink ${ring}`;
const pop = "absolute z-50 rounded-2xl border border-lp-line bg-hm-bg2 p-1.5 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.8)]";

/* ---------- search ---------- */
type Hit = { k: string; label: string; hint: string; href: string; icon: string };

/** Finds pages, clips and the project by name. Press / to focus it. On phones it opens as a full-width sheet. */
export function SearchBox({ nav, clips, projects }: { nav: NavItem[]; clips: Clip[]; projects: { id: string; name: string }[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [i, setI] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const close = () => { setOpen(false); setSheet(false); };
  useDismiss(wrap, open || sheet, close);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "/" && t && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable && window.innerWidth >= 768) { e.preventDefault(); input.current?.focus(); setOpen(true); }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const needle = q.trim().toLowerCase();
  const hits = useMemo<Hit[]>(() => {
    const pages: Hit[] = nav.filter((n) => !needle || n.label.toLowerCase().includes(needle)).map((n) => ({ k: `p-${n.key}`, label: n.label, hint: "Page", href: n.href, icon: n.icon }));
    if (!needle) return pages.slice(0, 6);
    const cl: Hit[] = clips.filter((c) => c.title.toLowerCase().includes(needle)).slice(0, 5).map((c) => ({ k: c.id, label: c.title, hint: "Clip", href: `/app/clips/${c.id}`, icon: "film" }));
    const pr: Hit[] = projects.filter((p) => p.name.toLowerCase().includes(needle)).slice(0, 3).map((p) => ({ k: p.id, label: p.name, hint: "Project", href: "/app#projects", icon: "folder" }));
    return [...pr, ...cl, ...pages];
  }, [needle, nav, clips, projects]);
  const cur = Math.min(i, Math.max(0, hits.length - 1));
  const go = (h: Hit) => { close(); setQ(""); router.push(h.href); };

  const field = (
    <div className="relative">
      <Glyph name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-[17px] -translate-y-1/2 text-lp-muted" />
      <input
        ref={input}
        type="search"
        role="combobox"
        aria-expanded={open || sheet}
        aria-controls="studio-search-results"
        aria-label="Search the Studio"
        autoComplete="off"
        value={q}
        placeholder="Search clips, projects, pages"
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQ(e.target.value); setI(0); setOpen(true); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setI((v) => (v + 1) % Math.max(1, hits.length)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setI((v) => (v - 1 + hits.length) % Math.max(1, hits.length)); }
          else if (e.key === "Enter" && hits[cur]) { e.preventDefault(); go(hits[cur]); }
        }}
        className="h-10 w-full rounded-xl bg-hm-ink/[0.06] pr-10 pl-10 text-[14px] text-hm-ink ring-1 ring-lp-line transition-[box-shadow,background-color] duration-200 outline-none placeholder:text-lp-muted focus:bg-hm-ink/[0.09] focus:ring-2 focus:ring-lp-blue2 [&::-webkit-search-cancel-button]:hidden"
      />
      <kbd aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md px-1.5 py-0.5 font-mono text-[10.5px] text-lp-muted ring-1 ring-lp-line min-[768px]:block">/</kbd>
    </div>
  );
  const list = (
    <ul id="studio-search-results" role="listbox" aria-label="Results" className="m-0 flex max-h-[60vh] list-none flex-col gap-0.5 overflow-y-auto p-0">
      {hits.length === 0 && <li className="px-3 py-6 text-center text-[13.5px] text-lp-muted">Nothing matches &ldquo;{q.trim()}&rdquo;.</li>}
      {hits.map((h, k) => (
        <li key={h.k} role="option" aria-selected={k === cur}>
          <button type="button" onMouseEnter={() => setI(k)} onClick={() => go(h)} className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[13.5px] transition-colors ${k === cur ? "bg-hm-ink/[0.09] text-hm-ink" : "text-lp-text2"}`}>
            <Glyph name={h.icon} className="size-4 text-lp-sky" /><span className="min-w-0 flex-1 truncate">{h.label}</span><span className="font-mono text-[10.5px] text-lp-muted uppercase">{h.hint}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={wrap} className="relative min-w-0">
      <button type="button" aria-label="Search" onClick={() => { setSheet(true); window.setTimeout(() => input.current?.focus(), 30); }} className={`${iconBtn} min-[768px]:hidden`}><Glyph name="search" className="size-[18px]" /></button>
      <div className={`${sheet ? "fixed inset-x-0 top-0 z-[70] bg-hm-bg p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]" : "hidden"} min-[768px]:static min-[768px]:z-auto min-[768px]:block min-[768px]:bg-transparent min-[768px]:p-0 min-[768px]:shadow-none`}>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 min-[768px]:w-[min(34vw,420px)] min-[768px]:flex-none">{field}</div>
          {sheet && <button type="button" onClick={close} aria-label="Close search" className={`${iconBtn} min-[768px]:hidden`}><Icon name="x" className="size-[18px]" /></button>}
        </div>
        {(open || sheet) && <div className={`${sheet ? "mt-2" : `${pop} top-full left-0 mt-2 w-[min(34vw,420px)] max-[767px]:hidden`}`}>{list}</div>}
      </div>
    </div>
  );
}

/* ---------- notifications ---------- */
const SEEN = "clipforge:notif-seen:v1";
/** When a post last changed: scheduled posts count from when they were made, finished ones from when they finished. */
const eventAt = (p: Post) => (p.status === "scheduled" ? p.createdAt : p.finishAt ?? p.at);
const when = (t: number) => new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

/** Updates about your simulated posts. Nothing is invented: the list is the post history, newest first. */
export function Bell() {
  const s = useStudio();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(() => { try { return Number(window.localStorage.getItem(SEEN) ?? 0); } catch { return 0; } });
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(wrap, open, () => setOpen(false));
  const items = useMemo(() => [...s.posts].sort((a, b) => eventAt(b) - eventAt(a)).slice(0, 6), [s.posts]);
  const unread = items.filter((p) => eventAt(p) > seen).length;
  const toggle = () => {
    setOpen((o) => !o);
    if (!open) { const now = Date.now(); setSeen(now); try { window.localStorage.setItem(SEEN, String(now)); } catch { /* the badge simply returns next visit */ } }
  };
  return (
    <div ref={wrap} className="relative">
      <button type="button" aria-label={unread ? `Notifications, ${unread} new` : "Notifications"} aria-haspopup="dialog" aria-expanded={open} onClick={toggle} className={iconBtn}>
        <Glyph name="bell" />
        {unread > 0 && <span aria-hidden="true" className="absolute top-2 right-2.5 size-2 rounded-full bg-lp-blue2 ring-2 ring-hm-bg" />}
      </button>
      {open && (
        <div role="dialog" aria-label="Notifications" className={`${pop} top-full right-0 mt-2 w-[min(92vw,360px)] p-0`}>
          <p className="m-0 border-b border-lp-line px-4 py-3 text-[14px] font-semibold">Notifications</p>
          {items.length === 0 ? (
            <p className="m-0 px-4 py-8 text-center text-[13.5px] leading-relaxed text-lp-muted">Nothing yet. Updates about your simulated posts will show up here.</p>
          ) : (
            <ul className="m-0 flex max-h-[320px] list-none flex-col overflow-y-auto p-1.5">
              {items.map((p) => (
                <li key={p.id} className="flex items-start gap-3 rounded-lg px-2.5 py-2.5">
                  <span className={`mt-0.5 grid size-8 flex-none place-items-center rounded-full ${p.status === "failed" ? "ring-1 ring-hm-ink/40 text-hm-ink" : "bg-hm-ink/10 text-lp-sky"}`}><Icon name={p.status === "failed" ? "alert" : p.status === "published" ? "check" : p.status === "scheduled" ? "calendar" : "send"} className="size-4" /></span>
                  <span className="min-w-0"><span className="block truncate text-[13.5px] font-medium">{p.clipTitle}</span><span className="block text-[12px] text-lp-muted">{STATUS_LABEL[p.status]} on {PLATFORMS[p.platform].short}</span><span className="block font-mono text-[10.5px] text-lp-muted">{when(eventAt(p))}</span></span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/app/history" onClick={() => setOpen(false)} className="block border-t border-lp-line px-4 py-3 text-[13px] font-medium text-lp-sky hover:underline">View all activity</Link>
        </div>
      )}
    </div>
  );
}

/* ---------- profile ---------- */
export function ProfileMenu({ name, email, onLogout }: { name: string; email: string; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(wrap, open, () => setOpen(false));
  const item = "flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[13.5px] text-lp-text2 transition-colors hover:bg-hm-ink/[0.08] hover:text-hm-ink";
  return (
    <div ref={wrap} className="relative">
      <button type="button" aria-label={`Account menu for ${name}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`grid size-10 cursor-pointer place-items-center rounded-full bg-lp-blue font-mono text-[13px] font-semibold text-hm-bg transition-transform duration-200 active:scale-95 ${ring}`}>{initials(name)}</button>
      {open && (
        <div role="menu" className={`${pop} top-full right-0 mt-2 w-[min(92vw,260px)]`}>
          <div className="border-b border-lp-line px-3 pt-2 pb-3"><p className="m-0 truncate text-[14px] font-semibold">{name}</p><p className="m-0 truncate text-[12px] text-lp-muted">{email}</p></div>
          <div className="pt-1.5">
            <Link role="menuitem" href="/app/settings" onClick={() => setOpen(false)} className={item}><Glyph name="gear" className="size-4" />Settings</Link>
            <Link role="menuitem" href="/app/accounts" onClick={() => setOpen(false)} className={item}><Icon name="link" className="size-4" />Connected accounts</Link>
            <Link role="menuitem" href="/app/welcome" onClick={() => setOpen(false)} className={item}><Icon name="sparkles" className="size-4" />Welcome tour</Link>
            <button role="menuitem" type="button" onClick={() => { setOpen(false); onLogout(); }} className={item}><Icon name="x" className="size-4" />Log out</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- phone navigation sheet ---------- */
export function MoreSheet({ open, onClose, nav, active, onNav, onLogout }: { open: boolean; onClose: () => void; nav: NavItem[]; active: (n: NavItem) => boolean; onNav: (n: NavItem, e: React.MouseEvent) => void; onLogout: () => void }) {
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [open, onClose]);
  return (
    <div className={`fixed inset-0 z-[60] min-[768px]:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <div role="dialog" aria-modal="true" aria-label="All Studio pages" inert={!open} className={`absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl border-t border-lp-line bg-hm-bg2 px-4 pt-3 pb-8 shadow-[0_-30px_80px_-20px_rgb(0_0_0/0.8)] transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-y-0" : "translate-y-full"}`}>
        <span aria-hidden="true" className="mx-auto mb-4 block h-1 w-10 rounded-full bg-hm-ink/20" />
        {(["Workspace", "Publishing", "Account"] as const).map((g) => (
          <div key={g} className="mb-4">
            <p className="m-0 mb-2 px-1 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">{g}</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
              {nav.filter((n) => n.group === g).map((n) => (
                <li key={n.key}><Link href={n.href} onClick={(e) => { onNav(n, e); onClose(); }} aria-current={active(n) ? "page" : undefined} className={`flex h-12 items-center gap-3 rounded-xl px-3.5 text-[14px] font-medium ring-1 transition-colors ${active(n) ? "bg-hm-ink/[0.1] text-hm-ink ring-lp-ink/25" : "text-lp-text2 ring-lp-line"}`}><Glyph name={n.icon} className={`size-[18px] ${active(n) ? "text-lp-sky" : ""}`} /><span className="truncate">{n.label}</span></Link></li>
              ))}
            </ul>
          </div>
        ))}
        <button type="button" onClick={() => { onClose(); onLogout(); }} className="h-12 w-full cursor-pointer rounded-xl text-[14px] font-medium text-lp-text2 ring-1 ring-lp-line">Log out</button>
      </div>
    </div>
  );
}
