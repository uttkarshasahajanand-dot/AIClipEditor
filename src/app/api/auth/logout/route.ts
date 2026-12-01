import { NextResponse } from "next/server";
import { AUTH_COOKIE, authCookieOptions } from "@/lib/server/auth-cookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Ends the session by expiring the HTTP-only token cookie. Safe to call when already signed out. */
export async function POST() {
  const res = NextResponse.json({ message: "Logged out." }, { status: 200, headers: { "Cache-Control": "no-store" } });
  res.cookies.set(AUTH_COOKIE, "", { ...authCookieOptions(false), maxAge: 0 });
  return res;
}
