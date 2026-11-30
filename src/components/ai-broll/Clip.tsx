"use client";

import { ClipVideo } from "@/components/clipanything/ClipVideo";

/** A clip from public/ai-broll: lazy, muted, looping, plays only while visible. */
export function Clip({ n, className = "", active }: { n: string; className?: string; active?: boolean }) {
  return <ClipVideo name={n} srcUrl={`/ai-broll/videos/${n}.mp4`} posterUrl={`/ai-broll/posters/${n}.jpg`} className={className} active={active} />;
}
