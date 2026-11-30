"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { fmtTime } from "@/lib/studio/media";
import { deleteClips, selectSample, setProjectFilter, setSelection, toggleSelect, updateClip, useStudio } from "@/lib/studio/store";
import type { Category, Clip } from "@/lib/studio/types";
import { ClipPlayer } from "./ClipPlayer";
import { ASPECTS } from "@/lib/captions";
import { fmtLong } from "./ProjectDetail";
import { Badge, Btn, Drawer, Empty, Icon, Segmented, inputCls, toast } from "./ui";

type Sort = "score" | "time" | "length";

function ScoreRing({ score }: { score: number }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid size-11 place-items-center rounded-full bg-black/60 backdrop-blur-sm" title={`AI score ${score} (demo)`}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r={r} fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="3" />
        <circle cx="20" cy="20" r={r} fill="none" stroke="#D6C3A0" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} />
      </svg>
      <span className="font-mono text-[12px] font-medium text-hm-ink">{score}</span>
    </span>
  );
}

/** The inside of the preview drawer: a bigger player with controls, why the clip scored as it did, and its caption lines. */
function PreviewBody({ clip, selected, onClose }: { clip: Clip; selected: boolean; onClose: () => void }) {
  const router = useRouter();
  const dims = ASPECTS[clip.aspect];
  const lines = clip.lines.filter((l) => l.e > clip.start && l.s < clip.end).slice(0, 6);
  return (
    <div className="flex flex-col gap-5">
      <div className="mx-auto w-full" style={{ maxWidth: `min(100%, ${(46 * dims.w) / dims.h}vh)` }}>
        <ClipPlayer clip={clip} autoPlay startMuted={false} />
      </div>
      <div className="flex flex-wrap items-center gap-2"><Badge tone="lime">Score {clip.score}</Badge><Badge>{clip.category}</Badge><Badge>{clip.aspect}</Badge><Badge>{fmtTime(clip.end - clip.start)}</Badge></div>
      <div className="rounded-xl bg-hm-ink/[0.05] p-4 text-[13.5px] leading-relaxed text-hm-ink/70"><span className="font-semibold text-hm-ink">Why this clip (demo): </span>{clip.reason}</div>
      {clip.analysis && (
        <div>
          <p className="m-0 mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">AI analysis <Badge tone="amber">Simulated</Badge></p>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-3 p-0">
            {([["Hook strength", clip.analysis.hook], ["Pacing", clip.analysis.pacing], ["Clarity", clip.analysis.clarity], ["Emotion", clip.analysis.emotion]] as const).map(([l, v]) => (
              <li key={l}><div className="mb-1 flex justify-between text-[12px]"><span>{l}</span><span className="font-mono text-hm-ink/55">{v}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-lp-blue2" style={{ width: `${v}%` }} /></div></li>
            ))}
          </ul>
        </div>
      )}
      {clip.transcript && clip.transcript.length > 0 && (
        <div>
          <p className="m-0 mb-2 font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">Transcript (sample text)</p>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">{clip.transcript.map((t, i) => <li key={i} className="flex gap-3 rounded-lg bg-hm-ink/[0.04] px-3 py-2 text-[13px]"><span className="w-12 flex-none font-mono text-[11px] text-hm-ink/55">{fmtLong((clip.srcStart ?? 0) + t.off)}</span><span><span className="block font-medium">{t.speaker}</span><span className="text-hm-ink/80">{t.text}</span></span></li>)}</ul>
        </div>
      )}
      {!clip.transcript && lines.length > 0 && (
        <div>
          <p className="m-0 mb-2 font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">Caption lines (demo text)</p>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">{lines.map((l, i) => <li key={i} className="flex gap-3 rounded-lg bg-hm-ink/[0.04] px-3 py-2 text-[13px]"><span className="w-10 flex-none font-mono text-[11px] text-hm-ink/55">{fmtTime(l.s)}</span><span className="text-hm-ink/80">{l.text}</span></li>)}</ul>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Btn variant={selected ? "lime" : "soft"} icon="check" onClick={() => toggleSelect(clip.id)}>{selected ? "Selected" : "Select"}</Btn>
        <Btn variant="soft" icon="edit" onClick={() => { onClose(); router.push(`/app/clips/${clip.id}`); }}>Edit</Btn>
        <Btn variant="lime" icon="send" className="col-span-2" onClick={() => { setSelection([clip.id]); onClose(); router.push("/app/publish"); }}>Publish this clip</Btn>
      </div>
    </div>
  );
}

function Card({ clip, selected, playing, onPlay, onPreview }: { clip: Clip; selected: boolean; playing: boolean; onPlay: (on: boolean) => void; onPreview: () => void }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(clip.title);
  const dur = clip.end - clip.start;
  const first = clip.lines.find((l) => l.e > clip.start);
  const commit = () => {
    const t = draft.trim();
    if (t && t !== clip.title) updateClip(clip.id, { title: t.slice(0, 100) });
    else setDraft(clip.title);
    setEditing(false);
  };
  return (
    <article className={`group mb-4 break-inside-avoid overflow-hidden rounded-xl bg-hm-card ring-1 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 ${selected ? "ring-2 ring-hm-lime shadow-[0_20px_50px_-20px_rgb(255_255_255/0.05)]" : "ring-hm-ink/10"}`}>
      <div className="relative" onMouseEnter={() => onPlay(true)} onMouseLeave={() => onPlay(false)}>
        <ClipPlayer clip={clip} controls={false} autoPlay active={playing} rounded="rounded-none" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
        <button type="button" role="checkbox" aria-checked={selected} aria-label={`Select ${clip.title}`} onClick={() => toggleSelect(clip.id)} className={`absolute top-3 left-3 grid size-9 cursor-pointer place-items-center rounded-full ring-2 transition-colors duration-200 ${selected ? "bg-lp-blue text-hm-bg ring-hm-lime" : "bg-black/50 text-transparent ring-hm-ink/60 hover:text-hm-ink/60"}`}>
          <Icon name="check" className="size-[18px]" />
        </button>
        <div className="absolute top-3 right-3"><ScoreRing score={clip.score} /></div>
        <button type="button" onClick={() => onPlay(!playing)} aria-label={playing ? "Stop preview" : "Play preview"} className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-hm-ink/90 text-hm-bg opacity-100 transition-opacity duration-200 min-[1024px]:opacity-0 min-[1024px]:group-hover:opacity-0">
          <Icon name={playing ? "pause" : "play"} className="size-5" />
        </button>
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center gap-2">
          <Badge>{clip.category}</Badge>
          <Badge>{clip.aspect}</Badge>
          <span className="ml-auto font-mono text-[11.5px] text-hm-ink">{fmtTime(dur)}</span>
        </div>
      </div>

      <div className="p-4">
        {editing ? (
          <input autoFocus value={draft} maxLength={100} aria-label="Clip title" onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(clip.title); setEditing(false); } }} className="h-10 w-full rounded-lg bg-hm-ink/[0.08] px-3 text-[15px] font-semibold ring-1 ring-hm-lime/60 outline-none" />
        ) : (
          <button type="button" onClick={() => { setDraft(clip.title); setEditing(true); }} title="Click to rename" className="group/t flex w-full cursor-text items-start gap-2 text-left">
            <h3 className="m-0 text-[15.5px] leading-snug font-semibold tracking-tight">{clip.title}</h3>
            <Icon name="edit" className="mt-0.5 size-3.5 text-hm-ink/0 transition-colors group-hover/t:text-hm-ink/50" />
          </button>
        )}
        <p className="m-0 mt-1.5 font-mono text-[11.5px] text-hm-ink/55">{clip.srcStart !== undefined ? `At ${fmtLong(clip.srcStart)} in the recording` : `${fmtTime(clip.start)} - ${fmtTime(clip.end)}`} / Ready</p>
        {first && <p className="m-0 mt-2.5 line-clamp-2 border-l-2 border-hm-lime/50 pl-3 text-[13px] leading-relaxed text-hm-ink/60">&ldquo;{first.text}&hellip;&rdquo; <span className="text-hm-ink/55">(demo caption)</span></p>}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Btn size="sm" variant="soft" icon="play" onClick={onPreview}>Preview</Btn>
          <Btn size="sm" variant="soft" icon="edit" onClick={() => router.push(`/app/clips/${clip.id}`)}>Edit</Btn>
          <Btn size="sm" variant="soft" icon="send" onClick={() => { setSelection([clip.id]); router.push("/app/publish"); }}>Publish</Btn>
          <Btn size="sm" variant="danger" aria-label={`Delete ${clip.title}`} onClick={() => { if (window.confirm(`Delete “${clip.title}”?`)) { deleteClips([clip.id]); toast("Clip deleted."); } }}><Icon name="trash" className="size-4" /></Btn>
        </div>
      </div>
    </article>
  );
}

export function ClipsView() {
  const s = useStudio();
  const router = useRouter();
  const [sort, setSort] = useState<Sort>("score");
  const [cat, setCat] = useState<Category | "All">("All");
  const [playing, setPlaying] = useState<string | null>(null);
  const hold = useRef<number>(0);
  const [preview, setPreview] = useState<string | null>(null);

  const proj = s.projects.some((p) => p.id === s.projectFilter) ? s.projectFilter : "all";
  const inProject = useMemo(() => s.clips.filter((c) => proj === "all" || c.projectId === proj), [s.clips, proj]);
  const cats = useMemo(() => Array.from(new Set(inProject.map((c) => c.category))), [inProject]);
  const list = useMemo(() => {
    const l = inProject.filter((c) => cat === "All" || c.category === cat);
    return [...l].sort((a, b) => (sort === "score" ? b.score - a.score : sort === "time" ? (a.srcStart ?? a.start) - (b.srcStart ?? b.start) : b.end - b.start - (a.end - a.start)));
  }, [inProject, sort, cat]);
  const current = s.projects.find((p) => p.id === proj);

  if (!s.ready) return <div className="h-96" aria-busy="true" />;
  if (!s.clips.length)
    return (
      <Empty as="h1" icon="film" title="No clips yet" text="Add a video and run the analysis to get demo clips you can preview, edit and schedule.">
        <Link href="/app" className="inline-flex h-12 items-center rounded-lg bg-lp-blue px-6 text-[15px] font-semibold text-hm-bg">Add a video</Link>
        <Btn variant="soft" size="lg" onClick={() => { selectSample(); router.push("/app"); }}>Use the sample video</Btn>
      </Empty>
    );

  const allSel = list.length > 0 && list.every((c) => s.selection.includes(c.id));
  const avg = inProject.length ? Math.round(inProject.reduce((n, c) => n + c.score, 0) / inProject.length) : 0;
  const play = (id: string) => (on: boolean) => {
    window.clearTimeout(hold.current);
    if (on) setPlaying(id);
    else hold.current = window.setTimeout(() => setPlaying((p) => (p === id ? null : p)), 80);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 min-[768px]:flex-row min-[768px]:items-end min-[768px]:justify-between">
        <div>
          <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">Results</p>
          <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{inProject.length} clips, <span className="text-lp-sky">ready to refine.</span></h1>
          <p className="m-0 mt-2 text-[14px] text-hm-ink/55">From {current ? current.name : `${s.projects.length} projects`}. Average score {avg || "-"}. Scores and categories are simulated.</p>
        </div>
        <Link href="/app" className="text-[14px] font-medium text-hm-ink/60 underline-offset-4 hover:text-hm-ink hover:underline">New video</Link>
      </div>

      <div className="sticky top-14 z-20 -mx-4 mb-5 flex flex-col gap-3 border-b border-hm-ink/10 bg-hm-bg/90 px-4 py-3 backdrop-blur-xl min-[768px]:-mx-8 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:px-8 min-[1024px]:top-14">
        <div className="flex gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter by category">
          {(["All", ...cats] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`h-9 flex-none cursor-pointer rounded-full px-3.5 text-[13px] font-medium ring-1 transition-colors duration-200 ${cat === c ? "bg-hm-ink text-hm-bg ring-hm-ink" : "text-hm-ink/70 ring-hm-ink/15 hover:bg-hm-ink/10"}`}>{c}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {s.projects.length > 1 && (
            <select aria-label="Project" value={proj} onChange={(e) => { setProjectFilter(e.target.value); setCat("All"); }} className={`${inputCls} !h-9 max-w-[220px] !text-[13px]`}>
              <option value="all">All projects</option>
              {s.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          )}
          <Segmented label="Sort" value={sort} onChange={setSort} options={[{ value: "score", label: "Top score" }, { value: "time", label: "Timeline" }, { value: "length", label: "Length" }]} />
          <Btn size="sm" variant="ghost" onClick={() => setSelection(allSel ? s.selection.filter((i) => !list.some((c) => c.id === i)) : Array.from(new Set([...s.selection, ...list.map((c) => c.id)])))}>{allSel ? "Deselect all" : "Select all"}</Btn>
        </div>
      </div>

      {list.length === 0 ? <p className="py-12 text-center text-hm-ink/55">No clips in this category.</p> : (
        <div className="columns-1 gap-4 min-[560px]:columns-2 min-[960px]:columns-3 min-[1280px]:columns-4">
          {list.map((c) => <Card key={c.id} clip={c} selected={s.selection.includes(c.id)} playing={playing === c.id} onPlay={play(c.id)} onPreview={() => { setPlaying(null); setPreview(c.id); }} />)}
        </div>
      )}

      <Drawer open={preview !== null} onClose={() => setPreview(null)} title={s.clips.find((c) => c.id === preview)?.title ?? "Clip preview"}>
        {(() => { const c = s.clips.find((x) => x.id === preview); return c ? <PreviewBody clip={c} selected={s.selection.includes(c.id)} onClose={() => setPreview(null)} /> : null; })()}
      </Drawer>

      <div className={`fixed inset-x-3 bottom-[76px] z-30 mx-auto flex max-w-[640px] items-center gap-2 rounded-2xl bg-hm-ink p-2 pl-5 text-hm-bg shadow-[0_24px_60px_-12px_rgb(0_0_0/0.8)] transition-all duration-300 min-[1024px]:bottom-6 min-[1024px]:left-[calc(264px+12px)] ${s.selection.length ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`} role="region" aria-label="Selection">
        <p className="m-0 flex-1 text-[14px] font-semibold">{s.selection.length} selected</p>
        <button type="button" onClick={() => setSelection([])} className="h-10 cursor-pointer rounded-lg px-3 text-[13px] font-medium text-hm-bg/70 hover:text-hm-bg">Clear</button>
        <button type="button" onClick={() => { if (window.confirm(`Delete ${s.selection.length} clips?`)) { deleteClips(s.selection); toast("Clips deleted."); } }} aria-label="Delete selected" className="grid size-10 cursor-pointer place-items-center rounded-full text-hm-bg/70 hover:bg-black/10 hover:text-hm-bg"><Icon name="trash" /></button>
        <button type="button" onClick={() => router.push("/app/publish")} className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-hm-bg px-5 text-[14px] font-semibold text-hm-lime"><Icon name="send" className="size-4" />Publish</button>
      </div>
    </div>
  );
}
