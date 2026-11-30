"use client";

import { useMemo, useState } from "react";
import { Tag, Thumb, Window } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { Note, Reveal } from "@/components/products/kit";
import { CARD } from "@/components/products/styles";
import { Icon } from "@/components/studio/ui";

type Client = { id: string; name: string; kind: string; src: { img: string; pos: string; meta: string }; clips: { img: string; pos: string; title: string; plat: string }[] };

const CLIENTS: Client[] = [
  { id: "a", name: "Sample client A", kind: "Podcast", src: { img: "ed-interview", pos: "40%", meta: "Episode 12 / 58:10" }, clips: [
    { img: "podcast", pos: "30%", title: "The advice behind the show", plat: "instagram" }, { img: "ed-interview", pos: "40%", title: "Why the first guest said yes", plat: "tiktok" }, { img: "scene-sofa-trio", pos: "50%", title: "The disagreement", plat: "youtube" },
    { img: "scene-speaker", pos: "50%", title: "One tip for new hosts", plat: "linkedin" }, { img: "scene-vlogger", pos: "50%", title: "A funny first take", plat: "facebook" }, { img: "wall-teacher", pos: "45%", title: "What we would redo", plat: "instagram" } ] },
  { id: "b", name: "Sample client B", kind: "Webinar", src: { img: "wall-webinar", pos: "30%", meta: "Launch webinar / 47:30" }, clips: [
    { img: "scene-presenter", pos: "50%", title: "The announcement in 40 seconds", plat: "linkedin" }, { img: "wall-webinar", pos: "30%", title: "Three audience questions", plat: "youtube" }, { img: "scene-speaker", pos: "50%", title: "What changes next quarter", plat: "linkedin" },
    { img: "wall-teacher", pos: "45%", title: "A slide worth sharing", plat: "facebook" }, { img: "scene-presenter", pos: "30%", title: "The demo moment", plat: "instagram" }, { img: "podcast", pos: "70%", title: "Closing takeaway", plat: "tiktok" } ] },
  { id: "c", name: "Sample client C", kind: "Product videos", src: { img: "scene-lifestyle", pos: "50%", meta: "Product film / 12:40" }, clips: [
    { img: "scene-lifestyle", pos: "50%", title: "The product in use", plat: "instagram" }, { img: "scene-dunes", pos: "50%", title: "A cut for the feed", plat: "facebook" }, { img: "scene-island", pos: "50%", title: "The headline moment", plat: "tiktok" },
    { img: "scene-presenter", pos: "50%", title: "Set up in a minute", plat: "youtube" }, { img: "auto-edit", pos: "50%", title: "Behind the scenes", plat: "instagram" }, { img: "scene-vlogger", pos: "50%", title: "Customer-style reaction", plat: "tiktok" } ] },
];

function Lane({ c, rev, dur }: { c: Client; rev?: boolean; dur: string }) {
  const loop = [...c.clips, ...c.clips];
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-lp-bg p-2.5 ring-1 ring-lp-line md:gap-5 md:p-3.5">
      <div className="w-[118px] flex-none min-[640px]:w-[190px]">
        <Thumb name={c.src.img} pos={c.src.pos} ratio="16 / 9" className="w-full" />
        <p className="m-0 mt-2 truncate text-[12px] font-medium">{c.name}</p>
        <p className="m-0 truncate font-mono text-[10px] text-lp-muted">{c.kind} / {c.src.meta.split(" / ")[1]}</p>
      </div>
      <span aria-hidden="true" className="flex-none text-lp-muted"><Icon name="chevR" className="size-5" /></span>
      <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div aria-hidden="true" className="lp-marquee flex w-max gap-2.5" style={{ animationDuration: dur, animationDirection: rev ? "reverse" : "normal" }}>
          {loop.map((x, i) => <div key={i} className="relative w-[64px] flex-none min-[640px]:w-[84px]"><Thumb name={x.img} pos={x.pos} className="w-full" /><span className="absolute right-1 bottom-1 grid size-5 place-items-center rounded-full bg-black/70 text-white"><PlatformIcon id={x.plat} className="size-2.5" /></span></div>)}
        </div>
      </div>
    </div>
  );
}

/** Hero visual: three client videos, each with a lane of clips flowing out of it. Sample footage. */
export function ClientLanes() {
  return (
    <div className={`${CARD} p-3 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.95)] md:p-5`}>
      <div className="mb-3 flex items-center justify-between gap-3 px-1"><p className="m-0 font-mono text-[11px] text-lp-muted">3 client videos in, 18 clips out</p><Tag kind="mockup">Sample clients</Tag></div>
      <div className="flex flex-col gap-2.5 md:gap-3">
        <Lane c={CLIENTS[0]} dur="46s" />
        <Lane c={CLIENTS[1]} dur="58s" rev />
        <Lane c={CLIENTS[2]} dur="50s" />
      </div>
    </div>
  );
}

/** Pick a client and see the clips their video becomes. Totals are summed from the sample data. */
export function ClientSwitcher() {
  const [id, setId] = useState("a");
  const c = CLIENTS.find((x) => x.id === id)!;
  const total = CLIENTS.reduce((n, x) => n + x.clips.length, 0);
  return (
    <div>
      <div role="tablist" aria-label="Clients" className="mb-5 flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
        {CLIENTS.map((x) => <button key={x.id} role="tab" aria-selected={id === x.id} type="button" onClick={() => setId(x.id)} className={`h-12 flex-none cursor-pointer rounded-full px-5 text-[14.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{x.name} <span className={id === x.id ? "text-lp-bg/70" : "text-lp-muted"}>/ {x.kind}</span></button>)}
      </div>
      <div key={id} role="tabpanel" className={`${CARD} hm-rise grid gap-6 p-4 min-[1000px]:grid-cols-[minmax(0,320px)_1fr] md:p-7`} style={{ animationDuration: "0.45s" }}>
        <div>
          <Thumb name={c.src.img} pos={c.src.pos} ratio="16 / 9" className="w-full" />
          <p className="m-0 mt-3 text-[15px] font-medium">{c.src.meta.split(" / ")[0]}</p>
          <p className="m-0 font-mono text-[11.5px] text-lp-muted">{c.src.meta.split(" / ")[1]} long / {c.clips.length} clips</p>
          <div className="mt-5 rounded-xl bg-lp-bg p-4 ring-1 ring-lp-line"><p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Across all three clients</p><p className="m-0 mt-2 font-lp text-[40px] leading-none font-semibold tracking-[-0.04em]">{total}<span className="ml-2 text-[14px] font-medium tracking-normal text-lp-muted">sample clips</span></p></div>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[640px]:grid-cols-3">
          {c.clips.map((x, k) => (
            <li key={x.title} className="hm-rise" style={{ animationDuration: "0.4s", animationDelay: `${k * 60}ms` }}>
              <div className="relative"><Thumb name={x.img} pos={x.pos} ratio="3 / 4" className="w-full" /><span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-black/70 text-white"><PlatformIcon id={x.plat} className="size-3" /></span></div>
              <p className="m-0 mt-2 line-clamp-2 text-[12.5px] leading-snug font-medium">{x.title}</p>
            </li>
          ))}
        </ul>
      </div>
      <Note className="mt-3">Sample footage and invented clients. In the demo, finding the clips is simulated.</Note>
    </div>
  );
}

const CASES = [
  { t: "Client podcasts", img: "podcast", pos: "30%", d: "Pull the quotable minute out of every episode and keep the show visible between releases.", clips: ["A guest quote", "A strong opinion", "A story"] },
  { t: "Webinar recordings", img: "wall-webinar", pos: "30%", d: "Turn a long session into short answers and key points that point back to the full recording.", clips: ["The announcement", "An audience question", "The takeaway"] },
  { t: "Product videos", img: "scene-presenter", pos: "50%", d: "Cut a long walkthrough into one clip per feature, in shapes each channel prefers.", clips: ["One feature", "Set up in a minute", "A common question"] },
  { t: "Interviews", img: "ed-interview", pos: "40%", d: "Find the answer that holds up on its own, with the question that set it up.", clips: ["Why they started", "The hard decision", "Advice"] },
  { t: "Brand campaigns", img: "scene-lifestyle", pos: "50%", d: "Make cutdowns and teasers from the long version without going back to the edit.", clips: ["A teaser", "The headline moment", "A cut for the feed"] },
  { t: "Customer testimonials", img: "wall-teacher", pos: "45%", d: "Keep the sentence that says it best and let the rest stay in the full story.", clips: ["Before and after", "What changed", "The recommendation"] },
  { t: "Educational videos", img: "scene-speaker", pos: "50%", d: "One idea, explained cleanly, as a clip people finish.", clips: ["The core idea", "A worked example", "A quick recap"] },
];

/** An editorial index: a numbered list on one side, the selected use case on the other. */
export function UseCaseIndex() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  return (
    <div className="grid gap-6 min-[960px]:grid-cols-[1fr_1fr] min-[960px]:gap-12">
      <ol className="m-0 list-none divide-y divide-lp-line border-y border-lp-line p-0">
        {CASES.map((x, k) => (
          <li key={x.t}>
            <button type="button" aria-current={i === k ? "true" : undefined} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className="group flex w-full cursor-pointer items-center gap-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 md:py-5">
              <span className={`w-8 flex-none font-mono text-[12px] transition-colors ${i === k ? "text-lp-sky" : "text-lp-muted"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className={`flex-1 text-[clamp(1.2rem,2.4vw,1.7rem)] font-semibold tracking-tight transition-[color,transform] duration-300 ${i === k ? "translate-x-1 text-lp-ink" : "text-lp-muted group-hover:text-lp-text2"}`}>{x.t}</span>
              <Icon name="chevR" className={`size-5 flex-none transition-[opacity,transform] duration-300 ${i === k ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
            </button>
          </li>
        ))}
      </ol>
      <div key={i} className={`${CARD} hm-rise self-start overflow-hidden min-[960px]:sticky min-[960px]:top-24`} style={{ animationDuration: "0.45s" }}>
        <Thumb name={c.img} pos={c.pos} ratio="16 / 9" className="w-full !rounded-none !ring-0" />
        <div className="p-6 md:p-7">
          <h3 className="m-0 text-[22px] font-semibold tracking-tight">{c.t}</h3>
          <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{c.d}</p>
          <div className="mt-4 flex flex-wrap gap-2">{c.clips.map((x) => <span key={x} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-lp-ink/10 px-3 text-[12.5px] text-lp-text2"><Icon name="play" className="size-3" />{x}</span>)}</div>
          <Note className="mt-5">Sample footage and sample clip ideas.</Note>
        </div>
      </div>
    </div>
  );
}

const STAGES = ["Source uploaded", "Clips generated", "Edited", "Scheduled (Demo)", "Published (Demo)"];
const START: Record<string, number[]> = { a: [1, 2, 2, 1, 0], b: [0, 3, 1, 1, 1], c: [2, 2, 1, 0, 1] };

/** One row per client, one column per stage. Move a client's clips along the row. A concept, held in this page only. */
export function ClientBoard() {
  const [rows, setRows] = useState(START);
  const [msg, setMsg] = useState("");
  const nameOf = (id: string) => CLIENTS.find((c) => c.id === id)!.name;
  const step = (id: string, from: number) => {
    const cur = rows[id];
    if (cur[from] <= 0 || from >= cur.length - 1) return;
    const next = [...cur]; next[from] -= 1; next[from + 1] += 1;
    setRows({ ...rows, [id]: next });
    setMsg(`${nameOf(id)}: one clip moved to ${STAGES[from + 1]}`);
  };
  const all = (id: string) => {
    const next = [0, 0, 0, 0, 0];
    rows[id].forEach((n, i) => { next[Math.min(i + 1, 4)] += n; });
    setRows({ ...rows, [id]: next });
    setMsg(`${nameOf(id)}: every clip moved one stage on`);
  };
  return (
    <Window title="Clients / Content workflow" tag={<Tag kind="mockup">Concept mockup</Tag>}>
      <div className="overflow-x-auto p-4 md:p-6">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-[170px_repeat(5,1fr)] gap-2 px-1 pb-3 font-mono text-[10.5px] text-lp-muted">{["Client", ...STAGES].map((s) => <span key={s}>{s}</span>)}</div>
          <div className="flex flex-col gap-2">
            {CLIENTS.map((c) => (
              <div key={c.id} className="grid grid-cols-[170px_repeat(5,1fr)] items-stretch gap-2">
                <div className="flex items-center gap-3 rounded-xl bg-lp-bg p-2.5 ring-1 ring-lp-line"><Thumb name={c.src.img} pos={c.src.pos} ratio="1 / 1" className="size-11 flex-none" /><span className="min-w-0"><span className="block truncate text-[12.5px] font-medium">{c.name}</span><button type="button" onClick={() => all(c.id)} className="cursor-pointer font-mono text-[10.5px] text-lp-sky outline-none hover:underline focus-visible:ring-2 focus-visible:ring-lp-blue2">Move all on</button></span></div>
                {rows[c.id].map((n, s) => (
                  <div key={s} className={`flex flex-col items-center justify-between gap-2 rounded-xl p-2.5 ring-1 transition-[background-color,box-shadow] duration-500 ${n ? "bg-lp-card2 ring-lp-ink/20" : "bg-lp-bg ring-lp-line"}`}>
                    <span className="flex gap-1">{Array.from({ length: n }, (_, k) => <span key={k} className="size-3 rounded-sm bg-lp-blue2" />)}{n === 0 && <span className="size-3 rounded-sm border border-dashed border-lp-muted" />}</span>
                    <button type="button" disabled={n === 0 || s === 4} onClick={() => step(c.id, s)} aria-label={`Move a ${c.name} clip on from ${STAGES[s]}`} className="h-8 w-full cursor-pointer rounded-lg text-[11px] text-lp-text2 ring-1 ring-lp-line outline-none transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2 disabled:cursor-default disabled:opacity-30">{s === 4 ? "Done" : "Move on"}</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-lp-line px-4 py-3 md:px-6"><p aria-live="polite" className="m-0 min-h-5 font-mono text-[11.5px] text-lp-sky">{msg}</p><Note className="mt-1">Each square is a clip. Organizing a whole roster by client is a planned idea. Today, ClipForge organizes your own projects, and the Studio keeps each project&apos;s clips together.</Note></div>
    </Window>
  );
}

const PICS = ["podcast", "ed-interview", "scene-sofa-trio", "scene-speaker", "scene-vlogger", "wall-teacher", "wall-webinar", "scene-presenter", "scene-lifestyle", "scene-dunes", "scene-island", "auto-edit"];

function Slider({ id, label, v, set, min, max }: { id: string; label: string; v: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div><label htmlFor={id} className="flex items-baseline justify-between text-[14px] text-lp-text2">{label}<span className="font-mono text-[18px] font-semibold text-lp-ink">{v}</span></label><input id={id} type="range" min={min} max={max} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 h-2 w-full cursor-pointer accent-[#D6C3A0]" /></div>
  );
}

/** Clients, videos and clips multiplied together. Illustrative arithmetic. */
export function OutputMultiplier() {
  const [clients, setClients] = useState(3);
  const [videos, setVideos] = useState(2);
  const [per, setPer] = useState(6);
  const total = clients * videos * per;
  const shown = Math.min(total, 60);
  const tiles = useMemo(() => Array.from({ length: shown }, (_, i) => PICS[(i * 5) % PICS.length]), [shown]);
  return (
    <Reveal>
      <div className={`${CARD} p-5 md:p-10`}>
        <div className="grid gap-8 min-[900px]:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <Slider id="om-c" label="Clients" v={clients} set={setClients} min={1} max={10} />
            <Slider id="om-v" label="Long videos per client, per month" v={videos} set={setVideos} min={1} max={8} />
            <Slider id="om-k" label="Clips from each video" v={per} set={setPer} min={3} max={12} />
            <div className="rounded-2xl bg-lp-bg p-5 ring-1 ring-lp-line"><p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Clips per month</p><p className="m-0 mt-2 font-lp text-[clamp(3rem,7vw,4.5rem)] leading-none font-semibold tracking-[-0.05em]">{total}</p><p className="m-0 mt-2 text-[13.5px] leading-snug text-lp-muted">{clients} clients x {videos} videos x {per} clips.</p></div>
          </div>
          <div>
            <ul aria-label={`${total} clips`} className="m-0 grid list-none grid-cols-6 gap-1.5 p-0 min-[560px]:grid-cols-8 md:gap-2 min-[900px]:grid-cols-6 min-[1100px]:grid-cols-10">
              {tiles.map((n, i) => <li key={i} className="hm-rise" style={{ animationDuration: "0.35s", animationDelay: `${Math.min(i, 24) * 14}ms` }}><Thumb name={n} ratio="3 / 4" className="w-full" /></li>)}
            </ul>
            {total > 60 && <p className="m-0 mt-3 font-mono text-[11.5px] text-lp-sky">+{total - 60} more</p>}
          </div>
        </div>
        <Note className="mt-6">An illustration of the arithmetic, not a forecast or a promise of results.</Note>
      </div>
    </Reveal>
  );
}

type Post = { c: string; d: number; time: string; k: number };
const WEEK_POSTS: Post[] = [
  { c: "a", d: 0, time: "09:00", k: 0 }, { c: "a", d: 2, time: "12:30", k: 1 }, { c: "a", d: 4, time: "18:00", k: 2 }, { c: "a", d: 6, time: "10:00", k: 3 },
  { c: "b", d: 1, time: "12:00", k: 0 }, { c: "b", d: 2, time: "17:00", k: 1 }, { c: "b", d: 3, time: "09:30", k: 2 }, { c: "b", d: 5, time: "11:00", k: 3 },
  { c: "c", d: 0, time: "18:30", k: 0 }, { c: "c", d: 3, time: "19:00", k: 1 }, { c: "c", d: 4, time: "12:00", k: 2 }, { c: "c", d: 6, time: "16:00", k: 3 },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A week with a row per client. Filter by client and pick a post. Sample posts, scheduled in the demo only. */
export function ClientWeek() {
  const [show, setShow] = useState<string>("all");
  const [sel, setSel] = useState<Post>(WEEK_POSTS[1]);
  const rows = CLIENTS.filter((c) => show === "all" || c.id === show);
  const cur = CLIENTS.find((c) => c.id === sel.c)!;
  const clip = cur.clips[sel.k];
  const count = WEEK_POSTS.filter((p) => show === "all" || p.c === show).length;
  return (
    <div className={`${CARD} p-4 md:p-7`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter by client" className="flex flex-wrap gap-2">
          {[["all", "All clients"], ...CLIENTS.map((c) => [c.id, c.name] as const)].map(([id, label]) => <button key={id} type="button" aria-pressed={show === id} onClick={() => setShow(id)} className={`h-10 cursor-pointer rounded-full px-4 text-[13px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${show === id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{label}</button>)}
        </div>
        <p aria-live="polite" className="m-0 font-mono text-[11.5px] text-lp-muted">{count} posts this week</p>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-[110px_repeat(7,1fr)] gap-2 pb-2 font-mono text-[10.5px] text-lp-muted"><span />{DAYS.map((d) => <span key={d} className="text-center">{d}</span>)}</div>
          <div className="flex flex-col gap-2">
            {rows.map((c) => (
              <div key={c.id} className="grid grid-cols-[110px_repeat(7,1fr)] items-stretch gap-2">
                <div className="flex items-center rounded-xl bg-lp-bg px-3 text-[12px] font-medium ring-1 ring-lp-line">{c.name.replace("Sample ", "")}</div>
                {DAYS.map((_, d) => {
                  const p = WEEK_POSTS.find((x) => x.c === c.id && x.d === d);
                  if (!p) return <div key={d} className="min-h-[96px] rounded-xl bg-lp-ink/[0.04] ring-1 ring-lp-line/60" />;
                  const x = c.clips[p.k];
                  const on = sel === p;
                  return (
                    <button key={d} type="button" onClick={() => setSel(p)} aria-pressed={on} aria-label={`${c.name}, ${DAYS[d]} ${p.time}, ${x.title}`} className={`hm-rise relative min-h-[96px] cursor-pointer overflow-hidden rounded-xl bg-black outline-none ring-1 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-lp-blue2 motion-reduce:hover:translate-y-0 ${on ? "ring-2 ring-lp-blue" : "ring-lp-line hover:ring-lp-ink/35"}`} style={{ animationDuration: "0.45s", animationDelay: `${d * 60}ms` }}>
                      <Thumb name={x.img} pos={x.pos} ratio="3 / 4" className="absolute inset-0 size-full !rounded-none !ring-0" /><span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-black/70 text-white"><PlatformIcon id={x.plat} className="size-2.5" /></span>
                      <span className="absolute bottom-1.5 left-1.5 font-mono text-[10px] text-white">{p.time}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl bg-lp-bg p-4 ring-1 ring-lp-line">
        <Thumb name={clip.img} pos={clip.pos} className="w-12 flex-none" />
        <div className="min-w-0 flex-1 basis-[200px]"><p className="m-0 truncate text-[14px] font-medium">{clip.title}</p><p className="m-0 mt-0.5 font-mono text-[11px] text-lp-muted">{cur.name} / {DAYS[sel.d]} {sel.time}</p></div>
        <Tag kind="mockup">Scheduled (Demo)</Tag>
      </div>
      <Note className="mt-4">An example week across three invented clients. Nothing is posted, and the Studio&apos;s own calendar is where you place posts in the demo.</Note>
    </div>
  );
}
