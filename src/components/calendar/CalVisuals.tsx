"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Block } from "@/components/ai-broll/BrollBlocks";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CompactCalendar, useMounted } from "./CalApp";
import { PLATFORMS, PlatformIcon, platformName, type PlatformId } from "./Platforms";

const cv = (n: string) => ({ name: n, srcUrl: `/calendar/videos/${n}.mp4`, posterUrl: `/calendar/posters/${n}.jpg` });
const card = "rounded-2xl border border-white/10 bg-[#141416] shadow-[0_20px_60px_rgb(0_0_0/0.55)]";
const field = "h-9 min-w-0 rounded-lg border border-white/10 bg-white/[0.05] px-3 text-xs text-white outline-none focus:border-white/40";

/* ---------- 1. Publish and schedule: platforms on a ring around a Schedule Post card ---------- */

const ALL = PLATFORMS.map((p) => p.id);

function PublishVisual() {
  const [sel, setSel] = useState<PlatformId[]>(ALL);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const id = useId();
  useEffect(() => {
    if (state === "busy") {
      const t = window.setTimeout(() => setState("done"), 1300);
      return () => window.clearTimeout(t);
    }
    if (state === "done") {
      const t = window.setTimeout(() => setState("idle"), 3200);
      return () => window.clearTimeout(t);
    }
  }, [state]);
  const toggle = (p: PlatformId) => {
    setState("idle");
    setSel((l) => (l.includes(p) ? (l.length > 1 ? l.filter((x) => x !== p) : l) : [...l, p]));
  };
  const value = sel.length === ALL.length ? "all" : sel.length === 1 ? sel[0] : "custom";
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2">
        <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-dashed border-white/15" />
        {PLATFORMS.map((p, i) => {
          const a = ((i / PLATFORMS.length) * 360 - 130) * (Math.PI / 180);
          const on = sel.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              aria-label={`${p.name}${on ? ", selected" : ""}`}
              onClick={() => toggle(p.id)}
              style={{ left: `${50 + 44 * Math.cos(a)}%`, top: `${50 + 44 * Math.sin(a)}%`, animationDelay: `${-i * 0.7}s` }}
              className={`animate-ca-float absolute grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#1d1d20] shadow-lg transition-[box-shadow,opacity,transform] duration-200 hover:scale-110 motion-reduce:animate-none ${on ? "ring-2 ring-white/70" : "opacity-50 ring-1 ring-white/10"}`}
            >
              <PlatformIcon id={p.id} size={26} />
            </button>
          );
        })}
        <div className={`${card} absolute top-1/2 left-1/2 w-[min(54%,290px)] -translate-x-1/2 -translate-y-1/2 p-3`}>
          <p className="m-0 mb-2 text-[11px] leading-4 text-white/60">Schedule Post</p>
          <label htmlFor={id} className="sr-only">
            Platforms
          </label>
          <select
            id={id}
            value={value}
            onChange={(e) => {
              setState("idle");
              setSel(e.target.value === "all" ? ALL : e.target.value === "custom" ? sel : [e.target.value as PlatformId]);
            }}
            className={`${field} mb-2 w-full cursor-pointer [&>option]:text-black`}
          >
            <option value="all">All Platforms</option>
            {value === "custom" && <option value="custom">{sel.length} platforms</option>}
            {PLATFORMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-lg bg-black">
            <ClipVideo {...cv("ap-talk")} className="size-full" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute inset-x-2 bottom-3 m-0 text-center text-[clamp(13px,2.4vw,19px)] leading-tight font-black text-white uppercase [text-shadow:0_2px_6px_rgb(0_0_0/0.85)]">
              Your <span className="text-[#ffe14a]">own</span> video
            </p>
          </div>
          <button
            type="button"
            disabled={state === "busy"}
            onClick={() => setState("busy")}
            className="mt-2 h-9 w-full cursor-pointer rounded-lg bg-[#fafafa] text-xs font-semibold text-black transition-[background-color,opacity] hover:bg-white disabled:cursor-wait disabled:opacity-70"
          >
            {state === "busy" ? "Scheduling…" : state === "done" ? `Scheduled to ${sel.length} (demo)` : "Schedule"}
          </button>
          <p className="m-0 mt-1.5 text-center text-[10px] leading-3 text-white/35" role="status">
            {state === "done" ? sel.map(platformName).join(", ") : "Demo: nothing is published."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. AI writes captions and hashtags ---------- */

type Variant = { title: string; body: string; tags: string[] };
const VIDEO_VARIANTS: Variant[] = [
  { title: "Why this mic changed my podcast", body: "Discover how a simple mic swap made every episode sound studio-grade. We break down the setup, the settings and the one mistake most new podcasters make, so you can decide if it is worth the upgrade for your own show.", tags: ["#Podcasting", "#CreatorTips", "#AudioGear", "#ContentCreation", "#HomeStudio"] },
  { title: "Plan a month of posts in 10 minutes", body: "A calm, step by step walk through planning, captioning and scheduling a whole month of short videos in one sitting. No spreadsheets, no app hopping, just a calendar you can drag around.", tags: ["#ContentPlanning", "#SocialMedia", "#Productivity", "#ShortFormVideo"] },
  { title: "Three captions habits that keep viewers", body: "Captions are the first thing people read before they hear a word. Here are three habits that keep viewers watching to the end, from line length to the one word worth highlighting.", tags: ["#Captions", "#VideoEditing", "#Storytelling", "#WatchTime", "#Reels"] },
];
const SHORTS_VARIANTS: Variant[] = [
  { title: "This mic swap, in 30 seconds", body: "One tiny change, a huge difference in sound.", tags: ["#Shorts", "#Podcast", "#MicCheck"] },
  { title: "A month of posts, 10 minutes", body: "Plan it, caption it, schedule it. Done.", tags: ["#Shorts", "#Planning", "#Creator"] },
  { title: "Captions that keep people watching", body: "Highlight one word per line. That is the trick.", tags: ["#Shorts", "#Captions", "#Tips"] },
];

function AiVisual() {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<"Video" | "Shorts">("Video");
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState(VIDEO_VARIANTS[0].title);
  const [body, setBody] = useState(VIDEO_VARIANTS[0].body);
  const [tags, setTags] = useState(VIDEO_VARIANTS[0].tags);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [vis, setVis] = useState("Public");
  const [sched, setSched] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  const apply = (t: "Video" | "Shorts", n: number) => {
    const v = (t === "Video" ? VIDEO_VARIANTS : SHORTS_VARIANTS)[n % 3];
    setTitle(v.title);
    setBody(v.body);
    setTags(v.tags);
    setEditing(false);
  };
  const generate = () => {
    if (busy) return;
    setBusy(true);
    setSched(false);
    timer.current = window.setTimeout(() => {
      const n = i + 1;
      setI(n);
      apply(tab, n);
      setBusy(false);
    }, reduced ? 200 : 1300);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${body}\n\n${tags.join(" ")}`);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied(""), 1800);
  };
  const tabBtn = (t: "Video" | "Shorts") => (
    <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => { setTab(t); apply(t, i); }} className={`h-7 cursor-pointer rounded-md px-3 text-xs font-medium transition-colors ${tab === t ? "bg-white/15 text-white" : "text-white/45 hover:text-white"}`}>
      {t}
    </button>
  );
  return (
    <div className="absolute inset-0 flex items-center">
      <div className={`${card} w-full p-3.5 min-[420px]:p-4`}>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
          <div className="relative size-9 flex-none">
            <span className="block size-9 overflow-hidden rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element -- plain file in /public */}
              <img src="/calendar/posters/studio-vlog.jpg" alt="" className="size-full object-cover" />
            </span>
            <span className="absolute -right-1 -bottom-1 rounded-full bg-[#141416] p-px">
              <PlatformIcon id="youtube" size={14} />
            </span>
          </div>
          <div role="tablist" aria-label="Post type" className="flex gap-1 rounded-lg bg-white/[0.06] p-0.5">
            {(["Video", "Shorts"] as const).map(tabBtn)}
          </div>
          <button type="button" onClick={generate} disabled={busy} className="ml-auto flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:cursor-wait disabled:opacity-70">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true" className={busy ? "animate-pulse" : ""}>
              <path d="M8 1l1.600 4.400L14 7l-4.400 1.600L8 13 6.400 8.600 2 7l4.400-1.600Z" />
            </svg>
            {busy ? "Writing…" : "Generate"}
          </button>
        </div>
        <label className="sr-only" htmlFor="ai-title">
          Title
        </label>
        <input id="ai-title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-3 w-full bg-transparent text-sm leading-5 font-semibold text-white outline-none" />
        <div className="mt-2 min-h-[132px] rounded-xl bg-white/[0.05] p-3">
          {busy ? (
            <div aria-label="Generating" className="flex flex-col gap-2 pt-1">
              {[100, 94, 86, 60].map((w) => (
                <span key={w} className="animate-shimmer block h-3 rounded bg-[linear-gradient(90deg,rgb(255_255_255/0.06),rgb(255_255_255/0.2),rgb(255_255_255/0.06))] bg-[length:200%_100%]" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : editing ? (
            <textarea autoFocus value={body} onChange={(e) => setBody(e.target.value)} onBlur={() => setEditing(false)} rows={5} aria-label="Description" className="w-full resize-none bg-transparent text-xs leading-[1.6] text-white/90 outline-none" />
          ) : (
            <button type="button" onClick={() => setEditing(true)} aria-label="Edit description" className="block w-full cursor-text text-left text-xs leading-[1.6] text-white/85">
              {body}{" "}
              {tags.map((t) => (
                <span key={t} className="text-[#a6e22e]">
                  {t}{" "}
                </span>
              ))}
            </button>
          )}
        </div>
        <div className="mt-2.5 flex items-center gap-2 text-white/50">
          <button type="button" onClick={copy} disabled={busy} aria-label="Copy title, description and hashtags" className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[11px] hover:bg-white/10 hover:text-white disabled:opacity-50">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <rect x="5" y="5" width="8" height="8" rx="1.500" />
              <path d="M3 10.500V4a1 1 0 0 1 1-1h6.500" />
            </svg>
            {copied === "ok" ? "Copied" : copied === "fail" ? "Copy failed" : "Copy"}
          </button>
          <button type="button" onClick={() => setEditing((v) => !v)} className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[11px] hover:bg-white/10 hover:text-white">
            {editing ? "Done" : "Edit"}
          </button>
          <label className="sr-only" htmlFor="ai-vis">
            Visibility
          </label>
          <select id="ai-vis" value={vis} onChange={(e) => setVis(e.target.value)} className="ml-auto h-7 cursor-pointer rounded-md bg-transparent px-1 text-[11px] text-white/70 outline-none [&>option]:text-black">
            {["Public", "Unlisted", "Private"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 px-2.5 text-[11px] whitespace-nowrap text-white/75">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className="flex-none">
              <rect x="2" y="3" width="12" height="11" rx="2" />
              <path d="M2 6.500h12M5.500 1.500v3M10.500 1.500v3" />
            </svg>
            <span className="truncate">Next Friday, 12:00 AM</span>
          </span>
          <button type="button" onClick={() => setSched(true)} className="h-9 flex-none cursor-pointer rounded-lg bg-[#fafafa] px-3 min-[420px]:px-5 text-xs font-semibold text-black hover:bg-white">
            {sched ? "Scheduled (demo)" : "Schedule"}
          </button>
        </div>
        <p className="m-0 mt-2 text-[10px] leading-3 text-white/35">Demo: the text comes from three sample drafts, not an AI model. Nothing is posted.</p>
      </div>
    </div>
  );
}

/* ---------- 4. Analytics ---------- */

type Metric = "views" | "likes" | "shares";
const METRICS: { id: Metric; label: string; base: number }[] = [
  { id: "views", label: "Account views", base: 17000 },
  { id: "likes", label: "Account likes", base: 360 },
  { id: "shares", label: "Account shares", base: 90 },
];
const RANGES = [7, 30, 90] as const;
const SOURCES = [
  { id: "all", label: "All platforms", k: 1 },
  { id: "youtube", label: "YouTube", k: 0.46 },
  { id: "tiktok", label: "TikTok", k: 0.33 },
  { id: "instagram", label: "Instagram", k: 0.21 },
];

function series(metric: Metric, days: number, k: number) {
  const base = METRICS.find((m) => m.id === metric)!.base * k;
  const salt = metric === "views" ? 1.3 : metric === "likes" ? 2.1 : 3.7;
  return Array.from({ length: days }, (_, i) => Math.round(base * (1 + 0.45 * Math.sin(i / (days / 7) + salt) + 0.25 * Math.sin(i * 1.7 + salt * 2) + (i / days) * 0.3)));
}
const fmt = (n: number) => n.toLocaleString("en-US");
const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Chart({ data, label }: { data: number[]; label: (i: number) => string }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [hover, setHover] = useState<number | null>(null);
  const W = 520;
  const H = 210;
  const L = 38;
  const B = 22;
  const max = Math.max(...data);
  const top = Math.ceil(max / 100) * 100 || 100;
  const x = (i: number) => L + (i / (data.length - 1)) * (W - L - 8);
  const y = (v: number) => 8 + (1 - v / top) * (H - B - 8);
  const d = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round((top * f) / 10) * 10);
  const key = data.join(",");
  return (
    <div ref={ref} className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Line chart of the selected metric over time"
        className="block w-full touch-none"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          setHover(Math.max(0, Math.min(data.length - 1, Math.round(((px - L) / (W - L - 8)) * (data.length - 1)))));
        }}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - 8} y1={y(t)} y2={y(t)} stroke="rgb(255 255 255 / 0.07)" />
            <text x={L - 6} y={y(t) + 3} textAnchor="end" fontSize="10" fill="rgb(255 255 255 / 0.45)">
              {fmt(t)}
            </text>
          </g>
        ))}
        <path key={key} d={d} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: reduced || inView ? 0 : 1, transition: reduced ? "none" : "stroke-dashoffset 1.4s ease-out" }} />
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={8} y2={H - B} stroke="rgb(255 255 255 / 0.25)" />
            <circle cx={x(hover)} cy={y(data[hover])} r="4" fill="#fff" />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute top-1 rounded-lg border border-white/15 bg-[#0d0d0f]/95 px-2.5 py-1.5 text-[11px] leading-4 text-white shadow-lg" style={{ left: `${Math.min(70, Math.max(0, (x(hover) / W) * 100 - 10))}%` }}>
          <span className="block text-white/50">{label(hover)}</span>
          {fmt(data[hover])}
        </div>
      )}
    </div>
  );
}

function AnalyticsVisual() {
  const mounted = useMounted();
  const [metric, setMetric] = useState<Metric>("views");
  const [range, setRange] = useState<(typeof RANGES)[number]>(30);
  const [src, setSrc] = useState("all");
  const k = SOURCES.find((s) => s.id === src)!.k;
  const all = (m: Metric) => series(m, range, k);
  const end = new Date();
  const dayAt = (i: number) => new Date(end.getFullYear(), end.getMonth(), end.getDate() - (range - 1 - i));
  return (
    <div className="absolute inset-0 flex items-center">
      <div className={`${card} w-full p-3.5 min-[420px]:p-4`}>
        <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Metric">
          {METRICS.map((m) => {
            const data = all(m.id);
            const total = data.reduce((a, b) => a + b, 0);
            const h = Math.floor(data.length / 2);
            const delta = Math.round(((data.slice(h).reduce((a, b) => a + b, 0) / Math.max(1, data.slice(0, h).reduce((a, b) => a + b, 0))) - 1) * 100);
            return (
              <button key={m.id} type="button" role="tab" aria-selected={metric === m.id} onClick={() => setMetric(m.id)} className={`flex min-w-0 cursor-pointer flex-col gap-0.5 rounded-xl border p-2.5 text-left transition-colors duration-200 ${metric === m.id ? "border-white/30 bg-white/[0.08]" : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"}`}>
                <span className="truncate text-[10px] leading-3 text-white/55 min-[420px]:text-[11px]">{m.label}</span>
                <span className="text-base leading-6 font-semibold text-white min-[420px]:text-lg">{fmt(total)}</span>
                <span className={`text-[10px] leading-3 ${delta >= 0 ? "text-[#3dd68c]" : "text-[#ff7a7a]"}`}>
                  {delta >= 0 ? "+" : ""}
                  {delta}% vs first half
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-[11px] text-white/45">{mounted ? `${fmtDate(dayAt(0))} - ${fmtDate(dayAt(range - 1))}` : " "}</span>
          <div role="group" aria-label="Time range" className="flex gap-1 rounded-lg bg-white/[0.06] p-0.5">
            {RANGES.map((r) => (
              <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={`h-7 cursor-pointer rounded-md px-2.5 text-[11px] font-medium transition-colors ${range === r ? "bg-white/15 text-white" : "text-white/45 hover:text-white"}`}>
                {r}d
              </button>
            ))}
          </div>
          <label className="sr-only" htmlFor="an-src">
            Platform
          </label>
          <select id="an-src" value={src} onChange={(e) => setSrc(e.target.value)} className="h-8 cursor-pointer rounded-lg border border-white/10 bg-white/[0.05] px-2 text-[11px] text-white outline-none [&>option]:text-black">
            {SOURCES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-2">
          <Chart data={all(metric)} label={(i) => (mounted ? fmtDate(dayAt(i)) : "")} />
        </div>
        <p className="m-0 mt-1 text-[10px] leading-3 text-white/35">Sample data generated on this page. These are not real analytics.</p>
      </div>
    </div>
  );
}

/* ---------- Blocks ---------- */

export function PublishBlock() {
  return (
    <Block tall title="Publish and schedule to all social media platforms" text="Publish to YouTube, Instagram, Facebook, X, TikTok, and LinkedIn in a few clicks. Tap a platform on the ring, or pick one in the card.">
      <PublishVisual />
    </Block>
  );
}
export function CalendarBlock() {
  return (
    <Block title="Content calendar to keep all your social posts organized" text="Easily view past posts and scheduled content with our social media post scheduler, and move or delete posts in one click.">
      <CompactCalendar />
    </Block>
  );
}
export function AiBlock() {
  return (
    <Block title="AI writes captions & adds trendy hashtags" text="Automatically generate engaging titles, descriptions, and add hashtags in seconds.">
      <AiVisual />
    </Block>
  );
}
export function AnalyticsBlock() {
  return (
    <Block title="Easily track posts impact with analytics" text="Analyze social media posts viewership, engagement, and more in one place.">
      <AnalyticsVisual />
    </Block>
  );
}
