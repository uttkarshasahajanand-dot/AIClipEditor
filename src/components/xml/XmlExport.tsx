"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Block } from "@/components/ai-broll/BrollBlocks";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { SAMPLE_CUES, EXPORT_CLIPS, buildSrt, buildXml, download } from "./xmlFiles";

const cv = (n: string) => ({ name: n, srcUrl: `/export-to-xml/videos/${n}.mp4`, posterUrl: `/export-to-xml/posters/${n}.jpg` });
const STEPS = ["Collecting the chosen clips", "Writing the XML sequence", "Writing the SRT captions", "Packing the folder"];

type Target = "premiere" | "davinci" | "both";
type Result = { target: Target; clips: string[]; handles: boolean; srt: boolean };

function FileIcon({ kind }: { kind: "video" | "audio" | "folder" | "doc" }) {
  const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
  if (kind === "folder") return <svg {...p}><path d="M3 7.500A1.500 1.500 0 0 1 4.500 6H9l2 2.200h8.500A1.500 1.500 0 0 1 21 9.700v8.800a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18.500Z" /></svg>;
  if (kind === "video") return <svg {...p}><rect x="4" y="3.500" width="16" height="17" rx="2.500" /><path d="m10 9 5 3-5 3Z" /></svg>;
  if (kind === "audio") return <svg {...p}><rect x="4" y="3.500" width="16" height="17" rx="2.500" /><path d="M9 14.500v-4l6-1.500v4.500M9 14.500a1.200 1.200 0 1 1-1.200-1.200M15 13.500a1.200 1.200 0 1 1-1.200-1.200" /></svg>;
  return <svg {...p}><path d="M6.500 3.500h7l4 4v13h-11Z" /><path d="M13.500 3.500v4h4" /></svg>;
}

type Entry = { name: string; kind: "video" | "audio" | "folder" | "doc"; real?: "xml" | "xmlD" | "srt" };
const FOLDER: Entry[] = [
  { name: "0_0.mp4", kind: "video" },
  { name: "1_0.m4a", kind: "audio" },
  { name: "caption", kind: "folder" },
  { name: "caption.srt", kind: "doc", real: "srt" },
  { name: "result.xml", kind: "doc", real: "xml" },
  { name: "resultForDaVinci.xml", kind: "doc", real: "xmlD" },
  { name: "Adobe Premiere", kind: "folder" },
  { name: "DaVinci", kind: "folder" },
];

/* ---------- The export dialog ---------- */

function ExportDialog({ onClose, onDone }: { onClose: () => void; onDone: (r: Result) => void }) {
  const id = useId();
  const [chosen, setChosen] = useState<string[]>(EXPORT_CLIPS.map((c) => c.id));
  const [target, setTarget] = useState<Target>("both");
  const [handles, setHandles] = useState(true);
  const [srt, setSrt] = useState(true);
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && step < 0 && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose, step]);

  useEffect(() => {
    if (step < 0 || done) return;
    const t = window.setTimeout(() => {
      if (step < STEPS.length - 1) setStep(step + 1);
      else {
        setDone(true);
        onDone({ target, clips: chosen, handles, srt });
      }
    }, 750);
    return () => window.clearTimeout(t);
  }, [step, done, onDone, target, chosen, handles, srt]);

  const clips = EXPORT_CLIPS.filter((c) => chosen.includes(c.id));
  const get = (kind: "xml" | "xmlD" | "srt") => {
    if (kind === "srt") return download("caption.srt", buildSrt(SAMPLE_CUES), "application/x-subrip");
    download(kind === "xml" ? "result.xml" : "resultForDaVinci.xml", buildXml(clips, kind === "xml" ? "premiere" : "davinci", handles), "application/xml");
  };

  const busy = step >= 0 && !done;
  const row = "flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-colors";
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} className="animate-fade-up max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-2xl border border-white/10 bg-[#141416] p-5 text-left shadow-[0_30px_80px_rgb(0_0_0/0.6)] motion-reduce:animate-none">
        <h3 id={`${id}-t`} className="m-0 text-lg leading-6 font-semibold text-white">
          Export to XML
        </h3>
        <p className="m-0 mt-1 text-xs leading-4 text-white/45">Simulated export: it builds two small sample files in your browser. Nothing is rendered or uploaded.</p>

        {step < 0 && (
          <>
            <fieldset className="m-0 mt-4 border-0 p-0">
              <legend className="mb-1.5 p-0 text-xs text-white/60">Clips ({clips.length} selected)</legend>
              <div className="flex flex-col gap-2">
                {EXPORT_CLIPS.map((c) => {
                  const on = chosen.includes(c.id);
                  return (
                    <button key={c.id} type="button" aria-pressed={on} onClick={() => setChosen((l) => (on ? l.filter((x) => x !== c.id) : [...l, c.id]))} className={`${row} ${on ? "border-white/40 bg-white/[0.08]" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"}`}>
                      <span className={`grid size-5 flex-none place-items-center rounded-md text-xs ${on ? "bg-white text-black" : "ring-1 ring-white/30"}`}>{on ? "✓" : ""}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element -- plain file in /public */}
                      <img src={`/export-to-xml/posters/${c.poster}.jpg`} alt="" className="h-9 w-14 flex-none rounded object-cover" />
                      <span className="min-w-0 flex-1 truncate text-sm text-white">{c.name}</span>
                      <span className="flex-none text-xs text-white/45">0:{c.seconds}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <fieldset className="m-0 mt-4 border-0 p-0">
              <legend className="mb-1.5 p-0 text-xs text-white/60">Editing software</legend>
              <div className="grid grid-cols-3 gap-2">
                {([["premiere", "Adobe Premiere Pro"], ["davinci", "DaVinci Resolve"], ["both", "Both"]] as const).map(([v, label]) => (
                  <button key={v} type="button" aria-pressed={target === v} onClick={() => setTarget(v)} className={`h-11 cursor-pointer rounded-xl border px-2 text-xs leading-4 font-medium transition-colors ${target === v ? "border-white bg-white/15 text-white" : "border-white/10 text-white/60 hover:text-white"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex flex-col gap-2 text-sm text-white/80">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={handles} onChange={(e) => setHandles(e.target.checked)} className="size-4 cursor-pointer accent-white" />
                Add 30 seconds to the start and end of each clip
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={srt} onChange={(e) => setSrt(e.target.checked)} className="size-4 cursor-pointer accent-white" />
                Include the SRT captions
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={onClose} className="h-10 cursor-pointer rounded-full border border-white/15 px-5 text-sm font-medium text-white hover:bg-white/10">
                Cancel
              </button>
              <button type="button" disabled={clips.length === 0} onClick={() => setStep(0)} className="h-10 cursor-pointer rounded-full bg-[#fafafa] px-5 text-sm font-semibold text-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-50">
                Export {clips.length || ""} {clips.length === 1 ? "clip" : "clips"}
              </button>
            </div>
          </>
        )}

        {busy && (
          <div className="mt-5" role="status" aria-live="polite">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-white transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </div>
            <ol className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
              {STEPS.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 text-sm ${i <= step ? "text-white" : "text-white/30"}`}>
                  <span className={`size-2 rounded-full ${i < step ? "bg-[#3dd68c]" : i === step ? "animate-pulse bg-white" : "bg-white/20"}`} />
                  {s}
                  {i === step ? "…" : ""}
                </li>
              ))}
            </ol>
          </div>
        )}

        {done && (
          <div className="mt-4" role="status">
            <p className="m-0 flex items-center gap-2 text-sm font-medium text-[#3dd68c]">
              <span className="grid size-5 place-items-center rounded-full bg-[#3dd68c] text-xs text-black">✓</span>
              Export complete (sample files)
            </p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
              {([
                ...(target !== "davinci" ? [["result.xml", "xml"] as const] : []),
                ...(target !== "premiere" ? [["resultForDaVinci.xml", "xmlD"] as const] : []),
                ...(srt ? [["caption.srt", "srt"] as const] : []),
              ]).map(([name, kind]) => {
                return (
                  <li key={name} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                    <span className="text-white/70">
                      <FileIcon kind="doc" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-white">{name}</span>
                    <button type="button" onClick={() => get(kind)} className="h-8 cursor-pointer rounded-full bg-[#fafafa] px-4 text-xs font-semibold text-black hover:bg-white">
                      Download
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="m-0 mt-3 text-[11px] leading-4 text-white/40">
              The XML is a small sample sequence ({clips.length} clip items{handles ? ", 30 second handles" : ""}). It has not been tested in Premiere Pro or DaVinci Resolve, and the video files it names are not included. The segments, audio and tutorials of a full export are not part of this demo.
            </p>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={onClose} className="h-10 cursor-pointer rounded-full border border-white/15 px-5 text-sm font-medium text-white hover:bg-white/10">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Block 1 visual: clip, Export XML button, Folder panel ---------- */

function ExportVisual() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const clips = EXPORT_CLIPS.filter((c) => result?.clips.includes(c.id));
  const grab = (k: "xml" | "xmlD" | "srt") => {
    if (!result) return;
    if (k === "srt") return download("caption.srt", buildSrt(SAMPLE_CUES), "application/x-subrip");
    download(k === "xml" ? "result.xml" : "resultForDaVinci.xml", buildXml(clips, k === "xml" ? "premiere" : "davinci", result.handles), "application/xml");
  };
  const ready = (e: Entry) => !!result && ((e.real === "xml" && result.target !== "davinci") || (e.real === "xmlD" && result.target !== "premiere") || (e.real === "srt" && result.srt));
  return (
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 h-[88%] w-[56%] overflow-hidden rounded-xl max-[420px]:w-[52%]">
        <ClipVideo {...cv("ap-desk")} className="size-full" />
      </div>
      <button ref={trigger} type="button" onClick={() => setOpen(true)} className="absolute bottom-[8%] left-[2%] flex h-11 w-[56%] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[rgb(40_40_44/0.8)] px-3 text-left text-xs font-medium text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-[rgb(70_70_76/0.85)] max-[420px]:w-[60%]">
        <span aria-hidden="true" className="grid size-5 flex-none place-items-center rounded bg-white/15 text-[9px] font-bold">
          CF
        </span>
        Export XML
      </button>
      <svg aria-hidden="true" viewBox="0 0 40 8" className="absolute top-[40%] left-[58%] w-[8%] text-white/30 max-[420px]:hidden">
        <path d="M0 4h34m0 0-4-3m4 3-4 3" fill="none" stroke="currentColor" strokeWidth="1.200" strokeDasharray="2 3" />
      </svg>
      <div className="absolute top-[6%] right-0 w-[40%] rounded-xl border border-white/10 bg-[#0f0f11]/95 p-2.5 shadow-[0_16px_50px_rgb(0_0_0/0.55)] max-[420px]:w-[46%]">
        <p className="m-0 mb-2 text-[11px] leading-4 font-semibold text-white">Folder</p>
        <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
          {FOLDER.map((f) => {
            const on = ready(f);
            const inner = (
              <>
                <FileIcon kind={f.kind} />
                <span className="w-full truncate text-center text-[9px] leading-3">{f.name}</span>
                {on && <span aria-hidden="true" className="absolute top-1 right-1 size-1.5 rounded-full bg-[#3dd68c]" />}
              </>
            );
            const cls = `relative flex flex-col items-center gap-1 rounded-lg border p-1.5 transition-colors ${on ? "cursor-pointer border-white/30 bg-white/10 text-white hover:bg-white/15" : "border-white/[0.06] bg-white/[0.03] text-white/55"}`;
            return (
              <li key={f.name}>
                {on && f.real ? (
                  <button type="button" onClick={() => grab(f.real!)} aria-label={`Download ${f.name}`} className={`${cls} w-full`}>
                    {inner}
                  </button>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="m-0 mt-2 text-[9px] leading-3 text-white/35">{result ? "Green files are real sample downloads." : "Press Export XML to build sample files."}</p>
      </div>
      {open && (
        <ExportDialog
          onClose={() => {
            setOpen(false);
            trigger.current?.focus();
          }}
          onDone={setResult}
        />
      )}
    </div>
  );
}

export function ExportBlock() {
  return (
    <Block tall title="Export clips to XML in 1 click" text="After project completion, you can download an XML folder with the XML file, SRT, original video segments, and tutorials. Press Export XML to build a sample one.">
      <ExportVisual />
    </Block>
  );
}
