"use client";

import Link from "next/link";
import { useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { useT } from "@/lib/i18n";
import { fmtTime } from "@/lib/studio/media";
import { PLATFORMS, type PostStatus } from "@/lib/studio/platforms";
import { cancelPost, deletePost, rescheduleOnPost, retryPost, useStudio } from "@/lib/studio/store";
import type { Post } from "@/lib/studio/types";
import { ClipPlayer } from "./ClipPlayer";
import { Badge, Btn, Field, inputCls, toast } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
export const dateStr = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const timeStr = (t: number) => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const fmtWhen = (t: number, locale?: string) => new Date(t).toLocaleString(locale ?? [], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export const STATUS_TONE: Record<PostStatus, "lime" | "amber" | "red" | "neutral" | "blue"> = { scheduled: "blue", publishing: "amber", published: "lime", failed: "red", cancelled: "neutral" };

export function StatusBadge({ status }: { status: PostStatus }) {
  const { t } = useT();
  return <Badge tone={STATUS_TONE[status]}>{status === "publishing" && <span className="hm-glow size-1.5 rounded-full bg-current" />}{t(`status.${status}`)}</Badge>;
}

/** Details and actions for one simulated post. Used by the Calendar and History drawers. */
export function PostDetail({ post, onClose }: { post: Post; onClose: () => void }) {
  const info = PLATFORMS[post.platform];
  const s = useStudio();
  const { t, tm, locale } = useT();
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
        <span className="font-mono text-[11.5px] text-hm-ink/50">{t(post.status === "scheduled" ? "post.when.for" : post.status === "published" || post.status === "failed" ? "post.when.at" : "post.when.since", { when: fmtWhen(post.at, locale) })}</span>
      </div>
      <div>
        <h3 className="m-0 text-[17px] font-semibold tracking-tight">{post.title || post.clipTitle}</h3>
        <p className="m-0 mt-1 font-mono text-[11.5px] text-hm-ink/55">{t("post.meta", { aspect: post.snap.aspect, duration: fmtTime(post.snap.end - post.snap.start), handle: info.handle })}</p>
        {projectName && <p className="m-0 mt-1 text-[12.5px] text-hm-ink/55">{t("post.fromProject", { name: projectName })}</p>}
      </div>
      {post.error && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 p-3 text-[13px] leading-relaxed text-[#ff9b9b]">{tm(post.error)}</p>}
      <div className="rounded-xl bg-hm-ink/[0.05] p-3.5">
        <p className="m-0 mb-1.5 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">{t("post.caption")}</p>
        <p className="m-0 text-[14px] leading-relaxed whitespace-pre-line">{post.caption || t("post.noCaption")}</p>
        {post.hashtags.length > 0 && <p className="m-0 mt-2 text-[13px] text-hm-blue">{post.hashtags.join(" ")}</p>}
      </div>
      {post.metrics && post.status === "published" && (
        <div>
          <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">{t("post.results")}</p>
          <dl className="m-0 grid grid-cols-4 gap-2 text-center">
            {([["post.metric.views", post.metrics.views], ["post.metric.likes", post.metrics.likes], ["post.metric.comments", post.metrics.comments], ["post.metric.shares", post.metrics.shares]] as const).map(([l, n]) => (
              <div key={l} className="min-w-0 rounded-xl bg-hm-ink/[0.05] px-1 py-2.5"><dd className="m-0 text-[15px] font-semibold">{n >= 10000 ? t("post.metric.thousands", { n: (n / 1000).toFixed(0) }) : n.toLocaleString(locale)}</dd><dt className="font-mono text-[9.5px] break-words tracking-wide text-hm-ink/55 uppercase">{t(l)}</dt></div>
            ))}
          </dl>
        </div>
      )}
      <p className="m-0 rounded-xl bg-lp-blue/10 p-3 text-[12.5px] leading-relaxed text-lp-sky">{t("post.simulatedNote", { platform: info.short })}</p>

      {canMove && (
        <div className="rounded-xl bg-hm-ink/[0.05] p-3.5">
          <p className="m-0 mb-3 text-[13.5px] font-semibold">{t(post.status === "scheduled" ? "post.reschedule" : "post.scheduleAgain")}</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("post.date")}><input type="date" aria-label={t("post.newDate")} value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} /></Field>
            <Field label={t("post.time")}><input type="time" aria-label={t("post.newTime")} value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} /></Field>
          </div>
          <Btn size="sm" variant="soft" className="mt-3" onClick={() => {
            const at = new Date(`${date}T${time}`).getTime();
            if (Number.isNaN(at) || at < Date.now() + 60000) return toast(t("post.toast.pickLater"));
            rescheduleOnPost(post.id, at);
            toast(t("post.toast.rescheduled"));
            onClose();
          }}>{t("post.saveNewTime")}</Btn>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {post.status === "scheduled" && <Btn variant="danger" icon="x" onClick={() => { cancelPost(post.id); toast(t("post.toast.cancelled")); onClose(); }}>{t("post.cancelScheduling")}</Btn>}
        {post.status === "failed" && <Btn variant="lime" icon="retry" onClick={() => { retryPost(post.id); toast(t("post.toast.retrying")); onClose(); }}>{t("post.retry")}</Btn>}
        {(post.status === "published" || post.status === "failed" || post.status === "cancelled") && <Btn variant="ghost" icon="trash" onClick={() => { deletePost(post.id); toast(t("post.toast.removed")); onClose(); }}>{t("post.remove")}</Btn>}
        {clipExists ? <Link href={`/app/clips/${post.clipId}`} className="inline-flex h-11 items-center gap-2 rounded-lg bg-hm-ink/[0.08] px-5 text-[14px] font-semibold hover:bg-hm-ink/[0.14]">{t("post.openClip")}</Link> : <span className="inline-flex h-11 items-center text-[12.5px] text-hm-ink/55">{t("post.clipDeleted")}</span>}
      </div>
    </div>
  );
}
