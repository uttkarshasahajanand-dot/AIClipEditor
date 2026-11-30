"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { useProjects } from "@/lib/producer-store";
import { ChevronGlyph, FolderGlyph, HomeGlyph, PlusGlyph, SearchGlyph, SparkGlyph, UserGlyph, VideoGlyph } from "./icons";
import { ProducerUiProvider, useProducerUi } from "./ProducerUi";
import { PRODUCER, projectHref, SIGN_IN, VIDEOS } from "./routes";

const row =
  "group flex h-9.5 w-full cursor-pointer items-center gap-1.5 rounded-[10px] px-2.5 text-left text-sm leading-[17px] font-medium transition-colors duration-150 ease-[ease]";
const idle = "text-white/70 hover:bg-white/[0.06] hover:text-white";
const on = "bg-white/10 text-white";
const rail = "md:justify-center xl:justify-start";

function useActive() {
  const path = usePathname();
  const { dialog } = useProducerUi();
  const projectId = /\/projects\/([^/]+)/.exec(path)?.[1] ?? null;
  return {
    producer: path === PRODUCER,
    videos: path.startsWith(VIDEOS),
    signIn: path.startsWith(SIGN_IN),
    search: dialog === "search",
    projectId,
  };
}

/**
 * Left sidebar: 240px from 1280px, a 62px icon rail from 768px, replaced by a
 * header and a tab bar on phones. Near-black with a subtle right border.
 * Home goes to the ClipForge homepage; My videos, Search (a dialog, also
 * Ctrl/Cmd+K), the project list and Sign in are all real.
 */
function Sidebar() {
  const a = useActive();
  const { open } = useProducerUi();
  const projects = useProjects();
  const [projectsOpen, setProjectsOpen] = useState(true);

  return (
    <aside aria-label="AI Producer" className="hidden shrink-0 border-r border-white/[0.08] bg-[#101010] md:block md:w-[62px] xl:w-60">
      <div className="flex h-full flex-col gap-4 overflow-hidden p-3">
        <div className="flex h-9.5 shrink-0 items-center">
          <Link href="/" aria-label="ClipForge AI home" className="grid size-9.5 shrink-0 place-items-center rounded-[10px] text-white transition-colors duration-150 hover:bg-white/[0.07]">
            <LogoMark className="size-7" />
          </Link>
          <Link
            href={PRODUCER}
            aria-current={a.producer ? "page" : undefined}
            className="ml-1 hidden min-w-0 flex-1 flex-col leading-none text-white transition-opacity duration-150 hover:opacity-80 xl:flex"
          >
            <span className="text-[9px] leading-3 font-medium tracking-wide text-white/70">ClipForge</span>
            <span className="text-[17px] leading-[19px] font-semibold tracking-[-0.02em]">AI Producer</span>
          </Link>
        </div>

        <nav aria-label="Producer" className="flex flex-col gap-0.5">
          <Link href="/" title="Home" className={`${row} ${idle} ${rail}`}>
            <span className="grid size-4.5 shrink-0 place-items-center">
              <HomeGlyph />
            </span>
            <span className="hidden flex-1 truncate px-0.5 xl:block">Home</span>
          </Link>
          <Link href={VIDEOS} title="My videos" aria-current={a.videos ? "page" : undefined} className={`${row} ${a.videos ? on : idle} ${rail}`}>
            <span className="grid size-4.5 shrink-0 place-items-center">
              <VideoGlyph />
            </span>
            <span className="hidden flex-1 truncate px-0.5 xl:block">My videos</span>
          </Link>
          <button type="button" title="Search" aria-label="Search" aria-pressed={a.search} onClick={() => open("search")} className={`${row} ${a.search ? on : idle} ${rail}`}>
            <span className="grid size-4.5 shrink-0 place-items-center">
              <SearchGlyph />
            </span>
            <span className="hidden flex-1 truncate px-0.5 xl:block">Search</span>
            <span className="hidden shrink-0 px-0.5 text-xs leading-[15px] text-white/45 xl:block">⌘K</span>
          </button>
          <Link href="/features/clipanything" title="ClipAnything" className={`${row} ${idle} ${rail}`}>
            <span className="grid size-4.5 shrink-0 place-items-center">
              <SparkGlyph />
            </span>
            <span className="hidden flex-1 truncate px-0.5 xl:block">ClipAnything</span>
          </Link>
        </nav>

        {/* Projects: full list from 1280px */}
        <div className="hidden min-h-0 flex-1 flex-col xl:flex">
          <div className="flex shrink-0 items-center justify-between pr-1">
            <button
              type="button"
              aria-expanded={projectsOpen}
              onClick={() => setProjectsOpen((v) => !v)}
              className="flex cursor-pointer items-center gap-1 rounded-[10px] px-2.5 py-1.5 text-sm leading-[17px] font-medium whitespace-nowrap text-white/50 transition-colors duration-150 hover:text-white"
            >
              Projects
              <ChevronGlyph className={`transition-transform duration-150 ${projectsOpen ? "" : "-rotate-90"}`} />
            </button>
            <button
              type="button"
              aria-label="New project"
              title="New project"
              onClick={() => open("new-project")}
              className="grid size-7 cursor-pointer place-items-center rounded-lg text-white/60 transition-colors duration-150 hover:bg-white/[0.07] hover:text-white"
            >
              <PlusGlyph size={16} />
            </button>
          </div>
          {projectsOpen && (
            <ul className="m-0 flex min-h-0 flex-1 list-none flex-col gap-0.5 overflow-y-auto p-0 [scrollbar-width:thin]">
              {projects.length === 0 && <li className="px-2.5 py-2 text-sm leading-[17px] font-medium text-white/40">No projects yet</li>}
              {projects.map((p) => {
                const current = a.projectId === p.id;
                return (
                  <li key={p.id}>
                    <Link href={projectHref(p.id)} aria-current={current ? "page" : undefined} className={`${row} ${current ? on : idle}`}>
                      <span className="grid size-4.5 shrink-0 place-items-center">
                        <FolderGlyph size={16} />
                      </span>
                      <span className="flex-1 truncate px-0.5">{p.name}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <button type="button" onClick={() => open("new-project")} className={`${row} text-white/50 hover:bg-white/[0.06] hover:text-white`}>
                  <span className="grid size-4.5 shrink-0 place-items-center">
                    <PlusGlyph size={16} />
                  </span>
                  <span className="flex-1 truncate px-0.5">Add project</span>
                </button>
              </li>
            </ul>
          )}
        </div>

        {/* Projects: icon rail on tablets */}
        <div className="flex min-h-0 flex-1 flex-col items-center gap-1 overflow-y-auto [scrollbar-width:none] max-md:hidden xl:hidden">
          <div className="my-1 h-px w-6 shrink-0 bg-white/10" aria-hidden="true" />
          {projects.map((p) => {
            const current = a.projectId === p.id;
            return (
              <Link
                key={p.id}
                href={projectHref(p.id)}
                title={p.name}
                aria-label={`Project: ${p.name}`}
                aria-current={current ? "page" : undefined}
                className={`grid size-9.5 shrink-0 place-items-center rounded-[10px] text-sm font-semibold uppercase transition-colors duration-150 ${current ? on : idle}`}
              >
                {p.name.charAt(0)}
              </Link>
            );
          })}
          <button type="button" title="New project" aria-label="New project" onClick={() => open("new-project")} className={`${row} ${idle} size-9.5 shrink-0 justify-center px-0`}>
            <PlusGlyph />
          </button>
        </div>

        <div className="mt-auto flex shrink-0 flex-col gap-2">
          <Link
            href={SIGN_IN}
            title="Sign in"
            aria-current={a.signIn ? "page" : undefined}
            className={`inline-flex h-9.5 shrink-0 cursor-pointer items-center justify-center rounded-[10px] px-3 text-sm leading-[17px] font-medium transition-colors duration-200 ease-[ease] max-xl:size-9.5 max-xl:self-center max-xl:rounded-full max-xl:px-0 ${
              a.signIn ? "bg-white/15 text-white" : "bg-white text-black hover:bg-[#e0e0e0]"
            }`}
          >
            <span className="hidden xl:inline">Sign in</span>
            <span className="xl:hidden">
              <UserGlyph />
            </span>
            <span className="sr-only xl:hidden">Sign in</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

function MobileHeader() {
  const a = useActive();
  return (
    <div className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 bg-gradient-to-b from-[#121212] via-[#121212]/95 to-transparent px-4 py-2 md:hidden">
      <Link href={PRODUCER} aria-label="AI Producer" className="flex h-10 min-w-0 items-center gap-2 px-1.5 text-white">
        <LogoMark className="size-7" />
        <span className="flex flex-col leading-none">
          <span className="text-[9px] leading-3 font-medium tracking-wide text-white/70">ClipForge</span>
          <span className="text-[17px] leading-[19px] font-semibold tracking-[-0.02em]">AI Producer</span>
        </span>
      </Link>
      <Link
        href={SIGN_IN}
        aria-current={a.signIn ? "page" : undefined}
        className={`inline-flex h-9.5 shrink-0 items-center justify-center rounded-full px-3 text-sm leading-[17px] font-medium transition-colors duration-200 ${a.signIn ? "bg-white/15 text-white" : "bg-white text-black hover:bg-[#e0e0e0]"}`}
      >
        Sign in
      </Link>
    </div>
  );
}

/** Floating tab bar on phones, in place of the sidebar. */
function TabBar() {
  const a = useActive();
  const { open, dialog } = useProducerUi();
  const item = "flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] leading-[14px] font-medium transition-colors duration-150";
  return (
    <nav
      aria-label="Producer tabs"
      className="fixed bottom-3 left-1/2 z-30 flex h-[62px] w-[min(352px,calc(100vw-24px))] -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/10 bg-[#1c1c1c]/95 p-1.5 shadow-[0_8px_32px_rgb(0_0_0/0.5)] md:hidden"
    >
      <Link href="/" className={`${item} ${idle}`}>
        <HomeGlyph size={20} />
        Home
      </Link>
      <Link href={VIDEOS} aria-current={a.videos ? "page" : undefined} className={`${item} ${a.videos ? on : idle}`}>
        <VideoGlyph size={20} />
        Videos
      </Link>
      <button type="button" aria-pressed={a.search} onClick={() => open("search")} className={`${item} cursor-pointer ${a.search ? on : idle}`}>
        <SearchGlyph size={20} />
        Search
      </button>
      <button type="button" aria-pressed={dialog === "projects" || a.projectId !== null} onClick={() => open("projects")} className={`${item} cursor-pointer ${dialog === "projects" || a.projectId ? on : idle}`}>
        <FolderGlyph size={20} />
        Projects
      </button>
    </nav>
  );
}

/**
 * The AI Producer application shell: a fixed near-black sidebar on the left
 * and a rounded #121212 panel that scrolls on its own. It lives in the route
 * layout, so the sidebar stays mounted while the pages inside change.
 */
export function ProducerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement>(null);

  /* The panel (not the window) scrolls: start each page at the top. */
  useEffect(() => {
    if (!window.location.hash) scrollRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ProducerUiProvider>
      <div className="fixed inset-0 flex bg-[#101010] text-white">
        <Sidebar />
        <div className="h-full min-w-0 flex-1 md:p-2">
          <div
            ref={scrollRef}
            data-producer-scroll
            className="relative isolate h-full w-full overflow-x-hidden overflow-y-auto bg-[#121212] max-md:pb-24 md:rounded-3xl"
          >
            <MobileHeader />
            {children}
          </div>
        </div>
        <TabBar />
      </div>
    </ProducerUiProvider>
  );
}
