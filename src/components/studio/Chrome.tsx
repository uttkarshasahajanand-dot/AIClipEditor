"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type RefObject } from "react";
import { useT, type Lang, type MessageKey } from "@/lib/i18n";
import { PLATFORMS } from "@/lib/studio/platforms";
import { useStudio } from "@/lib/studio/store";
import type { Clip, Post } from "@/lib/studio/types";
import { Icon, toast } from "./ui";
import { UserAvatar } from "./UserAvatar";

/* ---------- icons: the Studio set, plus a few the dashboard needs ---------- */
const EXTRA: Record<string, ReactNode> = {
  home: <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" /></>,
  bell: <><path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9m-3 3 3 3m-6-0 2 2" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  logout: <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M16 8l4 4-4 4M20 12H9" />,
  languages: <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1m14 20-5-10-5 10m2-4h6" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  shield: <path d="M12 3 5 6v5c0 4.5 2.9 8.2 7 10 4.1-1.8 7-5.5 7-10V6l-7-3Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>,
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H3" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
};
export function Glyph({ name, className = "size-[18px]" }: { name: string; className?: string }) {
  if (!EXTRA[name]) return <Icon name={name} className={className} />;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`} aria-hidden="true">{EXTRA[name]}</svg>;
}

/* ---------- navigation model ---------- */
export type NavItem = { key: string; label: MessageKey; icon: string; href: string; group: "Workspace" | "Publishing" | "Account"; anchor?: "create" | "projects" };

/** Every link goes to a page that already exists. Create and Projects are sections of Home, and the editor opens your top clip. */
export function buildNav(topClip: string | undefined): NavItem[] {
  return [
    { key: "home", label: "shell.nav.home", icon: "home", href: "/app", group: "Workspace" },
    { key: "create", label: "shell.nav.create", icon: "sparkles", href: "/app#create", group: "Workspace", anchor: "create" },
    { key: "projects", label: "shell.nav.projects", icon: "folder", href: "/app#projects", group: "Workspace", anchor: "projects" },
    { key: "clips", label: "shell.nav.clips", icon: "film", href: "/app/clips", group: "Workspace" },
    { key: "editor", label: "shell.nav.editor", icon: "scissors", href: topClip ? `/app/clips/${topClip}` : "/app/clips", group: "Workspace" },
    { key: "calendar", label: "shell.nav.calendar", icon: "calendar", href: "/app/calendar", group: "Publishing" },
    { key: "publish", label: "shell.nav.publishing", icon: "send", href: "/app/publish", group: "Publishing" },
    { key: "accounts", label: "shell.nav.accounts", icon: "link", href: "/app/accounts", group: "Publishing" },
    { key: "analytics", label: "shell.nav.analytics", icon: "chart", href: "/app/analytics", group: "Publishing" },
    { key: "settings", label: "shell.nav.settings", icon: "gear", href: "/app/settings", group: "Account" },
    { key: "help", label: "shell.nav.help", icon: "info", href: "/app/help", group: "Account" },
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
type Hit = { k: string; label: string; hint: MessageKey; href: string; icon: string };

/** Finds pages, clips and the project by name. Press / to focus it. On phones it opens as a full-width sheet. */
export function SearchBox({ nav, clips, projects }: { nav: NavItem[]; clips: Clip[]; projects: { id: string; name: string }[] }) {
  const { t } = useT();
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
      const el = e.target as HTMLElement | null;
      if (e.key === "/" && el && !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !el.isContentEditable && window.innerWidth >= 768) { e.preventDefault(); input.current?.focus(); setOpen(true); }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const needle = q.trim().toLowerCase();
  const hits = useMemo<Hit[]>(() => {
    const pages: Hit[] = nav.map((n) => ({ n, label: t(n.label) })).filter(({ label }) => !needle || label.toLowerCase().includes(needle)).map(({ n, label }) => ({ k: `p-${n.key}`, label, hint: "shell.search.hintPage", href: n.href, icon: n.icon }));
    if (!needle) return pages.slice(0, 6);
    const cl: Hit[] = clips.filter((c) => c.title.toLowerCase().includes(needle)).slice(0, 5).map((c) => ({ k: c.id, label: c.title, hint: "shell.search.hintClip", href: `/app/clips/${c.id}`, icon: "film" }));
    const pr: Hit[] = projects.filter((p) => p.name.toLowerCase().includes(needle)).slice(0, 3).map((p) => ({ k: p.id, label: p.name, hint: "shell.search.hintProject", href: "/app#projects", icon: "folder" }));
    return [...pr, ...cl, ...pages];
  }, [needle, nav, clips, projects, t]);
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
        aria-label={t("shell.search.label")}
        autoComplete="off"
        value={q}
        placeholder={t("shell.search.placeholder")}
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
    <ul id="studio-search-results" role="listbox" aria-label={t("shell.search.results")} className="m-0 flex max-h-[60vh] list-none flex-col gap-0.5 overflow-y-auto p-0">
      {hits.length === 0 && <li className="px-3 py-6 text-center text-[13.5px] text-lp-muted">{t("shell.search.empty", { query: q.trim() })}</li>}
      {hits.map((h, k) => (
        <li key={h.k} role="option" aria-selected={k === cur}>
          <button type="button" onMouseEnter={() => setI(k)} onClick={() => go(h)} className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[13.5px] transition-colors ${k === cur ? "bg-hm-ink/[0.09] text-hm-ink" : "text-lp-text2"}`}>
            <Glyph name={h.icon} className="size-4 text-lp-sky" /><span className="min-w-0 flex-1 truncate">{h.label}</span><span className="flex-none font-mono text-[10.5px] text-lp-muted uppercase">{t(h.hint)}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={wrap} className="relative min-w-0">
      <button type="button" aria-label={t("common.search")} onClick={() => { setSheet(true); window.setTimeout(() => input.current?.focus(), 30); }} className={`${iconBtn} min-[768px]:hidden`}><Glyph name="search" className="size-[18px]" /></button>
      <div className={`${sheet ? "fixed inset-x-0 top-0 z-[70] bg-hm-bg p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]" : "hidden"} min-[768px]:static min-[768px]:z-auto min-[768px]:block min-[768px]:bg-transparent min-[768px]:p-0 min-[768px]:shadow-none`}>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 min-[768px]:w-[min(34vw,420px)] min-[768px]:flex-none">{field}</div>
          {sheet && <button type="button" onClick={close} aria-label={t("shell.search.close")} className={`${iconBtn} min-[768px]:hidden`}><Icon name="x" className="size-[18px]" /></button>}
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
const when = (at: number, locale: string) => new Date(at).toLocaleString(locale, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

/** Updates about your simulated posts. Nothing is invented: the list is the post history, newest first. */
export function Bell() {
  const { t, locale } = useT();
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
      <button type="button" aria-label={unread ? t("shell.bell.labelNew", { count: unread }) : t("shell.bell.label")} aria-haspopup="dialog" aria-expanded={open} onClick={toggle} className={iconBtn}>
        <Glyph name="bell" />
        {unread > 0 && <span aria-hidden="true" className="absolute top-2 right-2.5 size-2 rounded-full bg-lp-blue2 ring-2 ring-hm-bg" />}
      </button>
      {open && (
        <div role="dialog" aria-label={t("shell.bell.label")} className={`${pop} top-full right-0 mt-2 w-[min(92vw,360px)] p-0`}>
          <p className="m-0 border-b border-lp-line px-4 py-3 text-[14px] font-semibold">{t("shell.bell.label")}</p>
          {items.length === 0 ? (
            <p className="m-0 px-4 py-8 text-center text-[13.5px] leading-relaxed text-lp-muted">{t("shell.bell.empty")}</p>
          ) : (
            <ul className="m-0 flex max-h-[320px] list-none flex-col overflow-y-auto p-1.5">
              {items.map((p) => (
                <li key={p.id} className="flex items-start gap-3 rounded-lg px-2.5 py-2.5">
                  <span className={`mt-0.5 grid size-8 flex-none place-items-center rounded-full ${p.status === "failed" ? "ring-1 ring-hm-ink/40 text-hm-ink" : "bg-hm-ink/10 text-lp-sky"}`}><Icon name={p.status === "failed" ? "alert" : p.status === "published" ? "check" : p.status === "scheduled" ? "calendar" : "send"} className="size-4" /></span>
                  <span className="min-w-0"><span className="block truncate text-[13.5px] font-medium">{p.clipTitle}</span><span className="block text-[12px] text-lp-muted">{t("shell.bell.statusOn", { status: t(`status.${p.status}`), platform: PLATFORMS[p.platform].short })}</span><span className="block font-mono text-[10.5px] text-lp-muted">{when(eventAt(p), locale)}</span></span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/app/history" onClick={() => setOpen(false)} className="block border-t border-lp-line px-4 py-3 text-[13px] font-medium text-lp-sky hover:underline">{t("shell.bell.viewAll")}</Link>
        </div>
      )}
    </div>
  );
}

/* ---------- profile ---------- */
export function ProfileMenu({ name, email, avatarUrl, onProfile, onLogout }: { name: string; email: string; avatarUrl?: string | null; onProfile?: () => void; onLogout: () => void }) {
  const { t, tm, lang, locale, languages, setLang } = useT();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const langItem = useRef<HTMLButtonElement>(null);
  const subMenu = useRef<HTMLDivElement>(null);

  // Language names in the current interface language (for example "Allemand" in French), shown next to the native name.
  const displayNames = useMemo(() => {
    try {
      return new Intl.DisplayNames([locale], { type: "language" });
    } catch {
      return null;
    }
  }, [locale]);
  const currentName = languages.find((l) => l.code === lang)?.name ?? lang;
  useDismiss(wrap, open, () => setOpen(false));

  // Opening moves focus to the first item, so the keyboard works straight away.
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, [open]);

  // When the language list opens, focus moves to the chosen language.
  useEffect(() => {
    if (sub) subMenu.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
  }, [sub]);

  const keys = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (subMenu.current?.contains(e.target as Node)) return; // the language list handles its own keys
    const items = Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    const go = (i: number) => { e.preventDefault(); items[(i + items.length) % items.length]?.focus(); };
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
    else if (e.key === "ArrowRight" && document.activeElement === langItem.current) { e.preventDefault(); setSub(true); }
    else if (e.key === "Escape") {
      if (sub && document.activeElement === langItem.current) { e.stopPropagation(); setSub(false); } // close only the list first
      else trigger.current?.focus();
    }
    else if (e.key === "Tab") setOpen(false);
  };

  const subKeys = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const opts = Array.from(subMenu.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []);
    const at = opts.indexOf(document.activeElement as HTMLElement);
    const go = (i: number) => { e.preventDefault(); e.stopPropagation(); opts[(i + opts.length) % opts.length]?.focus(); };
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(opts.length - 1);
    else if (e.key === "ArrowLeft" || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setSub(false); langItem.current?.focus(); }
  };

  /** Uses the same setLang as Settings > Preferences: the screen switches at once and the choice is saved to the account. */
  const choose = async (code: Lang) => {
    setOpen(false);
    if (code === lang) return;
    const r = await setLang(code);
    if (!r.ok) toast(tm(r.error));
  };

  const item = "flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[13.5px] text-lp-text2 transition-colors hover:bg-hm-ink/[0.08] hover:text-hm-ink focus-visible:bg-hm-ink/[0.08] focus-visible:text-hm-ink focus-visible:outline-none";
  const tag = (label: string) => <span className="ml-auto flex-none rounded-full bg-hm-ink/10 px-2 py-0.5 font-mono text-[10px] tracking-wide text-lp-muted uppercase">{label}</span>;
  const close = () => setOpen(false);

  return (
    <div ref={wrap} className="relative">
      <button ref={trigger} type="button" aria-label={t("shell.menu.accountFor", { name })} aria-haspopup="menu" aria-expanded={open} onClick={() => { setSub(false); setOpen((o) => !o); }} className={`cursor-pointer rounded-full transition-transform duration-200 active:scale-95 ${ring}`}><UserAvatar name={name} src={avatarUrl} /></button>
      {open && (
        <div ref={menu} role="menu" aria-label={t("shell.menu.account")} onKeyDown={keys} className={`${pop} top-full right-0 mt-2 max-h-[calc(100dvh-5rem)] w-[min(92vw,280px)] overflow-y-auto p-0`}>
          <div className="flex items-center gap-3 border-b border-lp-line px-4 py-3.5">
            <UserAvatar name={name} src={avatarUrl} />
            <div className="min-w-0"><p className="m-0 truncate text-[14px] font-semibold">{name}</p><p className="m-0 truncate text-[12px] text-lp-muted">{email}</p></div>
          </div>
          <div className="p-1.5">
            {onProfile && <button role="menuitem" type="button" onClick={() => { close(); onProfile(); }} className={item}><Glyph name="user" className="size-4" />{t("shell.menu.profile")}</button>}
            <Link role="menuitem" href="/app/settings" onClick={close} className={item}><Glyph name="gear" className="size-4" />{t("shell.menu.settings")}</Link>
            <Link role="menuitem" href="/app/settings#plan" onClick={close} className={item}><Icon name="sparkles" className="size-4" />{t("shell.menu.subscription")}{tag(t("plan.free"))}</Link>
            <button ref={langItem} role="menuitem" type="button" aria-haspopup="menu" aria-expanded={sub} onClick={() => setSub((v) => !v)} className={item}>
              <Glyph name="languages" className="size-4" />
              {t("shell.menu.language")}
              <span lang={lang} className="ml-auto min-w-0 truncate text-[12.5px] text-lp-muted">{currentName}</span>
              <Icon name="chevR" className={`size-3.5 flex-none text-lp-muted transition-transform duration-200 motion-reduce:transition-none ${sub ? "rotate-90" : ""}`} />
            </button>
            {sub && (
              <div ref={subMenu} role="menu" aria-label={t("shell.menu.languageList")} onKeyDown={subKeys} className="mt-0.5 mb-1 ml-5 border-l border-lp-line pl-1.5">
                {languages.map((l) => {
                  const other = displayNames?.of(l.code);
                  const chosen = l.code === lang;
                  return (
                    <button key={l.code} type="button" role="menuitemradio" aria-checked={chosen} onClick={() => void choose(l.code)} className={`${item} !h-auto min-h-9 gap-2.5 py-1.5 text-[13px] ${chosen ? "text-hm-ink" : ""}`}>
                      <span className="grid size-4 flex-none place-items-center">{chosen && <Icon name="check" className="size-4 text-lp-sky" />}</span>
                      <span lang={l.code} className="min-w-0">{l.name}</span>
                      {other && other.toLowerCase() !== l.name.toLowerCase() && <span className="ml-auto flex-none text-[11.5px] text-lp-muted">{other}</span>}
                    </button>
                  );
                })}
              </div>
            )}
            <Link role="menuitem" href="/app/accounts" onClick={close} className={item}><Icon name="link" className="size-4" />{t("shell.menu.connected")}{tag(t("common.demo"))}</Link>
          </div>
          <div className="border-t border-lp-line p-1.5">
            <Link role="menuitem" href="/app/help" onClick={close} className={item}><Icon name="info" className="size-4" />{t("shell.menu.help")}</Link>
          </div>
          <div className="border-t border-lp-line p-1.5">
            <button role="menuitem" type="button" onClick={() => { close(); onLogout(); }} className={item}><Glyph name="logout" className="size-4" />{t("shell.logout")}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- phone navigation sheet ---------- */
export function MoreSheet({ open, onClose, nav, active, onNav, onLogout }: { open: boolean; onClose: () => void; nav: NavItem[]; active: (n: NavItem) => boolean; onNav: (n: NavItem, e: React.MouseEvent) => void; onLogout: () => void }) {
  const { t } = useT();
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
      <div role="dialog" aria-modal="true" aria-label={t("shell.allPages")} inert={!open} className={`absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl border-t border-lp-line bg-hm-bg2 px-4 pt-3 pb-8 shadow-[0_-30px_80px_-20px_rgb(0_0_0/0.8)] transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-y-0" : "translate-y-full"}`}>
        <span aria-hidden="true" className="mx-auto mb-4 block h-1 w-10 rounded-full bg-hm-ink/20" />
        {([["Workspace", "shell.group.workspace"], ["Publishing", "shell.group.publishing"], ["Account", "shell.group.account"]] as const).map(([g, gl]) => (
          <div key={g} className="mb-4">
            <p className="m-0 mb-2 px-1 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">{t(gl)}</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
              {nav.filter((n) => n.group === g).map((n) => (
                <li key={n.key}><Link href={n.href} onClick={(e) => { onNav(n, e); onClose(); }} aria-current={active(n) ? "page" : undefined} className={`flex h-12 items-center gap-3 rounded-xl px-3.5 text-[14px] font-medium ring-1 transition-colors ${active(n) ? "bg-hm-ink/[0.1] text-hm-ink ring-lp-ink/25" : "text-lp-text2 ring-lp-line"}`}><Glyph name={n.icon} className={`size-[18px] ${active(n) ? "text-lp-sky" : ""}`} /><span className="min-w-0 truncate">{t(n.label)}</span></Link></li>
              ))}
            </ul>
          </div>
        ))}
        <button type="button" onClick={() => { onClose(); onLogout(); }} className="h-12 w-full cursor-pointer rounded-xl text-[14px] font-medium text-lp-text2 ring-1 ring-lp-line">{t("shell.logout")}</button>
      </div>
    </div>
  );
}
