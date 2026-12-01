import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE, authCookieOptions } from "@/lib/server/auth-cookie";
import { deleteAvatar, ownsAvatar } from "@/lib/server/cloudinary";
import { connectDB } from "@/lib/server/db";
import { verifyAuthToken } from "@/lib/server/jwt";
import { checkLimit } from "@/lib/server/rate-limit";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/**
 * Permanently deletes the signed-in account. The user comes from the verified JWT cookie, and the request must prove
 * intent again: the word DELETE plus the account password, or for a Google account (which has no password here) the
 * account email. The profile picture is removed from Cloudinary afterwards, best effort.
 */
export async function DELETE(request: NextRequest) {
  const userId = await verifyAuthToken(request.cookies.get(AUTH_COOKIE)?.value);
  if (!userId) return json({ error: "Please log in again." }, 401);

  const limit = checkLimit(`delete|${userId}`);
  if (!limit.ok) return json({ error: "Too many attempts. Try again later." }, 429, { "Retry-After": String(limit.retryAfter) });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const raw = typeof body === "object" && body !== null && !Array.isArray(body) ? (body as Record<string, unknown>) : {};
  if (raw.confirmation !== "DELETE") return json({ error: "Type DELETE to confirm." }, 400);

  try {
    await connectDB();
    const user = await User.findById(userId).select("+password email avatarPublicId").lean();
    if (!user) return json({ error: "Account not found." }, 404);

    if (user.password) {
      const password = typeof raw.password === "string" ? raw.password : "";
      if (!password) return json({ error: "Enter your password to delete your account." }, 400);
      if (!(await bcrypt.compare(password, user.password))) return json({ error: "That password is not right." }, 403);
    } else {
      const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
      if (email !== user.email.toLowerCase()) return json({ error: "Type your account email to confirm." }, 403);
    }

    await User.deleteOne({ _id: userId });

    if (ownsAvatar(user.avatarPublicId, userId)) {
      try {
        await deleteAvatar(user.avatarPublicId);
      } catch (err) {
        console.error("[account] profile picture not deleted:", err instanceof Error ? err.message.slice(0, 200) : "unknown error");
      }
    }

    const res = json({ message: "Your account was deleted." }, 200);
    res.cookies.set(AUTH_COOKIE, "", { ...authCookieOptions(false), maxAge: 0 });
    return res;
  } catch (err) {
    console.error("[account]", err instanceof Error ? err.message.slice(0, 200) : "unknown error");
    return json({ error: "Could not delete your account. Please try again." }, 500);
  }
}
