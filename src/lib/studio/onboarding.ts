import { useSyncExternalStore } from "react";
import type { PlatformId } from "./platforms";

/**
 * First-run onboarding, front end only. Each signed-in user's answers and whether they finished (or skipped) live in this
 * browser's localStorage, next to the demo accounts. Nothing is sent anywhere.
 */
export type Profile = { goals: string[]; platforms: PlatformId[]; done: boolean; skipped: boolean; at: number };
type Book = Record<string, Profile>;
export type OnboardingState = { ready: boolean; book: Book };

const KEY = "clipforge:onboarding:v1";
const SERVER: OnboardingState = { ready: false, book: {} };
let state: OnboardingState = SERVER;
let started = false;
const listeners = new Set<() => void>();

const read = (): Book => {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Book) : {};
  } catch {
    return {};
  }
};

const commit = (book: Book) => {
  state = { ready: true, book };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(book));
  } catch {
    /* storage blocked: the answers last for this visit only */
  }
  listeners.forEach((l) => l());
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snapshot = () => {
  if (!started) {
    started = true;
    state = { ready: true, book: read() };
    window.addEventListener("storage", () => {
      state = { ready: true, book: read() };
      listeners.forEach((l) => l());
    });
  }
  return state;
};

/** The saved onboarding profile for a user, or null when they have not started. `ready` is false until the browser has been read. */
export function useOnboarding(userId: string | undefined): { ready: boolean; profile: Profile | null } {
  const s = useSyncExternalStore(subscribe, snapshot, () => SERVER);
  return { ready: s.ready, profile: userId ? s.book[userId] ?? null : null };
}

const base: Profile = { goals: [], platforms: [], done: false, skipped: false, at: 0 };

/** Saves answers without finishing, so a refresh keeps them. */
export function saveProfile(userId: string, patch: Partial<Pick<Profile, "goals" | "platforms">>) {
  const cur = snapshot().book[userId] ?? base;
  commit({ ...snapshot().book, [userId]: { ...cur, ...patch, at: Date.now() } });
}

/** Forgets a user's onboarding answers, so the welcome tour starts fresh. */
export function resetOnboarding(userId: string) {
  const { [userId]: _gone, ...rest } = snapshot().book;
  void _gone;
  commit(rest);
}

/** Marks onboarding as finished. `skipped` records that the user left early. */
export function finishOnboarding(userId: string, skipped = false) {
  const cur = snapshot().book[userId] ?? base;
  commit({ ...snapshot().book, [userId]: { ...cur, done: !skipped, skipped, at: Date.now() } });
}
