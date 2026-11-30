"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import {
  CaptionsIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CropIcon,
  FilmIcon,
  MicIcon,
  ScissorsIcon,
  SparklesIcon,
  WaveformIcon,
} from "@/components/ui/icons";
import { PlaybackGate } from "@/components/clipanything/ClipVideo";
import { demoTabs, type DemoSlideId } from "@/data/demo";
import {
  AudioSlide,
  BrollSlide,
  CaptioningSlide,
  ClippingSlide,
  ReframeSlide,
  VoiceoverSlide,
  type SlideProps,
} from "./demo/slides";
import { AutoEditSlide } from "./demo/AutoEditSlide";

const tabIcons: Record<DemoSlideId, ReactNode> = {
  autoedit: <SparklesIcon />,
  clipping: <ScissorsIcon />,
  captioning: <CaptionsIcon />,
  reframe: <CropIcon />,
  broll: <FilmIcon />,
  audio: <WaveformIcon />,
  voiceover: <MicIcon />,
};

const slideComponents: Record<DemoSlideId, (props: SlideProps) => ReactNode> = {
  autoedit: AutoEditSlide,
  clipping: ClippingSlide,
  captioning: CaptioningSlide,
  reframe: ReframeSlide,
  broll: BrollSlide,
  audio: AudioSlide,
  voiceover: VoiceoverSlide,
};

/** Design size of every slide canvas (see slides.tsx). */
const CANVAS_W = 1000;
const CANVAS_H = 600;

/**
 * Slide width: full width minus gutters on phones, 62vw on tablets, and up to
 * 1000px on desktop. Height always follows a 5:3 aspect ratio.
 */
const carouselVars =
  "[--slide-gap:8px] [--slide-w:calc(100vw-32px)] sm:[--slide-gap:24px] sm:[--slide-w:62vw] lg:[--slide-w:min(1000px,70vw)]";

const arrowBase =
  "inline-flex size-[38px] shrink-0 items-center justify-center rounded-full text-white transition-[background-color,opacity,transform] duration-200 active:scale-95 disabled:pointer-events-none disabled:bg-white/5 disabled:text-white/30";

export function DemoShowcase() {
  const [index, setIndex] = useState(0);
  const last = demoTabs.length - 1;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);
  const shown = useRef(0);

  const go = (next: number) => setIndex(Math.min(last, Math.max(0, next)));

  // Keep the active tab visible in the horizontally scrollable tab row.
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    tabRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index]);

  const onTabKeyDown = (event: KeyboardEvent) => {
    let next = index;
    if (event.key === "ArrowRight") next = Math.min(last, index + 1);
    else if (event.key === "ArrowLeft") next = Math.max(0, index - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined) return;
    const delta = end - start;
    if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
  };

  const activeTab = demoTabs[index];

  return (
    <section id="demo" aria-label="Product demo" className="relative pb-20 sm:pb-[116px]">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="ClipForge product demo"
        className={`relative ${carouselVars}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="overflow-hidden">
          <div
            className="relative left-1/2 flex w-max gap-[var(--slide-gap)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(calc(var(--slide-w) / -2 - ${index} * (var(--slide-w) + var(--slide-gap))))`,
            }}
          >
            {demoTabs.map((tab, i) => {
              const active = i === index;
              const Slide = slideComponents[tab.id];
              return (
                <div
                  key={tab.id}
                  id={`demo-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`demo-tab-${tab.id}`}
                  aria-hidden={!active}
                  onClick={() => !active && setIndex(i)}
                  className={`@container relative aspect-[5/3] w-[var(--slide-w)] shrink-0 overflow-hidden rounded-[20px] bg-[#171718] transition-opacity duration-500 ${
                    active ? "opacity-100" : "cursor-pointer opacity-40 hover:opacity-55"
                  }`}
                >
                  {/* Canvas is authored at 1000x600 and scaled to the card width. */}
                  <div
                    className="absolute top-0 left-0 origin-top-left"
                    style={
                      {
                        width: CANVAS_W,
                        height: CANVAS_H,
                        transform: `scale(tan(atan2(100cqw, ${CANVAS_W}px)))`,
                      } as CSSProperties
                    }
                  >
                    <PlaybackGate.Provider value={active}>
                      <Slide active={active} near={Math.abs(i - index) <= 1} epoch={index} />
                    </PlaybackGate.Provider>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side arrows: tablet and desktop. They sit over the neighbouring cards. */}
        <button
          type="button"
          aria-label="Previous demo"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className={`${arrowBase} absolute top-[calc(var(--slide-w)*0.3-2px)] left-[max(16px,calc(50%-var(--slide-w)/2-100px))] z-10 bg-white/10 hover:bg-white/20 max-sm:hidden`}
        >
          <ChevronLeftIcon width={18} height={18} />
        </button>
        <button
          type="button"
          aria-label="Next demo"
          disabled={index === last}
          onClick={() => go(index + 1)}
          className={`${arrowBase} absolute top-[calc(var(--slide-w)*0.3-2px)] right-[max(16px,calc(50%-var(--slide-w)/2-100px))] z-10 bg-white/10 hover:bg-white/20 max-sm:hidden`}
        >
          <ChevronRightIcon width={18} height={18} />
        </button>
      </div>

      {/* Tablet and desktop: tab row. */}
      <div className="no-scrollbar mt-8 overflow-x-auto max-sm:hidden">
        <div
          role="tablist"
          aria-label="ClipForge features"
          onKeyDown={onTabKeyDown}
          className="mx-auto flex w-max gap-3 px-6"
        >
          {demoTabs.map((tab, i) => {
            const active = i === index;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`demo-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`demo-panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setIndex(i)}
                className={`inline-flex h-10 items-center gap-2 rounded-[10px] border border-white/10 px-[10px] text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-200 ${
                  active ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                {tabIcons[tab.id]}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Phone: active label on the left, arrows on the right. */}
      <div className="mt-6 flex items-center justify-between px-4 sm:hidden">
        <span className="inline-flex items-center gap-2.5 text-[17px] font-medium text-white" aria-live="polite">
          {tabIcons[activeTab.id]}
          {activeTab.label}
        </span>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous demo"
            disabled={index === 0}
            onClick={() => go(index - 1)}
            className={`${arrowBase} size-11 bg-white/10`}
          >
            <ChevronLeftIcon width={18} height={18} />
          </button>
          <button
            type="button"
            aria-label="Next demo"
            disabled={index === last}
            onClick={() => go(index + 1)}
            className={`${arrowBase} size-11 bg-white/10`}
          >
            <ChevronRightIcon width={18} height={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
