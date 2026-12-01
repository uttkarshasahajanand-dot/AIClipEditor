export const AUTH_COOKIE = "clipforge_token";

const DAY = 60 * 60 * 24;
export const SESSION_TTL = DAY;
export const REMEMBER_TTL = DAY * 30;

/** HTTP-only so scripts cannot read it, Secure in production, and never sent on cross-site POSTs. */
export function authCookieOptions(remember: boolean) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    // Without maxAge it is a session cookie that goes away when the browser closes.
    ...(remember ? { maxAge: REMEMBER_TTL } : {}),
  };
}
