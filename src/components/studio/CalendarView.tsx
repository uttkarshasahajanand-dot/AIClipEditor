"use client";

/* eslint-disable @next/next/no-img-element -- thumbnails are data URLs or local files */

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { useT } from "@/lib/i18n";
import { PLATFORMS } from "@/lib/studio/platforms";
import { rescheduleOnPost, useStudio } from "@/lib/studio/store";
import type { Post } from "@/lib/studio/types";
import { Btn, Drawer, Icon, Segmented, toast } from "./ui";
import { PostDetail, StatusBadge } from "./PostDetail";

type View = "month" | "week" | "day";
const DAY = 86400000;
const sod = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const time = (t: number, locale?: string) => new Date(t).toLocaleTimeString(locale ?? [], { hour: "numeric", minute: "2-digit" });
const subscribe = () => () => {};
const nowMs = () => Date.now();
/** Start of today in the visitor's time zone. 0 on the server, so nothing date-based renders before hydration. */
const useToday = () => useSyncExternalStore(subscribe, () => sod(Date.now()), () => 0);

function Chip({ p, onOpen, compact }: { p: Post; onOpen: (id: string) => void; compact?: boolean }) {
  const { t: tr, locale } = useT();
  const info = PLATFORMS[p.platform];
  const draggable = p.status === "scheduled";
  const tone = p.status === "failed" ? "bg-[#ff5b5b]/15" : p.status === "published" ? "bg-hm-lime/12" : p.status === "publishing" ? "bg-lp-blue/15" : "bg-hm-ink/[0.09]";
  return (
    <button
      type="button"
      draggable={draggable}
      onDragStart={(e) => { e.dataTransfer.setData("text/plain", p.id); e.dataTransfer.effectAllowed = "move"; }}
      onClick={(e) => { e.stopPropagation(); onOpen(p.id); }}
      title={tr(draggable ? "calendar.chip.titleDrag" : "calendar.chip.title", { title: p.title || p.clipTitle, platform: info.short, status: tr(`status.${p.status}`) })}
      className={`flex w-full min-w-0 items-center gap-1.5 rounded-lg border-l-[3px] px-2 py-1 text-left text-[11.5px] transition-transform duration-150 hover:scale-[1.02] ${tone} ${draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
      style={{ borderLeftColor: info.tint }}
    >
      <PlatformIcon id={p.platform} className="size-3 flex-none" />
      <span className="flex-none font-mono text-[10.5px] text-hm-ink/60">{time(p.at, locale)}</span>
      {!compact && <span className="truncate font-medium">{p.title || p.clipTitle}</span>}
    </button>
  );
}

function Card({ p, onOpen }: { p: Post; onOpen: (id: string) => void }) {
  const { locale } = useT();
  const img = p.thumbUrl ?? p.snap.thumb ?? p.snap.poster;
  const info = PLATFORMS[p.platform];
  return (
    <button type="button" draggable={p.status === "scheduled"} onDragStart={(e) => { e.dataTransfer.setData("text/plain", p.id); }} onClick={() => onOpen(p.id)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-hm-card p-3 text-left ring-1 ring-hm-ink/10 transition-colors hover:bg-hm-ink/[0.08]">
      <span className="h-16 w-12 flex-none overflow-hidden rounded-lg bg-black">{img && <img src={img} alt="" className="size-full object-cover" />}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold">{p.title || p.clipTitle}</span>
        <span className="mt-0.5 flex items-center gap-2 text-[12px] text-hm-ink/55"><PlatformIcon id={p.platform} className="size-3.5" />{info.short} · {time(p.at, locale)}</span>
      </span>
      <StatusBadge status={p.status} />
    </button>
  );
}

export function CalendarView() {
  const s = useStudio();
  const { t: tr, tp, locale } = useT();
  const today = useToday();
  const [view, setView] = useState<View>("month");
  const [cursor, setCursor] = useState<number | null>(null);
  const [selDay, setSelDay] = useState<number | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [over, setOver] = useState<number | null>(null);

  const cur = cursor ?? today;
  const day = selDay ?? today;
  const posts = useMemo(() => s.posts.filter((p) => p.status !== "cancelled"), [s.posts]);
  const byDay = useMemo(() => {
    const m = new Map<number, Post[]>();
    for (const p of posts) { const k = sod(p.at); m.set(k, [...(m.get(k) ?? []), p].sort((a, b) => a.at - b.at)); }
    return m;
  }, [posts]);
  const post = s.posts.find((p) => p.id === open);

  if (!s.ready || !today) return <div className="h-96" aria-busy="true" />;

  const d = new Date(cur);
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const gridStart = sod(first.getTime() - ((first.getDay() + 6) % 7) * DAY);
  const weekStart = sod(cur - ((d.getDay() + 6) % 7) * DAY);
  const days = view === "month" ? Array.from({ length: 42 }, (_, i) => gridStart + i * DAY) : view === "week" ? Array.from({ length: 7 }, (_, i) => weekStart + i * DAY) : [sod(cur)];

  const move = (dir: 1 | -1) => {
    if (view === "month") setCursor(new Date(d.getFullYear(), d.getMonth() + dir, 1).getTime());
    else setCursor(cur + dir * (view === "week" ? 7 : 1) * DAY);
  };
  const label = view === "month" ? d.toLocaleDateString(locale, { month: "long", year: "numeric" }) : view === "week" ? `${new Date(weekStart).toLocaleDateString(locale, { month: "short", day: "numeric" })} - ${new Date(weekStart + 6 * DAY).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}` : d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const drop = (e: React.DragEvent, dayStart: number) => {
    e.preventDefault();
    setOver(null);
    const p = s.posts.find((x) => x.id === e.dataTransfer.getData("text/plain"));
    if (!p || p.status !== "scheduled") return;
    const at = dayStart + (p.at - sod(p.at));
    if (at < nowMs() + 60000) return toast(tr("calendar.toast.past"));
    rescheduleOnPost(p.id, at);
    toast(tr("calendar.toast.rescheduled", { date: new Date(at).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" }), time: time(at, locale) }));
  };
  const dropProps = (dayStart: number) => ({
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); setOver(dayStart); },
    onDragLeave: () => setOver((o) => (o === dayStart ? null : o)),
    onDrop: (e: React.DragEvent) => drop(e, dayStart),
  });

  const dayList = (t: number) => byDay.get(t) ?? [];
  const wd = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: "short" }));

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 min-[768px]:flex-row min-[768px]:items-end min-[768px]:justify-between">
        <div>
          <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">{tr("calendar.eyebrow")}</p>
          <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{tr("calendar.heading.before")} <span className="text-lp-sky">{tr("calendar.heading.accent")}</span></h1>
          <p className="m-0 mt-2 max-w-[38rem] text-[14px] text-hm-ink/55">{tr("calendar.intro")}</p>
        </div>
        <Link href="/app/publish" className="inline-flex h-11 items-center gap-2 self-start rounded-lg bg-lp-blue px-5 text-[14px] font-semibold text-hm-bg"><Icon name="plus" className="size-4" />{tr("calendar.newPost")}</Link>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button type="button" aria-label={tr("calendar.prev")} onClick={() => move(-1)} className="grid size-10 cursor-pointer place-items-center rounded-full bg-hm-ink/[0.08] hover:bg-hm-ink/[0.15]"><Icon name="chevL" /></button>
          <button type="button" aria-label={tr("calendar.next")} onClick={() => move(1)} className="grid size-10 cursor-pointer place-items-center rounded-full bg-hm-ink/[0.08] hover:bg-hm-ink/[0.15]"><Icon name="chevR" /></button>
          <Btn size="sm" variant="ghost" className="ml-1" onClick={() => { setCursor(null); setSelDay(null); }}>{tr("common.today")}</Btn>
        </div>
        <h2 className="m-0 min-w-0 flex-1 text-[17px] font-semibold tracking-tight">{label}</h2>
        <Segmented label={tr("calendar.view.label")} value={view} onChange={setView} options={[{ value: "month", label: tr("calendar.view.month") }, { value: "week", label: tr("calendar.view.week") }, { value: "day", label: tr("calendar.view.day") }]} />
      </div>

      {view === "month" && (
        <>
          <div className="overflow-hidden rounded-xl bg-hm-card ring-1 ring-hm-ink/10">
            <div className="grid grid-cols-7 border-b border-hm-ink/10">
              {wd.map((w) => <div key={w} className="py-2.5 text-center font-mono text-[10.5px] tracking-wide text-hm-ink/55 uppercase">{w}</div>)}
            </div>
            <div className="grid grid-cols-7">
              {days.map((t, i) => {
                const list = dayList(t);
                const inMonth = new Date(t).getMonth() === d.getMonth();
                const isToday = t === today;
                const picked = t === day;
                return (
                  <div
                    key={t}
                    role="button"
                    tabIndex={0}
                    aria-label={tp("calendar.dayLabel", list.length, { date: new Date(t).toLocaleDateString(locale, { dateStyle: "full" }) })}
                    onClick={() => setSelDay(t)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelDay(t))}
                    {...dropProps(t)}
                    className={`min-h-[64px] cursor-pointer border-b border-r border-hm-ink/[0.07] p-1.5 text-left transition-colors duration-150 outline-none focus-visible:bg-hm-ink/10 min-[900px]:min-h-[112px] ${i % 7 === 6 ? "border-r-0" : ""} ${i >= 35 ? "border-b-0" : ""} ${over === t ? "bg-hm-lime/15" : picked ? "bg-hm-ink/[0.08]" : "hover:bg-hm-ink/[0.04]"} ${inMonth ? "" : "opacity-40"}`}
                  >
                    <span className={`inline-grid size-6 place-items-center rounded-full text-[12px] ${isToday ? "bg-lp-blue font-semibold text-hm-bg" : "text-hm-ink/70"}`}>{new Date(t).getDate()}</span>
                    <div className="mt-1 flex flex-col gap-1 max-[899px]:hidden">
                      {list.slice(0, 3).map((p) => <Chip key={p.id} p={p} onOpen={setOpen} />)}
                      {list.length > 3 && <span className="px-1 text-[11px] text-hm-ink/50">{tr("calendar.more", { count: list.length - 3 })}</span>}
                    </div>
                    {list.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-0.5 min-[900px]:hidden" aria-hidden="true">
                        {list.slice(0, 4).map((p) => <span key={p.id} className="size-1.5 rounded-full" style={{ background: PLATFORMS[p.platform].tint }} />)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-5">
            <h3 className="m-0 mb-3 text-[15px] font-semibold">{new Date(day).toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" })}</h3>
            {dayList(day).length === 0 ? <p className="m-0 rounded-2xl bg-hm-ink/[0.04] p-5 text-[13.5px] text-hm-ink/50">{tr("calendar.nothingDay")}</p> : <div className="flex flex-col gap-2">{dayList(day).map((p) => <Card key={p.id} p={p} onOpen={setOpen} />)}</div>}
          </div>
        </>
      )}

      {view !== "month" && (
        <div className={`grid gap-3 ${view === "week" ? "min-[900px]:grid-cols-7" : ""}`}>
          {days.map((t) => {
            const list = dayList(t);
            return (
              <section key={t} {...dropProps(t)} aria-label={new Date(t).toLocaleDateString(locale, { dateStyle: "full" })} className={`min-h-[140px] rounded-2xl p-3 ring-1 transition-colors duration-150 ${over === t ? "bg-hm-lime/15 ring-hm-lime" : "bg-hm-card ring-hm-ink/10"}`}>
                <h3 className={`m-0 mb-3 flex items-center gap-2 text-[13px] font-semibold ${t === today ? "text-hm-lime" : ""}`}>{new Date(t).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" })}{t === today && <span className="size-1.5 rounded-full bg-lp-blue" />}</h3>
                {list.length === 0 ? <p className="m-0 text-[12.5px] text-hm-ink/55">{tr("calendar.nothing")}</p> : <div className="flex flex-col gap-2">{list.map((p) => (view === "week" ? <Chip key={p.id} p={p} onOpen={setOpen} /> : <Card key={p.id} p={p} onOpen={setOpen} />))}</div>}
              </section>
            );
          })}
        </div>
      )}

      <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-[12px] text-hm-ink/55" aria-label={tr("calendar.platformColours")}>
        {Object.values(PLATFORMS).map((p) => <li key={p.id} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: p.tint }} />{p.short}</li>)}
      </ul>

      <Drawer open={Boolean(post)} onClose={() => setOpen(null)} title={tr("calendar.drawerTitle")}>{post && <PostDetail post={post} onClose={() => setOpen(null)} />}</Drawer>
    </div>
  );
}
