"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { CaptionsIcon, FilmIcon, WaveformIcon } from "@/components/ui/icons";
import { SceneArt } from "@/components/visuals/SceneArt";
import { noise } from "@/lib/noise";
import { DURATION, clamp, fmt, type CaptionLine, type Segment, type Tool } from "./model";

const wave = noise(130, 0.71, 16, 100);
const ticks = Array.from({ length: 8 }, (_, i) => i * 5);

const pct = (seconds: number) => `${(seconds / DURATION) * 100}%`;

type TimelineProps = {
  segments: Segment[];
  lines: CaptionLine[];
  time: number;
  tool: Tool;
  selectedSegment: string;
  onSeek: (time: number) => void;
  onSelectSegment: (id: string) => void;
  onSplit: (id: string, time: number) => void;
  onTrim: (id: string, time: number) => void;
};

function TrackLabel({ icon, children, className }: { icon: ReactNode; children: string; className: string }) {
  return (
    <div className={`flex items-center gap-2 text-[12px] font-medium text-white/50 ${className}`}>
      {icon}
      <span className="max-sm:sr-only">{children}</span>
    </div>
  );
}

/** Highlights the track that the active tool works on. */
const focusRing = (on: boolean) => (on ? "ring-2 ring-[#a78bfa]/70" : "ring-1 ring-white/10");

export function Timeline({
  segments,
  lines,
  time,
  tool,
  selectedSegment,
  onSeek,
  onSelectSegment,
  onSplit,
  onTrim,
}: TimelineProps) {
  const tracksRef = useRef<HTMLDivElement>(null);

  const timeFromEvent = (event: MouseEvent): number | null => {
    const el = tracksRef.current;
    if (!el || event.detail === 0) return null; // keyboard "click"
    const rect = el.getBoundingClientRect();
    return clamp(((event.clientX - rect.left) / rect.width) * DURATION, 0, DURATION - 0.01);
  };

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const segEl = target.closest<HTMLElement>("[data-seg]");
    const capEl = target.closest<HTMLElement>("[data-cap]");
    const t = timeFromEvent(event);

    if (segEl) {
      const seg = segments.find((s) => s.id === segEl.dataset.seg);
      if (!seg) return;
      const at = t ?? seg.start;
      if (tool === "split") {
        onSplit(seg.id, at);
      } else if (tool === "trim" && seg.id === selectedSegment) {
        onTrim(seg.id, at);
      } else {
        onSelectSegment(seg.id);
        onSeek(at);
      }
      return;
    }
    if (capEl) {
      const line = lines.find((l) => String(l.id) === capEl.dataset.cap);
      if (line) onSeek(line.start);
      return;
    }
    if (t !== null) onSeek(t);
  };

  return (
    <div className="rounded-2xl bg-black/40 p-3 ring-1 ring-white/10 sm:p-4">
      <div className="grid grid-cols-[auto_1fr] gap-x-3">
        {/* Labels */}
        <div className="flex flex-col gap-2 pt-7">
          <TrackLabel icon={<FilmIcon />} className="h-14">Video</TrackLabel>
          <TrackLabel icon={<WaveformIcon />} className="h-10">Audio</TrackLabel>
          <TrackLabel icon={<CaptionsIcon />} className="h-9">Captions</TrackLabel>
        </div>

        {/* Ruler and tracks share one positioned box so the playhead spans them. */}
        <div ref={tracksRef} onClick={onClick} className="relative cursor-pointer select-none">
          <div className="relative h-5" aria-hidden="true">
            {ticks.map((t) => (
              <span
                key={t}
                className={`absolute top-0 text-[11px] text-white/40 tabular-nums ${t % 10 ? "max-sm:hidden" : ""}`}
                style={{ left: pct(t) }}
              >
                {fmt(t)}
              </span>
            ))}
          </div>

          <div className="mt-2 flex flex-col gap-2">
            {/* Video clips */}
            <div className={`relative h-14 rounded-lg bg-white/[0.04] transition-shadow duration-200 ${focusRing(tool === "trim" || tool === "split")}`}>
              {segments.map((seg, i) => {
                const selected = seg.id === selectedSegment;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    data-seg={seg.id}
                    aria-label={`Clip ${i + 1}, ${fmt(seg.start)} to ${fmt(seg.end)}`}
                    aria-pressed={selected}
                    className={`absolute inset-y-0 overflow-hidden rounded-md border-2 text-left transition-[border-color,filter] duration-200 ${
                      selected ? "border-[#a78bfa]" : "border-black/70 hover:brightness-125"
                    }`}
                    style={{ left: pct(seg.start), width: pct(seg.end - seg.start) }}
                  >
                    <span className="flex size-full">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <span key={n} className="min-w-[44px] flex-1 overflow-hidden">
                          <SceneArt scene={seg.scene} align={seg.align} />
                        </span>
                      ))}
                    </span>
                    <span className="absolute top-1 left-1.5 rounded bg-black/65 px-1 text-[10px] font-medium text-white">
                      {i + 1}
                    </span>
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-white/80" />
                    <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 bg-white/80" />
                  </button>
                );
              })}
            </div>

            {/* Audio waveform */}
            <div className={`flex h-10 items-center gap-px rounded-lg bg-white/[0.04] px-1.5 transition-shadow duration-200 sm:gap-[2px] ${focusRing(tool === "audio")}`}>
              {wave.map((h, i) => {
                const played = (i / wave.length) * DURATION < time;
                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`flex-1 rounded-full ${played ? "bg-[#c4b0ff]" : "bg-white/30"} ${i % 2 ? "max-sm:hidden" : ""}`}
                    style={{ height: `${h}%` }}
                  />
                );
              })}
            </div>

            {/* Captions */}
            <div className={`relative h-9 rounded-lg bg-white/[0.04] transition-shadow duration-200 ${focusRing(tool === "captions")}`}>
              {lines.map((line) => {
                const active = time >= line.start && time < line.end;
                return (
                  <button
                    key={line.id}
                    type="button"
                    data-cap={line.id}
                    aria-label={`Caption: ${line.text}`}
                    className={`absolute inset-y-1 truncate rounded-md border px-2 text-left text-[11px] font-medium transition-colors duration-200 ${
                      active
                        ? "border-[#a78bfa] bg-accent/60 text-white"
                        : "border-[#a78bfa]/40 bg-accent/25 text-white/75 hover:bg-accent/40"
                    }`}
                    style={{ left: pct(line.start), width: `calc(${pct(line.end - line.start)} - 2px)` }}
                  >
                    {line.text}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Playhead */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 z-10 -translate-x-1/2"
            style={{ left: pct(time) }}
          >
            <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-black tabular-nums">
              {fmt(time)}
            </span>
            <span className="absolute top-5 bottom-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgb(255_255_255/0.45)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
