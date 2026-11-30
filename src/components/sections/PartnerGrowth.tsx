"use client";

/* eslint-disable @next/next/no-img-element -- remote reference images, not configured for next/image */

import { useCallback, useEffect, useRef, useState } from "react";

/** Invented sample channels and feedback for illustration. None of these are real customers or real quotes. */
const grad = [
  ["#f59e0b", "#ef4444"],
  ["#38bdf8", "#6366f1"],
  ["#34d399", "#0ea5e9"],
  ["#f472b6", "#f59e0b"],
] as const;

const creators = [
  { quote: "“Sample feedback: turning a long recording into clips used to take an afternoon. The idea is that it takes minutes.”", name: "Maya Lens (sample)" },
  { quote: "“Sample feedback: a tool that finds the moments I do not have time to find, so I can post more often.”", name: "Studio North (sample)" },
  { quote: "“Sample feedback: more clips from every episode means more things to try and less time spent editing one that underperforms.”", name: "The Daily Gist (sample)" },
  { quote: "“Sample feedback: short videos reach more people, and a faster workflow keeps the cost of making them down.”", name: "Chef Arlo (sample)" },
].map((c, i) => ({ ...c, from: grad[i % 4][0], to: grad[i % 4][1] }));

const growth = [
  { quote: "“Sample note: clips helped me find which topics my audience actually watches.”", name: "Sample channel 1", src: "/homepage/posters/sample-1.jpg" },
  { quote: "“Sample note: posting clips more often brought more people to the full episodes.”", name: "Sample channel 2", src: "/homepage/posters/sample-2.jpg" },
  { quote: "“Sample note: viewers stay for more of each short than they did for the long video.”", name: "Sample channel 3", src: "/homepage/posters/sample-3.jpg" },
  { quote: "“Sample note: a few of the clips became the best performers on our channels.”", name: "Sample channel 4", src: "/homepage/posters/sample-4.jpg" },
  { quote: "“Sample note: more subscribers came from the clips than from the long form content.”", name: "Sample channel 5", src: "/homepage/posters/sample-5.jpg" },
  { quote: "“Sample note: short clips send people back to the long form podcast.”", name: "Sample channel 6", src: "/homepage/posters/sample-6.jpg" },
  { quote: "“Sample note: views per video went up once I started posting clips regularly.”", name: "Sample channel 7", src: "/homepage/posters/sample-7.jpg" },
  { quote: "“Sample note: watch time went up after adding clips to my posting schedule.”", name: "Sample channel 8", src: "/homepage/posters/sample-8.jpg" },
];

const tabs = ["Sample feedback", "Sample channels"] as const;

/** The same list repeated; the first group sits one group to the left so the row is full from the first frame. */
const GROUPS = [0, 1, 2, 3, 4];

function CreatorGroup({ hidden }: { hidden: boolean }) {
  return (
    <div className="partner-group" aria-hidden={hidden || undefined}>
      {creators.map((c) => (
        <figure key={c.name} className="m-0 flex w-80 flex-none flex-col justify-between gap-3 rounded-[20px] bg-[#191919] p-7">
          <blockquote className="m-0 border-0 p-0 text-base leading-6 tracking-[-0.03125em] text-white">{c.quote}</blockquote>
          <figcaption className="flex items-end justify-between text-base leading-[normal] font-medium text-white/50">
            <span>{c.name}</span>
            <span aria-hidden="true" className="grid aspect-square w-12 flex-none place-items-center rounded-full text-base font-bold text-black/80" style={{ backgroundImage: `linear-gradient(135deg, ${c.from}, ${c.to})` }}>{c.name.charAt(0)}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function GrowthGroup({ hidden, onOpen }: { hidden: boolean; onOpen: (i: number) => void }) {
  return (
    <div className="partner-group" aria-hidden={hidden || undefined}>
      {growth.map((g, i) => (
        <figure
          key={g.name}
          className="m-0 flex w-[18.75rem] flex-none flex-col justify-between gap-5 rounded-2xl bg-[#171718] p-6 max-md:w-[15.625rem]"
        >
          <div className="flex flex-col gap-[14px]">
            <blockquote className="m-0 border-0 p-0 text-base leading-6 tracking-[-0.03125em] text-white">{g.quote}</blockquote>
            <button
              type="button"
              tabIndex={hidden ? -1 : 0}
              onClick={() => onOpen(i)}
              aria-label={`Enlarge screenshot from ${g.name}`}
              className="relative aspect-square w-full max-w-[6.25rem] cursor-pointer rounded-[10px] border border-white/25 bg-[#171718] transition-opacity duration-200 hover:opacity-70 max-md:max-w-[3.75rem]"
            >
              <img src={g.src} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full rounded-[9px] object-cover object-[50%_0%]" />
            </button>
          </div>
          <figcaption className="text-base leading-[normal] font-medium text-white/50 transition-opacity duration-200 hover:opacity-70 max-md:text-[0.88rem]">
            {g.name}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function ImageModal({ index, onClose }: { index: number; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const g = growth[index];
  return (
    <div role="dialog" aria-modal="true" aria-label={`Screenshot from ${g.name}`} className="fixed inset-0 z-[1000] flex flex-col justify-center">
      <div className="absolute inset-0 cursor-pointer bg-black/85" onClick={onClose} />
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-10 right-10 z-[2] flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#2a2a2a] text-white transition-opacity duration-200 hover:opacity-70 max-md:top-4 max-md:right-4"
      >
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="m3 3 10 10M13 3 3 13" />
        </svg>
      </button>
      <div className="pointer-events-none relative z-[1] flex w-full justify-center px-4 py-[7.5rem] max-md:py-20">
        <img src={g.src} alt={`Screenshot shared by ${g.name}`} className="pointer-events-auto h-auto w-[min(100%,30rem)] max-h-[calc(100vh-15rem)] max-w-full rounded-[20px] bg-[#171718] object-contain p-6 max-md:max-h-[calc(100vh-10rem)] max-md:p-3" />
      </div>
    </div>
  );
}

/**
 * Measured on the reference at 1440px: 80px padding, a 52px headline and 20px
 * subtitle, a two-tab menu (185x44 each, 1px bottom border, white when active)
 * 48px below, and a full-bleed marquee 48px under the menu. The first tab has
 * four creator cards (320 wide, 20s per loop) and the second eight growth
 * cards (300 wide, 40s per loop). Both move left at constant speed, are
 * repeated so the loop never jumps, have no edge fade and do not pause on
 * hover. The panel fades in over 0.3s when a tab is selected, which also
 * restarts its marquee. On the growth tab the thumbnail and name fade to 70%
 * on hover and the thumbnail opens a larger view.
 */
export function PartnerGrowth() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="growth" aria-labelledby="growth-title" className="scroll-mt-24 overflow-x-clip py-[30px] sm:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
        <div className="flex flex-col gap-6 sm:gap-12">
          <div className="mx-auto w-full max-w-[800px] text-center">
            <h2
              id="growth-title"
              className="text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-balance text-white sm:text-[48px] sm:leading-[51.84px] sm:tracking-[-1.584px]"
            >
              A partner to your growth
            </h2>
            <p className="mt-3 text-[14px] leading-[1.45] text-white/50 sm:text-[20px] sm:leading-[30px] sm:tracking-[-0.8px]">
              Built to help creators and teams post more often. The feedback below is sample text for illustration, not real customer quotes.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div role="tablist" aria-label="Customer results" className="mb-6 grid w-full grid-cols-2 sm:mb-12 sm:w-auto">
              {tabs.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  id={`growth-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls="growth-panel"
                  tabIndex={tab === i ? 0 : -1}
                  onClick={() => setTab(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      const next = (i + 1) % tabs.length;
                      setTab(next);
                      document.getElementById(`growth-tab-${next}`)?.focus();
                    }
                  }}
                  className={`flex min-h-11 cursor-pointer items-center justify-center border-b px-[13px] py-[13px] text-center text-[14.08px] leading-[normal] font-medium transition-[border-color,color] duration-200 sm:px-6 sm:py-[11.52px] sm:text-base sm:leading-none ${
                    tab === i ? "border-white text-white" : "border-white/10 text-white/50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div key={tab} id="growth-panel" role="tabpanel" aria-labelledby={`growth-tab-${tab}`} className="partner-pane w-full">
              {tab === 0 ? (
                <div data-kind="creators" className="partner-row">
                  {GROUPS.map((g) => (
                    <CreatorGroup key={g} hidden={g !== 1} />
                  ))}
                </div>
              ) : (
                <div data-kind="growth" className="partner-row">
                  {GROUPS.map((g) => (
                    <GrowthGroup key={g} hidden={g !== 1} onOpen={setOpen} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {open !== null && <ImageModal index={open} onClose={close} />}
    </section>
  );
}
