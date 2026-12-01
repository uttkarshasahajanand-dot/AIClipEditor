import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { AUTH_COOKIE, REMEMBER_TTL, SESSION_TTL, authCookieOptions } from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { signAuthToken } from "@/lib/server/jwt";
import { checkLimit, clearLimit } from "@/lib/server/rate-limit";
import { toSafeUser } from "@/lib/server/safe-user";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NO_STORE = { "Cache-Control": "no-store" };

const json = (body: unknown, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers: { ...NO_STORE, ...headers } });

/** A real hash to compare against when the email is unknown, so "no such user" takes as long as "wrong password". */
let dummyHash: Promise<string> | null = null;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("clipforge-timing-pad", 12));

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Send a JSON body with an email and a password." }, 400);
  }
  const raw = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};

  // Validate on the server. The form checks too, but the browser is never trusted.
  const fields: { email?: string; password?: string } = {};
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const password = typeof raw.password === "string" ? raw.password : "";
  if (!email) fields.email = "Email is required.";
  else if (email.length > 254 || !EMAIL.test(email)) fields.email = "Enter a valid email address.";
  if (!password) fields.password = "Password is required.";
  else if (password.length > 128) fields.password = "Password is too long.";
  if (fields.email || fields.password) return json({ error: "Check the highlighted fields.", fields }, 400);
  const remember = raw.remember === true;

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${ip}|${email}`;
  const limit = checkLimit(key);
  if (!limit.ok) return json({ error: "Too many login attempts. Try again later." }, 429, { "Retry-After": String(limit.retryAfter) });

  try {
    await connectDB();
    const user = await User.findOne({ email }).select("+password").lean();
    const hash = user?.password ?? (await getDummyHash());
    const match = await bcrypt.compare(password, hash);
    if (!user || !match) return json({ error: "Incorrect email or password." }, 401);

    clearLimit(key);
    const token = await signAuthToken(String(user._id), remember ? REMEMBER_TTL : SESSION_TTL);
    const res = json({ user: toSafeUser(user) }, 200);
    res.cookies.set(AUTH_COOKIE, token, authCookieOptions(remember));
    return res;
  } catch (err) {
    // Log what failed, never the request body, the password or the connection string.
    console.error("[auth/login]", err instanceof Error ? `${err.name}: ${err.message.replace(/mongodb(\+srv)?:\/\/\S+/gi, "[uri]")}` : "unknown error");
    return json({ error: "Login is unavailable right now. Please try again." }, 500);
  }
}
