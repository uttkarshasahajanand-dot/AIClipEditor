"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cta, Glow, useStartHref } from "@/components/landing/shared";
import { useSeen } from "@/components/landing/hooks";
import { Icon } from "@/components/studio/ui";
import { Note, Reveal } from "@/components/products/kit";
import { CARD, SH } from "@/components/products/styles";
import { poster } from "@/data/home";
import { useAuth } from "@/lib/auth";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Tag, Thumb, Window } from "./bizkit";

const TRAD = ["Search the recording for highlights by hand", "Cut and re-cut each clip", "Type or paste captions", "Resize and reformat for every platform", "Keep track of separate files and versions", "Prepare each post one by one"];
const CF = ["Upload one source", "AI-assisted highlight discovery", "Generate clips", "Customize captions and framing", "Organize content in one place", "Prepare publishing"];
const WT = [3, 3, 2, 3, 2, 3];
const WC = [1, 2, 1, 2, 1, 1];
const TOTAL = WT.reduce((a, b) => a + b, 0);

function Lane({ title, tone, steps, weights, t }: { title: string; tone: "old" | "new"; steps: string[]; weights: number[]; t: number }) {
  const total = weights.reduce((a, b) => a + b, 0);
  const done = weights.map((_, i) => weights.slice(0, i + 1).reduce((a, b) => a + b, 0) <= t);
  const current = done.findIndex((d) => !d);
  const finished = t >= total;
  return (
    <div className={`${CARD} p-5 md:p-7 ${tone === "new" ? "!ring-lp-blue2/50" : ""}`}>
      <div className="flex items-center justify-between gap-3"><h3 className="m-0 text-[18px] font-semibold tracking-tight">{title}</h3><span className={`font-mono text-[11px] ${finished ? "text-lp-sky" : "text-lp-muted"}`}>{finished ? "Done" : "Working..."}</span></div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-lp-ink/10"><div className={`h-full rounded-full transition-[width] duration-500 ease-linear motion-reduce:transition-none ${tone === "new" ? "bg-lp-blue2" : "bg-lp-ink/45"}`} style={{ width: `${Math.min(100, (t / total) * 100)}%` }} /></div>
      <ol className="m-0 mt-5 flex list-none flex-col gap-2 p-0">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] transition-colors duration-300 ${i === current ? "bg-lp-ink/[0.07] text-lp-ink" : done[i] ? "text-lp-text2" : "text-lp-muted"}`}>
            <span className={`grid size-5 flex-none place-items-center rounded-full ring-1 ${done[i] ? (tone === "new" ? "bg-lp-blue2 text-lp-bg ring-lp-blue2" : "bg-lp-ink/30 text-lp-ink ring-lp-ink/30") : i === current ? "ring-lp-ink/60" : "ring-lp-line"}`}>{done[i] && <Icon name="check" className="size-3" />}</span>{s}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two workflows side by side. The bars show relative effort for the same job, and are illustrative only. */
export function WorkflowCompare() {
  const reduced = useReducedMotion();
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const [t, setT] = useState(0);
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!seen || reduced) return;
    const id = window.setInterval(() => setT((v) => Math.min(TOTAL, v + 0.5)), 420);
    return () => window.clearInterval(id);
  }, [seen, reduced, round]);
  const tt = reduced ? TOTAL : t;
  return (
    <div ref={ref}>
      <div className="grid gap-4 min-[900px]:grid-cols-2">
        <Lane title="Traditional workflow" tone="old" steps={TRAD} weights={WT} t={tt} />
        <Lane title="ClipForge workflow" tone="new" steps={CF} weights={WC} t={tt} />
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Note>Illustrative. The bars show relative effort for the same job, not a measured result, and review time still counts.</Note>
        <button type="button" onClick={() => { setT(0); setRound((r) => r + 1); }} disabled={reduced} className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-[13.5px] font-medium ring-1 ring-lp-ink/25 outline-none transition-colors hover:bg-lp-ink/[0.08] focus-visible:ring-2 focus-visible:ring-lp-blue2 disabled:opacity-40"><Icon name="retry" className="size-4" />Replay</button>
      </div>
    </div>
  );
}

type Client = { id: string; name: string; campaigns: string[]; clips: { id: string; title: string; img: string; campaign: number; status: string }[] };
const TITLES = ["The opening hook", "A customer question", "The big idea", "Behind the scenes", "A quick tip", "The key takeaway", "Meet the team", "What is next"];
const IMGS = ["scene-presenter", "ed-interview", "scene-speaker", "scene-vlogger", "podcast", "wall-teacher", "wall-webinar", "scene-lifestyle"];
const ST = ["Approved", "In review", "Draft"];
const CLIENTS: Client[] = [["a", "Sample client A", ["Spring launch", "Founder series"]], ["b", "Sample client B", ["Product education", "Event recap"]], ["c", "Sample client C", ["Weekly tips", "Customer stories"]]].map(([id, name, campaigns], s) => ({
  id: id as string, name: name as string, campaigns: campaigns as string[],
  clips: Array.from({ length: 8 }, (_, i) => ({ id: `${id}${i}`, title: TITLES[(i + s * 2) % TITLES.length], img: IMGS[(i + s) % IMGS.length], campaign: i % 2, status: ST[(i + s) % 3] })),
}));
const FILTERS = ["All", ...ST];
const SLOTS = ["Mon 09:00", "Wed 12:30", "Fri 18:00"];

/** A conceptual agency workspace: pick a client and a campaign to see its clip library and schedule. */
export function AgencyWorkspace() {
  const [cid, setCid] = useState(CLIENTS[0].id);
  const [camp, setCamp] = useState<number | null>(null);
  const [st, setSt] = useState("All");
  const c = CLIENTS.find((x) => x.id === cid)!;
  const list = c.clips.filter((x) => (camp === null || x.campaign === camp) && (st === "All" || x.status === st));
  const approved = c.clips.filter((x) => x.status === "Approved").slice(0, 3);
  return (
    <Window title="Agency workspace / Concept" tag={<Tag kind="planned" />}>
      <div className="grid min-[1000px]:grid-cols-[220px_1fr_240px]">
        <div className="border-b border-lp-line p-3 min-[1000px]:border-r min-[1000px]:border-b-0">
          <p className="m-0 mb-2 px-2 font-mono text-[10px] tracking-[0.14em] text-lp-muted uppercase">Clients</p>
          <div role="tablist" aria-label="Clients" className="flex gap-2 overflow-x-auto pb-1 min-[1000px]:flex-col min-[1000px]:overflow-visible [&::-webkit-scrollbar]:hidden">
            {CLIENTS.map((x) => <button key={x.id} role="tab" aria-selected={cid === x.id} type="button" onClick={() => { setCid(x.id); setCamp(null); }} className={`flex h-11 flex-none cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-[13px] whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${cid === x.id ? "bg-lp-ink/10 text-lp-ink" : "text-lp-text2 hover:bg-lp-ink/[0.06]"}`}><Icon name="grid" className="size-4 text-lp-muted" />{x.name}</button>)}
          </div>
        </div>
        <div className="min-w-0 p-4 md:p-5">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {[null, 0, 1].map((k) => <button key={String(k)} type="button" aria-pressed={camp === k} onClick={() => setCamp(k)} className={`h-9 cursor-pointer rounded-full px-3.5 text-[12.5px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${camp === k ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{k === null ? "All campaigns" : c.campaigns[k]}</button>)}
            <span className="mx-1 hidden h-5 w-px bg-lp-line min-[640px]:block" />
            {FILTERS.map((f) => <button key={f} type="button" aria-pressed={st === f} onClick={() => setSt(f)} className={`h-9 cursor-pointer rounded-full px-3.5 font-mono text-[11.5px] outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${st === f ? "bg-lp-ink/15 text-lp-ink ring-lp-ink/30" : "text-lp-muted ring-lp-line hover:bg-lp-card2"}`}>{f}</button>)}
          </div>
          <div key={`${cid}-${camp}-${st}`} className="hm-rise" style={{ animationDuration: "0.35s" }}>
            {list.length === 0 ? <p className="m-0 py-12 text-center text-[14px] text-lp-muted">No clips match these filters.</p> : (
              <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 min-[640px]:grid-cols-4">
                {list.map((x) => <li key={x.id} className="rounded-xl bg-lp-bg p-2 ring-1 ring-lp-line"><Thumb name={x.img} ratio="3 / 4" className="w-full" /><p className="m-0 mt-2 truncate text-[12px] font-medium">{x.title}</p><p className="m-0 mt-1 flex items-center gap-1.5 font-mono text-[10.5px] text-lp-muted"><span className={`size-1.5 rounded-full ${x.status === "Approved" ? "bg-lp-sky" : x.status === "In review" ? "bg-lp-ink/60" : "border border-lp-muted"}`} />{x.status}</p></li>)}
              </ul>
            )}
          </div>
        </div>
        <div className="border-t border-lp-line p-4 min-[1000px]:border-t-0 min-[1000px]:border-l">
          <p className="m-0 mb-3 font-mono text-[10px] tracking-[0.14em] text-lp-muted uppercase">Publishing schedule</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {approved.map((x, i) => <li key={x.id} className="flex items-center gap-2.5 rounded-lg bg-lp-bg px-2.5 py-2 ring-1 ring-lp-line"><Thumb name={x.img} ratio="3 / 4" className="w-7 flex-none" /><span className="min-w-0 flex-1"><span className="block truncate text-[12px]">{x.title}</span><span className="block font-mono text-[10px] text-lp-muted">{SLOTS[i]}</span></span></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-lp-line bg-lp-bg px-4 py-3"><Note>Concept mockup with sample clients. Client workspaces, review states and permissions are planned. Today the Studio covers a single person&apos;s projects, clips, publishing and calendar.</Note></div>
    </Window>
  );
}

const CAPS = [
  { icon: "retry", t: "Custom workflows", d: "Shape the steps to fit how your team already produces video." },
  { icon: "film", t: "High-volume content", d: "Plan for large libraries of long recordings and steady output." },
  { icon: "user", t: "Dedicated support", d: "A named contact who understands your setup." },
  { icon: "link", t: "Custom integrations", d: "Connect ClipForge to the tools your team uses." },
  { icon: "sparkles", t: "Team onboarding", d: "Guided setup and training for the people who will use it." },
  { icon: "grid", t: "Organization-wide workflows", d: "One consistent process across teams and regions." },
];

/** The enterprise block: a premium card with its capabilities, each labelled as planned. */
export function EnterpriseBlock() {
  return (
    <div className={`${CARD} relative overflow-hidden !ring-lp-blue2/45`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_0%_0%,rgb(255_255_255/0.05),transparent)]" />
      <div className="relative grid gap-10 p-6 min-[1000px]:grid-cols-[1fr_1.3fr] min-[1000px]:p-12">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <Tag kind="planned">Enterprise is planned</Tag>
            <h2 className={`${SH} mt-5`}>Built for larger <Glow>content operations.</Glow></h2>
            <p className="m-0 mt-4 max-w-[30rem] text-[15.5px] leading-relaxed text-lp-text2">When a team is producing video at scale, the workflow matters as much as the tools. Tell us how you work and we will shape a plan around it.</p>
          </div>
          <div>
            <div className="flex flex-col gap-3 min-[520px]:flex-row">
              <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-full bg-lp-blue px-8 text-[16px] font-semibold text-lp-bg outline-none transition-[background-color,transform] hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card active:scale-[0.97]">Talk to our team</Link>
              <Link href="/pricing" className="inline-flex h-14 items-center justify-center rounded-full px-7 text-[16px] font-medium ring-1 ring-lp-ink/25 outline-none transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">Explore enterprise solutions</Link>
            </div>
            <Note className="mt-4">ClipForge is a front-end demo. Enterprise capabilities are proposals, and no enterprise service is running.</Note>
          </div>
        </div>
        <ul className="m-0 grid list-none gap-3 p-0 min-[640px]:grid-cols-2">
          {CAPS.map((c, i) => (
            <li key={c.t}>
              <Reveal delay={i * 60} className="h-full">
                <div className="h-full rounded-xl bg-lp-bg p-5 ring-1 ring-lp-line">
                  <div className="flex items-center justify-between"><span className="grid size-9 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line"><Icon name={c.icon} className="size-[18px]" /></span><Tag kind="planned" /></div>
                  <h3 className="m-0 mt-4 text-[16px] font-semibold tracking-tight">{c.t}</h3>
                  <p className="m-0 mt-1.5 text-[13.5px] leading-relaxed text-lp-muted">{c.d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const STRIP_A = ["scene-vlogger", "podcast", "ed-interview", "scene-speaker", "gaming", "wall-teacher", "scene-presenter", "scene-lifestyle"];
const STRIP_B = ["scene-sofa-trio", "auto-edit", "wall-webinar", "scene-island", "soccer", "scene-dunes", "clipanything-card", "reframe-card"];
function Strip({ names, reverse }: { names: string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden"><div className="lp-marquee flex w-max gap-3" style={{ animationDirection: reverse ? "reverse" : "normal", animationDuration: reverse ? "90s" : "75s" }}>
      {[...names, ...names].map((n, i) => <div key={i} className="h-[110px] w-[180px] flex-none overflow-hidden rounded-xl bg-lp-card ring-1 ring-lp-ink/10 min-[768px]:h-[140px] min-[768px]:w-[240px]"><img src={poster(n)} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-80" /></div>)}
    </div></div>
  );
}

/** Closing call to action over two slow rows of sample frames. */
export function BusinessCta() {
  const start = useStartHref();
  const { user } = useAuth();
  return (
    <section className="relative isolate overflow-hidden bg-lp-bg py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-3 opacity-40 [mask-image:radial-gradient(60%_70%_at_50%_50%,transparent,#000_80%)]"><Strip names={STRIP_A} /><Strip names={STRIP_B} reverse /><Strip names={[...STRIP_A].reverse()} /></div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_50%,rgb(20_20_20/0.94),rgb(20_20_20/0.55)_60%,transparent)]" />
      <div className="mx-auto max-w-[860px] px-4 text-center">
        <h2 className="m-0 font-lp text-[clamp(2.6rem,7.5vw,5.8rem)] leading-[0.94] font-semibold tracking-[-0.055em] text-balance">Make every video <Glow>work harder.</Glow></h2>
        <p className="mx-auto m-0 mt-6 max-w-[34rem] text-[18px] leading-relaxed text-lp-text2">Open the Studio, run the sample video and walk the whole workflow yourself. Then tell us what your team needs.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row">
          <Cta href={start} size="lg">{user ? "Open the studio" : "Start creating"}</Cta>
          <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-full px-7 text-[16px] font-medium ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.08]">Talk to our team</Link>
        </div>
        <p className="m-0 mt-5 font-mono text-[11.5px] text-lp-muted">Demo account stays in your browser. No card, no server.</p>
      </div>
    </section>
  );
}
