"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { Icon } from "@/components/studio/ui";
import { NAV_SOLUTIONS, STAGES, type Group, type Item } from "@/data/site-nav";
import { initials, logout, useAuth } from "@/lib/auth";
import { Logo } from "./shared";

type Menu = { id: string; label: string; width: number; items: Item[]; side: ReactNode; cols?: 1 | 2; custom?: boolean; groups?: Group[]; lead?: Item; layout?: "cols" | "stack" };

/**
 * Products are grouped by the order a video moves through ClipForge: make clips, refine them, publish them.
 * Every Products item opens its own page under /products.
 */
const SIDE_CARD = "flex h-full flex-col justify-between rounded-xl bg-lp-card2/70 p-4 ring-1 ring-lp-line";
const SIDE_LINK = "inline-flex items-center gap-1.5 text-[13.5px] font-medium text-lp-sky transition-[gap] duration-200 hover:gap-2.5";

const CARD_LABEL = "m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase";

const RESOURCE_GROUPS: Group[] = [
  { label: "Learn", items: [
    { label: "Learning center", text: "Learn the workflow step by step", href: "/resources/learning-center", icon: "film" },
    { label: "Blog", text: "Ideas and workflows for short-form video", href: "/resources/blog", icon: "edit" },
  ] },
];

const sideCard = (eyebrow: string, title: string, text: string, links: [string, string][], image?: ReactNode) => (
  <div className={SIDE_CARD}>
    <div>
      {image}
      <p className={CARD_LABEL}>{eyebrow}</p>
      <p className="m-0 mt-2 text-[14.5px] font-semibold">{title}</p>
      <p className="m-0 mt-1 text-[13px] leading-snug text-lp-muted">{text}</p>
    </div>
    <div className="mt-4 flex flex-col gap-2.5">{links.map(([l, h]) => <Link key={h + l} href={h} className={SIDE_LINK}>{l}<span aria-hidden="true">&rarr;</span></Link>)}</div>
  </div>
);

/** Every href is an existing route. Header: Product, Solutions, Resources, About, Pricing. Other company links live in the footer. */
const MENUS: Menu[] = [
  { id: "product", label: "Product", width: 1120, custom: true, items: STAGES.flatMap((s) => s.items), side: null },
  {
    id: "solutions", label: "Solutions", width: 760, layout: "cols",
    groups: NAV_SOLUTIONS, items: NAV_SOLUTIONS.flatMap((g) => g.items),
    side: sideCard("For teams", "Working with a team?", "Talk to us about volume, workflow and onboarding.", [["Talk to sales", "/contact"], ["All solutions", "/solutions"]]),
  },
  {
    id: "resources", label: "Resources", width: 640, layout: "stack",
    groups: RESOURCE_GROUPS, items: RESOURCE_GROUPS.flatMap((g) => g.items),
    side: sideCard("Start here", "New to ClipForge?", "Read the quick introduction, then try the demo studio.", [["Read the latest post", "/resources/blog/introducing-clipforge-preview"]]),
  },
];

const MENU_ORDER = ["product", "solutions", "resources", "about", "pricing"] as const;
/** Header items that are plain links, not menus. */
const LINKS: Record<string, { label: string; href: string }> = { about: { label: "About", href: "/about" }, pricing: { label: "Pricing", href: "/pricing" } };

function Tile({ icon }: { icon: string }) {
  return <span className="grid size-9 flex-none place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors duration-200 group-hover/i:bg-lp-blue group-hover/i:text-lp-bg group-focus-visible/i:bg-lp-blue group-focus-visible/i:text-lp-bg"><Icon name={icon} className="size-[17px]" /></span>;
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg";
const trig = `flex h-9 items-center gap-1 rounded-lg px-3 text-[14px] font-medium transition-colors duration-200 motion-reduce:transition-none ${ring}`;

function ItemLink({ it, onGo }: { it: Item; onGo: () => void }) {
  return (
    <Link href={it.href} onClick={onGo} role="menuitem" className={`group/i flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-lp-ink/[0.06] focus-visible:bg-lp-ink/[0.06] motion-reduce:transition-none ${ring}`}>
      <Tile icon={it.icon} />
      <span className="min-w-0"><span className="flex items-center gap-2 text-[14px] leading-tight font-medium text-lp-ink">{it.label}{it.badge && <span className="rounded-full bg-lp-ink/10 px-1.5 py-px font-mono text-[9.5px] font-medium tracking-wide text-lp-sky uppercase">{it.badge}</span>}</span><span className="mt-0.5 block text-[12.5px] leading-snug text-lp-muted">{it.text}</span></span>
    </Link>
  );
}


/** Menus made of labelled groups: side by side ("cols") or one under another ("stack"), with an optional lead link. */
function GroupedPanel({ m, onGo }: { m: Menu; onGo: () => void }) {
  const groups = m.groups ?? [{ label: "", items: m.items }];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_220px] gap-3">
      <div className="min-w-0">
        {m.lead && (
          <Link href={m.lead.href} onClick={onGo} role="menuitem" className={`group/i mb-2 flex items-center gap-3 rounded-xl bg-lp-card2/70 p-3 ring-1 ring-lp-line transition-colors duration-200 hover:bg-lp-card2 ${ring}`}>
            <Tile icon={m.lead.icon} />
            <span className="min-w-0 flex-1"><span className="block text-[14px] leading-tight font-semibold text-lp-ink">{m.lead.label}</span><span className="mt-0.5 block text-[12.5px] leading-snug text-lp-muted">{m.lead.text}</span></span>
            <span aria-hidden="true" className="text-lp-sky">&rarr;</span>
          </Link>
        )}
        <div className={m.layout === "cols" ? `grid gap-x-2 ${groups.length === 3 ? "grid-cols-3" : "grid-cols-2"}` : "flex flex-col gap-1"}>
          {groups.map((g) => (
            <div key={g.label || "all"} className="min-w-0">
              {g.label && <p className="m-0 mb-1 px-2.5 pt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">{g.label}</p>}
              <div className="flex flex-col gap-0.5">{g.items.map((it) => <ItemLink key={it.label} it={it} onGo={onGo} />)}</div>
            </div>
          ))}
        </div>
      </div>
      {m.side}
    </div>
  );
}

/** Staggered fade-up used when the Products menu opens. Disabled for reduced motion. */
const rise = (on: boolean, i: number) => ({
  className: `transition-[opacity,transform] duration-300 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`,
  style: { transitionDelay: on ? `${60 + i * 45}ms` : "0ms" },
});

/** The five steps of the workflow, drawn as a rail whose line fills in when the menu opens. */
const RAIL = ["Upload","Generate","Edit","Connect","Publish"];

/** The Product mega-menu: the rail across the top, three workflow columns, and a small publish queue on the right. */
function ProductPanel({ on, signedIn, onGo }: { on: boolean; signedIn: boolean; onGo: () => void }) {
  const a = rise(on, 3);
  const queue: [string, string][] = [["instagram", "Mon 09:00"], ["tiktok", "Tue 12:30"], ["youtube", "Thu 18:00"]];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_270px] gap-3">
      <div className="flex min-w-0 flex-col">
        <div {...rise(on, 0)} className={`px-3 pt-1.5 pb-3 ${rise(on, 0).className}`}>
          <p className={CARD_LABEL}>Product</p>
          <p className="m-0 mt-1.5 text-[19px] leading-tight font-semibold tracking-[-0.02em]">Upload once. Publish everywhere.</p>
        </div>
        <div aria-hidden="true" className="relative mx-3 mb-4 mt-1">
          <div className="absolute top-[5px] right-[10%] left-[10%] h-px bg-lp-line" />
          <div className="absolute top-[5px] left-[10%] h-px bg-lp-blue2 transition-[width] duration-[900ms] ease-out motion-reduce:transition-none" style={{ width: on ? "80%" : "0%", transitionDelay: on ? "120ms" : "0ms" }} />
          <div className="relative grid grid-cols-5">
            {RAIL.map((r, i) => (
              <span key={r} className="flex flex-col items-center gap-2">
                <span className={`size-[11px] rounded-full ring-4 ring-lp-bg2 transition-colors duration-500 motion-reduce:transition-none ${on ? "bg-lp-blue2" : "bg-lp-ink/25"}`} style={{ transitionDelay: on ? `${200 + i * 140}ms` : "0ms" }} />
                <span className="font-mono text-[10.5px] tracking-[0.12em] text-lp-muted uppercase">{r}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3">
          {STAGES.map((s, k) => (
            <div key={s.n} {...rise(on, k + 1)} className={`min-w-0 px-1 ${k > 0 ? "border-l border-lp-line" : ""} ${rise(on, k + 1).className}`}>
              <p className="m-0 mb-1.5 flex items-center gap-2 px-2.5 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase"><span className="text-lp-sky">{s.n}</span>{s.label}</p>
              <div className="flex flex-col gap-0.5">{s.items.map((it) => <ItemLink key={it.label} it={it} onGo={onGo} />)}</div>
            </div>
          ))}
        </div>
        <p className="m-0 mt-auto border-t border-lp-line px-3 pt-3 pb-1 text-[12.5px] text-lp-muted">Analysis, connections and publishing are simulated in this demo.</p>
      </div>

      <div {...a} className={`${SIDE_CARD} ${a.className}`}>
        <div>
          <div aria-hidden="true" className="rounded-lg bg-lp-bg p-2.5 ring-1 ring-lp-line">
            <p className={`${CARD_LABEL} mb-2`}>Publish queue</p>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {queue.map(([p, t]) => (
                <li key={p} className="flex items-center gap-2.5 rounded-md bg-lp-card2 px-2.5 py-2">
                  <PlatformIcon id={p} className="size-3.5 flex-none text-lp-text2" />
                  <span className="h-1.5 flex-1 rounded-full bg-lp-ink/15" />
                  <span className="font-mono text-[10px] text-lp-muted">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="m-0 mt-3.5 text-[14.5px] leading-snug font-semibold">Connect your accounts, then schedule the week.</p>
          <p className="m-0 mt-1 text-[12.5px] leading-snug text-lp-muted">Pick where each clip goes and when it goes out.</p>
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          <Link href={signedIn ? "/app" : "/register"} onClick={onGo} role="menuitem" className={`inline-flex h-10 items-center justify-center rounded-lg bg-lp-blue px-4 text-[14px] font-semibold text-lp-bg transition-[background-color,transform] duration-200 hover:bg-lp-blue2 active:scale-[0.97] motion-reduce:transition-none ${ring}`}>{signedIn ? "Open the studio" : "Start free"}</Link>
          <Link href="/products" onClick={onGo} role="menuitem" className={`${SIDE_LINK} justify-center rounded ${ring}`}>See all products<span aria-hidden="true">&rarr;</span></Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-width sticky navigation. Desktop menus share one panel that glides and
 * resizes under the trigger you point at (so moving between menus never closes
 * and reopens it). Menus open on hover or click, and from the keyboard with
 * Enter, Space or the arrow keys. Escape and outside clicks close them. Phones get a
 * separate full-screen sheet with accordions and pinned actions.
 */
export function Nav() {
  const { user } = useAuth();
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLElement | null>>({});
  const contents = useRef<Record<string, HTMLDivElement | null>>({});
  const closeTimer = useRef<number>(0);
  /** How the open menu was opened. A click on a menu opened by hover keeps it open; a second click closes it. */
  const via = useRef<"hover" | "click">("hover");
  const [open, setOpen] = useState<string | null>(null);
  const [geo, setGeo] = useState({ left: 0 });
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const [acct, setAcct] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  const active = MENUS.find((m) => m.id === open) ?? null;

  const place = useCallback((id: string) => {
    const m = MENUS.find((x) => x.id === id);
    const t = triggers.current[id];
    if (!m || !t) return;
    const r = t.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const w = Math.min(m.width, vw - 32);
    const center = r.left + r.width / 2;
    // The wide Products panel lines up with the page gutter (the logo's left edge) instead of the viewport edge.
    const minLeft = m.custom ? Math.max(16, (vw - 1320) / 2 + 32) : 16;
    const left = Math.min(Math.max(center - w / 2, minLeft), vw - w - 16);
    setGeo({ left });
  }, []);

  const openMenu = useCallback((id: string, focusFirst = false) => {
    window.clearTimeout(closeTimer.current);
    place(id);
    setAcct(false);
    setOpen(id);
    if (focusFirst) {
      // the panel becomes focusable once it has rendered as visible, so try a few times
      let tries = 0;
      const tryFocus = () => {
        const a = contents.current[id]?.querySelector<HTMLElement>("a");
        a?.focus();
        if (document.activeElement !== a && tries++ < 30) window.setTimeout(tryFocus, 50);
      };
      window.setTimeout(tryFocus, 30);
    }
  }, [place]);

  const closeMenu = useCallback((returnFocus = false) => {
    window.clearTimeout(closeTimer.current);
    setOpen((cur) => {
      if (cur && returnFocus) triggers.current[cur]?.focus();
      return null;
    });
  }, []);
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Measure each menu's content so the shared panel can animate to its height.
  useLayoutEffect(() => {
    const ro = new ResizeObserver((entries) => {
      setHeights((h) => {
        const n = { ...h };
        for (const e of entries) n[(e.target as HTMLElement).dataset.menu ?? ""] = Math.ceil(e.borderBoxSize?.[0]?.blockSize ?? e.contentRect.height);
        return n;
      });
    });
    Object.values(contents.current).forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!open && !acct) return;
    const down = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) {
        setOpen(null);
        setAcct(false);
      }
    };
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setAcct(false);
      }
    };
    const resize = () => setOpen(null);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [open, acct]);

  useEffect(() => {
    if (!mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileRef.current?.focus();
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => mq.matches && setMobile(false);
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
        menuBtn.current?.focus();
      }
    };
    mq.addEventListener("change", on);
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      mq.removeEventListener("change", on);
      document.removeEventListener("keydown", key);
    };
  }, [mobile]);

  const go = () => {
    setOpen(null);
    setMobile(false);
    setAcct(false);
  };

  const onTriggerKey = (id: string) => (e: KeyboardEvent) => {
    if (!LINKS[id] && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openMenu(id, true);
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const i = MENU_ORDER.indexOf(id as (typeof MENU_ORDER)[number]);
      const nxt = MENU_ORDER[(i + (e.key === "ArrowRight" ? 1 : MENU_ORDER.length - 1)) % MENU_ORDER.length];
      const el = triggers.current[nxt];
      if (el) {
        e.preventDefault();
        el.focus();
        if (open && !LINKS[nxt]) openMenu(nxt);
        else if (open) setOpen(null);
      }
    }
  };

  const onPanelKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    const links = Array.from(contents.current[open ?? ""]?.querySelectorAll<HTMLElement>("a") ?? []);
    const i = links.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      links[(i + (e.key === "ArrowDown" ? 1 : links.length - 1)) % links.length]?.focus();
    } else if (e.key === "Tab" && !e.shiftKey && i === links.length - 1) setOpen(null);
    else if (e.key === "Tab" && e.shiftKey && i === 0) {
      e.preventDefault();
      closeMenu(true);
    }
  };

  const solid = scrolled || open || acct || mobile;

  return (
    <>
    <header
      ref={header}
      onMouseLeave={() => { if (open) closeSoon(); }}
      onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      className={`lp-drop fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none ${solid ? "border-lp-line bg-lp-bg/85 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-[1320px] items-center gap-2 px-4 min-[1024px]:px-8">
        <Logo className="mr-2 flex-none min-[1024px]:mr-6" />

        <div className="hidden items-center gap-0.5 min-[1024px]:flex">
          {MENU_ORDER.map((id) => {
            const lk = LINKS[id];
            if (lk)
              return <Link key={id} ref={(el) => { triggers.current[id] = el; }} href={lk.href} onKeyDown={onTriggerKey(id)} onMouseEnter={() => open && closeSoon()} aria-current={path === lk.href ? "page" : undefined} className={`${trig} ${path === lk.href ? "text-lp-ink" : "text-lp-text2 hover:bg-lp-ink/[0.06] hover:text-lp-ink"}`}>{lk.label}</Link>;
            const m = MENUS.find((x) => x.id === id)!;
            const on = open === id;
            return (
              <button
                key={id}
                ref={(el) => { triggers.current[id] = el; }}
                type="button"
                aria-expanded={on}
                aria-haspopup="menu"
                aria-controls={`nav-${id}`}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { if (!open) via.current = "hover"; openMenu(id); } }}
                onClick={() => { if (on && via.current === "click") closeMenu(); else { via.current = "click"; openMenu(id); } }}
                onKeyDown={onTriggerKey(id)}
                className={`${trig} cursor-pointer ${on ? "bg-lp-ink/[0.07] text-lp-ink" : "text-lp-text2 hover:bg-lp-ink/[0.06] hover:text-lp-ink"}`}
              >
                {m.label}
                <svg viewBox="0 0 16 16" className={`size-3.5 text-lp-muted transition-transform duration-300 motion-reduce:transition-none ${on ? "rotate-180 text-lp-ink" : ""}`} fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Link href="/app" className={`${trig} hidden text-lp-text2 hover:bg-lp-ink/[0.06] hover:text-lp-ink min-[1024px]:flex`}>Open studio</Link>
              <div className="relative hidden min-[1024px]:block">
                <button type="button" aria-label="Account menu" aria-haspopup="menu" aria-expanded={acct} onClick={() => { setOpen(null); setAcct((v) => !v); }} className={`flex h-9 cursor-pointer items-center gap-2 rounded-full pr-2 pl-1 transition-colors duration-200 hover:bg-lp-ink/[0.06] ${ring}`}>
                  <span className="grid size-7 place-items-center rounded-full bg-lp-blue font-mono text-[11px] font-semibold text-lp-bg">{initials(user.name)}</span>
                  <svg viewBox="0 0 16 16" className={`size-3.5 text-lp-muted transition-transform duration-300 ${acct ? "rotate-180" : ""}`} fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <div role="menu" aria-label="Account" onKeyDown={(e) => { if (e.key === "Escape") setAcct(false); }} className={`absolute top-full right-0 mt-2 w-64 origin-top-right rounded-xl border border-lp-line bg-lp-bg2 p-1.5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${acct ? "visible translate-y-0 scale-100 opacity-100" : "pointer-events-none invisible -translate-y-1 scale-[0.98] opacity-0"}`}>
                  <div className="px-3 pt-2 pb-2.5"><p className="m-0 truncate text-[14px] font-semibold">{user.name}</p><p className="m-0 truncate text-[12px] text-lp-muted">{user.email}</p></div>
                  <div className="my-1 h-px bg-lp-line" />
                  {[["Open Studio", "/app", "film"], ["My Clips", "/app/clips", "scissors"], ["Calendar", "/app/calendar", "calendar"]].map(([l, h, i]) => (
                    <Link key={h} role="menuitem" href={h} tabIndex={acct ? 0 : -1} onClick={go} className={`flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-[14px] text-lp-text2 transition-colors hover:bg-lp-ink/[0.06] hover:text-lp-ink ${ring}`}><Icon name={i} className="size-4 text-lp-muted" />{l}</Link>
                  ))}
                  <div className="my-1 h-px bg-lp-line" />
                  <button type="button" role="menuitem" tabIndex={acct ? 0 : -1} onClick={() => { logout(); go(); }} className={`flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left text-[14px] text-lp-text2 transition-colors hover:bg-lp-ink/[0.06] hover:text-lp-ink ${ring}`}><Icon name="x" className="size-4 text-lp-muted" />Log out</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className={`${trig} hidden text-lp-text2 hover:bg-lp-ink/[0.06] hover:text-lp-ink min-[1024px]:flex`}>Log in</Link>
              <Link href="/register" className={`hidden h-9 items-center rounded-lg bg-lp-blue px-4 text-[14px] font-semibold text-lp-bg transition-[background-color,transform] duration-200 hover:bg-lp-blue2 active:scale-[0.97] motion-reduce:transition-none min-[1024px]:inline-flex ${ring}`}>Start free</Link>
            </>
          )}
          <button ref={menuBtn} type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="lp-mobile" onClick={() => setMobile((v) => !v)} className={`relative flex size-10 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-lp-ink/[0.06] min-[1024px]:hidden ${ring}`}>
            <span className={`absolute h-[1.5px] w-5 rounded bg-lp-ink transition-transform duration-300 motion-reduce:transition-none ${mobile ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[1.5px] w-5 rounded bg-lp-ink transition-transform duration-300 motion-reduce:transition-none ${mobile ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </nav>

      {/* shared desktop panel */}
      <div
        onKeyDown={onPanelKey}
        className="pointer-events-none absolute top-full hidden min-[1024px]:block"
        style={{ left: geo.left, width: active ? Math.min(active.width, 1288) : undefined, maxWidth: "calc(100vw - 32px)", transition: open ? "left 0.35s cubic-bezier(0.22,1,0.36,1), width 0.35s cubic-bezier(0.22,1,0.36,1)" : "none" }}
      >
        <div className={`origin-top pt-2 transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${open ? "pointer-events-auto visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}>
          <div className="relative overflow-hidden rounded-2xl border border-lp-line bg-lp-bg2 shadow-[0_30px_80px_-24px_rgb(0_0_0/0.75)] transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ height: active ? heights[active.id] : undefined }}>
            {MENUS.map((m) => {
              const on = open === m.id;
              return (
                <div
                  key={m.id}
                  id={`nav-${m.id}`}
                  data-menu={m.id}
                  role="menu"
                  aria-label={m.label}
                  ref={(el) => { contents.current[m.id] = el; }}
                  inert={!on}
                  className={`${on ? "opacity-100" : "pointer-events-none opacity-0"} absolute inset-x-0 top-0 p-3 transition-opacity duration-200 motion-reduce:transition-none`}
                  style={{ width: m.width, maxWidth: "calc(100vw - 32px)" }}
                >
                  {m.custom ? (
                    <ProductPanel on={on} signedIn={!!user} onGo={go} />
                  ) : (
                    <GroupedPanel m={m} onGo={go} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </header>

      {/* mobile sheet: outside the header, because the header blur would otherwise become its containing block */}
      <div
        id="lp-mobile"
        ref={mobileRef}
        tabIndex={-1}
        role="dialog"
        aria-label="Menu"
        inert={!mobile}
        className={`fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-lp-bg outline-none transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none min-[1024px]:hidden ${mobile ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-6">
          <ul className="m-0 list-none p-0">
            {MENU_ORDER.map((id) => {
              const lk = LINKS[id];
              if (lk) return <li key={id} className="border-b border-lp-line"><Link href={lk.href} onClick={go} aria-current={path === lk.href ? "page" : undefined} className="flex h-14 items-center text-[17px] font-medium">{lk.label}</Link></li>;
              const m = MENUS.find((x) => x.id === id)!;
              const on = acc === id;
              return (
                <li key={id} className="border-b border-lp-line">
                  <button type="button" aria-expanded={on} aria-controls={`m-${id}`} onClick={() => setAcc(on ? null : id)} className="flex h-14 w-full cursor-pointer items-center justify-between text-left text-[17px] font-medium">
                    {m.label}
                    <svg viewBox="0 0 16 16" className={`size-4 text-lp-muted transition-transform duration-300 ${on ? "rotate-180" : ""}`} fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div id={`m-${id}`} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden" inert={!on}>
                      <div className="flex flex-col gap-0.5 pb-3">
                        {(m.custom ? STAGES : [...(m.lead ? [{ n: "", label: "", items: [m.lead] }] : []), ...(m.groups ?? [{ label: "", items: m.items }]).map((g) => ({ n: "", label: g.label, items: g.items }))]).map((g) => (
                          <div key={g.n || g.label || g.items[0].label} className="flex flex-col gap-0.5">
                            {g.label && <p className="m-0 mt-3 mb-1 flex items-center gap-2 px-2 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase first:mt-1"><span className="text-lp-sky">{g.n}</span>{g.label}</p>}
                            {g.items.map((it) => (
                              <Link key={it.label} href={it.href} onClick={go} className="group/i flex min-h-14 items-center gap-3 rounded-xl p-2 active:bg-lp-ink/[0.07]">
                                <Tile icon={it.icon} />
                                <span className="min-w-0"><span className="flex items-center gap-2 text-[15px] font-medium">{it.label}{it.badge && <span className="rounded-full bg-lp-ink/10 px-1.5 py-px font-mono text-[9.5px] font-medium tracking-wide text-lp-sky uppercase">{it.badge}</span>}</span><span className="block text-[12.5px] leading-snug text-lp-muted">{it.text}</span></span>
                              </Link>
                            ))}
                          </div>
                        ))}
                        {m.custom && <p className="m-0 mt-3 px-2 text-[12px] leading-snug text-lp-muted">Analysis and publishing are simulated in this demo.</p>}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-lp-line bg-lp-bg px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {user ? (
            <>
              <Link href="/app" onClick={go} className="col-span-2 flex h-12 items-center justify-center rounded-lg bg-lp-blue text-[15px] font-semibold text-lp-bg active:bg-lp-blue2">Open Studio</Link>
              <Link href="/app/clips" onClick={go} className="flex h-12 items-center justify-center rounded-lg text-[15px] font-medium ring-1 ring-lp-line">My Clips</Link>
              <button type="button" onClick={() => { logout(); go(); }} className="flex h-12 cursor-pointer items-center justify-center rounded-lg text-[15px] font-medium ring-1 ring-lp-line">Log out</button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={go} className="flex h-12 items-center justify-center rounded-lg text-[15px] font-medium ring-1 ring-lp-line">Log in</Link>
              <Link href="/register" onClick={go} className="flex h-12 items-center justify-center rounded-lg bg-lp-blue text-[15px] font-semibold text-lp-bg active:bg-lp-blue2">Start free</Link>
            </>
          )}
        </div>
      </div>

    </>
  );
}
