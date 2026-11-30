"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createProject, formatDate, formatSize, MAX_NAME, useProjects, useVideos } from "@/lib/producer-store";
import { FolderGlyph, PlusGlyph, SearchGlyph, SparkGlyph, VideoGlyph } from "./icons";
import { PRODUCER, projectHref, VIDEOS } from "./routes";
import { styles } from "./styles-data";

type DialogName = "new-project" | "search" | "projects" | null;
type Ui = { dialog: DialogName; open: (d: Exclude<DialogName, null>) => void; close: () => void };

const UiContext = createContext<Ui | null>(null);

export function useProducerUi(): Ui {
  const v = useContext(UiContext);
  if (!v) throw new Error("useProducerUi must be used inside ProducerUiProvider");
  return v;
}

/** A native <dialog>: focus is trapped, Escape closes it and the backdrop is built in. */
function Modal({ open, onClose, label, className, children }: { open: boolean; onClose: () => void; label: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`overflow-hidden border border-white/10 bg-[#1a1a1a] p-0 text-white shadow-[0_24px_80px_rgb(0_0_0/0.6)] backdrop:bg-black/60 backdrop:backdrop-blur-sm ${className}`}
    >
      {open ? children : null}
    </dialog>
  );
}

function NewProjectForm({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const valid = name.trim().length > 0;
  return (
    <form
      className="flex flex-col gap-4 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        const project = createProject(name);
        if (!project) return;
        onClose();
        router.push(projectHref(project.id));
      }}
    >
      <div className="flex flex-col gap-1">
        <h2 className="m-0 text-lg leading-6 font-semibold">New project</h2>
        <p className="m-0 text-sm leading-5 text-white/55">Give your project a name. You can rename it later.</p>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Project name
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={MAX_NAME}
          placeholder="e.g. Podcast highlights"
          className="h-10 rounded-[10px] border border-white/10 bg-white/5 px-3 text-sm font-normal text-white outline-none placeholder:text-white/35 focus:border-white/40"
        />
      </label>
      <p className="m-0 text-xs leading-4 text-white/45">
        Demo storage: projects are saved in this browser only (localStorage). There is no account or server, so they will not sync to other devices.
      </p>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="h-9.5 cursor-pointer rounded-[10px] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10">
          Cancel
        </button>
        <button
          type="submit"
          disabled={!valid}
          className="h-9.5 cursor-pointer rounded-[10px] bg-white px-4 text-sm font-medium text-black transition-colors duration-150 hover:bg-[#e0e0e0] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40"
        >
          Create project
        </button>
      </div>
    </form>
  );
}

type Result = { key: string; group: "Projects" | "Videos" | "Styles"; title: string; sub: string; href: string };

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const projects = useProjects();
  const videos = useVideos();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    const limit = t ? 8 : 5;
    const has = (...parts: string[]) => !t || parts.some((p) => p.toLowerCase().includes(t));
    const out: Result[] = [];
    projects
      .filter((p) => has(p.name))
      .slice(0, limit)
      .forEach((p) => out.push({ key: `p-${p.id}`, group: "Projects", title: p.name, sub: `Created ${formatDate(p.createdAt)}`, href: projectHref(p.id) }));
    videos
      .filter((v) => has(v.name))
      .slice(0, limit)
      .forEach((v) => out.push({ key: `v-${v.id}`, group: "Videos", title: v.name, sub: `${formatSize(v.size)} · added ${formatDate(v.addedAt)}`, href: VIDEOS }));
    styles
      .filter((s) => has(s.name, s.category, s.description))
      .slice(0, limit)
      .forEach((s) => out.push({ key: `s-${s.id}`, group: "Styles", title: s.name, sub: `${s.category} style`, href: `${PRODUCER}#style-gallery` }));
    return out;
  }, [q, projects, videos]);

  const active = Math.min(idx, results.length - 1);
  const groups = (["Projects", "Videos", "Styles"] as const).map((g) => ({ g, items: results.filter((r) => r.group === g) })).filter((x) => x.items.length > 0);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div className="flex max-h-[min(560px,80dvh)] flex-col">
      <div className="flex items-center gap-2 border-b border-white/10 px-4">
        <SearchGlyph size={18} />
        <input
          autoFocus
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setIdx(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setIdx(Math.min(active + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setIdx(Math.max(active - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active].href);
            }
          }}
          aria-label="Search projects, videos and styles"
          placeholder="Search projects, videos and styles"
          className="h-13 min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/40"
        />
        <kbd className="hidden rounded-md bg-white/10 px-1.5 py-0.5 text-[11px] text-white/60 md:block">Esc</kbd>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2" role="status" aria-live="polite">
        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-1 px-4 py-12 text-center">
            <p className="m-0 text-sm font-medium text-white">No results for “{q.trim()}”</p>
            <p className="m-0 text-sm text-white/50">Try a different word, or check the spelling.</p>
          </div>
        ) : (
          groups.map(({ g, items }) => (
            <div key={g} className="mb-1">
              <p className="m-0 px-2.5 pt-2 pb-1 text-xs leading-4 font-medium text-white/45">{g}</p>
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                {items.map((r) => {
                  const on = results[active]?.key === r.key;
                  return (
                    <li key={r.key}>
                      <Link
                        href={r.href}
                        onClick={onClose}
                        onMouseMove={() => setIdx(results.indexOf(r))}
                        className={`flex h-11 items-center gap-3 rounded-[10px] px-2.5 text-white transition-colors duration-100 ${on ? "bg-white/10" : ""}`}
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-white/80">
                          {r.group === "Projects" ? <FolderGlyph size={16} /> : r.group === "Videos" ? <VideoGlyph size={16} /> : <SparkGlyph size={16} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm leading-[17px] font-medium">{r.title}</span>
                          <span className="block truncate text-xs leading-4 text-white/50">{r.sub}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ProjectsSheet({ onClose, onNew }: { onClose: () => void; onNew: () => void }) {
  const projects = useProjects();
  return (
    <div className="flex max-h-[70dvh] flex-col gap-3 p-4">
      <h2 className="m-0 text-lg leading-6 font-semibold">Projects</h2>
      <ul className="m-0 flex min-h-0 list-none flex-col gap-0.5 overflow-y-auto p-0">
        {projects.length === 0 ? (
          <li className="px-2.5 py-3 text-sm text-white/50">No projects yet</li>
        ) : (
          projects.map((p) => (
            <li key={p.id}>
              <Link href={projectHref(p.id)} onClick={onClose} className="flex h-11 items-center gap-3 rounded-[10px] px-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/[0.07]">
                <FolderGlyph size={18} />
                <span className="truncate">{p.name}</span>
              </Link>
            </li>
          ))
        )}
      </ul>
      <button type="button" onClick={onNew} className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-white px-4 text-sm font-medium text-black transition-colors duration-150 hover:bg-[#e0e0e0]">
        <PlusGlyph size={16} />
        New project
      </button>
    </div>
  );
}

/** Holds which sidebar dialog is open (new project, search, project list) and the Ctrl/Cmd+K shortcut. */
export function ProducerUiProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogName>(null);
  const open = useCallback((d: Exclude<DialogName, null>) => setDialog(d), []);
  const close = useCallback(() => setDialog(null), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setDialog("search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ dialog, open, close }), [dialog, open, close]);

  return (
    <UiContext.Provider value={value}>
      {children}
      <Modal open={dialog === "new-project"} onClose={close} label="New project" className="m-auto w-[calc(100%-32px)] max-w-[440px] rounded-2xl">
        <NewProjectForm onClose={close} />
      </Modal>
      <Modal open={dialog === "search"} onClose={close} label="Search" className="mx-auto mt-[10dvh] mb-auto w-[calc(100%-32px)] max-w-[600px] rounded-2xl">
        <SearchPanel onClose={close} />
      </Modal>
      <Modal open={dialog === "projects"} onClose={close} label="Projects" className="mx-auto mt-auto mb-0 w-full max-w-none rounded-t-2xl rounded-b-none border-b-0">
        <ProjectsSheet onClose={close} onNew={() => setDialog("new-project")} />
      </Modal>
    </UiContext.Provider>
  );
}
