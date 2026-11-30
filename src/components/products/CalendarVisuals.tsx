"use client";

/* eslint-disable @next/next/no-img-element -- thumbnails are plain files in /public */

import { useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { Icon, Segmented } from "@/components/studio/ui";
import { poster } from "@/data/home";
import { PLATFORMS, STATUS_LABEL, type PlatformId, type PostStatus } from "@/lib/studio/platforms";
import { Note, Reveal, useMounted } from "./kit";
import { CARD } from "./styles";

type View = "month" | "week" | "day";
type DemoPost = { id: string; date: string; time: string; platform: PlatformId; title: string; img: string; status: PostStatus };

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const monday = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const SEED: [number, string, PlatformId, string, string, PostStatus][] = [
  [-6, "09:00", "instagram", "The one habit that changed my week", "scene-vlogger", "published"],
  [-4, "18:30", "tiktok", "Nobody talks about this part", "podcast", "published"],
  [-3, "12:00", "linkedin", "What I wish I had known earlier", "ed-interview", "failed"],
  [-1, "08:00", "youtube", "How a bad first draft became the business", "scene-speaker", "published"],
  [0, "17:00", "instagram", "Three rules for first drafts", "scene-presenter", "publishing"],
  [1, "09:00", "tiktok", "The pivot nobody saw coming", "podcast", "scheduled"],
  [1, "18:00", "youtube", "Why most launches stall", "scene-vlogger", "scheduled"],
  [2, "12:30", "linkedin", "A lesson from a long interview", "ed-interview", "scheduled"],
  [3, "09:00", "instagram", "Save this for Monday", "scene-speaker", "scheduled"],
  [3, "19:00", "facebook", "Worth two minutes of your day", "wall-webinar", "scheduled"],
  [5, "10:00", "tiktok", "What we would do differently", "scene-presenter", "scheduled"],
  [8, "18:00", "instagram", "The story behind the pivot", "scene-vlogger", "scheduled"],
  [10, "12:00", "youtube", "One rule for first drafts", "podcast", "scheduled"],
];

const SHORT = (s: string) => (s.length > 26 ? s.slice(0, 24) + "..." : s);

/** A month, week and day calendar with drag-and-drop rescheduling. Dates start from today in your browser. */
export function CalendarDemo() {
  const mounted = useMounted();
  if (!mounted) return <div className={`${CARD} h-[560px]`} aria-hidden="true" />;
  return <CalendarInner />;
}

function CalendarInner() {
  const [today] = useState(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; });
  const [view, setView] = useState<View>("month");
  const [cursor, setCursor] = useState(today);
  const [posts, setPosts] = useState<DemoPost[]>(() => SEED.map(([off, time, platform, title, img, status], i) => ({ id: `p${i}`, date: iso(addDays(today, off)), time, platform, title, img, status })));
  const [sel, setSel] = useState<string | null>("p5");
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [hide, setHide] = useState<PlatformId[]>([]);

  const move = (id: string, date: string) => setPosts((all) => all.map((p) => (p.id === id && p.status === "scheduled" ? { ...p, date } : p)));
  const shift = (dir: 1 | -1) => setCursor((c) => (view === "month" ? new Date(c.getFullYear(), c.getMonth() + dir, 1) : addDays(c, dir * (view === "week" ? 7 : 1))));
  const on = (date: string) => posts.filter((p) => p.date === date && !hide.includes(p.platform)).sort((a, b) => a.time.localeCompare(b.time));
  const selected = posts.find((p) => p.id === sel) ?? null;

  const title = view === "month" ? cursor.toLocaleDateString([], { month: "long", year: "numeric" }) : view === "week" ? `Week of ${monday(cursor).toLocaleDateString([], { month: "short", day: "numeric" })}` : cursor.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  const first = monday(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
  const days = view === "month" ? Array.from({ length: 42 }, (_, i) => addDays(first, i)) : view === "week" ? Array.from({ length: 7 }, (_, i) => addDays(monday(cursor), i)) : [cursor];

  const chip = (p: DemoPost, big = false) => {
    const drag_ = p.status === "scheduled";
    return (
      <button
        key={p.id}
        type="button"
        draggable={drag_}
        onDragStart={(e) => { setDrag(p.id); e.dataTransfer.setData("text/plain", p.id); e.dataTransfer.effectAllowed = "move"; }}
        onDragEnd={() => { setDrag(null); setOver(null); }}
        onClick={() => setSel(p.id)}
        aria-pressed={sel === p.id}
        aria-label={`${p.title}, ${p.time}, ${PLATFORMS[p.platform].short}, ${STATUS_LABEL[p.status]}`}
        className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md text-left outline-none transition-[background-color,opacity,box-shadow] focus-visible:ring-2 focus-visible:ring-lp-blue2 ${drag_ ? "active:cursor-grabbing" : "opacity-70"} ${drag === p.id ? "opacity-40" : ""} ${sel === p.id ? "bg-lp-ink/20 ring-1 ring-lp-ink/50" : "bg-lp-ink/[0.09] hover:bg-lp-ink/15"} ${big ? "p-2" : "px-1.5 py-1 text-[10.5px]"}`}
        style={{ borderLeft: `3px solid ${PLATFORMS[p.platform].tint}` }}
      >
        <PlatformIcon id={p.platform} className={`flex-none ${big ? "size-4" : "size-2.5"}`} />
        <span className={`min-w-0 flex-1 truncate ${big ? "text-[13px]" : "hidden min-[900px]:inline"}`}>{big ? p.title : `${p.time} ${SHORT(p.title)}`}</span>
        {big && <span className="flex-none font-mono text-[11px] text-lp-muted">{p.time}</span>}
      </button>
    );
  };

  const cell = (d: Date) => {
    const key = iso(d);
    const list = on(key);
    const isToday = key === iso(today);
    const dim = view === "month" && d.getMonth() !== cursor.getMonth();
    return (
      <div
        key={key}
        data-date={key}
        onDragOver={(e) => { if (drag) { e.preventDefault(); setOver(key); } }}
        onDragLeave={() => setOver((o) => (o === key ? null : o))}
        onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain") || drag; if (id) move(id, key); setDrag(null); setOver(null); }}
        className={`border-r border-b border-lp-line p-1.5 transition-colors ${over === key ? "bg-lp-ink/10" : ""} ${dim ? "opacity-40" : ""} ${view === "month" ? "min-h-[64px] min-[900px]:min-h-[104px]" : "min-h-[120px]"}`}
      >
        <div className="flex items-center justify-between">
          <span className={`inline-grid size-6 place-items-center rounded-full text-[12px] ${isToday ? "bg-lp-blue font-semibold text-lp-bg" : "text-lp-text2"}`}>{d.getDate()}</span>
          {view !== "month" && <span className="font-mono text-[10px] text-lp-muted uppercase min-[900px]:hidden">{DOW[(d.getDay() + 6) % 7]}</span>}
        </div>
        <div className="mt-1 flex flex-col gap-1">
          {(view === "month" ? list.slice(0, 3) : list).map((p) => chip(p, view !== "month"))}
          {view === "month" && list.length > 3 && <span className="px-1 font-mono text-[10px] text-lp-muted">+{list.length - 3} more</span>}
        </div>
      </div>
    );
  };

  return (
    <div className={`${CARD} overflow-hidden shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]`}>
      <div className="flex flex-wrap items-center gap-3 border-b border-lp-line p-3 md:p-4">
        <div className="flex items-center gap-1.5">
          <button type="button" aria-label="Previous" onClick={() => shift(-1)} className="grid size-10 cursor-pointer place-items-center rounded-lg ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2"><Icon name="chevL" className="size-4" /></button>
          <button type="button" aria-label="Next" onClick={() => shift(1)} className="grid size-10 cursor-pointer place-items-center rounded-lg ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2"><Icon name="chevR" className="size-4" /></button>
          <button type="button" onClick={() => setCursor(today)} className="h-10 cursor-pointer rounded-lg px-3.5 text-[13.5px] font-medium ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Today</button>
        </div>
        <p aria-live="polite" className="m-0 min-w-0 flex-1 truncate text-[16px] font-semibold tracking-tight">{title}</p>
        <Segmented label="Calendar view" value={view} onChange={setView} options={[{ value: "month", label: "Month" }, { value: "week", label: "Week" }, { value: "day", label: "Day" }]} />
      </div>

      <div role="group" aria-label="Filter by platform" className="flex flex-wrap items-center gap-2 border-b border-lp-line px-3 py-2.5 md:px-4">
        {(Object.keys(PLATFORMS) as PlatformId[]).filter((id) => posts.some((p) => p.platform === id)).map((id) => { const shown = !hide.includes(id); return <button key={id} type="button" aria-pressed={shown} onClick={() => setHide((h) => (shown ? [...h, id] : h.filter((x) => x !== id)))} className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${shown ? "bg-lp-ink/10 text-lp-ink ring-lp-ink/25" : "text-lp-muted line-through ring-lp-line hover:bg-lp-ink/[0.05]"}`}><PlatformIcon id={id} className="size-3" />{PLATFORMS[id].short}</button>; })}
        {hide.length > 0 && <button type="button" onClick={() => setHide([])} className="h-8 cursor-pointer rounded-full px-3 text-[12px] text-lp-sky outline-none hover:underline focus-visible:ring-2 focus-visible:ring-lp-blue2">Show all</button>}
      </div>

      {view === "day" ? (
        <div className="p-3 md:p-5">
          {on(iso(cursor)).length === 0 ? <p className="m-0 py-12 text-center text-[14px] text-lp-muted">Nothing scheduled for this day.</p> : (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {on(iso(cursor)).map((p) => (
                <li key={p.id}><button type="button" onClick={() => setSel(p.id)} aria-pressed={sel === p.id} className={`flex w-full cursor-pointer items-center gap-4 rounded-xl p-3 text-left outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${sel === p.id ? "bg-lp-card2 ring-lp-ink/30" : "bg-lp-bg ring-lp-line hover:bg-lp-card2/60"}`}>
                  <span className="w-14 flex-none font-mono text-[13px] text-lp-text2">{p.time}</span>
                  <img src={poster(p.img)} alt="" className="size-14 flex-none rounded-lg object-cover" />
                  <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-medium">{p.title}</span><span className="mt-0.5 flex items-center gap-2 text-[12.5px] text-lp-muted"><PlatformIcon id={p.platform} className="size-3.5" />{PLATFORMS[p.platform].name}</span></span>
                  <span className="hidden flex-none rounded-full bg-lp-ink/10 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2 min-[560px]:inline">{STATUS_LABEL[p.status]}</span>
                </button></li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <>
          {view === "month" && <div className="grid grid-cols-7 border-b border-lp-line">{DOW.map((d) => <div key={d} className="py-2 text-center font-mono text-[10px] tracking-wide text-lp-muted uppercase">{d}</div>)}</div>}
          {view === "week" && <div className="hidden grid-cols-7 border-b border-lp-line min-[900px]:grid">{days.map((d) => <div key={iso(d)} className="py-2 text-center font-mono text-[10px] tracking-wide text-lp-muted uppercase">{DOW[(d.getDay() + 6) % 7]}</div>)}</div>}
          <div className={view === "month" ? "grid grid-cols-7" : "grid grid-cols-1 min-[900px]:grid-cols-7"}>{days.map(cell)}</div>
        </>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-lp-line bg-lp-bg px-4 py-3">
        {selected ? (
          <>
            <img src={poster(selected.img)} alt="" className="size-10 flex-none rounded-lg object-cover" />
            <div className="min-w-0 flex-1"><p className="m-0 truncate text-[14px] font-medium">{selected.title}</p><p className="m-0 font-mono text-[11px] text-lp-muted">{PLATFORMS[selected.platform].name} / {parse(selected.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })} {selected.time} / {STATUS_LABEL[selected.status]}</p></div>
            {selected.status === "scheduled" && (
              <div className="flex w-full gap-2 min-[640px]:w-auto" role="group" aria-label="Move post">
                <button type="button" onClick={() => move(selected.id, iso(addDays(parse(selected.date), -1)))} className="h-9 cursor-pointer rounded-lg px-3 text-[13px] ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Earlier day</button>
                <button type="button" onClick={() => move(selected.id, iso(addDays(parse(selected.date), 1)))} className="h-9 cursor-pointer rounded-lg px-3 text-[13px] ring-1 ring-lp-line outline-none hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Later day</button>
              </div>
            )}
          </>
        ) : <p className="m-0 text-[13px] text-lp-muted">Select a post to see its details.</p>}
      </div>
    </div>
  );
}

const CARDS: { status: PostStatus; platform: PlatformId; time: string; title: string; img: string; icon: string }[] = [
  { status: "scheduled", platform: "instagram", time: "Tomorrow, 09:00", title: "Three rules for first drafts", img: "scene-vlogger", icon: "clock" },
  { status: "publishing", platform: "tiktok", time: "Today, 17:00", title: "Nobody talks about this part", img: "podcast", icon: "upload" },
  { status: "published", platform: "youtube", time: "Yesterday, 08:00", title: "How a bad first draft became the business", img: "scene-speaker", icon: "check" },
  { status: "failed", platform: "linkedin", time: "Last week, 12:00", title: "What I wish I had known earlier", img: "ed-interview", icon: "alert" },
];

/** Scheduled post cards in each status. Every label says Demo because nothing is really posted. */
export function PostCards() {
  return (
    <div className="grid gap-3 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
      {CARDS.map((c, i) => (
        <Reveal key={c.status} delay={i * 80}>
          <article className={`${CARD} h-full overflow-hidden`}>
            <div className="relative aspect-[16/10] bg-black"><img src={poster(c.img)} alt="" loading="lazy" className="size-full object-cover opacity-80" /><span className="absolute top-3 left-3 grid size-8 place-items-center rounded-full bg-black/65 text-white"><PlatformIcon id={c.platform} className="size-4" /></span></div>
            <div className="p-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lp-ink/10 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2"><Icon name={c.icon} className="size-3" />{STATUS_LABEL[c.status]}</span>
              <h3 className="m-0 mt-3 text-[15px] leading-snug font-semibold">{c.title}</h3>
              <p className="m-0 mt-1.5 font-mono text-[11.5px] text-lp-muted">{PLATFORMS[c.platform].name} / {c.time}</p>
            </div>
          </article>
        </Reveal>
      ))}
      <div className="col-span-full"><Note>Statuses are simulated. The Studio moves a scheduled post through Publishing to Published while the page is open.</Note></div>
    </div>
  );
}
