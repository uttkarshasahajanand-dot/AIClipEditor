"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { logout, useAuth } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { useOnboarding } from "@/lib/studio/onboarding";
import { resetAll, tickPosts, useStudio } from "@/lib/studio/store";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Bell, buildNav, Glyph, isActive, MoreSheet, ProfileMenu, SearchBox, type NavItem } from "./Chrome";
import { ProfileModal } from "./ProfileModal";
import { Icon } from "./ui";
import { UserAvatar } from "./UserAvatar";

/**
 * The Studio reads the --hm-* tokens everywhere. Inside the Studio they point at the neutral graphite palette
 * (graphite surfaces, off-white ink, one champagne accent), so one change restyles every Studio screen
 * without touching the login and registration pages, which keep their own look.
 */
const THEME = {
  "--hm-bg": "#141414",
  "--hm-bg2": "#1A1A1A",
  "--hm-card": "#1F1F1F",
  "--hm-ink": "#FAFAFA",
  "--hm-lime": "#D6C3A0",
  "--hm-blue": "#D6C3A0",
  "--lp-line": "#2E2E2E",
  "--lp-text2": "#C4C4C4",
  "--lp-muted": "#8A8A8A",
  "--lp-blue": "#ECE8E0",
  "--lp-blue2": "#D6C3A0",
  "--lp-sky": "#D6C3A0",
} as CSSProperties;

/** Studio wordmark: a monochrome mark, so the Studio never shows the public site's brand colors. */
function StudioLogo({ mark = false }: { mark?: boolean }) {
  const { t } = useT();
  return (
    <Link href="/app" aria-label={t("shell.homeLabel")} className="inline-flex items-center gap-2.5 rounded-lg text-hm-ink outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2">
      <span className="grid size-8 flex-none place-items-center rounded-lg bg-lp-blue text-hm-bg"><svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg></span>
      {!mark && <span className="text-[16px] font-semibold tracking-[-0.02em]">ClipForge <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-lp-muted uppercase">Studio</span></span>}
    </Link>
  );
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";

/** App frame for the studio demo: a sidebar (an icon rail on tablets), a header with search, alerts and the account menu, tabs and a sheet on phones, a toast area and the post-simulation clock. */
export function StudioShell({ children }: { children: ReactNode }) {
  const { t } = useT();
  const path = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const auth = useAuth();
  const s = useStudio();
  const ob = useOnboarding(auth.user?.id);
  const [msg, setMsg] = useState<string | null>(null);
  const [more, setMore] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mark, setMark] = useState<{ path: string; id: string } | null>(null);
  const leaving = useRef(false);

  // Front-end route guard for the demo: signed-out visitors go to the login page. This is not real security.
  useEffect(() => {
    if (auth.ready && !auth.user && !leaving.current) router.replace(`/login?next=${encodeURIComponent(path)}`);
  }, [auth.ready, auth.user, path, router]);

  // First visit to the Studio home: new people are welcomed first. Anyone who finished or skipped goes straight in.
  useEffect(() => {
    if (!auth.user || !ob.ready || !s.ready || path !== "/app") return;
    if (!ob.profile?.done && !ob.profile?.skipped) router.replace("/app/welcome");
  }, [auth.user, ob.ready, ob.profile, s.ready, path, router]);

  useEffect(() => {
    tickPosts();
    const id = window.setInterval(() => tickPosts(), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let timer: number;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMsg(null), 3800);
    };
    window.addEventListener("cf-toast", on);
    return () => {
      window.removeEventListener("cf-toast", on);
      window.clearTimeout(timer);
    };
  }, []);

  if (!auth.ready || !auth.user) return <div style={THEME} className="grid min-h-dvh place-items-center bg-hm-bg" aria-busy="true"><span className="size-8 animate-spin rounded-full border-2 border-hm-ink/20 border-t-lp-blue2 motion-reduce:animate-none" /></div>;
  const me = auth.user;
  // The welcome tour uses the whole screen, with no sidebar or tabs.
  if (path === "/app/welcome") return <div style={THEME}>{children}</div>;

  const nav = buildNav(s.clips[0]?.id);
  const hash = typeof window === "undefined" ? "" : window.location.hash.slice(1);
  const anchor = mark && mark.path === path ? mark.id : hash === "create" || hash === "projects" ? hash : "";
  const active = (n: NavItem) => isActive(n, path, anchor);
  const current = nav.find(active);
  const scheduled = s.posts.filter((p) => p.status === "scheduled").length;
  const badge = (n: NavItem) => (n.key === "clips" && s.clips.length ? s.clips.length : n.key === "calendar" && scheduled ? scheduled : 0);
  const signOut = () => { leaving.current = true; logout(); router.replace("/"); };

  /** Create and Projects are sections of the home page. On the home page they scroll there; from anywhere else the link takes you there. */
  const onNav = (n: NavItem, e: MouseEvent) => {
    if (path !== "/app" || (!n.anchor && n.key !== "home")) return;
    e.preventDefault();
    const behavior = reduced ? "auto" : "smooth";
    if (n.anchor) {
      document.getElementById(n.anchor)?.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", `/app#${n.anchor}`);
      setMark({ path, id: n.anchor });
    } else {
      window.scrollTo({ top: 0, behavior });
      window.history.replaceState(null, "", "/app");
      setMark(null);
    }
  };
  const newProject = (e: MouseEvent) => onNav(nav[1], e);

  const groups = [["Workspace", "shell.group.workspace"], ["Publishing", "shell.group.publishing"]] as const;
  const link = (n: NavItem) => {
    const on = active(n);
    const b = badge(n);
    return (
      <Link key={n.key} href={n.href} onClick={(e) => onNav(n, e)} aria-current={on ? "page" : undefined} title={t(n.label)} className={`group relative flex h-10 items-center gap-3 rounded-lg px-3 text-[14px] font-medium transition-colors duration-200 max-[1023px]:justify-center max-[1023px]:px-0 ${on ? "bg-hm-ink/[0.09] text-hm-ink" : "text-lp-text2 hover:bg-hm-ink/[0.05] hover:text-hm-ink"} ${ring}`}>
        {on && <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-lp-blue2" />}
        <Glyph name={n.icon} className={`size-[18px] ${on ? "text-lp-sky" : "text-lp-muted group-hover:text-lp-text2"}`} />
        <span className="max-[1023px]:sr-only">{t(n.label)}</span>
        {b > 0 && <span className="ml-auto rounded-md bg-hm-ink/10 px-1.5 py-0.5 font-mono text-[11px] text-lp-text2 max-[1023px]:absolute max-[1023px]:top-1 max-[1023px]:right-1 max-[1023px]:ml-0 max-[1023px]:size-4 max-[1023px]:p-0 max-[1023px]:text-center max-[1023px]:text-[9px] max-[1023px]:leading-4">{b}</span>}
      </Link>
    );
  };

  const tab = (n: NavItem, label: string) => {
    const on = active(n);
    return (
      <Link key={n.key} href={n.href} onClick={(e) => onNav(n, e)} aria-current={on ? "page" : undefined} className={`relative flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-medium transition-colors ${on ? "text-hm-ink" : "text-lp-muted"} ${ring}`}>
        {on && <span aria-hidden="true" className="absolute top-0 h-[2px] w-8 rounded-full bg-lp-blue2" />}
        <Glyph name={n.icon} className="size-5 flex-none" /><span className="max-w-full min-w-0 truncate px-0.5">{label}</span>
      </Link>
    );
  };

  return (
    <div style={THEME} className="min-h-dvh bg-hm-bg text-hm-ink min-[768px]:pl-[76px] min-[1024px]:pl-[264px]">
      {/* sidebar: full on desktop, an icon rail on tablets */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[76px] flex-col border-r border-lp-line bg-hm-bg px-3 py-5 min-[768px]:flex min-[1024px]:w-[264px] min-[1024px]:px-4">
        <div className="flex justify-center px-2 min-[1024px]:block"><span className="min-[1024px]:hidden"><StudioLogo mark /></span><span className="hidden min-[1024px]:block"><StudioLogo /></span></div>
        <nav aria-label={t("shell.navLabel")} className="mt-8 flex flex-1 flex-col gap-6 overflow-y-auto">
          {groups.map(([g, gl]) => (
            <div key={g}>
              <p className="m-0 mb-2 hidden px-3 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase min-[1024px]:block">{t(gl)}</p>
              <div className="flex flex-col gap-0.5">{nav.filter((n) => n.group === g).map(link)}</div>
            </div>
          ))}
        </nav>
        <div className="mt-3 flex flex-col gap-0.5">{nav.filter((n) => n.group === "Account").map(link)}</div>

        <div className="mt-4 hidden rounded-xl bg-hm-card p-3 ring-1 ring-lp-line min-[1024px]:block">
          <p className="m-0 flex items-center gap-2 font-mono text-[10px] tracking-wide text-lp-sky uppercase"><span className="size-1.5 rounded-full bg-lp-blue2" />{t("shell.demo.title")}</p>
          <p className="m-0 mt-1.5 text-[12px] leading-relaxed text-lp-muted">{t("shell.demo.text")}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/app/welcome" className={`rounded text-[12px] text-lp-sky underline underline-offset-4 ${ring}`}>{t("shell.demo.tour")}</Link>
            <button type="button" onClick={() => { if (window.confirm(t("shell.demo.restoreConfirm"))) { resetAll(); window.dispatchEvent(new CustomEvent("cf-toast", { detail: t("shell.demo.restored") })); } }} className={`cursor-pointer rounded text-[12px] font-medium text-lp-text2 underline-offset-4 hover:text-hm-ink hover:underline ${ring}`}>{t("shell.demo.restore")}</button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-xl p-2 max-[1023px]:justify-center">
          <button type="button" onClick={() => setProfileOpen(true)} aria-haspopup="dialog" aria-label={t("shell.openProfile")} className={`flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg text-left transition-colors hover:bg-hm-ink/[0.06] max-[1023px]:flex-none ${ring}`}>
            <UserAvatar name={me.name} src={me.avatarUrl} />
            <span className="min-w-0 flex-1 max-[1023px]:hidden"><span className="m-0 block truncate text-[13.5px] font-semibold">{me.name}</span><span className="m-0 block truncate text-[11.5px] text-lp-muted">{me.email}</span></span>
          </button>
          <button type="button" onClick={signOut} aria-label={t("shell.logout")} title={t("shell.logout")} className={`grid size-9 flex-none cursor-pointer place-items-center rounded-lg text-lp-muted transition-colors hover:bg-hm-ink/10 hover:text-hm-ink max-[1023px]:hidden ${ring}`}><Icon name="x" className="size-4" /></button>
        </div>
      </aside>

      {/* header */}
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-lp-line bg-hm-bg/85 px-4 backdrop-blur-xl min-[768px]:px-8">
        <div className="min-[768px]:hidden"><StudioLogo mark /></div>
        <p className="m-0 hidden min-w-0 items-center gap-2 truncate text-[13.5px] text-lp-muted min-[1280px]:flex"><span>{t("shell.breadcrumb.studio")}</span><span aria-hidden="true">/</span><span className="truncate font-medium text-hm-ink">{current ? t(current.label) : t("shell.breadcrumb.studio")}</span></p>
        <div className="ml-auto flex items-center gap-2">
          <SearchBox nav={nav} clips={s.clips} projects={s.projects.map((p) => ({ id: p.id, name: p.name }))} />
          <Bell />
          <Link href="/app#create" onClick={newProject} className={`hidden h-10 items-center gap-2 rounded-xl bg-lp-blue px-4 text-[13.5px] whitespace-nowrap font-semibold text-hm-bg transition-[background-color,transform] duration-200 hover:bg-lp-blue2 active:scale-[0.97] min-[640px]:inline-flex ${ring}`}><Icon name="plus" className="size-4" />{t("shell.newProject")}</Link>
          <ProfileMenu name={me.name} email={me.email} avatarUrl={me.avatarUrl} onProfile={() => setProfileOpen(true)} onLogout={signOut} />
        </div>
      </header>

      <main id="studio-main" className="mx-auto w-full max-w-[1240px] px-4 pt-7 pb-28 min-[768px]:px-8 min-[768px]:pb-16 min-[1024px]:pt-10">{children}</main>

      {/* phone tabs: the four most used pages, and a sheet with everything */}
      <nav aria-label={t("shell.quickTabs")} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-lp-line bg-hm-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl min-[768px]:hidden">
        {tab(nav[0], t("shell.tab.home"))}
        {tab(nav[1], t("shell.tab.create"))}
        {tab(nav[3], t("shell.tab.clips"))}
        {tab(nav[5], t("shell.tab.calendar"))}
        <button type="button" aria-haspopup="dialog" aria-expanded={more} onClick={() => setMore(true)} className={`relative flex h-16 cursor-pointer flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-lp-muted ${ring}`}><Icon name="menu" className="size-5" /><span className="max-w-full min-w-0 truncate px-0.5">{t("shell.tab.more")}</span></button>
      </nav>
      <ProfileModal user={me} open={profileOpen} onClose={() => setProfileOpen(false)} />
      <MoreSheet open={more} onClose={() => setMore(false)} nav={nav} active={active} onNav={onNav} onLogout={signOut} />

      <div aria-live="polite" className={`pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-4 transition-all duration-300 motion-reduce:transition-none min-[768px]:bottom-8 ${msg ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
        <p className="m-0 max-w-[28rem] rounded-xl bg-hm-ink px-5 py-3 text-[13.5px] font-medium text-hm-bg shadow-[0_20px_50px_-10px_rgb(0_0_0/0.7)]">{msg}</p>
      </div>
    </div>
  );
}
