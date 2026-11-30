"use client";

import Link from "next/link";
import { useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { fmtTime } from "@/lib/studio/media";
import { PLATFORMS, STATUS_LABEL, type PostStatus } from "@/lib/studio/platforms";
import { cancelPost, deletePost, rescheduleOnPost, retryPost, useStudio } from "@/lib/studio/store";
import type { Post } from "@/lib/studio/types";
import { ClipPlayer } from "./ClipPlayer";
import { Badge, Btn, Field, inputCls, toast } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
export const dateStr = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const timeStr = (t: number) => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const fmtWhen = (t: number) => new Date(t).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export const STATUS_TONE: Record<PostStatus, "lime" | "amber" | "red" | "neutral" | "blue"> = { scheduled: "blue", publishing: "amber", published: "lime", failed: "red", cancelled: "neutral" };

export function StatusBadge({ status }: { status: PostStatus }) {
  return <Badge tone={STATUS_TONE[status]}>{status === "publishing" && <span className="hm-glow size-1.5 rounded-full bg-current" />}{STATUS_LABEL[status]}</Badge>;
}

/** Details and actions for one simulated post. Used by the Calendar and History drawers. */
export function PostDetail({ post, onClose }: { post: Post; onClose: () => void }) {
  const info = PLATFORMS[post.platform];
  const s = useStudio();
  const clipExists = s.clips.some((c) => c.id === post.clipId);
  const projectName = s.projects.find((p) => p.id === post.projectId)?.name;
  const [date, setDate] = useState(() => dateStr(post.at));
  const [time, setTime] = useState(() => timeStr(post.at));
  const canMove = post.status === "scheduled" || post.status === "cancelled" || post.status === "failed";
  const clip = { ...post.snap, captionsOn: false };

  return (
    <div className="flex flex-col gap-5">
      <div className="mx-auto w-full max-w-[240px]">
        <ClipPlayer clip={clip} controls autoPlay={false} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={post.status} />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-hm-ink/10 px-2.5 py-1 text-[12px]"><PlatformIcon id={post.platform} className="size-3.5" />{info.name}</span>
        <span className="font-mono text-[11.5px] text-hm-ink/50">{post.status === "scheduled" ? "For" : post.status === "published" || post.status === "failed" ? "At" : "Since"} {fmtWhen(post.at)}</span>
      </div>
      <div>
        <h3 className="m-0 text-[17px] font-semibold tracking-tight">{post.title || post.clipTitle}</h3>
        <p className="m-0 mt-1 font-mono text-[11.5px] text-hm-ink/55">{post.snap.aspect} / {fmtTime(post.snap.end - post.snap.start)} / demo account {info.handle}</p>
        {projectName && <p className="m-0 mt-1 text-[12.5px] text-hm-ink/55">From {projectName}</p>}
      </div>
      {post.error && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 p-3 text-[13px] leading-relaxed text-[#ff9b9b]">{post.error}</p>}
      <div className="rounded-xl bg-hm-ink/[0.05] p-3.5">
        <p className="m-0 mb-1.5 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">Caption</p>
        <p className="m-0 text-[14px] leading-relaxed whitespace-pre-line">{post.caption || "No caption."}</p>
        {post.hashtags.length > 0 && <p className="m-0 mt-2 text-[13px] text-hm-blue">{post.hashtags.join(" ")}</p>}
      </div>
      {post.metrics && post.status === "published" && (
        <div>
          <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">Results (simulated numbers)</p>
          <dl className="m-0 grid grid-cols-4 gap-2 text-center">
            {([["Views", post.metrics.views], ["Likes", post.metrics.likes], ["Comments", post.metrics.comments], ["Shares", post.metrics.shares]] as const).map(([l, n]) => (
              <div key={l} className="rounded-xl bg-hm-ink/[0.05] py-2.5"><dd className="m-0 text-[15px] font-semibold">{n >= 10000 ? `${(n / 1000).toFixed(0)}K` : n.toLocaleString()}</dd><dt className="font-mono text-[9.5px] tracking-wide text-hm-ink/55 uppercase">{l}</dt></div>
            ))}
          </dl>
        </div>
      )}
      <p className="m-0 rounded-xl bg-lp-blue/10 p-3 text-[12.5px] leading-relaxed text-lp-sky">Simulated post. It was never sent to {info.short}, so there is no real post or link.</p>

      {canMove && (
        <div className="rounded-xl bg-hm-ink/[0.05] p-3.5">
          <p className="m-0 mb-3 text-[13.5px] font-semibold">{post.status === "scheduled" ? "Reschedule" : "Schedule again"}</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date"><input type="date" aria-label="New date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} /></Field>
            <Field label="Time"><input type="time" aria-label="New time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} /></Field>
          </div>
          <Btn size="sm" variant="soft" className="mt-3" onClick={() => {
            const at = new Date(`${date}T${time}`).getTime();
            if (Number.isNaN(at) || at < Date.now() + 60000) return toast("Pick a time at least a minute from now.");
            rescheduleOnPost(post.id, at);
            toast("Rescheduled.");
            onClose();
          }}>Save new time</Btn>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {post.status === "scheduled" && <Btn variant="danger" icon="x" onClick={() => { cancelPost(post.id); toast("Scheduled post cancelled."); onClose(); }}>Cancel scheduling</Btn>}
        {post.status === "failed" && <Btn variant="lime" icon="retry" onClick={() => { retryPost(post.id); toast("Retrying the simulated post."); onClose(); }}>Retry</Btn>}
        {(post.status === "published" || post.status === "failed" || post.status === "cancelled") && <Btn variant="ghost" icon="trash" onClick={() => { deletePost(post.id); toast("Removed from history."); onClose(); }}>Remove</Btn>}
        {clipExists ? <Link href={`/app/clips/${post.clipId}`} className="inline-flex h-11 items-center gap-2 rounded-lg bg-hm-ink/[0.08] px-5 text-[14px] font-semibold hover:bg-hm-ink/[0.14]">Open clip</Link> : <span className="inline-flex h-11 items-center text-[12.5px] text-hm-ink/55">The original clip was deleted.</span>}
      </div>
    </div>
  );
}
