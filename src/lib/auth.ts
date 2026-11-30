import { useSyncExternalStore } from "react";

/**
 * Demo authentication, front end only. There is no server: "accounts" are
 * entries in this browser's localStorage and a session is a flag next to them.
 * Passwords are hashed with SHA-256 only so they are not stored as plain text;
 * this is NOT real security and must never be used for real accounts.
 */
export type DemoUser = { id: string; name: string; email: string; createdAt: number };
type Stored = DemoUser & { pw: string };

const USERS = "clipforge:demo-users:v1";
const SESSION = "clipforge:demo-session:v1";

export type AuthState = { ready: boolean; user: DemoUser | null };
const SERVER: AuthState = { ready: false, user: null };
let state: AuthState = SERVER;
let started = false;
const listeners = new Set<() => void>();

const readUsers = (): Stored[] => {
  try {
    const v = JSON.parse(window.localStorage.getItem(USERS) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};
const writeUsers = (u: Stored[]) => {
  try {
    window.localStorage.setItem(USERS, JSON.stringify(u));
  } catch {
    /* storage blocked: sign-up cannot persist */
  }
};

function readSession(): DemoUser | null {
  let id: string | null = null;
  try {
    id = window.localStorage.getItem(SESSION) ?? window.sessionStorage.getItem(SESSION);
  } catch {
    return null;
  }
  const u = readUsers().find((x) => x.id === id);
  return u ? { id: u.id, name: u.name, email: u.email, createdAt: u.createdAt } : null;
}

function refresh() {
  state = { ready: true, user: readSession() };
  listeners.forEach((l) => l());
}

function start() {
  started = true;
  state = { ready: true, user: readSession() };
  window.addEventListener("storage", refresh);
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snapshot = () => {
  if (!started) start();
  return state;
};

export const useAuth = () => useSyncExternalStore(subscribe, snapshot, () => SERVER);

async function sha(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`clipforge-demo:${text}`));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function open(id: string, remember: boolean) {
  try {
    window.localStorage.removeItem(SESSION);
    window.sessionStorage.removeItem(SESSION);
    (remember ? window.localStorage : window.sessionStorage).setItem(SESSION, id);
  } catch {
    /* ignore */
  }
  refresh();
}

export type AuthResult = { ok: true } | { ok: false; field?: "email" | "password" | "name"; error: string };

export async function registerDemo(name: string, email: string, password: string, remember = true): Promise<AuthResult> {
  const e = email.trim().toLowerCase();
  const users = readUsers();
  if (users.some((u) => u.email === e)) return { ok: false, field: "email", error: "A demo account with this email already exists in this browser. Log in instead." };
  const u: Stored = { id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, name: name.trim(), email: e, createdAt: Date.now(), pw: await sha(password) };
  writeUsers([...users, u]);
  open(u.id, remember);
  return { ok: true };
}

export async function loginDemo(email: string, password: string, remember = true): Promise<AuthResult> {
  const e = email.trim().toLowerCase();
  const u = readUsers().find((x) => x.email === e);
  if (!u) return { ok: false, field: "email", error: "No demo account uses this email in this browser. Create one first, or use the demo account." };
  if (u.pw !== (await sha(password))) return { ok: false, field: "password", error: "That password is not right." };
  open(u.id, remember);
  return { ok: true };
}

/** One-click demo user for visitors who just want to look around. */
export async function loginAsGuest(): Promise<void> {
  const users = readUsers();
  let u = users.find((x) => x.email === "demo@clipforge.example");
  if (!u) {
    u = { id: "u_guest", name: "Demo Creator", email: "demo@clipforge.example", createdAt: Date.now(), pw: await sha(Math.random().toString(36)) };
    writeUsers([...users, u]);
  }
  open(u.id, true);
}

export function logout() {
  try {
    window.localStorage.removeItem(SESSION);
    window.sessionStorage.removeItem(SESSION);
  } catch {
    /* ignore */
  }
  refresh();
}

export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";

/** 0 to 4. Length, mixed case, digits and symbols each add a point. */
export function passwordStrength(pw: string): { score: number; label: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  if (!pw) return { score: 0, label: "" };
  return { score: Math.max(1, s), label: ["", "Weak", "Fair", "Good", "Strong"][Math.max(1, s)] };
}
