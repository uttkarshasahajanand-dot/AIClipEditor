"use client";

/* eslint-disable @next/next/no-img-element -- thumbnails are data URLs or local files */

import Link from "next/link";
import { useMemo, useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { useT } from "@/lib/i18n";
import { PLATFORM_LIST, PLATFORMS, type PlatformId, type PostStatus } from "@/lib/studio/platforms";
import { useStudio } from "@/lib/studio/store";
import { Drawer, Empty, Icon, inputCls } from "./ui";
import { PostDetail, StatusBadge, fmtWhen } from "./PostDetail";

const STATUSES: PostStatus[] = ["scheduled", "publishing", "published", "failed", "cancelled"];

export function HistoryView() {
  const s = useStudio();
  const { t, locale } = useT();
  const [status, setStatus] = useState<PostStatus | "all">("all");
  const [plat, setPlat] = useState<PlatformId | "all">("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const list = useMemo(
    () => s.posts.filter((p) => (status === "all" || p.status === status) && (plat === "all" || p.platform === plat) && (!q || `${p.title} ${p.clipTitle} ${p.caption}`.toLowerCase().includes(q.toLowerCase()))).sort((a, b) => b.at - a.at),
    [s.posts, status, plat, q],
  );
  const counts = useMemo(() => Object.fromEntries(STATUSES.map((st) => [st, s.posts.filter((p) => p.status === st).length])) as Record<PostStatus, number>, [s.posts]);
  const post = s.posts.find((p) => p.id === open);

  if (!s.ready) return <div className="h-96" aria-busy="true" />;

  return (
    <div>
      <div className="mb-6">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">{t("history.eyebrow")}</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{t("history.heading.before")} <span className="text-lp-sky">{t("history.heading.accent")}</span></h1>
        <p className="m-0 mt-2 max-w-[40rem] text-[14px] text-hm-ink/55">{t("history.intro")}</p>
      </div>

      {s.posts.length === 0 ? (
        <Empty icon="history" title={t("history.empty.title")} text={t("history.empty.text")}>
          <Link href="/app/publish" className="inline-flex h-12 items-center rounded-lg bg-lp-blue px-6 text-[15px] font-semibold text-hm-bg">{t("history.empty.cta")}</Link>
        </Empty>
      ) : (
        <>
          <div className="mb-5 grid grid-cols-2 gap-3 min-[768px]:grid-cols-4">
            {(["scheduled", "publishing", "published", "failed"] as const).map((st) => (
              <button key={st} type="button" aria-pressed={status === st} onClick={() => setStatus(status === st ? "all" : st)} className={`cursor-pointer rounded-2xl p-4 text-left ring-1 transition-colors duration-200 ${status === st ? "bg-hm-lime/10 ring-hm-lime" : "bg-hm-card ring-hm-ink/10 hover:bg-hm-ink/[0.07]"}`}>
                <p className="m-0 font-lp text-[40px] font-semibold leading-none">{counts[st]}</p>
                <p className="m-0 mt-2 font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">{t(`status.${st}`)}</p>
              </button>
            ))}
          </div>

          <div className="mb-4 flex flex-col gap-3 min-[768px]:flex-row">
            <input aria-label={t("history.search.label")} type="search" placeholder={t("history.search.placeholder")} value={q} onChange={(e) => setQ(e.target.value)} className={`${inputCls} min-[768px]:max-w-[340px]`} />
            <select aria-label={t("history.platform.label")} value={plat} onChange={(e) => setPlat(e.target.value as PlatformId | "all")} className={`${inputCls} min-[768px]:max-w-[220px]`}>
              <option value="all">{t("history.platform.all")}</option>
              {PLATFORM_LIST.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select aria-label={t("history.status.label")} value={status} onChange={(e) => setStatus(e.target.value as PostStatus | "all")} className={`${inputCls} min-[768px]:max-w-[220px]`}>
              <option value="all">{t("history.status.all")}</option>
              {STATUSES.map((st) => <option key={st} value={st}>{t(`status.${st}`)}</option>)}
            </select>
          </div>

          {list.length === 0 ? <p className="py-12 text-center text-hm-ink/55">{t("history.noMatch")}</p> : (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {list.map((p) => {
                const img = p.thumbUrl ?? p.snap.thumb ?? p.snap.poster;
                return (
                  <li key={p.id}>
                    <button type="button" onClick={() => setOpen(p.id)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-hm-card p-3 text-left ring-1 ring-hm-ink/10 transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-hm-ink/[0.07] min-[768px]:gap-4">
                      <span className="relative h-[72px] w-[54px] flex-none overflow-hidden rounded-xl bg-black">{img ? <img src={img} alt="" className="size-full object-cover" /> : <Icon name="film" className="absolute inset-0 m-auto size-5 text-hm-ink/55" />}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14.5px] font-semibold">{p.title || p.clipTitle}</span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-hm-ink/55">
                          <span className="inline-flex items-center gap-1.5"><PlatformIcon id={p.platform} className="size-3.5" />{PLATFORMS[p.platform].short}</span>
                          <span>{fmtWhen(p.at, locale)}</span>
                        </span>
                        <span className="mt-1.5 line-clamp-1 block text-[12.5px] text-hm-ink/55 max-[640px]:hidden">{p.status === "published" && p.metrics ? t("history.views", { views: p.metrics.views.toLocaleString(locale) }) : ""}{p.caption}</span>
                      </span>
                      <StatusBadge status={p.status} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      <Drawer open={Boolean(post)} onClose={() => setOpen(null)} title={t("history.drawerTitle")}>{post && <PostDetail post={post} onClose={() => setOpen(null)} />}</Drawer>
    </div>
  );
}
