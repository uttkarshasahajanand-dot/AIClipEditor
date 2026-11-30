"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Badge, Btn, Icon, Panel, Segmented } from "@/components/studio/ui";
import { PlatformIcon } from "./primitives";
import { type AspectKey } from "@/lib/captions";
import { useAuth } from "@/lib/auth";
import { sampleClips } from "@/lib/studio/mock";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import type { Clip } from "@/lib/studio/types";
import { Em, Eyebrow } from "./primitives";

const TABS = [
  { id: "upload", label: "Upload", icon: "upload", text: "Drop in a long video. It opens in your browser, with its length and size shown before anything runs." },
  { id: "analysis", label: "AI analysis", icon: "sparkles", text: "Watch the stages an analysis moves through, from reading the video to scoring moments. In the demo this is simulated." },
  { id: "clips", label: "Clips", icon: "film", text: "See every clip with its score and category. Hover to preview, select the ones you want." },
  { id: "editor", label: "Editor", icon: "scissors", text: "Trim by dragging, switch the aspect ratio and keep the speaker in frame." },
  { id: "captions", label: "Captions", icon: "edit", text: "Change the caption style, colour and position and watch the clip update live." },
  { id: "publish", label: "Publish", icon: "send", text: "Pick platforms, tune the caption and hashtags for each, then publish or schedule." },
  { id: "calendar", label: "Calendar", icon: "calendar", text: "Drag scheduled posts between days and track every status in history." },
] as const;
type Tab = (typeof TABS)[number]["id"];

function UploadView() {
  return (
    <div className="grid gap-4 min-[900px]:grid-cols-[1.4fr_1fr]">
      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-hm-ink/20 bg-hm-card p-6 text-center">
        <span className="grid size-16 place-items-center rounded-[22px] bg-hm-lime text-hm-bg"><Icon name="upload" className="size-8" /></span>
        <p className="m-0 mt-4 text-[22px] font-semibold tracking-tight">Drop a long video</p>
        <p className="m-0 mt-1.5 max-w-[22rem] text-[13.5px] text-hm-ink/55">MP4, MOV, WebM, MKV or AVI. Previewed right in your browser.</p>
      </div>
      <Panel title="File details" action={<Badge tone="lime">Your video</Badge>}>
        <dl className="m-0 grid grid-cols-2 gap-2.5">
          {[["Size", "412 MB"], ["Length", "42:18"], ["Resolution", "1920 x 1080"], ["Location", "This browser only"]].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-hm-ink/[0.05] p-3"><dt className="font-mono text-[10px] tracking-wide text-hm-ink/55 uppercase">{k}</dt><dd className="m-0 mt-1 text-[14px] font-medium">{v}</dd></div>
          ))}
        </dl>
        <Btn variant="lime" icon="sparkles" className="mt-4 w-full">Analyze video</Btn>
      </Panel>
    </div>
  );
}

function ClipsView({ clips }: { clips: Clip[] }) {
  const [play, setPlay] = useState<string | null>(null);
  const [sel, setSel] = useState<string[]>([clips[0].id]);
  return (
    <div className="grid grid-cols-2 gap-3 min-[900px]:grid-cols-4">
      {clips.slice(0, 4).map((c) => {
        const on = sel.includes(c.id);
        return (
          <div key={c.id} onMouseEnter={() => setPlay(c.id)} onMouseLeave={() => setPlay(null)} className={`overflow-hidden rounded-[18px] bg-hm-card ring-1 transition-shadow duration-300 ${on ? "ring-2 ring-hm-lime" : "ring-hm-ink/10"}`}>
            <div className="relative">
              <ClipPlayer clip={c} controls={false} autoPlay active={play === c.id} rounded="rounded-none" className="!aspect-[3/4]" />
              <button type="button" role="checkbox" aria-checked={on} aria-label={`Select ${c.title}`} onClick={() => setSel((s) => (on ? s.filter((x) => x !== c.id) : [...s, c.id]))} className={`absolute top-2.5 left-2.5 grid size-8 cursor-pointer place-items-center rounded-full ring-2 transition-colors ${on ? "bg-hm-lime text-hm-bg ring-hm-lime" : "bg-black/50 text-transparent ring-hm-ink/60"}`}><Icon name="check" className="size-4" /></button>
              <span className="absolute top-2.5 right-2.5 rounded-full bg-black/60 px-2 py-1 font-mono text-[11px] text-hm-lime">{c.score}</span>
            </div>
            <div className="p-3"><p className="m-0 line-clamp-2 text-[13px] leading-snug font-semibold">{c.title}</p><p className="m-0 mt-1 font-mono text-[10.5px] text-hm-ink/55">{c.category} / {c.aspect}</p></div>
          </div>
        );
      })}
    </div>
  );
}

function EditorView({ clip }: { clip: Clip }) {
  const [aspect, setAspect] = useState<AspectKey>("9:16");
  const [layout, setLayout] = useState<"fill" | "fit">("fill");
  const [range, setRange] = useState<[number, number]>([8, 78]);
  const c = { ...clip, aspect, layout };
  return (
    <div className="grid items-start gap-4 min-[900px]:grid-cols-[1fr_1.1fr]">
      <div className="mx-auto w-full" style={{ maxWidth: aspect === "16:9" ? 420 : 230 }}><ClipPlayer clip={c} autoPlay controls={false} /></div>
      <div className="flex flex-col gap-4">
        <Panel title="Aspect ratio">
          <Segmented label="Aspect ratio" value={aspect} onChange={setAspect} options={(["9:16", "1:1", "4:5", "16:9"] as AspectKey[]).map((a) => ({ value: a, label: a }))} />
          <div className="mt-3"><Segmented label="Layout" value={layout} onChange={setLayout} options={[{ value: "fill", label: "Fill frame" }, { value: "fit", label: "Fit with blur" }]} /></div>
        </Panel>
        <Panel title="Trim" action={<Badge tone="lime">{Math.round(range[1] - range[0])}% of video</Badge>}>
          <div className="relative h-14 overflow-hidden rounded-xl bg-hm-ink/[0.06]">
            <div className="absolute inset-0 flex items-center gap-[2px] px-1" aria-hidden="true">{Array.from({ length: 60 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-hm-ink/25" style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 0.5) * 40 + Math.sin(i * 1.3) * 22))}%` }} />)}</div>
            <div aria-hidden="true" className="absolute inset-y-0 border-y-2 border-x-4 border-hm-lime bg-hm-lime/15" style={{ left: `${range[0]}%`, width: `${range[1] - range[0]}%` }} />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <input type="range" aria-label="Trim start" min={0} max={range[1] - 10} value={range[0]} onChange={(e) => setRange([Number(e.target.value), range[1]])} className="accent-[#c8ff3a]" />
            <input type="range" aria-label="Trim end" min={range[0] + 10} max={100} value={range[1]} onChange={(e) => setRange([range[0], Number(e.target.value)])} className="accent-[#c8ff3a]" />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function CaptionsView({ clip, accent }: { clip: Clip; accent?: string }) {
  const [mode, setMode] = useState<Clip["style"]["mode"]>("karaoke");
  const [color, setColor] = useState(accent ?? "#D6C3A0");
  const [position, setPosition] = useState<Clip["style"]["position"]>("bottom");
  const c: Clip = { ...clip, aspect: "9:16", style: { ...clip.style, mode, highlight: color, position } };
  return (
    <div className="grid items-start gap-4 min-[900px]:grid-cols-[1fr_1.1fr]">
      <div className="mx-auto w-full max-w-[230px]"><ClipPlayer clip={c} autoPlay controls={false} /></div>
      <Panel title="Caption style" hint="Change anything and the clip updates.">
        <div className="flex flex-col gap-4">
          <Segmented label="Caption style" value={mode} onChange={setMode} options={[{ value: "karaoke", label: "Karaoke" }, { value: "plain", label: "Plain" }, { value: "word", label: "One word" }]} />
          <Segmented label="Position" value={position} onChange={setPosition} options={[{ value: "top", label: "Top" }, { value: "middle", label: "Middle" }, { value: "bottom", label: "Bottom" }]} />
          <div className="flex items-center gap-2" role="group" aria-label="Highlight colour">
            {["#D6C3A0", "#E9E1CF", "#B9A57F", "#8F8268", "#BDBDBD", "#FFFFFF"].map((h) => <button key={h} type="button" aria-label={`Highlight ${h}`} aria-pressed={color === h} onClick={() => setColor(h)} className={`size-9 cursor-pointer rounded-full ring-offset-2 ring-offset-hm-card ${color === h ? "ring-2 ring-hm-ink" : "ring-1 ring-hm-ink/25"}`} style={{ background: h }} />)}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function PublishView({ clip }: { clip: Clip }) {
  const [on, setOn] = useState<PlatformId[]>(["instagram", "tiktok", "youtube"]);
  const first = on[0];
  return (
    <div className="grid items-start gap-4 min-[900px]:grid-cols-[1.2fr_1fr]">
      <Panel title="Platforms" hint="Demo connections. Posts are simulated.">
        <div className="grid grid-cols-2 gap-2 min-[560px]:grid-cols-3">
          {PLATFORM_LIST.map((p) => {
            const sel = on.includes(p.id);
            return (
              <button key={p.id} type="button" aria-pressed={sel} onClick={() => setOn((l) => (sel ? l.filter((x) => x !== p.id) : [...l, p.id]))} className={`flex h-14 cursor-pointer items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium ring-1 transition-colors duration-200 ${sel ? "bg-hm-lime/12 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10 hover:bg-hm-ink/10"}`}>
                <span className="grid size-8 flex-none place-items-center rounded-lg text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-4" /></span>
                {p.short}
              </button>
            );
          })}
        </div>
        <p className="m-0 mt-4 rounded-xl bg-hm-ink/[0.05] p-3 text-[13px] leading-relaxed text-hm-ink/70">{clip.hook}. <span className="text-hm-blue">#hook #creator #shorts</span></p>
        <Btn variant="lime" icon="send" className="mt-4 w-full">Publish now (simulated) · {on.length}</Btn>
      </Panel>
      <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[22px] bg-black ring-1 ring-hm-ink/15">
        <div className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-semibold">{first ? <PlatformIcon id={first} className="size-4" /> : null}@makerhour.studio</div>
        <ClipPlayer clip={clip} autoPlay controls={false} rounded="rounded-none" />
      </div>
    </div>
  );
}

function CalendarView() {
  const posts: Record<number, { p: PlatformId; t: string }[]> = { 3: [{ p: "instagram", t: "9:00 AM" }], 5: [{ p: "tiktok", t: "6:30 PM" }, { p: "youtube", t: "7:00 PM" }], 9: [{ p: "linkedin", t: "8:00 AM" }], 12: [{ p: "instagram", t: "12:00 PM" }], 16: [{ p: "tiktok", t: "5:00 PM" }] };
  return (
    <div className="overflow-hidden rounded-[22px] bg-hm-card ring-1 ring-hm-ink/10">
      <div className="grid grid-cols-7 border-b border-hm-ink/10">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-2 text-center font-mono text-[10px] tracking-wide text-hm-ink/55 uppercase">{d}</div>)}</div>
      <div className="grid grid-cols-7">
        {Array.from({ length: 21 }, (_, i) => i + 1).map((d) => (
          <div key={d} className="min-h-[58px] border-r border-b border-hm-ink/[0.07] p-1.5 min-[900px]:min-h-[84px]">
            <span className="text-[11.5px] text-hm-ink/55">{d}</span>
            <div className="mt-1 flex flex-col gap-1">
              {(posts[d] ?? []).map((x, i) => (
                <span key={i} className="flex items-center gap-1 rounded-md bg-hm-ink/[0.09] px-1.5 py-1 text-[10.5px]" style={{ borderLeft: `3px solid ${PLATFORM_LIST.find((p) => p.id === x.p)?.tint}` }}>
                  <PlatformIcon id={x.p} className="size-2.5 flex-none" /><span className="hidden truncate min-[900px]:inline">{x.t}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const STAGES = ["Reading the video", "Detecting interesting moments", "Finding hooks", "Scoring highlights", "Generating clips", "Adding captions"];

function AnalysisView() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setT((v) => (v + 1) % (STAGES.length * 4 + 6)), 450);
    return () => window.clearInterval(id);
  }, []);
  const stage = Math.min(STAGES.length - 1, Math.floor(t / 4));
  const done = t >= STAGES.length * 4;
  const pct = Math.min(100, Math.round((t / (STAGES.length * 4)) * 100));
  return (
    <div className="grid items-center gap-5 min-[900px]:grid-cols-[1.2fr_1fr]">
      <div className="rounded-[22px] bg-hm-card p-5 ring-1 ring-hm-ink/10">
        <div className="flex items-center justify-between"><Badge tone="amber">Simulation</Badge><span className="font-mono text-[12px] text-hm-ink/55">{pct}%</span></div>
        <div className="relative mt-5 h-20 overflow-hidden rounded-xl bg-hm-ink/[0.05]">
          <div className="absolute inset-0 flex items-center gap-[3px] px-2" aria-hidden="true">{Array.from({ length: 64 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-hm-ink/25" style={{ height: `${Math.round(22 + Math.abs(Math.sin(i * 0.5) * 40 + Math.sin(i * 1.3) * 22))}%` }} />)}</div>
          {[0.08, 0.22, 0.38, 0.55, 0.7, 0.88].slice(0, done ? 6 : stage).map((m) => <span key={m} className="absolute inset-y-1 w-[6%] -translate-x-1/2 rounded-md bg-hm-lime/45 ring-1 ring-hm-lime" style={{ left: `${m * 100}%` }} />)}
          {!done && <span aria-hidden="true" className="absolute inset-y-0 w-px bg-hm-ink transition-[left] duration-500" style={{ left: `${pct}%` }} />}
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-hm-lime transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
      </div>
      <ol className="m-0 flex list-none flex-col gap-1 p-0">
        {STAGES.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 ${i === stage && !done ? "bg-hm-ink/[0.07]" : ""}`}>
            <span className={`grid size-6 flex-none place-items-center rounded-full ${i < stage || done ? "bg-hm-lime text-hm-bg" : i === stage ? "ring-2 ring-hm-lime" : "ring-1 ring-hm-ink/20"}`}>{(i < stage || done) && <Icon name="check" className="size-3.5" />}</span>
            <span className={`text-[14px] ${i < stage || done ? "text-hm-ink/55" : i === stage ? "font-medium" : "text-hm-ink/55"}`}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The Studio window with its tabs, built from the Studio's own components and sample clips. Nothing here is a screenshot. */
export function StudioWindow({ cta, accent }: { cta?: ReactNode; accent?: string }) {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("clips");
  const [clips] = useState(() => sampleClips().map((x) => (accent ? { ...x, style: { ...x.style, highlight: accent } } : x)));
  const cur = TABS.find((t) => t.id === tab)!;
  return (
    <div className="overflow-hidden rounded-[26px] bg-hm-bg text-hm-ink shadow-[0_50px_100px_-40px_rgb(0_0_0/0.6)] md:rounded-[34px]">
      <div className="flex items-center gap-3 border-b border-hm-ink/10 px-4 py-3 md:px-6">
        <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-hm-ink/20" /><span className="size-2.5 rounded-full bg-hm-ink/20" /><span className="size-2.5 rounded-full bg-hm-ink/20" /></div>
        <div role="tablist" aria-label="Studio screens" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {TABS.map((t) => (
            <button key={t.id} id={`ss-${t.id}`} role="tab" aria-selected={tab === t.id} aria-controls="ss-panel" type="button" onClick={() => setTab(t.id)} className={`flex h-10 flex-none cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200 ${tab === t.id ? "bg-hm-ink text-hm-bg" : "text-hm-ink/65 hover:bg-hm-ink/[0.08] hover:text-hm-ink"}`}>
              <Icon name={t.icon} className="size-4" />{t.label}
            </button>
          ))}
        </div>
        <Badge tone="amber">Sample data</Badge>
      </div>
      <div id="ss-panel" role="tabpanel" aria-labelledby={`ss-${tab}`} className="p-4 md:p-7">
        <div key={tab} className="hm-rise" style={{ animationDuration: "0.5s" }}>
          {tab === "upload" && <UploadView />}
          {tab === "analysis" && <AnalysisView />}
          {tab === "clips" && <ClipsView clips={clips} />}
          {tab === "editor" && <EditorView clip={clips[1]} />}
          {tab === "captions" && <CaptionsView clip={clips[4]} accent={accent} />}
          {tab === "publish" && <PublishView clip={clips[0]} />}
          {tab === "calendar" && <CalendarView />}
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-hm-ink/10 px-4 py-4 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between md:px-7">
        <p className="m-0 max-w-[40rem] text-[14px] leading-snug text-hm-ink/60"><span className="font-semibold text-hm-ink">{cur.label}: </span>{cur.text}</p>
        {cta ?? <Link href={user ? "/app" : "/register"} className="inline-flex h-11 flex-none items-center justify-center rounded-full bg-hm-lime px-5 text-[14px] font-semibold text-hm-bg">{user ? "Open the studio" : "Try it free"}</Link>}
      </div>
    </div>
  );
}

/** Section wrapper used by the previous homepage. */
export function StudioShowcase() {
  return (
    <section id="studio" className="scroll-mt-16 bg-hm-paper2 py-20 text-hm-paper-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="grid gap-6 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-8">
            <Eyebrow dark={false}>Inside the studio</Eyebrow>
            <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">The whole workflow, <Em>in one place.</Em></h2>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-hm-paper-ink/65 min-[1024px]:col-span-4">This is the real ClipForge Studio interface, built from the same components and running on sample clips. Try the controls.</p>
        </div>
        <div className="mt-10 min-[1024px]:mt-14"><StudioWindow /></div>
      </div>
    </section>
  );
}
