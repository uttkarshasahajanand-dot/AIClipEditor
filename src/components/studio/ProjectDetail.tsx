"use client";

/* eslint-disable @next/next/no-img-element -- covers and thumbnails are small local files or data URLs */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useT, type MessageKey } from "@/lib/i18n";
import { fmtTime } from "@/lib/studio/media";
import { setProjectFilter, useStudio } from "@/lib/studio/store";
import type { Project } from "@/lib/studio/types";
import { Badge, Btn, Icon, Segmented, inputCls } from "./ui";

/** h:mm:ss for long recordings, m:ss for short ones. */
export const fmtLong = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
};

function Bar({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <li>
      <div className="mb-1 flex justify-between text-[12.5px]"><span>{label}</span><span className="font-mono text-lp-muted">{hint ?? `${value}%`}</span></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-lp-blue2" style={{ width: `${value}%` }} /></div>
    </li>
  );
}

/** What the demo analysis "found" in a project: summary, speakers, topics, a transcript and the clips cut from it. All hand-written sample content. */
export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useT();
  const s = useStudio();
  const router = useRouter();
  const [tab, setTab] = useState<"overview" | "transcript" | "clips">("overview");
  const [q, setQ] = useState("");
  const clips = useMemo(() => s.clips.filter((c) => c.projectId === project.id).sort((a, b) => (a.srcStart ?? 0) - (b.srcStart ?? 0)), [s.clips, project.id]);
  const clipByText = useMemo(() => {
    const m = new Map<string, string>();
    clips.forEach((c) => (c.transcript ?? []).forEach((tl) => m.set(tl.text, c.id)));
    return m;
  }, [clips]);
  const lines = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? project.transcript.filter((l) => `${l.speaker} ${l.text}`.toLowerCase().includes(n)) : project.transcript;
  }, [project.transcript, q]);
  const isDemo = project.kind !== "upload";
  const avg = clips.length ? Math.round(clips.reduce((n, c) => n + c.score, 0) / clips.length) : 0;

  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-2xl bg-black ring-1 ring-hm-ink/10">
        {project.cover ? <img src={project.cover} alt="" className="aspect-video w-full object-cover" /> : <div className="grid aspect-video place-items-center text-lp-muted"><Icon name="film" className="size-9" /></div>}
      </div>
      <div>
        <h3 className="m-0 text-[18px] leading-snug font-semibold tracking-tight">{project.name}</h3>
        <p className="m-0 mt-1 font-mono text-[11.5px] text-lp-muted">{project.file} / {fmtLong(project.duration)} / {project.resolution} / {project.sizeLabel}</p>
      </div>
      <dl className="m-0 grid grid-cols-3 gap-2 text-center">
        {([[clips.length, "project.stat.clips"], [avg || "-", "project.stat.avgScore"], [project.speakers.length || "-", "project.stat.speakers"]] as [string | number, MessageKey][]).map(([n, l]) => (
          <div key={l} className="min-w-0 rounded-xl bg-hm-ink/[0.05] px-1 py-2.5"><dd className="m-0 text-[16px] font-semibold">{n}</dd><dt className="font-mono text-[9.5px] leading-tight tracking-wide [overflow-wrap:anywhere] text-lp-muted uppercase">{t(l)}</dt></div>
        ))}
      </dl>
      <Segmented label={t("project.sectionLabel")} value={tab} onChange={setTab} className="self-start" options={[{ value: "overview", label: t("project.tab.overview") }, { value: "transcript", label: t("project.tab.transcript") }, { value: "clips", label: t("project.tab.clips", { count: clips.length }) }]} />

      {tab === "overview" && (
        <div className="flex flex-col gap-5">
          <div className="rounded-xl bg-hm-ink/[0.05] p-4">
            <p className="m-0 mb-2 flex items-center gap-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("project.overview.summary")} <Badge tone="amber">{t("common.simulated")}</Badge></p>
            <p className="m-0 text-[14px] leading-relaxed text-lp-text2">{project.summary}</p>
            {project.sentiment !== "Not analysed" && <p className="m-0 mt-3 text-[13px] text-lp-muted">{t("project.overview.tone")} <span className="text-hm-ink">{project.sentiment}</span></p>}
          </div>
          {project.speakers.length > 0 && (
            <div>
              <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("project.overview.speakers")}</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">{project.speakers.map((sp) => <Bar key={sp.name} label={`${sp.name} (${sp.role})`} value={sp.share} hint={t("project.overview.talkTime", { percent: sp.share })} />)}</ul>
            </div>
          )}
          {project.topics.length > 0 && (
            <div>
              <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("project.overview.topics")}</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">{project.topics.map((tp) => <Bar key={tp.label} label={tp.label} value={tp.share} />)}</ul>
            </div>
          )}
          {clips.length > 0 && (
            <div>
              <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("project.overview.keyMoments")}</p>
              <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
                {clips.map((c) => (
                  <li key={c.id}>
                    <Link href={`/app/clips/${c.id}`} onClick={onClose} className="flex items-center gap-3 rounded-lg bg-hm-ink/[0.05] px-3 py-2.5 transition-colors hover:bg-hm-ink/[0.09]">
                      <span className="w-14 flex-none font-mono text-[11.5px] text-lp-sky">{fmtLong(c.srcStart ?? 0)}</span>
                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{c.title}</span>
                      <span className="font-mono text-[11px] text-lp-muted">{c.score}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <p className="m-0 text-[12px] leading-relaxed text-lp-muted">{t(isDemo ? "project.overview.noteDemo" : "project.overview.noteUpload")}</p>
        </div>
      )}

      {tab === "transcript" && (
        <div className="flex flex-col gap-3">
          {project.transcript.length === 0 ? (
            <p className="m-0 rounded-xl bg-hm-ink/[0.05] p-4 text-[13.5px] leading-relaxed text-lp-muted">{t("project.transcript.none")}</p>
          ) : (
            <>
              <input type="search" aria-label={t("project.transcript.search")} placeholder={t("project.transcript.search")} value={q} onChange={(e) => setQ(e.target.value)} className={inputCls} />
              <p className="m-0 text-[12px] text-lp-muted">{t("project.transcript.note")}</p>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {lines.length === 0 && <li className="p-4 text-center text-[13px] text-lp-muted">{t("project.transcript.noMatch")}</li>}
                {lines.map((l, i) => {
                  const cid = clipByText.get(l.text);
                  return (
                    <li key={`${l.off}-${i}`} className={`flex gap-3 rounded-lg px-3 py-2.5 text-[13px] ${cid ? "bg-lp-blue2/10 ring-1 ring-lp-blue2/30" : "bg-hm-ink/[0.04]"}`}>
                      <span className="w-14 flex-none pt-0.5 font-mono text-[11px] text-lp-muted">{fmtLong(l.off)}</span>
                      <span className="min-w-0 flex-1"><span className="block font-medium text-hm-ink">{l.speaker}</span><span className="block leading-relaxed text-lp-text2">{l.text}</span></span>
                      {cid && <Link href={`/app/clips/${cid}`} onClick={onClose} className="self-start rounded-md bg-hm-ink/10 px-2 py-1 font-mono text-[10px] text-lp-sky uppercase hover:bg-hm-ink/15">{t("project.transcript.clipLink")}</Link>}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}

      {tab === "clips" && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {clips.length === 0 && <li className="rounded-xl bg-hm-ink/[0.05] p-4 text-[13.5px] text-lp-muted">{t("project.clips.none")}</li>}
          {clips.map((c) => (
            <li key={c.id}>
              <Link href={`/app/clips/${c.id}`} onClick={onClose} className="flex items-center gap-3 rounded-xl bg-hm-ink/[0.05] p-2.5 transition-colors hover:bg-hm-ink/[0.09]">
                <span className="relative h-16 w-12 flex-none overflow-hidden rounded-lg bg-black">{(c.thumb ?? c.poster) && <img src={(c.thumb ?? c.poster) as string} alt="" className="size-full object-cover" />}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-medium">{c.title}</span><span className="block font-mono text-[11px] text-lp-muted">{t("project.clips.meta", { category: t(`category.${c.category}`), length: fmtTime(c.end - c.start), time: fmtLong(c.srcStart ?? c.start) })}</span></span>
                <span className="grid size-9 flex-none place-items-center rounded-full bg-lp-blue2/15 font-mono text-[12px] text-lp-sky">{c.score}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Btn variant="lime" icon="film" disabled={clips.length === 0} onClick={() => { setProjectFilter(project.id); onClose(); router.push("/app/clips"); }}>{t("project.openClips")}</Btn>
    </div>
  );
}
