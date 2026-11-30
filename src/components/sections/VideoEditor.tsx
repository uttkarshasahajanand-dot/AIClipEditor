"use client";

import { useEffect, useRef, useState } from "react";
import { swatches, styleOptions, renderWord } from "@/components/sections/AiCaptions";
import { Button } from "@/components/ui/Button";
import { DemoCard } from "@/components/ui/DemoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Segmented } from "@/components/ui/Segmented";
import { Preview } from "./editor/Preview";
import { Timeline } from "./editor/Timeline";
import { Toolbar } from "./editor/Toolbar";
import {
  DURATION,
  MAX_SEGMENTS,
  MIN_SEGMENT,
  clamp,
  fmt,
  initialDoc,
  lineAt,
  type AspectRatio,
  type Doc,
  type Resolution,
  type Tool,
} from "./editor/model";

const hints: Record<Tool, string> = {
  trim: "Trim: select a clip, then click inside it to end the clip at that point.",
  split: "Split: click a clip on the timeline to cut it in two at that point.",
  crop: "Crop: pick an aspect ratio in the export bar and the preview reframes.",
  captions: "Captions: edit the text on the left and restyle it on the right.",
  audio: "Audio: the waveform is your voice track. Audio tools are not active in this preview.",
};

const panel = "rounded-2xl bg-black/40 p-4 ring-1 transition-shadow duration-200 sm:p-5";
const ring = (on: boolean) => (on ? "ring-2 ring-[#a78bfa]/70" : "ring-white/10");

export function VideoEditor() {
  const [doc, setDoc] = useState<Doc>(initialDoc);
  const [past, setPast] = useState<Doc[]>([]);
  const [future, setFuture] = useState<Doc[]>([]);
  const lastKey = useRef<string | null>(null);

  const [tool, setTool] = useState<Tool>("captions");
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState("a");
  const [notice, setNotice] = useState<string | null>(null);

  const [ratio, setRatio] = useState<AspectRatio>("9:16");
  const [resolution, setResolution] = useState<Resolution>("1080p");
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // Advance the playhead while "playing" and loop at the end.
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTime((t) => (t + 0.1 >= DURATION ? 0 : t + 0.1));
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  /** Applies a change and records the previous state for undo. Same-key edits coalesce. */
  const edit = (patch: Partial<Doc>, key?: string) => {
    if (!(key && lastKey.current === key)) setPast((p) => [...p.slice(-29), doc]);
    lastKey.current = key ?? null;
    setFuture([]);
    setDoc({ ...doc, ...patch });
  };

  const undo = () => {
    const previous = past[past.length - 1];
    if (!previous) return;
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [doc, ...f]);
    setDoc(previous);
    lastKey.current = null;
  };

  const redo = () => {
    const next = future[0];
    if (!next) return;
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, doc]);
    setDoc(next);
    lastKey.current = null;
  };

  const seek = (t: number) => setTime(clamp(t, 0, DURATION - 0.01));

  const split = (id: string, at: number) => {
    const index = doc.segments.findIndex((s) => s.id === id);
    const seg = doc.segments[index];
    if (!seg) return;
    if (doc.segments.length >= MAX_SEGMENTS) {
      setNotice("That's the most clips this preview supports.");
      return;
    }
    if (at - seg.start < MIN_SEGMENT || seg.end - at < MIN_SEGMENT) {
      setNotice(`Pick a point at least ${MIN_SEGMENT}s from the clip edges.`);
      return;
    }
    const first = { ...seg, id: `${seg.id}a`, end: at };
    const second = { ...seg, id: `${seg.id}b`, start: at };
    edit({ segments: [...doc.segments.slice(0, index), first, second, ...doc.segments.slice(index + 1)] });
    setSelectedSegment(first.id);
    setNotice(null);
  };

  const trim = (id: string, at: number) => {
    const seg = doc.segments.find((s) => s.id === id);
    if (!seg) return;
    if (at - seg.start < MIN_SEGMENT || at >= seg.end - 0.5) {
      setNotice(`Click inside the clip, at least ${MIN_SEGMENT}s from its start.`);
      return;
    }
    edit({ segments: doc.segments.map((s) => (s.id === id ? { ...s, end: at } : s)) });
    setNotice(null);
  };

  const chooseTool = (next: Tool) => {
    setTool(next);
    setNotice(null);
  };

  const activeLine = lineAt(doc.lines, time);

  const onExport = () =>
    setExportMessage(
      `Demo only: export isn't connected yet, so no video was created. (Selected: ${resolution}, ${ratio})`,
    );

  return (
    <section
      id="editor"
      aria-labelledby="video-editor-title"
      className="scroll-mt-24 py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="video-editor-title"
            eyebrow="Video editor"
            title="Polish every clip in a few clicks"
            description="Trim, split, caption and reframe in one place. Change anything and the preview updates right away, so you always see what you will share."
          />
        </Reveal>

        <Reveal className="mt-12 sm:mt-14" delay={100}>
          <DemoCard className="p-3 sm:p-4">
            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 px-2 pb-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
              </div>
              <span className="truncate text-[13px] text-white/50">Sample project · Clip 1</span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-medium text-white/80 ring-1 ring-white/10">
                <span className={`size-1.5 rounded-full ${playing ? "animate-pulse-ring bg-[#42e86b]" : "bg-white/40"}`} />
                {playing ? "Playing" : "Paused"}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <Toolbar
                  tool={tool}
                  onTool={chooseTool}
                  canUndo={past.length > 0}
                  canRedo={future.length > 0}
                  onUndo={undo}
                  onRedo={redo}
                />
                <p role="status" className="mt-2 min-h-5 px-1 text-[13px] text-white/50">
                  {notice ?? hints[tool]}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[280px_minmax(0,1fr)_300px]">
                {/* Caption text editor */}
                <div className={`${panel} order-2 lg:order-none ${ring(tool === "captions")}`}>
                  <h3 className="text-[15px] font-semibold text-white">Captions</h3>
                  <p className="mt-1 text-[12px] text-white/45">Edit any line. The preview updates as you type.</p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {doc.lines.map((line) => {
                      const active = activeLine?.id === line.id;
                      return (
                        <li key={line.id}>
                          <label className="sr-only" htmlFor={`caption-line-${line.id}`}>
                            Caption {line.id}
                          </label>
                          <div
                            className={`flex items-start gap-2.5 rounded-xl p-2.5 ring-1 transition-colors duration-200 ${
                              active ? "bg-white/[0.09] ring-[#a78bfa]/70" : "bg-white/[0.04] ring-white/10"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => seek(line.start)}
                              className="mt-1 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-white/65 tabular-nums transition-colors hover:bg-white/20 hover:text-white"
                              aria-label={`Jump to ${fmt(line.start)}`}
                            >
                              {fmt(line.start)}
                            </button>
                            <textarea
                              id={`caption-line-${line.id}`}
                              rows={2}
                              value={line.text}
                              onFocus={() => seek(line.start)}
                              onChange={(e) =>
                                edit(
                                  {
                                    lines: doc.lines.map((l) =>
                                      l.id === line.id ? { ...l, text: e.target.value } : l,
                                    ),
                                  },
                                  `text-${line.id}`,
                                )
                              }
                              className="min-h-[44px] w-full resize-none bg-transparent text-[14px] leading-snug text-white focus:outline-none"
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Preview */}
                <div className="order-1 min-w-0 md:col-span-2 lg:order-none lg:col-span-1">
                  <Preview
                    doc={doc}
                    time={time}
                    playing={playing}
                    ratio={ratio}
                    onTogglePlay={() => setPlaying((p) => !p)}
                    onSeek={seek}
                  />
                </div>

                {/* Caption style controls */}
                <div className={`${panel} order-3 lg:order-none ${ring(tool === "captions")}`}>
                  <h3 className="text-[15px] font-semibold text-white">Style</h3>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {styleOptions.map((option) => {
                      const active = option.id === doc.style;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => edit({ style: option.id })}
                          className={`flex h-[64px] flex-col items-center justify-center gap-1.5 rounded-lg px-1 ring-1 transition-[background-color,box-shadow] duration-200 ${
                            active
                              ? "bg-white/[0.1] ring-2 ring-white"
                              : "bg-white/[0.05] ring-white/10 hover:bg-white/[0.08]"
                          }`}
                        >
                          <span className="leading-none" style={{ fontSize: 12 }}>
                            {renderWord(option.id, "Aa", option.id !== "clean", doc.highlight)}
                          </span>
                          <span className="text-[11px] text-white/55">{option.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <h4 className="mt-5 text-[12px] font-medium text-white/55">Highlight color</h4>
                  <div className="mt-2.5 flex gap-2.5" role="radiogroup" aria-label="Highlight color">
                    {swatches.map((swatch) => (
                      <button
                        key={swatch.value}
                        type="button"
                        role="radio"
                        aria-checked={swatch.value === doc.highlight}
                        aria-label={swatch.name}
                        onClick={() => edit({ highlight: swatch.value })}
                        className={`size-8 rounded-full ring-offset-2 ring-offset-[#171718] transition-transform duration-200 hover:scale-110 ${
                          swatch.value === doc.highlight ? "ring-2 ring-white" : "ring-1 ring-white/20"
                        }`}
                        style={{ background: swatch.value }}
                      />
                    ))}
                  </div>

                  <label
                    htmlFor="editor-caption-size"
                    className="mt-5 flex items-center justify-between text-[12px] font-medium text-white/55"
                  >
                    Font size
                    <span className="text-white/80 tabular-nums">{doc.size}px</span>
                  </label>
                  <input
                    id="editor-caption-size"
                    type="range"
                    min={16}
                    max={34}
                    value={doc.size}
                    onChange={(e) => edit({ size: Number(e.target.value) }, "size")}
                    className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#a78bfa]"
                  />

                  <h4 className="mt-5 mb-2.5 text-[12px] font-medium text-white/55">Position</h4>
                  <Segmented
                    label="Caption position"
                    value={doc.position}
                    onChange={(position) => edit({ position })}
                    options={[
                      { value: "top", label: "Top" },
                      { value: "middle", label: "Middle" },
                      { value: "bottom", label: "Bottom" },
                    ]}
                  />
                </div>
              </div>

              <Timeline
                segments={doc.segments}
                lines={doc.lines}
                time={time}
                tool={tool}
                selectedSegment={selectedSegment}
                onSeek={seek}
                onSelectSegment={setSelectedSegment}
                onSplit={split}
                onTrim={trim}
              />

              {/* Export bar */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-black/40 p-4 ring-1 transition-shadow duration-200 ${ring(tool === "crop")}`}
              >
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-medium text-white/55">Resolution</span>
                    <Segmented
                      label="Export resolution"
                      value={resolution}
                      onChange={setResolution}
                      options={[
                        { value: "720p", label: "720p" },
                        { value: "1080p", label: "1080p" },
                      ]}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-medium text-white/55">Aspect ratio</span>
                    <Segmented
                      label="Aspect ratio"
                      value={ratio}
                      onChange={setRatio}
                      options={[
                        { value: "9:16", label: "9:16" },
                        { value: "1:1", label: "1:1" },
                        { value: "4:5", label: "4:5" },
                        { value: "16:9", label: "16:9" },
                      ]}
                    />
                  </div>
                </div>
                <Button size="lg" shape="rounded" className="h-11 max-sm:w-full" onClick={onExport}>
                  Export clip
                </Button>
                <p
                  role="status"
                  className={`w-full text-[13px] leading-relaxed text-[#d4c5ff] transition-opacity duration-200 ${
                    exportMessage ? "opacity-100" : "hidden opacity-0"
                  }`}
                >
                  {exportMessage}
                </p>
              </div>

              <p className="px-1 text-[12px] leading-relaxed text-white/35">
                Interactive preview of the ClipForge editor with sample content. Exporting is a demo and does not create a video.
              </p>
            </div>
          </DemoCard>
        </Reveal>
      </div>
    </section>
  );
}
