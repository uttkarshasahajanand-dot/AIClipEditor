"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { removeAvatarWithApi, uploadAvatarWithApi, validateAvatarFile } from "@/lib/auth";

/**
 * The state and actions behind choosing, previewing, uploading and removing a profile photo. It only wraps the
 * existing helpers in lib/auth.ts, which call the authenticated /api/auth/profile/avatar endpoint (Cloudinary happens
 * on the server). Used by the Settings avatar card and the Profile popup's edit mode, so there is one photo flow.
 */
export function useAvatarUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // The preview is a temporary browser URL, so release it when it is replaced or the component goes away.
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  /** For a file input's onChange. Checks type and size straight away. */
  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setMessage("");
    const bad = validateAvatarFile(f);
    if (bad) { setError(bad); return; }
    setError("");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  /** Forgets a chosen but not yet uploaded file. */
  const discard = () => { setFile(null); setPreview(null); setError(""); };

  /** Uploads the chosen file. Resolves true when there was nothing to upload or it worked; sets `error` otherwise. */
  const upload = async (): Promise<boolean> => {
    if (!file) return true;
    setError("");
    setMessage("");
    setProgress(0);
    const r = await uploadAvatarWithApi(file, setProgress);
    setProgress(null);
    if (!r.ok) { setError(r.error); return false; }
    setFile(null);
    setPreview(null);
    return true;
  };

  /** Removes the saved photo on the server. Resolves true on success; sets `error` otherwise. */
  const removeNow = async (): Promise<boolean> => {
    setError("");
    setMessage("");
    setRemoving(true);
    const r = await removeAvatarWithApi();
    setRemoving(false);
    if (!r.ok) { setError(r.error); return false; }
    return true;
  };

  return { file, preview, progress, removing, error, message, setError, setMessage, busy: progress !== null || removing, pick, discard, upload, removeNow };
}
