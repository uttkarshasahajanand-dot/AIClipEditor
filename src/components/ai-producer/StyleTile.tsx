"use client";

/* eslint-disable @next/next/no-img-element -- poster images are plain files in /public */

import { useEffect, useRef, useState } from "react";
import type { StyleDef } from "./styles-data";

type Props = {
  style: StyleDef;
  selected: boolean;
  muted: boolean;
  infoOpen: boolean;
  onRecreate: () => void;
  onToggleMute: () => void;
  onToggleInfo: () => void;
};

const ease = "ease-[cubic-bezier(.25,1,.5,1)]";

/**
 * One gallery card: a 9:16 tile with a 12px radius whose preview video fills
 * the frame. The clip plays by itself, muted and looping, whenever the card is
 * on screen, with several cards playing at once. It pauses when the card
 * scrolls away and resumes from the same spot when it returns (no restart).
 *
 * Loading is lazy: nothing is requested until the card is near the screen
 * (then only the poster); the clip's source is attached the first time the
 * card is actually visible, so off-screen cards download no video. If the
 * browser blocks autoplay, playback starts on the visitor's first interaction
 * with the page. Visitors who prefer reduced motion get the poster only.
 *
 * Recreate and the mute control stay visible and never interrupt playback.
 * A card with no video shows a plain "preview not added yet" frame, never a
 * still or animation pretending to be a video.
 */
export function StyleTile({ style, selected, muted, infoOpen, onRecreate, onToggleMute, onToggleInfo }: Props) {
  const ref = useRef<HTMLLIElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const clip = style.video;

  /* Near the screen: allow the poster to load. At least a quarter visible: play. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "200px 0px" });
    const visIo = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    nearIo.observe(el);
    visIo.observe(el);
    return () => {
      nearIo.disconnect();
      visIo.disconnect();
    };
  }, []);

  /* Play while visible, pause while not. Attach the source only when first needed. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !clip) return;
    v.defaultMuted = true;
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    if (!v.getAttribute("src")) v.src = clip.src;
    let cancelled = false;
    const kick = () => {
      if (cancelled) return;
      void v.play().catch(() => {
        /* Autoplay blocked: try again on the first interaction with the page. */
        const retry = () => {
          document.removeEventListener("pointerdown", retry, true);
          document.removeEventListener("keydown", retry, true);
          if (!cancelled && v.paused) void v.play().catch(() => {});
        };
        document.addEventListener("pointerdown", retry, true);
        document.addEventListener("keydown", retry, true);
      });
    };
    kick();
    return () => {
      cancelled = true;
    };
  }, [visible, clip]);

  return (
    <li
      ref={ref}
      className={`group relative aspect-[9/16] overflow-hidden rounded-xl bg-white/5 ${selected ? "ring-2 ring-white" : ""}`}
    >
      <div className={`size-full transition-transform duration-300 ${ease} group-focus-within:scale-[1.04] group-hover:scale-[1.04] motion-reduce:transition-none`}>
        {clip ? (
          <>
            <video
              ref={videoRef}
              muted={muted}
              loop
              playsInline
              preload="none"
              onPlaying={() => setStarted(true)}
              aria-hidden="true"
              tabIndex={-1}
              className="absolute inset-0 size-full object-cover"
            />
            {near && (
              <img
                src={clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-200 ${started ? "opacity-0" : "opacity-100"}`}
              />
            )}
          </>
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 bg-[linear-gradient(180deg,#1b1b1b,#0e0e0e)] px-4 text-center">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-white/35">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M9 4v16M15 4v16M4 9h5M15 9h5M4 15h5M15 15h5" />
            </svg>
            <span className="text-xs leading-4 text-white/45">Preview video not added yet</span>
          </div>
        )}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent to-black/75" />

      <button
        type="button"
        aria-label={`${style.name}: ${selected ? "remove as reference" : "use as reference"}`}
        onClick={onRecreate}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:outline-white"
      />

      <button
        type="button"
        aria-label={`About ${style.name}`}
        aria-expanded={infoOpen}
        onClick={onToggleInfo}
        className="absolute top-2.5 left-2.5 z-[1] grid size-8 cursor-pointer place-items-center rounded-full bg-[#444]/50 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:bg-[#444]/80"
      >
        i
      </button>
      {clip && (
        <button
          type="button"
          aria-label={muted ? "Unmute previews" : "Mute previews"}
          aria-pressed={!muted}
          onClick={onToggleMute}
          className="absolute top-2.5 right-2.5 z-[1] grid size-8 cursor-pointer place-items-center rounded-full bg-[#444]/50 text-white backdrop-blur-md transition-colors duration-200 hover:bg-[#444]/80"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10v4h3.500L12 18V6L7.500 10Z" />
            {muted ? <path d="m16 9.500 4 5m0-5-4 5" /> : <path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" />}
          </svg>
        </button>
      )}

      {infoOpen && (
        <div className="pointer-events-none absolute inset-x-2 top-12 z-[2] max-h-[60%] overflow-y-auto rounded-lg bg-black/80 p-2.5 text-xs leading-[1.4] text-white/90 backdrop-blur-md">
          <p className="m-0 mb-1 font-semibold text-white">{style.name}</p>
          {style.description}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-2 bottom-2 z-[1] flex flex-col gap-1.5">
        <h3 className="m-0 text-sm leading-[17px] font-semibold text-white">{style.name}</h3>
        <p className="m-0 line-clamp-2 hidden text-xs leading-4 text-white/70 group-focus-within:block group-hover:block">
          {style.description}
        </p>
        <button
          type="button"
          onClick={onRecreate}
          className={`pointer-events-auto inline-flex h-[38px] w-full cursor-pointer items-center justify-center rounded-[10px] px-3 text-sm leading-[17px] font-medium transition-colors duration-200 ease-[ease] ${
            selected ? "bg-white/20 text-white" : "bg-white text-black hover:bg-[#e0e0e0]"
          }`}
        >
          {selected ? "Selected" : "Recreate"}
        </button>
      </div>
    </li>
  );
}
