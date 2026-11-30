"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Maps p from the range [a, b] onto 0..1. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * How far through a tall section the page has scrolled: 0 when its top reaches
 * the top of the screen, 1 when its bottom reaches the bottom. Updates at most
 * once per frame. Always 1 under reduced motion, so the finished picture shows.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const reduced = useReducedMotion();
  const [p, setP] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const v = total > 0 ? clamp(-r.top / total) : 0;
      setP((prev) => (Math.abs(prev - v) > 0.002 ? v : prev));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, reduced]);
  return reduced ? 1 : p;
}

/** True once the element has been on screen. */
export function useSeen<T extends HTMLElement>(threshold = 0.25): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/** Pointer position over an element as -1..1 on each axis, for gentle parallax. Stays 0 on touch screens and under reduced motion. */
export function usePointer(ref: RefObject<HTMLElement | null>): { x: number; y: number } {
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    let next = { x: 0, y: 0 };
    const flush = () => {
      raf = 0;
      setPos(next);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      next = { x: clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1), y: clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1) };
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const leave = () => {
      next = { x: 0, y: 0 };
      if (!raf) raf = requestAnimationFrame(flush);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, reduced]);
  return pos;
}

/** A looping counter that runs only while its element is on screen. */
export function useLoop(ref: RefObject<HTMLElement | null>, ms: number, length: number): number {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(Boolean(e?.isIntersecting)), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  useEffect(() => {
    if (!on || reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [on, reduced, ms, length]);
  return i;
}
