"use client";

import { useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { Thumb } from "@/components/business/bizkit";
import { PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import { Note, useMounted } from "./kit";
import { CARD } from "./styles";

type Col = "draft" | "scheduled" | "published" | "failed";
type Item = { id: string; title: string; platform: PlatformId; img: string; col: Col; day: number };

const COLS: { id: Col; label: string; hint: string }[] = [
  { id: "draft", label: "Draft", hint: "Not scheduled" },
  { id: "scheduled", label: "Scheduled (Demo)", hint: "Waiting for its day" },
  { id: "published", label: "Published (Demo)", hint: "Simulated send done" },
  { id: "failed", label: "Failed (Demo)", hint: "Needs another try" },
];

const SEED: Item[] = [
  { id: "a", title: "The pivot nobody saw coming", platform: "tiktok", img: "podcast", col: "draft", day: 0 },
  { id: "b", title: "One rule for first drafts", platform: "youtube", img: "scene-speaker", col: "draft", day: 0 },
  { id: "c", title: "Three rules for first drafts", platform: "instagram", img: "scene-vlogger", col: "scheduled", day: 1 },
  { id: "d", title: "A lesson from a long interview", platform: "linkedin", img: "ed-interview", col: "scheduled", day: 3 },
  { id: "e", title: "Why most launches stall", platform: "facebook", img: "wall-webinar", col: "published", day: 0 },
  { id: "f", title: "What I wish I had known earlier", platform: "linkedin", img: "scene-presenter", col: "failed", day: 0 },
];

const NEXT: Record<Col, { to: Col; label: string }[]> = {
  draft: [{ to: "scheduled", label: "Schedule" }],
  scheduled: [{ to: "draft", label: "Back to draft" }],
  published: [],
  failed: [{ to: "scheduled", label: "Retry" }, { to: "draft", label: "Back to draft" }],
};

const dayLabel = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }); };

/** A status board for the same posts: move a post between Draft, Scheduled and Failed. Simulated, kept in this page only. */
export function StatusBoard() {
  const mounted = useMounted();
  const [items, setItems] = useState(SEED);
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState<PlatformId | "all">("all");
  const move = (it: Item, to: Col) => {
    const day = to === "scheduled" ? Math.max(1, it.day || 2) : it.day;
    setItems((l) => l.map((x) => (x.id === it.id ? { ...x, col: to, day } : x)));
    setMsg(`${it.title}: ${COLS.find((c) => c.id === to)!.label}`);
  };
  const plats = Array.from(new Set(SEED.map((s) => s.platform)));
  return (
    <Window title="Calendar / Board" tag={<Tag kind="mockup">Simulated statuses</Tag>}>
      <div className="p-4 md:p-6">
        <div role="group" aria-label="Filter by platform" className="mb-4 flex flex-wrap gap-2">
          {(["all", ...plats] as const).map((p) => <button key={p} type="button" aria-pressed={show === p} onClick={() => setShow(p)} className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[12.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${show === p ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{p !== "all" && <PlatformIcon id={p} className="size-3.5" />}{p === "all" ? "All platforms" : PLATFORMS[p].short}</button>)}
        </div>
        <div className="grid gap-3 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {COLS.map((c) => {
            const list = items.filter((x) => x.col === c.id && (show === "all" || x.platform === show));
            return (
              <section key={c.id} aria-label={c.label} className="flex min-h-[200px] flex-col rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
                <header className="mb-3 flex items-baseline justify-between gap-2 px-1"><h3 className="m-0 text-[13px] font-semibold">{c.label}</h3><span className="font-mono text-[11px] text-lp-muted">{list.length}</span></header>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {list.map((it) => (
                    <li key={it.id} className="hm-rise rounded-lg bg-lp-card p-2.5 ring-1 ring-lp-line" style={{ animationDuration: "0.35s" }}>
                      <div className="flex gap-2.5"><Thumb name={it.img} ratio="1 / 1" className="size-11 flex-none" /><div className="min-w-0"><p className="m-0 line-clamp-2 text-[12.5px] leading-snug font-medium">{it.title}</p><p className="m-0 mt-1 flex items-center gap-1.5 font-mono text-[10.5px] text-lp-muted"><PlatformIcon id={it.platform} className="size-3" />{c.id === "scheduled" && mounted ? dayLabel(it.day) : PLATFORMS[it.platform].short}</p></div></div>
                      {NEXT[c.id].length > 0 && <div className="mt-2.5 flex flex-wrap gap-1.5">{NEXT[c.id].map((n) => <button key={n.to + n.label} type="button" onClick={() => move(it, n.to)} className="h-8 cursor-pointer rounded-md px-2.5 text-[11.5px] text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">{n.label}</button>)}</div>}
                    </li>
                  ))}
                  {list.length === 0 && <li className="px-1 py-6 text-center text-[12px] text-lp-muted">{c.hint}</li>}
                </ul>
              </section>
            );
          })}
        </div>
        <p aria-live="polite" className="m-0 mt-4 min-h-5 font-mono text-[11.5px] text-lp-sky">{msg}</p>
        <Note className="mt-1">A concept board for the same statuses. Draft is shown here as an idea, and nothing is posted or kept after you leave.</Note>
      </div>
    </Window>
  );
}

/** Next posts as a list, each with a date field that moves it. Platform filter included. */
export function UpcomingList() {
  const mounted = useMounted();
  if (!mounted) return <div className={`${CARD} h-[300px]`} aria-hidden="true" />;
  return <UpcomingInner />;
}

const iso = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ROWS: { id: string; title: string; platform: PlatformId; img: string; time: string; off: number }[] = [
  { id: "u1", title: "The pivot nobody saw coming", platform: "tiktok", img: "podcast", time: "09:00", off: 1 },
  { id: "u2", title: "Why most launches stall", platform: "youtube", img: "scene-vlogger", time: "18:00", off: 1 },
  { id: "u3", title: "A lesson from a long interview", platform: "linkedin", img: "ed-interview", time: "12:30", off: 2 },
  { id: "u4", title: "Save this for Monday", platform: "instagram", img: "scene-speaker", time: "09:00", off: 3 },
  { id: "u5", title: "Worth two minutes of your day", platform: "facebook", img: "wall-webinar", time: "19:00", off: 3 },
];

function UpcomingInner() {
  const [rows, setRows] = useState(() => ROWS.map((r) => ({ ...r, date: iso(r.off) })));
  const sorted = [...rows].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const min = iso(0);
  return (
    <div className={`${CARD} divide-y divide-lp-line overflow-hidden`}>
      {sorted.map((r) => (
        <div key={r.id} className="grid items-center gap-3 p-4 min-[760px]:grid-cols-[1fr_auto] md:px-6">
          <div className="flex min-w-0 items-center gap-3.5"><Thumb name={r.img} ratio="1 / 1" className="size-12 flex-none" /><div className="min-w-0"><p className="m-0 truncate text-[14.5px] font-medium">{r.title}</p><p className="m-0 mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-lp-muted"><PlatformIcon id={r.platform} className="size-3" />{PLATFORMS[r.platform].name} / {r.time} / Scheduled (Demo)</p></div></div>
          <label className="flex items-center gap-2.5 text-[12.5px] text-lp-muted">Day<input type="date" min={min} value={r.date} onChange={(e) => e.target.value && setRows((l) => l.map((x) => (x.id === r.id ? { ...x, date: e.target.value } : x)))} aria-label={`Move ${r.title} to another day`} className="h-10 rounded-lg bg-lp-bg px-3 text-[13.5px] text-lp-ink outline-none ring-1 ring-lp-line [color-scheme:dark] focus:ring-2 focus:ring-lp-blue2" /></label>
        </div>
      ))}
    </div>
  );
}
