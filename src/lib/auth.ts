import { useSyncExternalStore } from "react";

/**
 * Demo authentication, front end only. There is no server: "accounts" are
 * entries in this browser's localStorage and a session is a flag next to them.
 * Passwords are hashed with SHA-256 only so they are not stored as plain text;
 * this is NOT real security and must never be used for real accounts.
 */
export type DemoUser = {
  id: string;
  name: string;
  email: string;
  createdAt: number;
  signInMethod?: string;
  /** Cloudinary picture URL, or null/absent when the user has none. Display only. */
  avatarUrl?: string | null;
  username?: string | null;
  bio?: string | null;
  website?: string | null;
  location?: string | null;
  preferences?: UserPreferences;
};
export type NotificationPrefs = { productUpdates: boolean | null; publishing: boolean | null; tips: boolean | null };
export type UserPreferences = { language: string | null; notifications: NotificationPrefs };
type Stored = DemoUser & { pw: string };

const str = (v: unknown) => (typeof v === "string" ? v : null);
const bool = (v: unknown) => (typeof v === "boolean" ? v : null);

/** The optional profile fields of a user object from our own API, with anything missing or odd turned into null. */
function serverExtras(u: Record<string, unknown>) {
  const p = (u.preferences ?? {}) as { language?: unknown; notifications?: Record<string, unknown> | null };
  const n = p.notifications ?? {};
  return {
    avatarUrl: str(u.avatarUrl),
    username: str(u.username),
    bio: str(u.bio),
    website: str(u.website),
    location: str(u.location),
    preferences: { language: str(p.language), notifications: { productUpdates: bool(n.productUpdates), publishing: bool(n.publishing), tips: bool(n.tips) } },
  };
}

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
    id =
      window.localStorage.getItem(SESSION) ??
      window.sessionStorage.getItem(SESSION);
  } catch {
    return null;
  }

  const u = readUsers().find((x) => x.id === id);

  return u
    ? {
        id: u.id,
        name: u.name,
        email: u.email,
        createdAt: u.createdAt,
        signInMethod: u.signInMethod,
        avatarUrl: u.avatarUrl ?? null,
        username: u.username ?? null,
        bio: u.bio ?? null,
        website: u.website ?? null,
        location: u.location ?? null,
        preferences: u.preferences,
      }
    : null;
}
function refresh() {
  state = { ready: true, user: readSession() };
  listeners.forEach((l) => l());
}

function start() {
  started = true;
  state = { ready: false, user: null };

  window.addEventListener("storage", refresh);

  void fetch("/api/auth/me", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  })
    .then(async (res) => {
      if (!res.ok) {
        refresh();
        return;
      }

      const data = await res.json();
      const u = data?.user;

      if (
        !u ||
        typeof u.id !== "string" ||
        typeof u.name !== "string" ||
        typeof u.email !== "string"
      ) {
        refresh();
        return;
      }

      const created = typeof u.createdAt === "string"
        ? Date.parse(u.createdAt)
        : NaN;

      const mirrored: Stored = {
  id: u.id,
  name: u.name,
  email: u.email.toLowerCase(),
  createdAt: Number.isFinite(created) ? created : Date.now(),
  signInMethod:
    typeof u.signInMethod === "string"
      ? u.signInMethod
      : "Email and password",
  ...serverExtras(u),
  pw: "!",
};

      writeUsers([
        ...readUsers().filter(
          (x) => x.id !== mirrored.id && x.email !== mirrored.email
        ),
        mirrored,
      ]);

      open(mirrored.id, true);
    })
    .catch(() => refresh());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snapshot = () => {
  if (!started) start();
  return state;
};

export const useAuth = () =>
  useSyncExternalStore(subscribe, snapshot, () => SERVER);

export async function updateProfileWithApi(
  name: string
): Promise<AuthResult> {
  try {
    const response = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      body: JSON.stringify({ name }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        error:
          typeof data.error === "string"
            ? data.error
            : "Could not update your profile.",
      };
    }

    const u = data.user;

    if (
      !u ||
      typeof u.id !== "string" ||
      typeof u.name !== "string" ||
      typeof u.email !== "string"
    ) {
      return {
        ok: false,
        error: "Invalid server response.",
      };
    }

    const created =
      typeof u.createdAt === "string"
        ? Date.parse(u.createdAt)
        : NaN;

    const updatedUser: Stored = {
      id: u.id,
      name: u.name,
      email: u.email.toLowerCase(),
      createdAt: Number.isFinite(created) ? created : Date.now(),
      signInMethod:
        typeof u.signInMethod === "string"
          ? u.signInMethod
          : "Email and password",
      ...serverExtras(u),
      pw: "!",
    };

    writeUsers([
      ...readUsers().filter((x) => x.id !== updatedUser.id),
      updatedUser,
    ]);

    refresh();

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Could not reach the server. Please try again.",
    };
  }
}

export type ProfilePatch = Partial<{ name: string; username: string; bio: string; website: string; location: string; preferences: { language?: string; notifications?: Partial<Record<keyof NotificationPrefs, boolean>> } }>;
export type ProfileResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

/** Saves any of name, username, bio, website, location and preferences. An empty string clears username, bio, website or location. */
export async function saveProfileWithApi(patch: ProfilePatch): Promise<ProfileResult> {
  let res: Response;
  try {
    res = await fetch("/api/auth/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(patch) });
  } catch {
    return { ok: false, error: "Could not reach the server. Please try again." };
  }
  let data: { error?: unknown; fields?: Record<string, unknown>; user?: Record<string, unknown> } | null = null;
  try {
    data = await res.json();
  } catch {
    /* handled below */
  }
  if (!res.ok) {
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(data?.fields ?? {})) if (typeof v === "string") fields[k] = v;
    return { ok: false, error: typeof data?.error === "string" ? data.error : "Could not update your profile.", fields };
  }
  const u = data?.user;
  if (!u || typeof u.id !== "string" || typeof u.name !== "string" || typeof u.email !== "string") return { ok: false, error: "Invalid server response." };
  const created = typeof u.createdAt === "string" ? Date.parse(u.createdAt) : NaN;
  const next: Stored = { id: u.id, name: u.name, email: u.email.toLowerCase(), createdAt: Number.isFinite(created) ? created : Date.now(), signInMethod: typeof u.signInMethod === "string" ? u.signInMethod : "Email and password", ...serverExtras(u), pw: "!" };
  writeUsers([...readUsers().filter((x) => x.id !== next.id), next]);
  refresh();
  return { ok: true };
}

/** Writes the language into this browser's copy of the signed-in user (display only), so the interface can switch at once. */
function setLocalLanguage(id: string, language: string | null) {
  writeUsers(
    readUsers().map((x) => {
      if (x.id !== id) return x;
      const n = x.preferences?.notifications ?? { productUpdates: null, publishing: null, tips: null };
      return { ...x, preferences: { language, notifications: n } };
    }),
  );
  refresh();
}

/**
 * Changes the interface language. The screen switches immediately; the choice is then saved to the signed-in account's
 * MongoDB record through the existing profile API. If saving fails the previous language comes back and the error is
 * returned. The one-click demo user has no server account, so its choice stays in this browser only.
 */
export async function setLanguageWithApi(language: string): Promise<ProfileResult> {
  const me = state.user;
  if (!me) return { ok: false, error: "Please log in again." };
  const previous = me.preferences?.language ?? null;
  setLocalLanguage(me.id, language);
  const serverAccount = readUsers().find((x) => x.id === me.id)?.pw === "!";
  if (!serverAccount) return { ok: true };
  const r = await saveProfileWithApi({ preferences: { language } });
  if (!r.ok) setLocalLanguage(me.id, previous);
  return r;
}

/** Permanently deletes the account on the server. Needs the word DELETE plus the password, or for Google accounts the email. */
export async function deleteAccountWithApi(payload: { password?: string; email?: string }): Promise<AuthResult> {
  try {
    const res = await fetch("/api/auth/account", { method: "DELETE", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ confirmation: "DELETE", ...payload }) });
    const data = (await res.json().catch(() => null)) as { error?: unknown } | null;
    if (!res.ok) return { ok: false, error: typeof data?.error === "string" ? data.error : "Could not delete your account." };
    removeLocalSession();
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reach the server. Please try again." };
  }
}

/** Copies the user the avatar API returned into the local display-only mirror. The server cookie stays the real proof. */
function mirrorAvatarUser(u: { id?: unknown; avatarUrl?: unknown }): boolean {
  if (typeof u.id !== "string") return false;
  const existing = readUsers().find((x) => x.id === u.id);
  if (!existing) return false;
  writeUsers(readUsers().map((x) => (x.id === u.id ? { ...x, avatarUrl: typeof u.avatarUrl === "string" ? u.avatarUrl : null } : x)));
  refresh();
  return true;
}

export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_ACCEPT = "image/jpeg,image/png,image/webp";

/** Client-side check so people get instant feedback. The server repeats it, because the browser is never trusted. */
export function validateAvatarFile(file: File): string | null {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Use a JPG, PNG or WebP image.";
  if (file.size === 0) return "That file is empty.";
  if (file.size > AVATAR_MAX_BYTES) return "That image is larger than 5 MB.";
  return null;
}

function parseAvatarReply(text: string): { error?: string; user?: { id?: unknown; avatarUrl?: unknown } } {
  try {
    return JSON.parse(text) as { error?: string; user?: { id?: unknown; avatarUrl?: unknown } };
  } catch {
    return {};
  }
}

/** Uploads a profile picture with progress (fetch cannot report upload progress, XMLHttpRequest can). */
export function uploadAvatarWithApi(file: File, onProgress?: (fraction: number) => void): Promise<AuthResult> {
  const bad = validateAvatarFile(file);
  if (bad) return Promise.resolve({ ok: false, error: bad });
  return new Promise((resolve) => {
    const body = new FormData();
    body.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/auth/profile/avatar");
    xhr.withCredentials = true;
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onerror = () => resolve({ ok: false, error: "Could not reach the server. Check your connection and try again." });
    xhr.onload = () => {
      const data = parseAvatarReply(xhr.responseText);
      if (xhr.status < 200 || xhr.status >= 300) return resolve({ ok: false, error: data.error ?? "Could not upload your photo. Please try again." });
      if (!data.user || !mirrorAvatarUser(data.user)) return resolve({ ok: false, error: "The server sent an unexpected reply. Please reload the page." });
      resolve({ ok: true });
    };
    xhr.send(body);
  });
}

/** Removes the profile picture. */
export async function removeAvatarWithApi(): Promise<AuthResult> {
  try {
    const res = await fetch("/api/auth/profile/avatar", { method: "DELETE", credentials: "same-origin" });
    const data = parseAvatarReply(await res.text());
    if (!res.ok) return { ok: false, error: data.error ?? "Could not remove your photo. Please try again." };
    if (!data.user || !mirrorAvatarUser(data.user)) return { ok: false, error: "The server sent an unexpected reply. Please reload the page." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reach the server. Check your connection and try again." };
  }
}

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

export type AuthResult = { ok: true } | { ok: false; field?: "email" | "password" | "name" | "confirmPassword"; error: string };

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

/**
 * Posts to a server auth endpoint (login or register). On success the returned user is also mirrored into this
 * browser's local session, because the Studio screens read that to know who is signed in. The HTTP-only server
 * cookie is the proof; the local copy is display only.
 */
async function postAuth(url: string, payload: Record<string, unknown>, remember: boolean, failure: string): Promise<AuthResult> {
  let res: Response;
  try {
    res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(payload) });
  } catch {
    return { ok: false, error: "Could not reach the server. Check your connection and try again." };
  }
let data: {
  error?: unknown;
  fields?: Record<string, unknown>;
  user?: {
    id?: unknown;
    name?: unknown;
    email?: unknown;
    createdAt?: unknown;
    signInMethod?: unknown;
    avatarUrl?: unknown;
  };
} | null = null;  try {
    data = await res.json();
  } catch {
    /* a non-JSON reply is handled below */
  }
  if (!res.ok) {
    for (const f of ["name", "email", "password", "confirmPassword"] as const) {
      const msg = data?.fields?.[f];
      if (typeof msg === "string") return { ok: false, field: f, error: msg };
    }
    return { ok: false, error: typeof data?.error === "string" ? data.error : failure };
  }
  const u = data?.user;
  if (!u || typeof u.id !== "string" || typeof u.name !== "string" || typeof u.email !== "string") return { ok: false, error: "The server sent an unexpected reply. Please try again." };
  const created = typeof u.createdAt === "string" ? Date.parse(u.createdAt) : NaN;
  // "!" is not a valid hash, so this local copy can never be used to log in without the server.
  const mirrored: Stored = {
  id: u.id,
  name: u.name,
  email: u.email.toLowerCase(),
  createdAt: Number.isFinite(created) ? created : Date.now(),
  signInMethod:
    typeof u.signInMethod === "string"
      ? u.signInMethod
      : "Email and password",
  ...serverExtras(u),
  pw: "!",
};
  writeUsers([...readUsers().filter((x) => x.id !== mirrored.id && x.email !== mirrored.email), mirrored]);
  open(mirrored.id, remember);
  return { ok: true };
}

/** Logs in through the server: POST /api/auth/login checks the email and password against MongoDB and sets the cookie. */
export const loginWithApi = (email: string, password: string, remember = true) => postAuth("/api/auth/login", { email, password, remember }, remember, "Login failed. Please try again.");

/** Creates an account through the server: POST /api/auth/register saves it to MongoDB, signs the user in and sets the cookie. */




export const registerWithApi = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
  remember: boolean = true
) =>
  postAuth(
    "/api/auth/register",
    { name, email, password, confirmPassword, remember },
    remember,
    "Sign-up failed. Please try again."
  );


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

/** Forgets the signed-in user in this browser. */
function removeLocalSession() {
  const id = state.user?.id;
  try {
    window.localStorage.removeItem(SESSION);
    window.sessionStorage.removeItem(SESSION);
    // A server-backed account is removed from the local mirror too, so nothing of it lingers after logout or deletion.
    if (id && readUsers().find((x) => x.id === id)?.pw === "!") writeUsers(readUsers().filter((x) => x.id !== id));
  } catch {
    /* ignore */
  }
  refresh();
}

/**
 * Logs out. The HTTP-only cookie is the real session and cannot be cleared from the browser, so the server is asked to
 * expire it. Without that, the next page load would sign the user straight back in.
 */
export function logout() {
  void fetch("/api/auth/logout", { method: "POST", credentials: "same-origin", keepalive: true }).catch(() => {
    /* offline: the local session is still cleared below */
  });
  removeLocalSession();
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
