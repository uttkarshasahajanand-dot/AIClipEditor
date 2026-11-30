"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { PLATFORMS, PlatformIcon, platformName, type PlatformId } from "./Platforms";

/* ---------- Model and helpers ---------- */

export type Post = {
  id: string;
  text: string;
  date: string; // YYYY-MM-DD, local
  time: string; // HH:MM, 24h
  platforms: PlatformId[];
  clip: string;
  draft?: boolean;
  localUrl?: string;
  fileName?: string;
};

export const CLIPS: { id: string; name: string }[] = [
  { id: "ap-talk", name: "Vlogger talking" },
  { id: "ap-desk", name: "Coach at a desk" },
  { id: "ap-portrait", name: "Creator portrait" },
  { id: "wall-vlog", name: "Outdoor vlog" },
  { id: "ed-interview", name: "Interview" },
  { id: "wall-teacher", name: "Teacher" },
  { id: "wall-lecturer", name: "Lecturer on stage" },
  { id: "podcast", name: "Podcast" },
  { id: "talk-show", name: "Talk show" },
  { id: "wall-pod2", name: "Studio duo" },
  { id: "studio-vlog", name: "Studio vlog" },
];

const pad = (n: number) => String(n).padStart(2, "0");
export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${pad(h % 12 === 0 ? 12 : h % 12)}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MON = MONTHS.map((m) => m.slice(0, 3));
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const status = (p: Post, now: Date): "Draft" | "Posted" | "Scheduled" => {
  if (p.draft) return "Draft";
  return new Date(`${p.date}T${p.time}`) < now ? "Posted" : "Scheduled";
};
const dot = { Draft: "bg-[#f5b942]", Posted: "bg-[#3dd68c]", Scheduled: "bg-[#5aa2ff]" } as const;

function seed(base: Date): Post[] {
  const y = base.getFullYear();
  const m = base.getMonth();
  const mk = (day: number, time: string, platforms: PlatformId[], clip: string, text: string, draft?: boolean): Post => ({ id: `s-${day}-${time}`, text, date: iso(new Date(y, m, day)), time, platforms, clip, draft });
  return [
    mk(2, "10:00", ["youtube"], "ap-talk", "Five tools that save an hour a day"),
    mk(4, "09:00", ["tiktok", "instagram"], "ap-portrait", "Finding joy in the little things"),
    mk(5, "15:00", ["linkedin"], "wall-lecturer", "Celebrating diversity in our team"),
    mk(9, "09:00", ["youtube", "shorts"], "wall-vlog", "Behind the scenes of the new studio"),
    mk(12, "17:00", ["instagram"], "talk-show", "Sharing snippets of my week"),
    mk(15, "15:00", ["facebook", "x"], "ed-interview", "Three mistakes new creators make"),
    mk(18, "11:00", ["tiktok"], "wall-teacher", "How I plan a month of content", true),
    mk(21, "08:30", ["youtube"], "podcast", "Q&A: your editing questions"),
    mk(24, "18:00", ["linkedin", "x"], "ap-desk", "Why captions double my watch time"),
    mk(27, "12:00", ["instagram", "tiktok"], "wall-pod2", "A quick tour of my desk setup"),
  ];
}

const subscribe = () => () => {};
export const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

/* ---------- State ---------- */

function useCalendar() {
  const [today] = useState(() => new Date());
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [posts, setPosts] = useState<Post[]>(() => seed(today));
  const [selDate, setSelDate] = useState<string>(() => iso(today));
  const [selPost, setSelPost] = useState<string | null>(() => seed(today).find((p) => new Date(`${p.date}T${p.time}`) >= today)?.id ?? null);
  const [filter, setFilter] = useState<string>("all");
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [dialog, setDialog] = useState<{ post?: Post; date: string } | null>(null);
  const [toast, setToast] = useState("");

  const visible = posts.filter((p) => {
    if (filter === "all") return true;
    if (filter === "tiktokDraft") return !!p.draft;
    if (filter === "youtube") return p.platforms.includes("youtube") || p.platforms.includes("shorts");
    return p.platforms.includes(filter as PlatformId);
  });

  const say = (m: string) => setToast(m);
  const save = (p: Post) => {
    setPosts((l) => (l.some((x) => x.id === p.id) ? l.map((x) => (x.id === p.id ? p : x)) : [...l, p]));
    setSelPost(p.id);
    setSelDate(p.date);
    setCursor(new Date(parse(p.date).getFullYear(), parse(p.date).getMonth(), 1));
    setDialog(null);
    say(`Post saved for ${MON[parse(p.date).getMonth()]} ${parse(p.date).getDate()} (demo, nothing is published)`);
  };
  const remove = (id: string) => {
    setPosts((l) => l.filter((x) => x.id !== id));
    setSelPost((s) => (s === id ? null : s));
    setDialog(null);
    say("Post deleted");
  };
  const move = (id: string, date: string) => {
    setPosts((l) => l.map((x) => (x.id === id ? { ...x, date } : x)));
    setSelPost(id);
    setSelDate(date);
    say(`Moved to ${MON[parse(date).getMonth()]} ${parse(date).getDate()}`);
  };
  return { today, cursor, setCursor, posts, visible, selDate, setSelDate, selPost, setSelPost, filter, setFilter, dragId, setDragId, over, setOver, dialog, setDialog, toast, say, save, remove, move };
}
type Cal = ReturnType<typeof useCalendar>;

/* ---------- Pieces ---------- */

function PostCard({ p, cal, now, compact }: { p: Post; cal: Cal; now: Date; compact?: boolean }) {
  const st = status(p, now);
  const on = cal.selPost === p.id;
  return (
    <div className="group/card relative">
      <button
        type="button"
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", p.id);
          e.dataTransfer.effectAllowed = "move";
          cal.setDragId(p.id);
        }}
        onDragEnd={() => {
          cal.setDragId(null);
          cal.setOver(null);
        }}
        onClick={() => {
          cal.setSelPost(p.id);
          cal.setSelDate(p.date);
        }}
        onDoubleClick={() => cal.setDialog({ post: p, date: p.date })}
        aria-label={`${p.text}, ${fmtTime(p.time)}, ${st}. Drag to move, double click to edit.`}
        aria-pressed={on}
        className={`flex w-full cursor-grab flex-col gap-0.5 rounded-md border p-1.5 text-left transition-[border-color,background-color,opacity,transform] duration-150 active:cursor-grabbing ${cal.dragId === p.id ? "scale-95 opacity-40" : ""} ${on ? "border-white/40 bg-[#26262a]" : "border-white/[0.07] bg-[#18181b] hover:border-white/25 hover:bg-[#202024]"}`}
      >
        <span className="flex items-center gap-1 text-[10px] leading-3 text-white/60">
          <span className="flex -space-x-1">
            {p.platforms.slice(0, 3).map((id) => (
              <PlatformIcon key={id} id={id} size={12} />
            ))}
          </span>
          <span className="truncate">clipforge</span>
          <span aria-hidden="true" className={`ml-auto size-1.5 flex-none rounded-full ${dot[st]}`} />
        </span>
        <span className="flex items-center gap-1 text-[10px] leading-3 text-white/75">
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
            <circle cx="6" cy="6" r="4.800" />
            <path d="M6 3.500V6l1.800 1" strokeLinecap="round" />
          </svg>
          {fmtTime(p.time)}
        </span>
        {!compact && <span className="line-clamp-2 text-[10px] leading-[13px] text-white/45">{p.text}</span>}
        {compact && <span className="line-clamp-1 text-[10px] leading-3 text-white/45">{p.text}</span>}
      </button>
      {compact && (
        <button type="button" aria-label={`Delete ${p.text}`} onClick={() => cal.remove(p.id)} className="absolute top-0.5 right-0.5 grid size-4 cursor-pointer place-items-center rounded bg-black/70 text-[10px] leading-none text-white opacity-0 transition-opacity group-hover/card:opacity-100 focus:opacity-100">
          ×
        </button>
      )}
    </div>
  );
}

function Grid({ cal, now, weeks, compact }: { cal: Cal; now: Date; weeks?: { from: Date; faded: (d: Date) => boolean }; compact?: boolean }) {
  const y = cal.cursor.getFullYear();
  const m = cal.cursor.getMonth();
  const first = new Date(y, m, 1);
  const count = Math.ceil((first.getDay() + new Date(y, m + 1, 0).getDate()) / 7);
  const start = weeks ? weeks.from : new Date(y, m, 1 - first.getDay());
  const rows = weeks ? 3 : count;
  const todayIso = iso(cal.today);
  return (
    <div role="grid" aria-label="Content calendar" className="grid grid-cols-7">
      {!weeks &&
        DAYS.map((d) => (
          <div key={d} role="columnheader" className="border-b border-white/[0.07] py-2.5 text-center text-[11px] leading-4 text-white/55">
            {d}
          </div>
        ))}
      {Array.from({ length: rows * 7 }, (_, i) => {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const key = iso(d);
        const inMonth = weeks ? !weeks.faded(d) : d.getMonth() === m;
        const list = cal.visible.filter((p) => p.date === key).sort((a, b) => a.time.localeCompare(b.time));
        const label = d.getDate() === 1 || i === 0 ? `${MON[d.getMonth()]} ${d.getDate()}` : String(d.getDate());
        const isToday = key === todayIso;
        return (
          <div
            key={key}
            role="gridcell"
            aria-selected={cal.selDate === key}
            onClick={() => cal.setSelDate(key)}
            onDragOver={(e) => {
              if (!cal.dragId) return;
              e.preventDefault();
              if (cal.over !== key) cal.setOver(key);
            }}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain") || cal.dragId;
              if (id) cal.move(id, key);
              cal.setDragId(null);
              cal.setOver(null);
            }}
            className={`group/cell relative flex flex-col gap-1 border-b border-r border-white/[0.07] p-1.5 transition-colors duration-150 ${compact ? "min-h-[96px]" : "min-h-[112px]"} ${cal.over === key ? "bg-white/[0.09]" : cal.selDate === key ? "bg-white/[0.04]" : ""} ${inMonth ? "" : "opacity-45"}`}
          >
            <span className={`flex items-center gap-1 text-[11px] leading-4 ${isToday ? "font-semibold text-white" : "text-white/55"}`}>
              {isToday && <span aria-label="Today" className="size-1.5 rounded-full bg-white" />}
              {label}
            </span>
            {list.map((p) => (
              <PostCard key={p.id} p={p} cal={cal} now={now} compact={compact} />
            ))}
            {!compact && (
              <button type="button" aria-label={`Schedule a post on ${MON[d.getMonth()]} ${d.getDate()}`} onClick={(e) => { e.stopPropagation(); cal.setDialog({ date: key }); }} className="absolute right-1 bottom-1 grid size-5 cursor-pointer place-items-center rounded bg-white/10 text-xs leading-none text-white opacity-0 transition-opacity group-hover/cell:opacity-100 focus:opacity-100">
                +
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Dialog ---------- */

const field = "h-9 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3 text-sm text-white outline-none focus:border-white/40";

function PostDialog({ cal }: { cal: Cal }) {
  const d = cal.dialog;
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(d?.post?.text ?? "");
  const [date, setDate] = useState(d?.post?.date ?? d?.date ?? iso(new Date()));
  const [time, setTime] = useState(d?.post?.time ?? "09:00");
  const [plats, setPlats] = useState<PlatformId[]>(d?.post?.platforms ?? ["youtube"]);
  const [clip, setClip] = useState(d?.post?.clip ?? "ap-talk");
  const [draft, setDraft] = useState(!!d?.post?.draft);
  const [local, setLocal] = useState<{ url: string; name: string } | null>(d?.post?.localUrl ? { url: d.post.localUrl, name: d.post.fileName ?? "video.mp4" } : null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cal.setDialog(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cal]);

  if (!d) return null;
  const editing = !!d.post;

  const pickFile = (f: File | undefined) => {
    if (!f) return;
    if (!/\.mp4$/i.test(f.name) && f.type !== "video/mp4") return setErr("Only .mp4 videos can be scheduled.");
    if (f.size > 200 * 1024 * 1024) return setErr("That file is over 200MB.");
    if (local) URL.revokeObjectURL(local.url);
    setLocal({ url: URL.createObjectURL(f), name: f.name });
    setErr("");
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return setErr("Write a short description first.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return setErr("Choose a date.");
    if (plats.length === 0) return setErr("Select at least one platform.");
    cal.save({ id: d.post?.id ?? `n-${Date.now()}`, text: text.trim(), date, time, platforms: plats, clip, draft, localUrl: local?.url, fileName: local?.name });
  };

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && cal.setDialog(null)}>
      <form role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} onSubmit={submit} className="animate-fade-up max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-2xl border border-white/10 bg-[#141416] p-5 text-left shadow-[0_30px_80px_rgb(0_0_0/0.6)] motion-reduce:animate-none">
        <h3 id={`${id}-t`} className="m-0 text-lg leading-6 font-semibold text-white">
          {editing ? "Edit post" : "Schedule post"}
        </h3>
        <p className="m-0 mt-1 text-xs leading-4 text-white/45">Demo: nothing is published to any platform.</p>
        <div className="mt-4 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-xs text-white/60">
            Description
            <textarea autoFocus rows={3} value={text} onChange={(e) => setText(e.target.value)} className="resize-none rounded-lg border border-white/10 bg-white/[0.05] p-3 text-sm leading-5 text-white outline-none focus:border-white/40" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs text-white/60">
              Date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${field} [color-scheme:dark]`} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-white/60">
              Time
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`${field} [color-scheme:dark]`} />
            </label>
          </div>
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-1 p-0 text-xs text-white/60">Platforms</legend>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => {
                const on = plats.includes(p.id);
                return (
                  <button key={p.id} type="button" aria-pressed={on} onClick={() => setPlats((l) => (on ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs transition-colors ${on ? "border-white bg-white/15 text-white" : "border-white/10 bg-white/[0.04] text-white/60 hover:text-white"}`}>
                    <PlatformIcon id={p.id} size={16} />
                    {p.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="flex flex-col gap-1 text-xs text-white/60">
            Video
            <div className="flex gap-2">
              <select aria-label="Sample video" value={local ? "local" : clip} onChange={(e) => { if (e.target.value !== "local") { setClip(e.target.value); setLocal(null); } }} className={`${field} min-w-0 flex-1 cursor-pointer [&>option]:text-black`}>
                {local && <option value="local">{local.name}</option>}
                {CLIPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => fileRef.current?.click()} className="h-9 flex-none cursor-pointer rounded-lg border border-white/15 px-3 text-xs font-medium text-white hover:bg-white/10">
                Upload local video
              </button>
              <input ref={fileRef} type="file" accept="video/mp4,.mp4" className="sr-only" tabIndex={-1} aria-label="Upload a local mp4 video" onChange={(e) => pickFile(e.target.files?.[0])} />
            </div>
            <span className="text-[11px] text-white/35">{local ? `Selected: ${local.name}. It stays in this browser tab.` : "mp4 only, up to 200MB. Files are not uploaded anywhere."}</span>
          </div>
          <label className="flex items-center gap-2 text-xs text-white/60">
            <input type="checkbox" checked={draft} onChange={(e) => setDraft(e.target.checked)} className="size-4 cursor-pointer accent-white" />
            Save as draft
          </label>
          <p role="alert" className={`m-0 text-xs text-[#ff8a8a] ${err ? "" : "hidden"}`}>
            {err}
          </p>
        </div>
        <div className="mt-5 flex items-center gap-2">
          {editing && (
            <button type="button" onClick={() => d.post && cal.remove(d.post.id)} className="h-10 cursor-pointer rounded-full px-4 text-sm font-medium text-[#ff7a7a] hover:bg-white/10">
              Delete
            </button>
          )}
          <button type="button" onClick={() => cal.setDialog(null)} className="ml-auto h-10 cursor-pointer rounded-full border border-white/15 px-5 text-sm font-medium text-white hover:bg-white/10">
            Cancel
          </button>
          <button type="submit" className="h-10 cursor-pointer rounded-full bg-[#fafafa] px-5 text-sm font-semibold text-black hover:bg-white">
            {editing ? "Save changes" : "Schedule"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------- Side panels ---------- */

const FILTERS: { id: string; label: string; icon?: PlatformId }[] = [
  { id: "all", label: "All Platforms" },
  { id: "youtube", label: "YouTube", icon: "youtube" },
  { id: "tiktok", label: "TikTok Feed", icon: "tiktok" },
  { id: "tiktokDraft", label: "TikTok Drafts", icon: "tiktok" },
  { id: "instagram", label: "Instagram", icon: "instagram" },
  { id: "facebook", label: "Facebook", icon: "facebook" },
  { id: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { id: "x", label: "X", icon: "x" },
];

function Filters({ cal, row }: { cal: Cal; row?: boolean }) {
  return (
    <ul className={`m-0 list-none p-0 ${row ? "flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : "flex flex-col gap-0.5"}`} aria-label="Filter by platform">
      {FILTERS.map((f) => (
        <li key={f.id} className="flex-none">
          <button type="button" aria-pressed={cal.filter === f.id} onClick={() => cal.setFilter(f.id)} className={`flex w-full cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-xs leading-4 transition-colors duration-150 ${cal.filter === f.id ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/[0.08]"} ${row ? "border border-white/10" : ""}`}>
            {f.icon ? (
              <PlatformIcon id={f.icon} size={16} />
            ) : (
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <rect x="2" y="2" width="5" height="5" rx="1" />
                <rect x="9" y="2" width="5" height="5" rx="1" />
                <rect x="2" y="9" width="5" height="5" rx="1" />
                <rect x="9" y="9" width="5" height="5" rx="1" />
              </svg>
            )}
            {f.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Detail({ cal, now }: { cal: Cal; now: Date }) {
  const p = cal.posts.find((x) => x.id === cal.selPost);
  if (!p)
    return (
      <div className="rounded-2xl border border-white/10 bg-[#141416] p-4 text-sm leading-5 text-white/55">
        Select a post on the calendar to see it here, or schedule a new one.
      </div>
    );
  const st = status(p, now);
  return (
    <div className="rounded-2xl border border-white/10 bg-[#141416] p-3 shadow-[0_20px_60px_rgb(0_0_0/0.55)]">
      <p className="m-0 mb-2 flex items-center gap-2 text-xs leading-4 font-semibold text-white">
        <PlatformIcon id={p.platforms[0]} size={16} />
        {st}
        <span className="font-normal text-white/50">
          {MON[parse(p.date).getMonth()]} {parse(p.date).getDate()}, {fmtTime(p.time)}
        </span>
        <span aria-hidden="true" className={`ml-auto size-2 rounded-full ${dot[st]}`} />
      </p>
      <div className="relative aspect-[9/12] overflow-hidden rounded-xl bg-black">
        <ClipVideo key={p.id + (p.localUrl ?? p.clip)} name={p.clip} srcUrl={p.localUrl ?? `/calendar/videos/${p.clip}.mp4`} posterUrl={p.localUrl ? "/calendar/posters/ap-talk.jpg" : `/calendar/posters/${p.clip}.jpg`} className="size-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <p className="absolute inset-x-3 bottom-3 m-0 line-clamp-2 text-center text-sm leading-tight font-black text-white uppercase [text-shadow:0_2px_8px_rgb(0_0_0/0.8)]">{p.text}</p>
      </div>
      <p className="m-0 mt-2 flex flex-wrap items-center gap-1.5 text-[11px] leading-4 text-white/55">
        {p.platforms.map((id) => (
          <span key={id} className="flex items-center gap-1 rounded-full bg-white/[0.07] py-0.5 pr-2 pl-1">
            <PlatformIcon id={id} size={14} />
            {platformName(id)}
          </span>
        ))}
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => cal.setDialog({ post: p, date: p.date })} className="h-9 flex-1 cursor-pointer rounded-full bg-[#fafafa] text-xs font-semibold text-black hover:bg-white">
          Edit
        </button>
        <button type="button" onClick={() => cal.remove(p.id)} className="h-9 flex-none cursor-pointer rounded-full border border-white/15 px-4 text-xs font-medium text-[#ff7a7a] hover:bg-white/10">
          Delete
        </button>
      </div>
    </div>
  );
}

/* ---------- Hero calendar ---------- */

function tz() {
  const o = -new Date().getTimezoneOffset();
  const h = Math.floor(Math.abs(o) / 60);
  const m = Math.abs(o) % 60;
  return `GMT${o < 0 ? "-" : "+"}${h}${m ? `:${pad(m)}` : ""}`;
}

function Shell() {
  const cal = useCalendar();
  const now = new Date();
  const y = cal.cursor.getFullYear();
  const m = cal.cursor.getMonth();
  const todayMonth = cal.today.getFullYear() === y && cal.today.getMonth() === m;
  const btn = "grid size-8 cursor-pointer place-items-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white/10 hover:text-white";
  const input = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!cal.toast) return;
    const t = window.setTimeout(() => cal.say(""), 2600);
    return () => window.clearTimeout(t);
  }, [cal]);
  return (
    <div ref={input} className="relative mx-auto w-full max-w-[1174px]">
      <div className="min-[1280px]:hidden">
        <Filters cal={cal} row />
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f] min-[1280px]:mt-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.07] px-3 py-2.5">
          <div className="flex flex-1 items-center justify-center gap-3 max-[640px]:order-3 max-[640px]:basis-full">
            <button type="button" className={btn} aria-label="Previous month" onClick={() => cal.setCursor(new Date(y, m - 1, 1))}>
              ‹
            </button>
            <h3 className="m-0 min-w-[130px] text-center text-xs leading-4 font-medium text-white" aria-live="polite">
              {MONTHS[m]} {y}
            </h3>
            <button type="button" className={btn} aria-label="Next month" onClick={() => cal.setCursor(new Date(y, m + 1, 1))}>
              ›
            </button>
          </div>
          <button type="button" disabled={todayMonth} onClick={() => { cal.setCursor(new Date(cal.today.getFullYear(), cal.today.getMonth(), 1)); cal.setSelDate(iso(cal.today)); }} className="h-8 cursor-pointer rounded-full border border-white/15 px-3 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:cursor-default disabled:opacity-40 max-[640px]:order-1">
            Today
          </button>
          <span className="hidden text-[11px] text-white/40 min-[480px]:inline max-[640px]:order-2">{tz()}</span>
          <button type="button" onClick={() => cal.setDialog({ date: cal.selDate })} className="h-8 cursor-pointer rounded-full bg-[#fafafa] px-4 text-xs font-semibold text-black transition-colors hover:bg-white max-[640px]:order-2 max-[640px]:ml-auto">
            + Schedule post
          </button>
        </div>
        <div className="overflow-x-auto [scrollbar-width:thin]">
          <div className="min-w-[760px]">
            <Grid cal={cal} now={now} />
          </div>
        </div>
      </div>
      <div className="hidden w-[250px] rounded-2xl border border-white/10 bg-[#141416]/95 p-2 shadow-[0_20px_60px_rgb(0_0_0/0.55)] backdrop-blur-md min-[1280px]:absolute min-[1280px]:top-[64px] min-[1280px]:-left-6 min-[1280px]:block">
        <Filters cal={cal} />
      </div>
      <div className="mt-4 min-[1280px]:absolute min-[1280px]:-right-6 min-[1280px]:bottom-[-96px] min-[1280px]:mt-0 min-[1280px]:w-[270px]">
        <Detail cal={cal} now={now} />
      </div>
      <p role="status" aria-live="polite" className="m-0 mt-3 min-h-[16px] text-center text-xs leading-4 text-white/55 min-[1280px]:pr-[300px]">
        {cal.toast || "Demo calendar: drag a post to another day, double click to edit. Nothing is posted anywhere."}
      </p>
      <PostDialog key={cal.dialog ? (cal.dialog.post?.id ?? `new-${cal.dialog.date}`) : "closed"} cal={cal} />
    </div>
  );
}

/** The reference's calendar application, made interactive: month navigation, today, platform filter, drag to move, add, edit, delete, upload. Rendered after mount, because sample posts are placed relative to today's date. */
export function HeroCalendar() {
  const mounted = useMounted();
  return mounted ? <Shell /> : <div aria-hidden="true" className="mx-auto h-[640px] w-full max-w-[1174px] rounded-2xl border border-white/10 bg-[#0d0d0f]" />;
}

/* ---------- Compact calendar for the "content calendar" block ---------- */

function CompactShell() {
  const cal = useCalendar();
  const now = new Date();
  const t = cal.today;
  /* Three weeks: the one before today's, today's and the next, as the reference's cropped view. */
  const from = new Date(t.getFullYear(), t.getMonth(), t.getDate() - t.getDay() - 7);
  const mid = iso(new Date(from.getFullYear(), from.getMonth(), from.getDate() + 7));
  const faded = (d: Date) => {
    const k = iso(d);
    return k < mid || k >= iso(new Date(from.getFullYear(), from.getMonth(), from.getDate() + 14));
  };
  useEffect(() => {
    if (!cal.toast) return;
    const id = window.setTimeout(() => cal.say(""), 2200);
    return () => window.clearTimeout(id);
  }, [cal]);
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2">
      <div className="overflow-x-auto rounded-xl border border-white/[0.07] bg-[#0d0d0f]/80 [scrollbar-width:thin]">
        <div className="min-w-[520px]">
          <Grid cal={cal} now={now} weeks={{ from, faded }} compact />
        </div>
      </div>
      <p role="status" aria-live="polite" className="m-0 text-center text-[11px] leading-4 text-white/45">
        {cal.toast || "Drag a post to another day, or hover it and press × to delete. Demo only."}
      </p>
    </div>
  );
}

export function CompactCalendar() {
  const mounted = useMounted();
  return mounted ? <CompactShell /> : null;
}
