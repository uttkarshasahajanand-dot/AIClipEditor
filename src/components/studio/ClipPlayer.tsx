"use client";

/* eslint-disable @next/next/no-img-element -- posters are small local files or data URLs */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ASPECTS, DEFAULT_STYLE, evenWords, type AspectKey, type CapLine, type CapStyle } from "@/lib/captions";
import { useT } from "@/lib/i18n";
import { fmtTime } from "@/lib/studio/media";
import { srcFor, useStudio } from "@/lib/studio/store";
import { Icon } from "./ui";

export type PlayerClip = {
  src: string;
  poster: string | null;
  thumb: string | null;
  start: number;
  end: number;
  aspect: AspectKey;
  layout: "fill" | "fit";
  focusX: number;
  captionsOn?: boolean;
  style?: CapStyle;
  lines?: CapLine[];
};

type Props = {
  clip: PlayerClip;
  className?: string;
  controls?: boolean;
  autoPlay?: boolean;
  /** When false the video is not mounted at all, so only the poster is shown. */
  active?: boolean;
  loop?: boolean;
  startMuted?: boolean;
  seek?: { t: number; token: number };
  onTime?: (t: number) => void;
  onVideo?: (v: HTMLVideoElement | null) => void;
  rounded?: string;
};

/**
 * Plays only the [start, end] range of a video, in the clip's aspect ratio,
 * with the caption style drawn live over it. Previews are CSS: the demo does
 * not render a new video file when you edit.
 */
export function ClipPlayer({ clip, className = "", controls = true, autoPlay = false, active = true, loop = true, startMuted = true, seek, onTime, onVideo, rounded = "rounded-xl" }: Props) {
  const { uploadUrl } = useStudio();
  const { t: tr } = useT();
  const url = srcFor(clip.src, uploadUrl);
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(startMuted);
  const [t, setT] = useState(clip.start);
  const dims = ASPECTS[clip.aspect];
  const style = clip.style ?? DEFAULT_STYLE;
  const mount = Boolean(url) && active;

  const setRef = useCallback(
    (el: HTMLVideoElement | null) => {
      ref.current = el;
      onVideo?.(el);
    },
    [onVideo],
  );

  // Keep the playhead inside the range when the trim changes.
  useEffect(() => {
    const v = ref.current;
    if (!v || v.readyState < 1) return;
    if (v.currentTime < clip.start || v.currentTime > clip.end) v.currentTime = clip.start;
  }, [clip.start, clip.end]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (autoPlay && active) void v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [autoPlay, active, url]);

  useEffect(() => {
    const v = ref.current;
    if (v && seek) {
      v.currentTime = Math.min(clip.end, Math.max(clip.start, seek.t));
      setT(v.currentTime);
    }
    // seek only reacts to its token
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seek?.token]);

  const onTimeUpdate = () => {
    const v = ref.current;
    if (!v) return;
    if (v.currentTime >= clip.end - 0.03) {
      if (loop) v.currentTime = clip.start;
      else {
        v.pause();
        v.currentTime = clip.end;
      }
    } else if (v.currentTime < clip.start - 0.2) v.currentTime = clip.start;
    setT(v.currentTime);
    onTime?.(v.currentTime);
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      if (v.currentTime >= clip.end - 0.05 || v.currentTime < clip.start) v.currentTime = clip.start;
      void v.play();
    } else v.pause();
  };

  const still = clip.thumb ?? clip.poster;
  const line = clip.captionsOn === false ? undefined : clip.lines?.find((l) => t >= l.s && t < l.e);
  const words = line ? (line.words?.length ? line.words : evenWords(line)) : [];
  const activeWord = words.findIndex((w) => t >= w.s && t < w.e);
  const pos: CSSProperties = style.position === "top" ? { top: "10%" } : style.position === "middle" ? { top: "50%", transform: "translateY(-50%)" } : { bottom: "13%" };

  return (
    <div className={`group/player relative w-full overflow-hidden bg-black ${rounded} ${className}`} style={{ aspectRatio: `${dims.w} / ${dims.h}`, containerType: "inline-size" }}>
      {clip.layout === "fit" && still && <img src={still} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-125 object-cover opacity-50 blur-2xl" />}
      {still && !(started && mount) && <img src={still} alt="" className="absolute inset-0 size-full object-cover" style={{ objectPosition: `${clip.focusX * 100}% 50%`, objectFit: clip.layout === "fit" ? "contain" : "cover" }} />}
      {mount && (
        <video
          ref={setRef}
          src={url ?? undefined}
          muted={muted}
          playsInline
          preload="metadata"
          aria-label={tr("player.preview")}
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = clip.start;
            setT(clip.start);
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPlaying={() => setStarted(true)}
          onTimeUpdate={onTimeUpdate}
          onClick={controls ? toggle : undefined}
          className={`absolute inset-0 size-full transition-opacity duration-300 ${started ? "opacity-100" : "opacity-0"}`}
          style={{ objectFit: clip.layout === "fit" ? "contain" : "cover", objectPosition: `${clip.focusX * 100}% 50%` }}
        />
      )}
      {!url && (controls ? (
        <div className="absolute inset-0 grid place-items-center bg-black/55 p-4 text-center">
          <p className="m-0 max-w-[18rem] text-[12.5px] leading-snug text-hm-ink/80">{tr("player.notLoaded")}</p>
        </div>
      ) : (
        <span className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-center font-mono text-[10px] w-max max-w-[88%] text-hm-ink/80 backdrop-blur-sm">{tr("player.sourceNotLoaded")}</span>
      ))}

      {url && line && words.length > 0 && (
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 m-0 px-[6cqw] text-center" style={{ ...pos, fontFamily: `${style.font}, sans-serif`, fontSize: `${(clip.aspect === "16:9" ? 4.4 : 7) * style.size}cqw`, lineHeight: 1.12, fontWeight: style.bold ? 800 : 500 }}>
          <span style={style.box ? { background: style.box, padding: "0.12em 0.4em", borderRadius: "0.3em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" } : undefined}>
          {style.mode === "plain" ? (
            <span style={{ color: style.color, textShadow: `0 0 ${0.25}em ${style.outline}, 0 2px 8px ${style.outline}` }}>{style.uppercase ? line.text.toUpperCase() : line.text}</span>
          ) : style.mode === "word" ? (
            <span style={{ color: style.highlight, textShadow: `0 2px 10px ${style.outline}` }}>{(style.uppercase ? words[Math.max(0, activeWord)]?.w.toUpperCase() : words[Math.max(0, activeWord)]?.w) ?? ""}</span>
          ) : (
            words.map((w, i) => (
              <span key={i} className="mx-[0.13em] inline-block transition-colors duration-150" style={{ color: i <= activeWord ? style.highlight : style.color, textShadow: `0 2px 10px ${style.outline}, 0 0 2px ${style.outline}` }}>
                {style.uppercase ? w.w.toUpperCase() : w.w}
              </span>
            ))
          )}
          </span>
        </p>
      )}

      {controls && url && (
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-3 pt-8 pb-2.5 opacity-100 transition-opacity duration-300 min-[1024px]:opacity-0 min-[1024px]:group-hover/player:opacity-100 min-[1024px]:group-focus-within/player:opacity-100">
          <button type="button" onClick={toggle} aria-label={playing ? tr("player.pause") : tr("player.play")} className="grid size-9 flex-none cursor-pointer place-items-center rounded-full bg-hm-ink/90 text-hm-bg">
            <Icon name={playing ? "pause" : "play"} className="size-4" />
          </button>
          <input
            type="range"
            aria-label={tr("player.playhead")}
            min={clip.start}
            max={clip.end}
            step={0.05}
            value={Math.min(clip.end, Math.max(clip.start, t))}
            onChange={(e) => {
              const v = ref.current;
              if (v) v.currentTime = Number(e.target.value);
            }}
            className="h-1 min-w-0 flex-1 cursor-pointer accent-[#D6C3A0]"
          />
          <span className="flex-none font-mono text-[10.5px] text-hm-ink/80">{fmtTime(Math.max(0, t - clip.start))}</span>
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? tr("player.unmute") : tr("player.mute")} className="grid size-8 flex-none cursor-pointer place-items-center rounded-full text-hm-ink/90 hover:bg-hm-ink/15">
            <Icon name={muted ? "mute" : "sound"} className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
