import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";

/** Every profile picture lives under this folder, and each file name starts with the owner's user id. */
export const AVATAR_FOLDER = "clipforge/profile-pictures";

export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

/** Names the missing environment variable (never its value) so the setup problem is easy to fix. */
function configure() {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;
  const missing = [!cloud_name && "CLOUDINARY_CLOUD_NAME", !api_key && "CLOUDINARY_API_KEY", !api_secret && "CLOUDINARY_API_SECRET"].filter(Boolean);
  if (missing.length) throw new Error(`Missing environment variable: ${missing.join(", ")}`);
  cloudinary.config({ cloud_name, api_key, api_secret, secure: true });
}

/** The image really is what its MIME type claims: checks the file's first bytes, which a renamed file cannot fake. */
export function sniffImage(bytes: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => bytes[i] === b)) return "image/png";
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

/** True only for public ids inside the avatar folder that belong to this user, so one user can never delete another's file. */
export const ownsAvatar = (publicId: string | undefined | null, userId: string): publicId is string =>
  typeof publicId === "string" && publicId.startsWith(`${AVATAR_FOLDER}/${userId}-`);

/**
 * Uploads the picture with a server-side signed request (the API secret never leaves the server). Cloudinary crops it
 * to a 512 px square around the face, re-encodes it and strips embedded metadata. Each upload gets a unique id.
 */
export function uploadAvatar(buffer: Buffer, userId: string): Promise<UploadApiResponse> {
  configure();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: AVATAR_FOLDER,
        public_id: `${userId}-${Date.now().toString(36)}`,
        resource_type: "image",
        overwrite: false,
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        transformation: [{ width: 512, height: 512, crop: "fill", gravity: "face" }, { quality: "auto", fetch_format: "auto", flags: "strip_profile" }],
      },
      (err, result) => (err || !result ? reject(err ?? new Error("Cloudinary returned no result")) : resolve(result)),
    );
    stream.end(buffer);
  });
}

/** Deletes one image. Resolves false (instead of throwing) when Cloudinary reports anything but success. */
export async function deleteAvatar(publicId: string): Promise<boolean> {
  configure();
  const res = (await cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true })) as { result?: string };
  return res.result === "ok" || res.result === "not found";
}
