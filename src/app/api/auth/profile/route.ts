import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { verifyAuthToken } from "@/lib/server/jwt";
import { SAFE_USER_FIELDS, toSafeUser } from "@/lib/server/safe-user";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status: number) =>
  NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

const LANGUAGES = ["en", "hi", "es", "fr", "de", "pt"];
const NOTIFICATION_KEYS = ["productUpdates", "publishing", "tips"] as const;
const hasControlChars = (s: string) => /[\u0000-\u001f\u007f]/.test(s);

type Fields = Partial<Record<"name" | "username" | "bio" | "website" | "location" | "preferences", string>>;

/**
 * Updates the signed-in user's profile. Send any of: name, username, bio, website, location, preferences. Only the
 * fields that are present change, and an empty string clears username, bio, website or location. The user always
 * comes from the verified JWT cookie.
 */
export async function PATCH(request: NextRequest) {
  try {
    const token = request.cookies.get(AUTH_COOKIE)?.value;
    const userId = await verifyAuthToken(token);

    if (!userId) {
      return json({ error: "Please log in again." }, 401);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return json({ error: "Invalid request." }, 400);
    }

    const raw = body as Record<string, unknown>;
    const fields: Fields = {};
    const set: Record<string, unknown> = {};
    const unset: Record<string, ""> = {};
    let touched = 0;

    if ("name" in raw) {
      touched++;
      const name = typeof raw.name === "string" ? raw.name.trim() : "";
      if (!name) fields.name = "Name is required.";
      else if (name.length < 2 || name.length > 80) fields.name = "Name must be between 2 and 80 characters.";
      else if (!/^[\p{L}\p{M}\s.'-]+$/u.test(name)) fields.name = "Name contains unsupported characters.";
      else set.name = name;
    }

    if ("username" in raw) {
      touched++;
      const v = typeof raw.username === "string" ? raw.username.trim().toLowerCase() : null;
      if (v === null) fields.username = "Enter a valid username.";
      else if (v === "") unset.username = "";
      else if (!/^[a-z0-9][a-z0-9_.]{2,29}$/.test(v)) fields.username = "Use 3 to 30 letters, numbers, dots or underscores, starting with a letter or number.";
      else if (/[._]{2}/.test(v) || /[._]$/.test(v)) fields.username = "Username cannot end with a dot or underscore or repeat them.";
      else set.username = v;
    }

    if ("bio" in raw) {
      touched++;
      const v = typeof raw.bio === "string" ? raw.bio.trim() : null;
      if (v === null) fields.bio = "Enter a valid bio.";
      else if (v === "") unset.bio = "";
      else if (v.length > 160) fields.bio = "Bio must be 160 characters or fewer.";
      else if (hasControlChars(v)) fields.bio = "Bio contains unsupported characters.";
      else set.bio = v;
    }

    if ("location" in raw) {
      touched++;
      const v = typeof raw.location === "string" ? raw.location.trim() : null;
      if (v === null) fields.location = "Enter a valid location.";
      else if (v === "") unset.location = "";
      else if (v.length > 80) fields.location = "Location must be 80 characters or fewer.";
      else if (hasControlChars(v)) fields.location = "Location contains unsupported characters.";
      else set.location = v;
    }

    if ("website" in raw) {
      touched++;
      const v = typeof raw.website === "string" ? raw.website.trim() : null;
      if (v === null) fields.website = "Enter a valid website address.";
      else if (v === "") unset.website = "";
      else if (v.length > 200 || hasControlChars(v)) fields.website = "Enter a valid website address.";
      else {
        try {
          // Only http and https links are accepted, so a saved value can never be a javascript: or data: URL.
          const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`);
          if ((url.protocol !== "https:" && url.protocol !== "http:") || !url.hostname.includes(".") || url.username || url.password) fields.website = "Enter a valid website address, like https://example.com.";
          else set.website = url.toString().replace(/\/$/, "");
        } catch {
          fields.website = "Enter a valid website address, like https://example.com.";
        }
      }
    }

    if ("preferences" in raw) {
      touched++;
      const p = raw.preferences;
      if (typeof p !== "object" || p === null || Array.isArray(p)) fields.preferences = "Invalid preferences.";
      else {
        const prefs = p as Record<string, unknown>;
        if ("language" in prefs) {
          if (typeof prefs.language === "string" && LANGUAGES.includes(prefs.language)) set["preferences.language"] = prefs.language;
          else fields.preferences = "Choose a language from the list.";
        }
        if ("notifications" in prefs) {
          const n = prefs.notifications;
          if (typeof n !== "object" || n === null || Array.isArray(n)) fields.preferences = "Invalid notification settings.";
          else {
            for (const k of NOTIFICATION_KEYS) {
              const val = (n as Record<string, unknown>)[k];
              if (val === undefined) continue;
              if (typeof val === "boolean") set[`preferences.notifications.${k}`] = val;
              else fields.preferences = "Invalid notification settings.";
            }
          }
        }
      }
    }

    if (touched === 0) return json({ error: "Nothing to update." }, 400);

    const firstError = Object.values(fields)[0];
    if (firstError) return json({ error: firstError, fields }, 400);

    await connectDB();

    const update: Record<string, unknown> = {};
    if (Object.keys(set).length) update.$set = set;
    if (Object.keys(unset).length) update.$unset = unset;

    let user;
    try {
      user = await User.findByIdAndUpdate(userId, update, { new: true, runValidators: true })
        .select(SAFE_USER_FIELDS)
        .lean();
    } catch (err) {
      // The unique index on username is the real guard against two people claiming the same one.
      if ((err as { code?: number }).code === 11000) return json({ error: "That username is already taken.", fields: { username: "That username is already taken." } }, 409);
      throw err;
    }

    if (!user) {
      return json({ error: "Account not found." }, 404);
    }

    return json({ message: "Profile updated successfully.", user: toSafeUser(user) }, 200);
  } catch (error) {
    console.error(
      "[auth/profile]",
      error instanceof Error ? error.message : "Unknown error"
    );

    return json(
      { error: "Could not update your profile. Please try again." },
      500
    );
  }
}
