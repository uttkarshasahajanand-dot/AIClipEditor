"use client";

import Link from "next/link";
import { useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { Icon } from "@/components/studio/ui";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { Note, Reveal } from "./kit";
import { CARD } from "./styles";

const SHAPES: [string, number, number][] = [["9:16", 9, 16], ["4:5", 4, 5], ["1:1", 1, 1], ["16:9", 16, 9]];

/** One frame cut four ways. Move the subject and every shape follows. */
export function CropWall() {
  const [x, setX] = useState(50);
  return (
    <div className={`${CARD} p-4 md:p-8`}>
      <div className="grid items-end gap-4 min-[700px]:grid-cols-4">
        {SHAPES.map(([label, w, h]) => (
          <figure key={label} className="m-0 flex flex-col items-center gap-3">
            <div className="flex h-[200px] w-full items-end justify-center min-[900px]:h-[260px]">
              <div className="relative max-h-full max-w-full overflow-hidden rounded-xl bg-black ring-1 ring-lp-line" style={{ aspectRatio: `${w} / ${h}`, height: w > h ? "auto" : "100%", width: w > h ? "100%" : "auto" }}>
                <HVideo name="scene-sofa-trio" pos={`${x}%`} className="absolute inset-0" />
              </div>
            </div>
            <figcaption className="font-mono text-[11.5px] text-lp-text2">{label} <span className="text-lp-muted">{w === 16 ? "YouTube, X" : w === 1 ? "LinkedIn" : w === 4 ? "Facebook feed" : "Reels, TikTok, Shorts"}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-[28rem]">
        <label htmlFor="cw-x" className="mb-2 flex justify-between text-[13px] text-lp-muted">Where the speaker sits<span className="font-mono">{x}%</span></label>
        <input id="cw-x" type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#D6C3A0]" />
      </div>
    </div>
  );
}

const DEFAULTS: Record<PlatformId, { v: string; pos: string; cap: string }> = {
  instagram: { v: "scene-vlogger", pos: "50%", cap: "The one habit that changed how I plan my week. Save this for Monday. #planning #reels" },
  tiktok: { v: "podcast", pos: "30%", cap: "Nobody talks about this part of the process. #behindthescenes" },
  youtube: { v: "scene-speaker", pos: "50%", cap: "How a bad first draft became the whole business" },
  facebook: { v: "auto-edit", pos: "50%", cap: "A short idea from our latest conversation. Worth two minutes." },
  linkedin: { v: "ed-interview", pos: "40%", cap: "One lesson from a long interview: be specific about the problem before you pitch the answer." },
  x: { v: "scene-presenter", pos: "50%", cap: "The best idea in this talk fits in 30 seconds." },
};
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Pick platforms, edit each caption against its own limit, then spread the posts across the week. All simulated. */
export function PostComposer() {
  const [on, setOn] = useState<PlatformId[]>(["instagram", "tiktok", "linkedin"]);
  const [cur, setCur] = useState<PlatformId>("instagram");
  const [caps, setCaps] = useState<Record<PlatformId, string>>(() => Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, v.cap])) as Record<PlatformId, string>);
  const [plan, setPlan] = useState(false);
  const active = on.includes(cur) ? cur : on[0];
  const p = PLATFORM_LIST.find((x) => x.id === active);
  const toggle = (id: PlatformId) => { setPlan(false); setOn((l) => { const n = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]; if (!n.includes(cur) && n[0]) setCur(n[0]); else if (!l.includes(id)) setCur(id); return n; }); };
  const [aw, ah] = (p?.bestAspect ?? "9:16").split(":").map(Number);
  const text = p ? caps[p.id] : "";
  const over = !!p && text.length > p.captionMax;
  return (
    <Window title="Studio / Publish" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 min-[900px]:grid-cols-[1fr_1.15fr] md:p-6">
        <div>
          <p className="m-0 mb-3 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Post this clip to</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Platforms">
            {PLATFORM_LIST.map((x) => { const s = on.includes(x.id); return <button key={x.id} type="button" aria-pressed={s} onClick={() => toggle(x.id)} className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${s ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}><PlatformIcon id={x.id} className="size-3.5" />{x.short}</button>; })}
          </div>
          {p ? (
            <div className="mt-6">
              <div role="tablist" aria-label="Edit caption for" className="mb-3 flex gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                {on.map((id) => <button key={id} role="tab" aria-selected={id === active} type="button" onClick={() => setCur(id)} className={`h-9 flex-none cursor-pointer rounded-lg px-3 text-[12.5px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === active ? "bg-lp-card2 text-lp-ink" : "text-lp-muted hover:text-lp-text2"}`}>{PLATFORM_LIST.find((x) => x.id === id)!.short}</button>)}
              </div>
              <label htmlFor="pc-cap" className="sr-only">Caption for {p.name}</label>
              <textarea id="pc-cap" value={text} onChange={(e) => { setPlan(false); setCaps((c) => ({ ...c, [p.id]: e.target.value })); }} rows={4} className="w-full resize-none rounded-xl bg-lp-bg p-3.5 text-[14px] leading-relaxed text-lp-ink outline-none ring-1 ring-lp-line focus:ring-2 focus:ring-lp-blue2" />
              <p className={`m-0 mt-2 flex justify-between font-mono text-[11px] ${over ? "text-lp-sky" : "text-lp-muted"}`}><span>{over ? "Over the limit for " + p.short : "Within the limit"}</span><span>{text.length} / {p.captionMax.toLocaleString()}</span></p>
            </div>
          ) : <p className="m-0 mt-6 text-[14px] text-lp-muted">Choose at least one platform.</p>}
        </div>
        <div className="flex flex-col gap-4">
          <div className="grid place-items-center rounded-xl bg-lp-bg p-4 ring-1 ring-lp-line">
            {p ? (
              <div className="relative overflow-hidden rounded-xl bg-black ring-1 ring-lp-line transition-[aspect-ratio] duration-300" style={{ aspectRatio: `${aw} / ${ah}`, width: aw > ah ? 300 : aw === ah ? 220 : 170, maxWidth: "100%" }}>
                <HVideo name={DEFAULTS[p.id].v} pos={DEFAULTS[p.id].pos} className="absolute inset-0" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />
                <span className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-1 text-[10.5px] font-medium text-white"><PlatformIcon id={p.id} className="size-3" />{p.handle}</span>
                <span className="absolute inset-x-2.5 bottom-2.5 line-clamp-4 text-[11px] leading-snug text-white">{text}</span>
              </div>
            ) : <div className="h-[200px]" />}
          </div>
          <div>
            <div className="grid grid-cols-7 gap-1.5">
              {DAYS.map((d, i) => {
                const slot = plan ? on.filter((_, k) => [0, 2, 4, 1, 3, 5][k] === i) : [];
                return <div key={d} className="flex flex-col items-center gap-1.5 text-[10px] text-lp-muted">{d}<div className={`flex h-12 w-full flex-col items-center justify-center gap-1 rounded-md transition-colors duration-300 ${slot.length ? "bg-lp-blue2/25 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`}>{slot.map((id) => <PlatformIcon key={id} id={id} className="size-3.5 text-lp-ink" />)}</div></div>;
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" disabled={!on.length || over} onClick={() => setPlan(true)} className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-lp-blue px-5 text-[14px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card disabled:cursor-default disabled:opacity-40"><Icon name="calendar" className="size-4" />Spread across the week</button>
              <p aria-live="polite" className="m-0 font-mono text-[11.5px] text-lp-muted">{plan ? `${on.length} post${on.length === 1 ? "" : "s"} scheduled (Demo)` : over ? "Shorten the caption first" : "Nothing is scheduled yet"}</p>
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}

const LINKS = [
  { href: "/products/connected-accounts", icon: "link", title: "Connect your accounts", text: "Link each platform once. Switch any of them off at any time." },
  { href: "/products/social-publishing", icon: "send", title: "Write and publish", text: "A composer with each platform's limits shown as you type." },
  { href: "/products/content-calendar", icon: "calendar", title: "Plan the week", text: "Place posts on a calendar and drag them between days." },
];

export function NextSteps() {
  return (
    <div className="grid gap-3 min-[800px]:grid-cols-3">
      {LINKS.map((l, i) => (
        <Reveal key={l.href} delay={i * 70} className="h-full">
          <Link href={l.href} className={`${CARD} group flex h-full flex-col justify-between gap-6 p-6 outline-none transition-colors duration-300 hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2`}>
            <div><span className="grid size-10 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors group-hover:bg-lp-blue group-hover:text-lp-bg"><Icon name={l.icon} className="size-5" /></span><h3 className="m-0 mt-5 text-[19px] font-semibold tracking-tight">{l.title}</h3><p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{l.text}</p></div>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-lp-sky transition-[gap] duration-200 group-hover:gap-2.5">Explore<span aria-hidden="true">&rarr;</span></span>
          </Link>
        </Reveal>
      ))}
      <Note className="min-[800px]:col-span-3">Connections and publishing are simulated in this demo. Nothing is posted.</Note>
    </div>
  );
}
