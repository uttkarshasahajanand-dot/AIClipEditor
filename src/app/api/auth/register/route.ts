import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { AUTH_COOKIE, REMEMBER_TTL, SESSION_TTL, authCookieOptions } from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { signAuthToken } from "@/lib/server/jwt";
import { checkLimit } from "@/lib/server/rate-limit";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NO_STORE = { "Cache-Control": "no-store" };
/** Same cost the login route uses for its timing-pad hash. */
const BCRYPT_ROUNDS = 12;

const json = (body: unknown, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers: { ...NO_STORE, ...headers } });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Send a JSON body with name, email, password and confirmPassword." }, 400);
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) return json({ error: "Send a JSON object as the request body." }, 400);
  const raw = body as Record<string, unknown>;

  // Validate on the server. The form checks too, but the browser is never trusted.
  const name = typeof raw.name === "string" ? raw.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const password = typeof raw.password === "string" ? raw.password : "";
  const confirmPassword = typeof raw.confirmPassword === "string" ? raw.confirmPassword : "";

  const fields: Partial<Record<"name" | "email" | "password" | "confirmPassword", string>> = {};
  if (!name) fields.name = "Name is required.";
  else if (name.length < 2) fields.name = "Enter your name.";
  else if (name.length > 80) fields.name = "Name is too long.";
  if (!email) fields.email = "Email is required.";
  else if (email.length > 254 || !EMAIL.test(email)) fields.email = "Enter a valid email address.";
  if (!password) fields.password = "Password is required.";
  else if (password.length < 8) fields.password = "Use at least 8 characters.";
  else if (password.length > 72) fields.password = "Password must be 72 characters or fewer."; // bcrypt ignores bytes past 72
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) fields.password = "Include at least one letter and one number.";
  if (!confirmPassword) fields.confirmPassword = "Confirm your password.";
  else if (!fields.password && confirmPassword !== password) fields.confirmPassword = "The passwords do not match.";
  if (Object.keys(fields).length) return json({ error: "Check the highlighted fields.", fields }, 400);
  const remember = raw.remember !== false;

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = checkLimit(`register|${ip}`);
  if (!limit.ok) return json({ error: "Too many sign-up attempts. Try again later." }, 429, { "Retry-After": String(limit.retryAfter) });

  try {
    await connectDB();
    if (await User.exists({ email })) return json({ error: "An account with this email already exists. Log in instead.", fields: { email: "This email is already registered." } }, 409);

    const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    let user;
    try {
      user = await User.create({ name, email, password: hash });
    } catch (err) {
      // The unique index is the real guard against two sign-ups racing past the check above.
      if ((err as { code?: number }).code === 11000) return json({ error: "An account with this email already exists. Log in instead.", fields: { email: "This email is already registered." } }, 409);
      throw err;
    }

    const token = await signAuthToken(String(user._id), remember ? REMEMBER_TTL : SESSION_TTL);
    const res = json({ user: { id: String(user._id), name: user.name, email: user.email, createdAt: user.createdAt } }, 201);
    res.cookies.set(AUTH_COOKIE, token, authCookieOptions(remember));
    return res;
  } catch (err) {
    // Log what failed, never the request body, the password or the connection string.
    console.error("[auth/register]", err instanceof Error ? `${err.name}: ${err.message.replace(/mongodb(\+srv)?:\/\/\S+/gi, "[uri]")}` : "unknown error");
    return json({ error: "Sign-up is unavailable right now. Please try again." }, 500);
  }
}
