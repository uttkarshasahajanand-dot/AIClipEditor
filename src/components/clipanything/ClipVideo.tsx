"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const clipSrc = (name: string) => `/clipanything/videos/${name}.mp4`;
export const clipPoster = (name: string) => `/clipanything/videos/${name}.jpg`;

/**
 * Lets a parent pause every clip inside it, for example the slides of a carousel
 * that are not the active one. Clips outside a gate are always allowed to play.
 */
export const PlaybackGate = createContext(true);

/* A page can hold many clips. Only a few play at once: the rest wait on their
   poster and take a slot as soon as another clip leaves the screen. */
const MAX_PLAYING = 8;
const slots = new Set<symbol>();
const waiting: { id: symbol; grant: () => void }[] = [];

function release(id: symbol) {
  slots.delete(id);
  const i = waiting.findIndex((w) => w.id === id);
  if (i >= 0) waiting.splice(i, 1);
  while (slots.size < MAX_PLAYING && waiting.length > 0) {
    const next = waiting.shift();
    if (next) {
      slots.add(next.id);
      next.grant();
    }
  }
}

/** Ask for a playing slot. `grant` runs now if one is free, else when one frees up. Returns a function that gives the slot back. */
function acquire(id: symbol, grant: () => void) {
  if (slots.size < MAX_PLAYING) {
    slots.add(id);
    grant();
  } else {
    waiting.push({ id, grant });
  }
  return () => release(id);
}

type Props = {
  /** File name without extension in public/clipanything/videos. */
  name: string;
  className?: string;
  /** Extra classes for the video element, for example an object-position. */
  videoClassName?: string;
  /** Full URLs, for clips stored outside public/clipanything/videos. */
  srcUrl?: string;
  posterUrl?: string;
  /** Set false to hold playback (a pause button, a hidden tab). */
  active?: boolean;
  /** When the token changes, jump to this fraction (0 to 1) of the clip. */
  seek?: { fraction: number; token: number };
  /** CSS object-position for the video and its poster, to crop a landscape clip to a vertical frame. */
  objectPosition?: string;
};

/**
 * A real stock clip that plays by itself, muted and looping, only while it is
 * on screen, its carousel slide is active and a playing slot is free. Nothing
 * downloads until it is near the viewport (the poster) and the clip itself is
 * requested the first time it is visible. The poster covers it until playback
 * starts, then fades out. Reduced motion keeps the poster.
 */
export function ClipVideo({ name, className = "", videoClassName = "", srcUrl, posterUrl, active = true, seek, objectPosition }: Props) {
  const src = srcUrl ?? clipSrc(name);
  const poster = posterUrl ?? clipPoster(name);
  const gate = useContext(PlaybackGate);
  const on = active && gate;
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px 0px" });
    const visIo = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    nearIo.observe(el);
    visIo.observe(el);
    return () => {
      nearIo.disconnect();
      visIo.disconnect();
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.defaultMuted = true;
    if (!visible || !on || reduced) {
      v.pause();
      return;
    }
    let cancelled = false;
    const play = () => {
      if (cancelled) return;
      if (!v.getAttribute("src")) v.src = src;
      void v.play().catch(() => {
        /* Autoplay blocked: retry on the first interaction with the page. */
        const retry = () => {
          document.removeEventListener("pointerdown", retry, true);
          document.removeEventListener("keydown", retry, true);
          if (!cancelled && v.paused) void v.play().catch(() => {});
        };
        document.addEventListener("pointerdown", retry, true);
        document.addEventListener("keydown", retry, true);
      });
    };
    const giveBack = acquire(Symbol("clip"), play);
    return () => {
      cancelled = true;
      giveBack();
      v.pause();
    };
  }, [visible, on, reduced, src]);

  const token = seek?.token;
  const fraction = seek?.fraction;
  useEffect(() => {
    const v = video.current;
    if (!v || token === undefined || fraction === undefined) return;
    const apply = () => {
      if (Number.isFinite(v.duration)) v.currentTime = fraction * v.duration;
    };
    if (v.readyState >= 1) apply();
    else v.addEventListener("loadedmetadata", apply, { once: true });
  }, [token, fraction]);

  return (
    <div ref={wrap} className={`relative overflow-hidden bg-[#18181b] ${className}`}>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={`absolute inset-0 size-full object-cover ${videoClassName}`}
      />
      {near && (
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          style={objectPosition ? { objectPosition } : undefined}
          className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ${videoClassName} ${started ? "opacity-0" : "opacity-100"}`}
        />
      )}
    </div>
  );
}
