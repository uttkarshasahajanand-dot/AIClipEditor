"use client";

/* eslint-disable @next/next/no-img-element -- thumbnails are small local files or data URLs */

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { useT, type MessageKey } from "@/lib/i18n";
import { PLATFORM_LIST, PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import { useStudio } from "@/lib/studio/store";
import type { Post } from "@/lib/studio/types";
import { Badge, Empty, Segmented, inputCls } from "./ui";

const DAY = 86400000;
const compact = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(Math.round(n)));
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const sod = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

const noop = () => () => {};
/** Start of today in the visitor's time zone; 0 on the server so nothing date-based renders before hydration. */
const useToday = () => useSyncExternalStore(noop, () => sod(Date.now()), () => 0);

type Range = "7" | "14" | "30";
const SLOTS: readonly (readonly [MessageKey, number, number])[] = [["analytics.slot.morning", 5, 12], ["analytics.slot.afternoon", 12, 17], ["analytics.slot.evening", 17, 22], ["analytics.slot.night", 22, 29]];
const WEEK: readonly MessageKey[] = ["analytics.day.mon", "analytics.day.tue", "analytics.day.wed", "analytics.day.thu", "analytics.day.fri", "analytics.day.sat", "analytics.day.sun"];
const slotOf = (h: number) => SLOTS.findIndex(([, a, b]) => (h < 5 ? h + 24 : h) >= a && (h < 5 ? h + 24 : h) < b);

const sum = (l: Post[], k: "views" | "likes" | "comments" | "shares") => l.reduce((n, p) => n + (p.metrics?.[k] ?? 0), 0);
const rate = (l: Post[]) => { const v = sum(l, "views"); return v ? (sum(l, "likes") + sum(l, "comments") + sum(l, "shares")) / v : 0; };

function Delta({ now, before }: { now: number; before: number }) {
  const { t } = useT();
  if (!before) return <span className="font-mono text-[11px] text-lp-muted">{t("analytics.delta.none")}</span>;
  const d = (now - before) / before;
  return <span className={`font-mono text-[11px] ${d >= 0 ? "text-lp-sky" : "text-[#ff9b9b]"}`}>{t("analytics.delta.vs", { change: `${d >= 0 ? "+" : ""}${Math.round(d * 100)}%` })}</span>;
}

/** Performance of the simulated published posts: totals, a daily chart, platforms, projects, top clips and best posting times. Every number comes from the demo data and is not real. */
export function AnalyticsView() {
  const { t, tp, locale } = useT();
  const s = useStudio();
  const [range, setRange] = useState<Range>("14");
  const [plat, setPlat] = useState<PlatformId | "all">("all");
  const today = useToday();

  const days = Number(range);
  const published = useMemo(() => s.posts.filter((p) => p.status === "published" && p.metrics && (plat === "all" || p.platform === plat)), [s.posts, plat]);

  const calc = useMemo(() => {
    const from = today - (days - 1) * DAY;
    const cur = published.filter((p) => p.at >= from);
    const prev = published.filter((p) => p.at >= from - days * DAY && p.at < from);
    const series = Array.from({ length: days }, (_, i) => {
      const t = from + i * DAY;
      const day = cur.filter((p) => sod(p.at) === t);
      return { t, views: sum(day, "views"), n: day.length };
    });
    const byPlat = PLATFORM_LIST.map((pl) => {
      const l = cur.filter((p) => p.platform === pl.id);
      return { id: pl.id, name: pl.short, views: sum(l, "views"), er: rate(l), n: l.length };
    }).filter((x) => x.n > 0).sort((a, b) => b.views - a.views);
    const byProject = s.projects.map((pr) => {
      const l = cur.filter((p) => p.projectId === pr.id);
      return { id: pr.id, name: pr.name, views: sum(l, "views"), n: l.length };
    }).filter((x) => x.n > 0).sort((a, b) => b.views - a.views);
    const clipMap = new Map<string, { id: string; title: string; img: string | null; views: number; likes: number; er: number; plats: Set<PlatformId> }>();
    cur.forEach((p) => {
      const e = clipMap.get(p.clipId) ?? { id: p.clipId, title: p.title || p.clipTitle, img: p.thumbUrl ?? p.snap.thumb ?? p.snap.poster, views: 0, likes: 0, er: 0, plats: new Set<PlatformId>() };
      e.views += p.metrics?.views ?? 0;
      e.likes += p.metrics?.likes ?? 0;
      e.plats.add(p.platform);
      clipMap.set(p.clipId, e);
    });
    const top = [...clipMap.values()].map((e) => ({ ...e, er: rate(cur.filter((p) => p.clipId === e.id)) })).sort((a, b) => b.views - a.views).slice(0, 5);
    // Best time uses all published posts that match the platform filter, so a short range does not leave the grid empty.
    const grid = Array.from({ length: 7 }, () => SLOTS.map(() => ({ views: 0, n: 0 })));
    published.forEach((p) => {
      const d = new Date(p.at);
      const w = (d.getDay() + 6) % 7;
      const sl = slotOf(d.getHours());
      if (sl >= 0) { grid[w][sl].views += p.metrics?.views ?? 0; grid[w][sl].n += 1; }
    });
    let best: { w: number; sl: number; avg: number } | null = null;
    grid.forEach((row, w) => row.forEach((c, sl) => { if (c.n && (!best || c.views / c.n > best.avg)) best = { w, sl, avg: c.views / c.n }; }));
    const maxAvg = Math.max(1, ...grid.flat().map((c) => (c.n ? c.views / c.n : 0)));
    return { cur, prev, series, byPlat, byProject, top, grid, best: best as { w: number; sl: number; avg: number } | null, maxAvg };
  }, [published, days, s.projects, today]);

  if (!s.ready || !today) return <div className="h-96" aria-busy="true" />;

  const { cur, prev, series, byPlat, byProject, top, grid, best, maxAvg } = calc;
  const maxDay = Math.max(1, ...series.map((d) => d.views));
  const tiles: { l: MessageKey; v: string; now: number; before: number }[] = [
    { l: "analytics.tile.views", v: compact(sum(cur, "views")), now: sum(cur, "views"), before: sum(prev, "views") },
    { l: "analytics.tile.likes", v: compact(sum(cur, "likes")), now: sum(cur, "likes"), before: sum(prev, "likes") },
    { l: "analytics.tile.engagement", v: pct(rate(cur)), now: rate(cur), before: rate(prev) },
    { l: "analytics.tile.posts", v: String(cur.length), now: cur.length, before: prev.length },
  ];

  return (
    <div className="lp-rise">
      <header className="mb-6 flex flex-col gap-4 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
        <div>
          <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{t("analytics.eyebrow")}</p>
          <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{t("analytics.title.before")}{" "}<span className="text-lp-sky">{t("analytics.title.highlight")}</span></h1>
          <p className="m-0 mt-2 max-w-[40rem] text-[14px] text-hm-ink/55">{t("analytics.subtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select aria-label={t("analytics.platform")} value={plat} onChange={(e) => setPlat(e.target.value as PlatformId | "all")} className={`${inputCls} !h-10 max-w-[200px]`}>
            <option value="all">{t("analytics.allPlatforms")}</option>
            {PLATFORM_LIST.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <Segmented label={t("analytics.dateRange")} value={range} onChange={setRange} options={[{ value: "7", label: tp("analytics.range.days", 7) }, { value: "14", label: tp("analytics.range.days", 14) }, { value: "30", label: tp("analytics.range.days", 30) }]} />
        </div>
      </header>

      {cur.length === 0 ? (
        <Empty icon="grid" title={t("analytics.empty.title")} text={s.posts.some((p) => p.status === "published") ? t("analytics.empty.tryOther") : t("analytics.empty.none")}>
          <Link href="/app/publish" className="inline-flex min-h-12 items-center rounded-lg bg-lp-blue px-6 py-2 text-[15px] font-semibold text-hm-bg">{t("analytics.empty.open")}</Link>
        </Empty>
      ) : (
        <div className="flex flex-col gap-5">
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[900px]:grid-cols-4">
            {tiles.map((tile) => (
              <li key={tile.l}className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line">
                <p className="m-0 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t(tile.l)}</p>
                <p className="m-0 mt-2 font-lp text-[clamp(1.6rem,3vw,2.2rem)] leading-none font-semibold">{tile.v}</p>
                <p className="m-0 mt-2"><Delta now={tile.now} before={tile.before} /></p>
              </li>
            ))}
          </ul>

          <section className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line md:p-5" aria-labelledby="an-views">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="an-views" className="m-0 text-[15px] font-semibold tracking-tight">{t("analytics.views.title")}</h2>
              <Badge tone="amber">{t("common.simulated")}</Badge>
            </div>
            <div role="img" aria-label={t("analytics.views.chartAria", { days, best: compact(maxDay) })} className="flex h-44 items-end gap-[3px] min-[640px]:gap-1.5">
              {series.map((d) => (
                <div key={d.t} className="group relative flex h-full min-w-0 flex-1 flex-col justify-end" title={t("analytics.views.dayTip", { date: new Date(d.t).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" }), views: d.views.toLocaleString(locale), posts: tp("analytics.posts", d.n) })}>
                  <div className={`w-full rounded-t-md transition-colors ${d.views ? "bg-lp-blue2/70 group-hover:bg-lp-blue2" : "bg-hm-ink/10"}`} style={{ height: d.views ? `${Math.max(4, (d.views / maxDay) * 100)}%` : "3px" }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10.5px] text-lp-muted"><span>{new Date(series[0].t).toLocaleDateString(locale, { month: "short", day: "numeric" })}</span><span>{t("common.today")}</span></div>
          </section>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 min-[1000px]:grid-cols-2">
            <section className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line md:p-5" aria-labelledby="an-plat">
              <h2 id="an-plat" className="m-0 mb-4 text-[15px] font-semibold tracking-tight">{t("analytics.plat.title")}</h2>
              <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                {byPlat.map((p) => (
                  <li key={p.id}>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px]"><span className="inline-flex items-center gap-2 font-medium"><PlatformIcon id={p.id} className="size-4" />{p.name}<span className="font-mono text-[11px] font-normal text-lp-muted">{tp("analytics.posts", p.n)}</span></span><span className="font-mono text-[12px] text-lp-text2">{t("analytics.plat.stats", { views: compact(p.views), rate: pct(p.er) })}</span></div>
                    <div className="h-2 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full" style={{ width: `${(p.views / byPlat[0].views) * 100}%`, background: PLATFORMS[p.id].tint }} /></div>
                  </li>
                ))}
              </ul>
              <p className="m-0 mt-4 text-[12px] text-lp-muted">{t("analytics.plat.note")}</p>
            </section>

            <section className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line md:p-5" aria-labelledby="an-proj">
              <h2 id="an-proj" className="m-0 mb-4 text-[15px] font-semibold tracking-tight">{t("analytics.proj.title")}</h2>
              {byProject.length === 0 ? <p className="m-0 text-[13px] text-lp-muted">{t("analytics.proj.none")}</p> : (
                <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                  {byProject.map((p) => (
                    <li key={p.id}>
                      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[13px]"><span className="min-w-0 truncate font-medium" title={p.name}>{p.name}</span><span className="flex-none font-mono text-[12px] text-lp-text2">{t("analytics.views", { views: compact(p.views) })}</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-lp-blue2" style={{ width: `${(p.views / byProject[0].views) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line md:p-5" aria-labelledby="an-top">
            <h2 id="an-top" className="m-0 mb-4 text-[15px] font-semibold tracking-tight">{t("analytics.top.title")}</h2>
            <ol className="m-0 flex list-none flex-col gap-2 p-0">
              {top.map((c, i) => {
                const exists = s.clips.some((x) => x.id === c.id);
                const body = (
                  <>
                    <span className="w-5 flex-none font-mono text-[12px] text-lp-muted">{i + 1}</span>
                    <span className="relative h-14 w-10 flex-none overflow-hidden rounded-lg bg-black">{c.img && <img src={c.img} alt="" className="size-full object-cover" />}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-medium">{c.title}</span><span className="mt-1 flex items-center gap-1.5 text-lp-muted">{[...c.plats].map((p) => <PlatformIcon key={p} id={p} className="size-3.5" />)}</span></span>
                    <span className="flex-none text-right"><span className="block font-mono text-[13px] font-semibold">{compact(c.views)}</span><span className="block font-mono text-[10.5px] text-lp-muted">{t("analytics.top.eng", { rate: pct(c.er) })}</span></span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-xl bg-hm-ink/[0.05] p-2.5";
                return <li key={c.id}>{exists ? <Link href={`/app/clips/${c.id}`} className={`${cls} transition-colors hover:bg-hm-ink/[0.09]`}>{body}</Link> : <div className={cls}>{body}</div>}</li>;
              })}
            </ol>
          </section>

          <section className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line md:p-5" aria-labelledby="an-time">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 id="an-time" className="m-0 text-[15px] font-semibold tracking-tight">{t("analytics.time.title")}</h2>
              {best && <Badge tone="lime">{t("analytics.time.badge", { day: t(WEEK[best.w]), slot: t(SLOTS[best.sl][0]).toLocaleLowerCase(locale) })}</Badge>}
            </div>
            <p className="m-0 mb-4 text-[12.5px] text-lp-muted">{tp("analytics.time.desc", published.length)}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-separate border-spacing-1.5 text-center">
                <caption className="sr-only">{t("analytics.time.caption")}</caption>
                <thead><tr><td />{SLOTS.map(([n]) => <th key={n} scope="col" className="font-mono text-[10.5px] font-normal tracking-wide text-lp-muted uppercase">{t(n)}</th>)}</tr></thead>
                <tbody>
                  {WEEK.map((wk, wi) => (
                    <tr key={wk}>
                      <th scope="row" className="pr-1 text-left font-mono text-[11px] font-normal text-lp-muted">{t(wk)}</th>
                      {grid[wi].map((c, si) => {
                        const avg = c.n ? c.views / c.n : 0;
                        const isBest = best?.w === wi && best.sl === si;
                        return (
                          <td key={si} title={c.n ? t("analytics.time.cell", { day: t(wk), slot: t(SLOTS[si][0]).toLocaleLowerCase(locale), avg: compact(avg), posts: tp("analytics.posts", c.n) }) : t("analytics.time.cellNone", { day: t(wk), slot: t(SLOTS[si][0]).toLocaleLowerCase(locale) })} className={`h-9 rounded-md font-mono text-[11px] ${isBest ? "ring-2 ring-lp-blue2" : ""} ${c.n ? "text-hm-ink" : "text-lp-muted/60"}`} style={{ background: c.n ? `rgb(214 195 160 / ${0.12 + (avg / maxAvg) * 0.6})` : "rgb(255 255 255 / 0.04)" }}>{c.n ? compact(avg) : "-"}</td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
