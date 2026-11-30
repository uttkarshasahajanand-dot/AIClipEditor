"use client";

import { ClipVideo } from "@/components/clipanything/ClipVideo";

/** A clip from public/ai-video-editor: lazy, muted, looping, plays only while visible. */
export function Eclip({ n, className = "", videoClassName = "" }: { n: string; className?: string; videoClassName?: string }) {
  return <ClipVideo name={n} srcUrl={`/ai-video-editor/videos/${n}.mp4`} posterUrl={`/ai-video-editor/posters/${n}.jpg`} className={className} videoClassName={videoClassName} />;
}
