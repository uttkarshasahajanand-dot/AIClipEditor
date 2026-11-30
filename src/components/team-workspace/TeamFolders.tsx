"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { useEffect, useId, useRef, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { tw, twPoster } from "./Tw";

type Folder = { id: string; name: string };
type Project = { id: string; name: string; clip: string; folder: string; day: number };

const START_FOLDERS: Folder[] = [
  { id: "fav", name: "Favorites" },
  { id: "mine", name: "My project" },
  { id: "sched", name: "Scheduled" },
];
const START_PROJECTS: Project[] = [
  { id: "p1", name: "Podcast ep. 42 highlights", clip: "podcast", folder: "fav", day: 6 },
  { id: "p2", name: "Studio tour reel", clip: "studio-vlog", folder: "mine", day: 5 },
  { id: "p3", name: "Founder talk, cut 2", clip: "ap-desk", folder: "mine", day: 4 },
  { id: "p4", name: "Launch day vlog", clip: "wall-vlog", folder: "sched", day: 3 },
  { id: "p5", name: "Interview with Sam", clip: "wall-pod2", folder: "mine", day: 2 },
  { id: "p6", name: "Weekly tips", clip: "ap-talk", folder: "sched", day: 1 },
];

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const FOLDER = "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z";

export function FoldersVisual() {
  const id = useId();
  const [folders, setFolders] = useState(START_FOLDERS);
  const [projects, setProjects] = useState(START_PROJECTS);
  const [open, setOpen] = useState<string | null>(null);
  const [sel, setSel] = useState("p1");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"new" | "name">("new");
  const [menu, setMenu] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const renameRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (renaming) renameRef.current?.select(); }, [renaming]);
  useEffect(() => {
    if (!note) return;
    const t = window.setTimeout(() => setNote(""), 2500);
    return () => window.clearTimeout(t);
  }, [note]);

  const current = projects.find((p) => p.id === sel) ?? projects[0];
  const folder = folders.find((f) => f.id === open);
  const shown = projects
    .filter((p) => p.folder === open && p.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b.day - a.day));
  const count = (fid: string) => projects.filter((p) => p.folder === fid).length;

  const startRename = (f: Folder) => { setMenu(null); setRenaming(f.id); setDraft(f.name); };
  const commit = () => {
    const v = draft.trim();
    if (renaming && v) setFolders((l) => l.map((f) => (f.id === renaming ? { ...f, name: v.slice(0, 24) } : f)));
    setRenaming(null);
  };
  const addFolder = () => {
    const f = { id: `f${Date.now().toString(36)}`, name: "New folder" };
    setFolders((l) => [...l, f].slice(0, 8));
    setRenaming(f.id);
    setDraft(f.name);
  };

  return (
    <div className="relative mx-auto h-[486px] w-full max-w-[526px] max-[420px]:h-[500px]">
      <div className="absolute top-0 left-0 h-[368px] w-[53%] overflow-hidden rounded-2xl bg-black shadow-[0_20px_60px_rgb(0_0_0/0.55)]" key={current.clip}>
        <ClipVideo {...tw(current.clip)} className="size-full" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10">
          <p className="m-0 truncate text-xs leading-4 font-semibold text-white">{current.name}</p>
          <p className="m-0 text-[10px] leading-4 text-white/60">in {folders.find((f) => f.id === current.folder)?.name ?? "—"}</p>
        </div>
      </div>

      <div className="absolute top-[13%] right-0 w-[57%] rounded-xl border border-white/10 bg-[#141416]/95 p-3 text-left shadow-[0_16px_50px_rgb(0_0_0/0.55)] backdrop-blur-md max-[420px]:w-[76%]">
        {!folder ? (
          <>
            <div className="mb-2 flex items-center justify-between">
              <p className="m-0 text-xs leading-4 font-semibold text-white">Folders</p>
              <button type="button" onClick={addFolder} className="cursor-pointer rounded-md px-1.5 py-0.5 text-[11px] whitespace-nowrap text-white/60 hover:bg-white/10 hover:text-white">+ New folder</button>
            </div>
            <ul className="m-0 flex max-h-[290px] list-none flex-col gap-1.5 overflow-y-auto p-0">
              {folders.map((f) => (
                <li key={f.id} className="relative">
                  <div className="flex h-11 items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.04] px-2.5 transition-colors hover:bg-white/[0.09]">
                    <span className={f.id === "fav" ? "text-[#ff4d6d]" : "text-white/50"}>{f.id === "fav" ? "♥" : icon(FOLDER)}</span>
                    {renaming === f.id ? (
                      <input ref={renameRef} value={draft} aria-label="Folder name" onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") setRenaming(null); }} className="min-w-0 flex-1 rounded bg-white/10 px-1.5 py-0.5 text-xs text-white outline-none" />
                    ) : (
                      <button type="button" onClick={() => { setOpen(f.id); setQ(""); setMenu(null); }} className="min-w-0 flex-1 cursor-pointer truncate text-left text-xs text-white">{f.name} <span className="text-white/35">{count(f.id)}</span></button>
                    )}
                    <button type="button" aria-label={`Options for ${f.name}`} aria-expanded={menu === f.id} onClick={() => setMenu(menu === f.id ? null : f.id)} className="cursor-pointer px-1 text-white/50 hover:text-white">⋮</button>
                  </div>
                  {menu === f.id && (
                    <div className="absolute top-10 right-1 z-10 w-32 rounded-lg border border-white/10 bg-[#1f1f22] p-1 shadow-xl">
                      <button type="button" onClick={() => startRename(f)} className="block w-full cursor-pointer rounded px-2 py-1.5 text-left text-xs text-white hover:bg-white/10">Rename</button>
                      <button type="button" onClick={() => { setMenu(null); setOpen(f.id); }} className="block w-full cursor-pointer rounded px-2 py-1.5 text-left text-xs text-white hover:bg-white/10">Open</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="mb-2 flex items-center gap-1.5">
              <button type="button" aria-label="Back to folders" onClick={() => { setOpen(null); setMenu(null); }} className="cursor-pointer rounded-md px-1.5 py-0.5 text-white/60 hover:bg-white/10 hover:text-white">‹</button>
              <p className="m-0 min-w-0 flex-1 truncate text-xs leading-4 font-semibold text-white">{folder.name}</p>
              <button type="button" onClick={() => setSort(sort === "new" ? "name" : "new")} aria-label={`Sort by ${sort === "new" ? "name" : "newest"}`} className="cursor-pointer rounded-md bg-white/[0.07] px-2 py-1 text-[10px] text-white/70 hover:bg-white/15">{sort === "new" ? "Newest" : "A–Z"} ⇅</button>
            </div>
            <label htmlFor={`${id}-q`} className="sr-only">Search projects</label>
            <input id={`${id}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" className="mb-2 h-8 w-full rounded-lg bg-white/[0.07] px-2.5 text-xs text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-white/40" />
            <ul className="m-0 flex max-h-[240px] list-none flex-col gap-1.5 overflow-y-auto p-0" aria-label={`Projects in ${folder.name}`}>
              {shown.map((p) => (
                <li key={p.id} className={`relative rounded-lg ${sel === p.id ? "ring-1 ring-white/50" : ""}`}>
                  <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-1.5 hover:bg-white/[0.09]">
                    <button type="button" onClick={() => setSel(p.id)} className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left">
                      <img src={twPoster(p.clip)} alt="" className="h-9 w-6 flex-none rounded object-cover" />
                      <span className="min-w-0"><span className="block truncate text-[11px] leading-4 font-medium text-white">{p.name}</span><span className="block text-[10px] leading-3 text-white/40">{p.day}d ago</span></span>
                    </button>
                    <button type="button" aria-label={`Options for ${p.name}`} aria-expanded={menu === p.id} onClick={() => setMenu(menu === p.id ? null : p.id)} className="cursor-pointer px-1 text-white/50 hover:text-white">⋮</button>
                  </div>
                  {menu === p.id && (
                    <div className="absolute top-9 right-1 z-10 w-36 rounded-lg border border-white/10 bg-[#1f1f22] p-2 shadow-xl">
                      <label className="block text-[10px] text-white/50" htmlFor={`${id}-mv-${p.id}`}>Move to folder</label>
                      <select id={`${id}-mv-${p.id}`} value={p.folder} onChange={(e) => { const to = folders.find((f) => f.id === e.target.value); setProjects((l) => l.map((x) => (x.id === p.id ? { ...x, folder: e.target.value } : x))); setMenu(null); setNote(`Moved to ${to?.name}`); }} className="mt-1 h-7 w-full cursor-pointer rounded bg-white/10 px-1 text-xs text-white outline-none">
                        {folders.map((f) => <option key={f.id} value={f.id} className="bg-[#1f1f22]">{f.name}</option>)}
                      </select>
                    </div>
                  )}
                </li>
              ))}
              {!shown.length && <li className="py-4 text-center text-xs text-white/35">{q ? "No projects match." : "This folder is empty."}</li>}
            </ul>
          </>
        )}
        <p role="status" className="m-0 mt-2 min-h-4 text-[11px] leading-4 text-[#3dd68c]">{note}</p>
      </div>
    </div>
  );
}
