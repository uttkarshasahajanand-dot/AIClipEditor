import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/server/auth-cookie";
import { AVATAR_MAX_BYTES, AVATAR_TYPES, deleteAvatar, ownsAvatar, sniffImage, uploadAvatar } from "@/lib/server/cloudinary";
import { connectDB } from "@/lib/server/db";
import { verifyAuthToken } from "@/lib/server/jwt";
import { checkLimit } from "@/lib/server/rate-limit";
import { SAFE_USER_FIELDS, toSafeUser } from "@/lib/server/safe-user";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Logs why something failed without the file, the cookie or any secret. Cloudinary errors are plain objects, not Errors. */
function logFailure(tag: string, err: unknown) {
  const msg = err instanceof Error ? err.message : typeof err === "object" && err && "message" in err ? String((err as { message: unknown }).message) : "unknown error";
  console.error(tag, msg.slice(0, 200));
}

/** Best effort: removing an image must never turn a successful request into a failed one. */
async function tryDelete(tag: string, publicId: string) {
  try {
    if (!(await deleteAvatar(publicId))) console.error(tag, "Cloudinary did not confirm the deletion");
  } catch (err) {
    logFailure(tag, err);
  }
}

/**
 * Uploads or replaces the signed-in user's profile picture. The user is always taken from the verified JWT cookie,
 * never from the request. Order matters: upload the new image, save it in MongoDB, and only then delete the old one,
 * so a failure at any step leaves the current picture untouched.
 */
export async function POST(request: NextRequest) {
  const userId = await verifyAuthToken(request.cookies.get(AUTH_COOKIE)?.value);
  if (!userId) return json({ error: "Please log in again." }, 401);

  const limit = checkLimit(`avatar|${userId}`);
  if (!limit.ok) return json({ error: "Too many photo changes. Try again later." }, 429, { "Retry-After": String(limit.retryAfter) });

  // Refuse an oversized body before reading it. The extra room covers the multipart wrapping.
  if (Number(request.headers.get("content-length") ?? 0) > AVATAR_MAX_BYTES + 512 * 1024) return json({ error: "That image is larger than 5 MB." }, 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Send the image as multipart form data." }, 400);
  }
  const file = form.get("file");
  if (!(file instanceof File)) return json({ error: "Choose an image to upload." }, 400);
  if (file.size === 0) return json({ error: "That file is empty." }, 400);
  if (file.size > AVATAR_MAX_BYTES) return json({ error: "That image is larger than 5 MB." }, 413);
  if (!(AVATAR_TYPES as readonly string[]).includes(file.type)) return json({ error: "Use a JPG, PNG or WebP image." }, 415);

  const buffer = Buffer.from(await file.arrayBuffer());
  // The declared type can be faked by renaming a file, so the real contents must match it.
  if (sniffImage(buffer) !== file.type) return json({ error: "That file is not a valid JPG, PNG or WebP image." }, 415);

  try {
    await connectDB();
    const current = await User.findById(userId).select("avatarPublicId").lean();
    if (!current) return json({ error: "Account not found." }, 404);

    let uploaded;
    try {
      uploaded = await uploadAvatar(buffer, userId);
    } catch (err) {
      logFailure("[avatar] upload failed:", err);
      return json({ error: "Could not upload your photo. Please try again." }, 502);
    }
    if (!uploaded.secure_url.startsWith("https://res.cloudinary.com/") || !ownsAvatar(uploaded.public_id, userId)) {
      await tryDelete("[avatar] cleanup after unexpected upload result:", uploaded.public_id);
      return json({ error: "Could not upload your photo. Please try again." }, 502);
    }

    let user;
    try {
      user = await User.findByIdAndUpdate(userId, { $set: { avatarUrl: uploaded.secure_url, avatarPublicId: uploaded.public_id } }, { new: true, runValidators: true })
        .select(SAFE_USER_FIELDS)
        .lean();
    } catch (err) {
      // The new image is not referenced by anything, so remove it rather than leave an orphan. The old one is untouched.
      logFailure("[avatar] could not save the photo:", err);
      await tryDelete("[avatar] cleanup after failed save:", uploaded.public_id);
      return json({ error: "Could not save your photo. Please try again." }, 500);
    }
    if (!user) {
      await tryDelete("[avatar] cleanup, account missing:", uploaded.public_id);
      return json({ error: "Account not found." }, 404);
    }

    const old = current.avatarPublicId;
    if (ownsAvatar(old, userId) && old !== uploaded.public_id) await tryDelete("[avatar] previous photo not deleted:", old);

    return json({ message: "Profile photo updated.", user: toSafeUser(user) }, 200);
  } catch (err) {
    logFailure("[avatar]", err);
    return json({ error: "Could not update your photo. Please try again." }, 500);
  }
}

/** Removes the signed-in user's profile picture. The database is cleared first, so the account never points at a deleted image. */
export async function DELETE(request: NextRequest) {
  const userId = await verifyAuthToken(request.cookies.get(AUTH_COOKIE)?.value);
  if (!userId) return json({ error: "Please log in again." }, 401);

  try {
    await connectDB();
    const before = await User.findById(userId).select("avatarPublicId").lean();
    if (!before) return json({ error: "Account not found." }, 404);

    const user = await User.findByIdAndUpdate(userId, { $unset: { avatarUrl: "", avatarPublicId: "" } }, { new: true })
      .select(SAFE_USER_FIELDS)
      .lean();
    if (!user) return json({ error: "Account not found." }, 404);

    if (ownsAvatar(before.avatarPublicId, userId)) await tryDelete("[avatar] image not deleted:", before.avatarPublicId);

    return json({ message: "Profile photo removed.", user: toSafeUser(user) }, 200);
  } catch (err) {
    logFailure("[avatar]", err);
    return json({ error: "Could not remove your photo. Please try again." }, 500);
  }
}
