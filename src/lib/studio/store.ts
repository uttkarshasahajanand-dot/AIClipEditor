import { useSyncExternalStore } from "react";
import { buildSampleProject, seedWorkspace, SAMPLE_FILE_NAME, SAMPLE_PROJECT_ID } from "./demo-data";
import { captureFrame } from "./media";
import { clipsFromUpload, hash, type GenOpts, uid } from "./mock";
import type { PlatformId } from "./platforms";
import type { Accounts, Clip, Post, Project, Source } from "./types";
import type { VideoMeta } from "./media";

/**
 * Everything the studio demo knows lives here, in the browser. Nothing is sent
 * anywhere. The first time the Studio opens it is filled with a hand-written
 * sample workspace (see demo-data.ts); after that projects, clips, posts and
 * demo connections persist in localStorage, so edits survive a refresh.
 * An uploaded video itself cannot persist (a browser object URL dies with the
 * tab), so after a refresh clips from an upload keep their saved thumbnail and
 * ask for the file again when you want to play them.
 */
export type StudioState = {
  ready: boolean;
  /** The video being added right now, before it has been analysed. Once analysed it becomes a project. */
  source: Source | null;
  projects: Project[];
  clips: Clip[];
  posts: Post[];
  accounts: Accounts;
  selection: string[];
  /** Which project the Clips screen shows: "all" or a project id. */
  projectFilter: string;
  /** Object URL of the file picked in this tab. Not persisted. */
  uploadUrl: string | null;
};

const KEY = "clipforge:studio:v3";
const NO_ACCOUNTS: Accounts = { instagram: false, tiktok: false, youtube: false, facebook: false, linkedin: false, x: false };
const SERVER: StudioState = { ready: false, source: null, projects: [], clips: [], posts: [], accounts: NO_ACCOUNTS, selection: [], projectFilter: "all", uploadUrl: null };

let state: StudioState = SERVER;
let hydrated = false;
const listeners = new Set<() => void>();

function hydrate() {
  hydrated = true;
  let saved: Partial<StudioState> | null = null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) saved = JSON.parse(raw) as Partial<StudioState>;
  } catch {
    /* ignore a corrupt save and start from the sample workspace */
  }
  if (!saved || typeof saved !== "object") {
    const seed = seedWorkspace();
    state = { ...SERVER, ready: true, ...seed };
    persist();
    return;
  }
  state = {
    ready: true,
    source: saved.source ?? null,
    projects: Array.isArray(saved.projects) ? saved.projects : [],
    clips: Array.isArray(saved.clips) ? saved.clips : [],
    posts: Array.isArray(saved.posts) ? saved.posts : [],
    accounts: { ...NO_ACCOUNTS, ...(saved.accounts ?? {}) },
    selection: Array.isArray(saved.selection) ? saved.selection : [],
    projectFilter: typeof saved.projectFilter === "string" ? saved.projectFilter : "all",
    uploadUrl: null,
  };
}

function persist() {
  try {
    const { uploadUrl, ready, ...rest } = state;
    void uploadUrl;
    void ready;
    window.localStorage.setItem(KEY, JSON.stringify(rest));
  } catch {
    /* storage full or blocked: the demo keeps working for this tab */
  }
}

function commit(next: Partial<StudioState>) {
  state = { ...state, ...next, ready: true };
  persist();
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => {
  if (!hydrated) hydrate();
  return state;
};

export const useStudio = () => useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
export const getStudio = getSnapshot;

/** The playable URL for a clip's video, or null when it came from an upload that is no longer loaded. */
export const srcFor = (src: string, uploadUrl: string | null) => (src === "upload" ? uploadUrl : src.startsWith("upload") ? null : src);

/* ---------- source and generation ---------- */

/** Picks an upload as the video to analyse. Earlier uploads lose their playable file (the browser holds one at a time) but keep their clips and thumbnails. */
export function setUpload(file: File, url: string, meta: VideoMeta) {
  if (state.uploadUrl) URL.revokeObjectURL(state.uploadUrl);
  const old = `upload:${Date.now()}`;
  commit({
    uploadUrl: url,
    source: { kind: "upload", name: file.name, size: file.size, duration: meta.duration, width: meta.width, height: meta.height },
    clips: state.clips.map((c) => (c.src === "upload" ? { ...c, src: old } : c)),
    posts: state.posts.map((p) => (p.snap.src === "upload" ? { ...p, snap: { ...p.snap, src: old } } : p)),
  });
}

/** Drops the video being added. Projects that were already analysed are not touched. */
export function clearUpload() {
  commit({ source: null });
}

/** Builds the demo clips for the uploaded video (simulated analysis result) as a new project and grabs a thumbnail for each. */
export function generateFromUpload(opts: GenOpts) {
  const s = state.source;
  if (!s || s.kind !== "upload") return;
  const id = `p-up-${uid()}`;
  const clips = clipsFromUpload(s.duration, s.name, s.size, opts).map((c) => ({ ...c, projectId: id }));
  const project: Project = {
    id, name: s.name, kind: "upload", file: s.name, cover: null, duration: s.duration, resolution: `${s.width} x ${s.height}`, sizeLabel: `${(s.size / 1048576).toFixed(s.size < 10485760 ? 1 : 0)} MB`,
    createdAt: Date.now(), status: "ready", topics: [], speakers: [], transcript: [], sentiment: "Not analysed",
    summary: "A simulated result for your own video. Clip titles, scores and caption text are placeholders: ClipForge does not listen to or watch your file in this demo.",
  };
  commit({ projects: [project, ...state.projects], clips: [...clips, ...state.clips], source: null, selection: [], projectFilter: id });
  const url = state.uploadUrl;
  if (!url) return;
  void (async () => {
    for (const c of clips) {
      const t = c.start + (c.end - c.start) * 0.3;
      const thumb = await captureFrame(url, t, 420);
      if (thumb) {
        updateClip(c.id, { thumb });
        if (c.id === clips[0].id) updateProject(id, { cover: thumb });
      }
    }
  })();
}

/** Picks the bundled sample video as the video to analyse. Clips appear after the (simulated) analysis. */
export function selectSample() {
  commit({ source: { kind: "sample", name: SAMPLE_FILE_NAME } });
}

/** Finishes the sample project: it joins the workspace with its clips, transcript and analysis. Running it again replaces that project. */
export function finishSample() {
  const { project, clips } = buildSampleProject(Date.now());
  const projects = [project, ...state.projects.filter((p) => p.id !== SAMPLE_PROJECT_ID)];
  const rest = state.clips.filter((c) => c.projectId !== SAMPLE_PROJECT_ID);
  commit({ projects, clips: [...clips, ...rest], source: null, selection: [], projectFilter: SAMPLE_PROJECT_ID });
}

/** Back to the sample workspace the demo first opened with. */
export function resetAll() {
  if (state.uploadUrl) URL.revokeObjectURL(state.uploadUrl);
  commit({ uploadUrl: null, source: null, selection: [], projectFilter: "all", ...seedWorkspace() });
}

/** An empty workspace, to show the first-run empty states. */
export function clearAll() {
  if (state.uploadUrl) URL.revokeObjectURL(state.uploadUrl);
  commit({ uploadUrl: null, source: null, projects: [], clips: [], posts: [], accounts: NO_ACCOUNTS, selection: [], projectFilter: "all" });
}

/* ---------- projects ---------- */

export function updateProject(id: string, patch: Partial<Project>) {
  commit({ projects: state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)) });
}

export function renameProject(id: string, name: string) {
  const n = name.trim().slice(0, 80);
  if (n) updateProject(id, { name: n });
}

/** Removes a project and its clips. Posts already made stay in History; scheduled ones for the removed clips are cancelled. */
export function deleteProject(id: string) {
  const gone = new Set(state.clips.filter((c) => c.projectId === id).map((c) => c.id));
  commit({
    projects: state.projects.filter((p) => p.id !== id),
    clips: state.clips.filter((c) => !gone.has(c.id)),
    selection: state.selection.filter((i) => !gone.has(i)),
    posts: state.posts.map((p) => (gone.has(p.clipId) && p.status === "scheduled" ? { ...p, status: "cancelled" as const } : p)),
    projectFilter: state.projectFilter === id ? "all" : state.projectFilter,
  });
}

export function setProjectFilter(id: string) {
  commit({ projectFilter: id });
}

/* ---------- clips ---------- */

export function updateClip(id: string, patch: Partial<Clip>) {
  commit({ clips: state.clips.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
}

/** Gives the same caption style to several clips at once. */
export function applyStyleToClips(ids: string[], style: Clip["style"]) {
  const set = new Set(ids);
  commit({ clips: state.clips.map((c) => (set.has(c.id) ? { ...c, style: { ...style } } : c)) });
}

export function deleteClips(ids: string[]) {
  const gone = new Set(ids);
  commit({
    clips: state.clips.filter((c) => !gone.has(c.id)),
    selection: state.selection.filter((i) => !gone.has(i)),
    posts: state.posts.map((p) => (gone.has(p.clipId) && p.status === "scheduled" ? { ...p, status: "cancelled" as const } : p)),
  });
}

export function setSelection(ids: string[]) {
  commit({ selection: ids });
}

export function toggleSelect(id: string) {
  commit({ selection: state.selection.includes(id) ? state.selection.filter((i) => i !== id) : [...state.selection, id] });
}

/* ---------- accounts ---------- */

export function setAccount(p: PlatformId, on: boolean) {
  commit({ accounts: { ...state.accounts, [p]: on } });
}

/* ---------- posts (all simulated) ---------- */

export type NewPost = Pick<Post, "clipId" | "platform" | "title" | "caption" | "hashtags" | "thumbUrl">;

/** Creates simulated posts. `at` = null means "publish now": they show Publishing, then resolve after a few seconds. */
export function createPosts(items: NewPost[], at: number | null) {
  const t = Date.now();
  const made: Post[] = [];
  items.forEach((it, i) => {
    const c = state.clips.find((x) => x.id === it.clipId);
    if (!c) return;
    made.push({
      ...it, id: uid() + i, clipTitle: c.title, status: at ? "scheduled" : "publishing", at: at ?? t, finishAt: at ? null : t + 3500 + ((hash(c.id + it.platform) % 5) * 900),
      error: null, createdAt: t, projectId: c.projectId,
      snap: { src: c.src, poster: c.poster, thumb: c.thumb, aspect: c.aspect, start: c.start, end: c.end, layout: c.layout, focusX: c.focusX, duration: c.srcDuration },
    });
  });
  commit({ posts: [...made, ...state.posts] });
  return made.length;
}

export function updatePost(id: string, patch: Partial<Post>) {
  commit({ posts: state.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)) });
}

export const cancelPost = (id: string) => updatePost(id, { status: "cancelled", finishAt: null });
export const rescheduleOnPost = (id: string, at: number) => updatePost(id, { status: "scheduled", at, finishAt: null, error: null });
export const retryPost = (id: string) => updatePost(id, { status: "publishing", at: Date.now(), finishAt: Date.now() + 3500, error: null });
export const deletePost = (id: string) => commit({ posts: state.posts.filter((p) => p.id !== id) });

/** Small made-up numbers for a post that just "published", so the History drawer has something to show. Labelled as simulated where shown. */
const freshMetrics = (id: string) => {
  const h = hash(id);
  const views = 240 + (h % 1800);
  return { views, likes: Math.round(views * (0.06 + (h % 5) / 100)), comments: 3 + (h % 24), shares: 2 + (h % 30) };
};

/**
 * Moves simulated posts along: a scheduled post whose time has come starts
 * "publishing", and a publishing post finishes a few seconds later. About one
 * in seven ends as a demo failure so error and retry states can be seen.
 */
export function tickPosts(now = Date.now()) {
  let changed = false;
  const posts = state.posts.map((p) => {
    if (p.status === "scheduled" && p.at <= now) {
      changed = true;
      return { ...p, status: "publishing" as const, finishAt: now + 3500 };
    }
    if (p.status === "publishing" && p.finishAt !== null && p.finishAt <= now) {
      changed = true;
      const fail = hash(p.id) % 7 === 0 && p.error === null;
      return fail
        ? { ...p, status: "failed" as const, finishAt: null, at: now, error: "Demo failure: the simulated platform rejected this post. Retry to see it succeed." }
        : { ...p, status: "published" as const, finishAt: null, at: now, error: null, metrics: p.metrics ?? freshMetrics(p.id) };
    }
    return p;
  });
  if (changed) commit({ posts });
}
