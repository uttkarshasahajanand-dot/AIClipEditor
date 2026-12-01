"use client";

/* eslint-disable @next/next/no-img-element -- the picture is a small Cloudinary or local preview URL */

import { useState } from "react";
import { initials } from "@/lib/auth";

/** A round avatar: the user's picture when there is one (cropped to fill), otherwise their initials. Sizes come from `className`. */
export function UserAvatar({ name, src, className = "size-10 text-[13px]" }: { name: string; src?: string | null; className?: string }) {
  // If the picture fails to load, fall back to initials instead of showing a broken image.
  const [failed, setFailed] = useState<string | null>(null);
  const show = Boolean(src) && failed !== src;
  return (
    <span className={`relative grid flex-none place-items-center overflow-hidden rounded-full bg-lp-blue font-mono font-semibold text-hm-bg ${className}`}>
      {show ? <img src={src as string} alt="" onError={() => setFailed(src ?? null)} className="size-full object-cover" /> : initials(name)}
    </span>
  );
}
