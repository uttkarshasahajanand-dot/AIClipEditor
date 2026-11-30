import { useSyncExternalStore } from "react";

/**
 * Browser-only storage for the AI Producer demo. There is no account or
 * backend, so projects and the names of videos added in AI Producer live in
 * localStorage on this device. Video files themselves are never stored.
 */

export type Project = { id: string; name: string; createdAt: number };
export type SavedVideo = { id: string; name: string; size: number; addedAt: number };

const KEY_PROJECTS = "clipforge:ai-producer:projects";
const KEY_VIDEOS = "clipforge:ai-producer:videos";
const MAX_VIDEOS = 50;
export const MAX_NAME = 60;

const EMPTY_PROJECTS: Project[] = [];
const EMPTY_VIDEOS: SavedVideo[] = [];

const isProject = (x: unknown): x is Project =>
  !!x && typeof x === "object" && typeof (x as Project).id === "string" && typeof (x as Project).name === "string" && typeof (x as Project).createdAt === "number";
const isVideo = (x: unknown): x is SavedVideo =>
  !!x && typeof x === "object" && typeof (x as SavedVideo).id === "string" && typeof (x as SavedVideo).name === "string" && typeof (x as SavedVideo).size === "number" && typeof (x as SavedVideo).addedAt === "number";

function load<T>(key: string, ok: (x: unknown) => x is T): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(ok) : [];
  } catch {
    return [];
  }
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Storage is blocked or full: the lists still work for this page view. */
  }
}

let projectsCache: Project[] | null = null;
let videosCache: SavedVideo[] | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== null && e.key !== KEY_PROJECTS && e.key !== KEY_VIDEOS) return;
    projectsCache = null;
    videosCache = null;
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

const getProjects = () => (projectsCache ??= load(KEY_PROJECTS, isProject));
const getVideos = () => (videosCache ??= load(KEY_VIDEOS, isVideo));

/** Newest first. Empty on the server and during hydration. */
export const useProjects = () => useSyncExternalStore(subscribe, getProjects, () => EMPTY_PROJECTS);
export const useVideos = () => useSyncExternalStore(subscribe, getVideos, () => EMPTY_VIDEOS);
/** False while rendering on the server, true in the browser. */
export const useBrowserReady = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clean = (name: string) => name.replace(/\s+/g, " ").trim().slice(0, MAX_NAME);

function writeProjects(next: Project[]) {
  projectsCache = next;
  save(KEY_PROJECTS, next);
  emit();
}
function writeVideos(next: SavedVideo[]) {
  videosCache = next;
  save(KEY_VIDEOS, next);
  emit();
}

export function createProject(name: string): Project | null {
  const n = clean(name);
  if (!n) return null;
  const project = { id: uid(), name: n, createdAt: Date.now() };
  writeProjects([project, ...getProjects()]);
  return project;
}

export function renameProject(id: string, name: string): boolean {
  const n = clean(name);
  if (!n) return false;
  writeProjects(getProjects().map((p) => (p.id === id ? { ...p, name: n } : p)));
  return true;
}

export function deleteProject(id: string) {
  writeProjects(getProjects().filter((p) => p.id !== id));
}

export function recordVideo(file: { name: string; size: number }) {
  const rest = getVideos().filter((v) => !(v.name === file.name && v.size === file.size));
  writeVideos([{ id: uid(), name: file.name, size: file.size, addedAt: Date.now() }, ...rest].slice(0, MAX_VIDEOS));
}

export function removeVideo(id: string) {
  writeVideos(getVideos().filter((v) => v.id !== id));
}

export function formatSize(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatDate(ms: number) {
  return new Date(ms).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}
