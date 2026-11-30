import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

/* Easing and timeline helpers for the choreographed product demos. */

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Progress (0..1) of `t` through the window [start, end]. */
export const seg = (t: number, start: number, end: number) => clamp01((t - start) / (end - start));

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const easeInOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;
export const easeOutBack = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

/** A keyframe: [time in seconds, value]. */
export type Keyframe = [number, number];

/**
 * Value of an animated property at time `t`, easing between consecutive
 * keyframes. Repeat a value on two keyframes to hold it.
 */
export function track(t: number, points: Keyframe[], ease: (x: number) => number = easeInOutCubic): number {
  const first = points[0];
  if (t <= first[0]) return first[1];
  for (let i = 0; i < points.length - 1; i++) {
    const [t0, v0] = points[i];
    const [t1, v1] = points[i + 1];
    if (t < t1) return lerp(v0, v1, ease(seg(t, t0, t1)));
  }
  return points[points.length - 1][1];
}

/** 0 to 1 envelope: fades in for `fadeIn` seconds from `start`, fades out for `fadeOut` seconds before `end`. */
export function envelope(t: number, start: number, end: number, fadeIn = 0.2, fadeOut = 0.2): number {
  return easeOutCubic(seg(t, start, start + fadeIn)) * (1 - easeOutCubic(seg(t, end - fadeOut, end)));
}

type PlayerOptions = {
  /** Run the loop. When false the last frame stays on screen. */
  playing: boolean;
  /** Loop length in seconds. */
  duration: number;
  /** Changing this restarts the loop from its first frame. */
  restartKey?: unknown;
  /** Time (seconds) shown as a still frame when reduced motion is on. */
  staticTime: number;
  /** Draws one frame. `t` is the time inside the loop, `cycle` counts completed loops. */
  frame: (t: number, cycle: number) => void;
};

/**
 * Drives a looping choreography with requestAnimationFrame. Frames are written
 * straight to the DOM by `frame`, so React does not re-render per frame.
 * The loop restarts whenever `playing` turns on or `restartKey` changes, stops
 * when `playing` turns off or the component unmounts, and shows a single still
 * frame when the visitor prefers reduced motion.
 */
export function usePlayer({ playing, duration, restartKey, staticTime, frame }: PlayerOptions) {
  const reduced = useReducedMotion();
  const frameRef = useRef(frame);

  useEffect(() => {
    frameRef.current = frame;
  });

  useEffect(() => {
    if (reduced) {
      frameRef.current(staticTime, 0);
      return;
    }
    if (!playing) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const cycle = Math.floor(elapsed / duration);
      frameRef.current(elapsed - cycle * duration, cycle);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, restartKey, reduced, staticTime]);

  return reduced;
}
