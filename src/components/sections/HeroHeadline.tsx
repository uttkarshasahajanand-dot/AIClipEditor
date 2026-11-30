"use client";

import { useEffect, useRef } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";

const PHRASES = ["viral-ready clips", "scroll-stopping Reels", "a polished interview", "a week of posts", "brand presence"];
const TAIL = "in minutes";

/* Motion measured on the reference: a new phrase every 2500ms, each swap 560ms
   with the phrases travelling 44% of the line, and the pill width following
   the phrase on its own 420ms curve. */
const PERIOD = 2500;
const DUR = 560;
const TRAVEL = 44;
const EASE = "cubic-bezier(.33,0,.15,1)";
const WDUR = 420;
const WEASE = "cubic-bezier(.4,0,.2,1)";
const MAX_FS = 60;

/**
 * Headline with a rotating phrase inside a pill, as on the reference. The
 * rotation writes straight to the DOM (no React renders), pauses while the tab
 * is hidden, and is off for visitors who prefer reduced motion. The font size
 * is fitted so the widest line always fits (60px at most, 24px on phones).
 * The pill is filled with a muted, looping stock clip (see public/homepage/SOURCES.md).
 */
export function HeroHeadline() {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const lineARef = useRef<HTMLSpanElement>(null);
  const lineBRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const h1 = h1Ref.current;
    const pill = pillRef.current;
    const lineA = lineARef.current;
    const lineB = lineBRef.current;
    if (!h1 || !pill || !lineA || !lineB) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const measure = document.createElement("span");
    measure.setAttribute("aria-hidden", "true");
    measure.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;pointer-events:none";
    document.body.appendChild(measure);

    const textW = (text: string, fs: number) => {
      const cs = getComputedStyle(lineA);
      measure.style.fontFamily = cs.fontFamily;
      measure.style.fontWeight = cs.fontWeight;
      measure.style.letterSpacing = "-0.04em";
      measure.style.fontSize = `${fs}px`;
      measure.textContent = text;
      return measure.getBoundingClientRect().width;
    };
    const padX = () => {
      const cs = getComputedStyle(pill);
      return parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    };
    const widthFor = (text: string) => {
      const fs = parseFloat(getComputedStyle(lineA).fontSize);
      return Math.ceil(textW(text, fs)) + padX() + 2;
    };

    /* Desktop and tablet: the widest line at 60px must fit the headline width, else shrink. */
    const fit = () => {
      h1.style.fontSize = "";
      const mobile = mobileQuery.matches;
      const cap = mobile ? parseFloat(getComputedStyle(h1).fontSize) : MAX_FS;
      const widest = Math.max(...PHRASES.map((p) => textW(p, cap)));
      const avail = (h1.parentElement?.clientWidth ?? h1.clientWidth) - 1;
      const pillW = widest + (padX() / parseFloat(getComputedStyle(lineA).fontSize)) * cap;
      /* The pill, the gap and the tail share one line at every width, so all three must fit. */
      const gap = 0.2 * cap;
      const s = Math.min(
        (avail - 2) / (pillW + gap + textW(TAIL, cap)),
        avail / textW("Turn any footage into", cap),
      );
      const fs = s < 1 ? Math.floor(cap * s * 10) / 10 : cap;
      if (!mobile || fs < cap) h1.style.fontSize = `${fs}px`;
    };

    const lines = [lineA, lineB];
    let idx = 0;
    let front = 0;
    let busy = false;
    let refit = false;
    let timer = 0;
    let settle = 0;
    let raf = 0;
    let lastW = window.innerWidth;

    const sizeNow = () => {
      pill.style.transition = "none";
      pill.style.width = `${widthFor(PHRASES[idx])}px`;
      void pill.offsetWidth;
      pill.style.transition = "";
    };
    const layout = () => {
      fit();
      sizeNow();
    };

    const schedule = (delay: number) => {
      window.clearTimeout(timer);
      if (document.hidden || reduced) return;
      timer = window.setTimeout(go, delay);
    };

    const go = () => {
      if (busy) return;
      busy = true;
      const next = (idx + 1) % PHRASES.length;
      const cur = lines[front];
      const inc = lines[1 - front];

      inc.textContent = PHRASES[next];
      inc.style.transition = "none";
      inc.style.transform = `translateY(${TRAVEL}%)`;
      inc.style.opacity = "0";
      cur.style.transition = "none";
      cur.style.transform = "translateY(0)";
      cur.style.opacity = "1";

      /* Never narrower than the phrase on screen: grow first, shrink after. */
      const wNow = parseFloat(pill.style.width) || pill.getBoundingClientRect().width;
      const wNext = widthFor(PHRASES[next]);
      const grow = wNext >= wNow;
      const wDur = grow ? Math.min(WDUR, Math.round(DUR * 0.5)) : WDUR;
      const wDelay = grow ? 0 : Math.round(DUR * 0.45);
      pill.style.transition = `width ${wDur}ms ${WEASE} ${wDelay}ms`;
      pill.style.width = `${wNext}px`;

      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          const fadeOut = Math.round(DUR * 0.4);
          const fadeIn = Math.round(DUR * 0.46);
          const inDelay = Math.round(DUR * 0.5);
          cur.style.transition = `transform ${DUR}ms ${EASE}, opacity ${fadeOut}ms linear`;
          inc.style.transition = `transform ${DUR}ms ${EASE}, opacity ${fadeIn}ms linear ${inDelay}ms`;
          cur.style.transform = `translateY(-${TRAVEL}%)`;
          cur.style.opacity = "0";
          inc.style.transform = "translateY(0)";
          inc.style.opacity = "1";
        });
      });

      settle = window.setTimeout(() => {
        cur.style.transition = "none";
        cur.style.opacity = "0";
        inc.style.transition = "none";
        cur.textContent = "";
        cur.setAttribute("aria-hidden", "true");
        inc.removeAttribute("aria-hidden");
        front = 1 - front;
        idx = next;
        busy = false;
        if (refit) {
          refit = false;
          layout();
        }
        schedule(Math.max(120, PERIOD - (DUR + 40)));
      }, DUR + 40);
    };

    const relayout = () => {
      if (!h1.clientWidth) return;
      if (busy) refit = true;
      else layout();
    };
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(relayout);
    };
    const onVisibility = () => {
      if (document.hidden) window.clearTimeout(timer);
      else if (!busy) schedule(Math.max(120, PERIOD - (DUR + 40)));
    };

    lineB.textContent = "";
    lineB.style.opacity = "0";
    layout();
    pill.setAttribute("data-ready", "");
    sizeNow();
    schedule(Math.max(120, PERIOD - (DUR + 40)));

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    void document.fonts?.ready.then(relayout);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      measure.remove();
    };
  }, []);

  return (
    <div className="w-full [container-type:inline-size]">
      <h1
        ref={h1Ref}
        className="m-0 flex w-full flex-col items-center gap-[0.2em] text-[min(60px,5cqw)] leading-[0.96333] font-semibold tracking-[-0.04em] whitespace-nowrap text-white max-[767px]:text-[24px]"
      >
        <span className="block">Turn any footage into</span>
        <span className="flex items-center justify-center gap-[0.2em]">
          <span
            ref={pillRef}
            className="hh-pill relative isolate flex flex-none items-center justify-center overflow-hidden rounded-full bg-[#101416] px-[0.5em] pt-[0.2667em] pb-[0.3427em]"
          >
            <span aria-hidden="true" className="absolute inset-0 z-0">
              <ClipVideo name="pill" srcUrl="/homepage/videos/pill.mp4" posterUrl="/homepage/posters/pill.jpg" className="size-full" />
              <span className="absolute inset-0 bg-black/50" />
            </span>
            <span ref={stageRef} className="hh-stage relative z-[2] -mt-[0.1em] -mb-[0.16667em] flex h-[1.23em] items-center justify-center overflow-hidden">
              <span ref={lineARef} className="hh-line block whitespace-nowrap">
                {PHRASES[0]}
              </span>
              <span ref={lineBRef} aria-hidden="true" className="hh-line hidden whitespace-nowrap" />
            </span>
          </span>
          <span className="block whitespace-nowrap">{TAIL}</span>
        </span>
      </h1>
    </div>
  );
}
