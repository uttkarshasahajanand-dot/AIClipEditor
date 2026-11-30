"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useStudio } from "./ProducerContext";
import { StyleTile } from "./StyleTile";
import { styles, tabs, type Tab } from "./styles-data";

/**
 * Style gallery, measured on the reference: a 24px headline and a row of text
 * tabs pinned at the top of the panel while the grid scrolls, then 9:16 tiles
 * with a 12px radius and a 12px gap (2 columns on phones, then 3, 4 and 5).
 * The tab underline slides to the chosen tab. Every card's preview plays by
 * itself while it is on screen (several at once), pauses when it scrolls away
 * and resumes when it returns; no hover or tap is needed. Recreate sets the
 * style as the project's reference (hero card and floating composer) and
 * confirms it, without interrupting playback.
 */
export function StyleGallery({ id }: { id: string }) {
  const { reference, selectStyle } = useStudio();
  const [tab, setTab] = useState<Tab>("All");
  const [info, setInfo] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  const visible = useMemo(() => {
    if (tab === "All") return styles;
    if (tab === "New") return styles.filter((s) => s.isNew);
    return styles.filter((s) => s.category === tab);
  }, [tab]);
  const selectedId = reference?.kind === "preset" ? reference.styleId : null;

  /* Slide the underline to the active tab (a DOM write, so no extra render). */
  useEffect(() => {
    const row = rowRef.current;
    const bar = barRef.current;
    if (!row || !bar) return;
    const place = () => {
      const active = row.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!active) return;
      bar.style.width = `${active.offsetWidth}px`;
      bar.style.transform = `translateX(${active.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <section id={id} aria-labelledby="gallery-title" className="relative mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 pt-4 pb-16 min-[768px]:px-10">
      <div className="sticky top-0 z-20 flex flex-col gap-4 bg-[#121212] pt-2 pb-2 max-md:top-14">
        <h2 id="gallery-title" className="m-0 text-2xl leading-[28.8px] font-semibold tracking-[-0.6px] text-white">
          Choose a style from your favorite creators
        </h2>
        <div
          ref={rowRef}
          role="tablist"
          aria-label="Style categories"
          className="relative flex gap-4 overflow-x-auto [mask-image:linear-gradient(to_right,#000,#000_96%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t)}
                className={`inline-flex h-9.5 shrink-0 cursor-pointer items-center text-sm leading-[17px] font-medium whitespace-nowrap transition-colors duration-200 ease-[ease] ${
                  active ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {t}
              </button>
            );
          })}
          <span
            ref={barRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-white transition-[transform,width] duration-300 ease-[cubic-bezier(.25,1,.5,1)] motion-reduce:transition-none"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="m-0 py-16 text-center text-sm text-white/50">No styles in this category yet.</p>
      ) : (
        <ul className="m-0 grid w-full list-none grid-cols-2 gap-3 p-0 min-[640px]:grid-cols-3 min-[1024px]:grid-cols-4 min-[1280px]:grid-cols-5">
          {visible.map((s) => (
            <StyleTile
              key={s.id}
              style={s}
              selected={selectedId === s.id}
              muted={muted}
              infoOpen={info === s.id}
              onRecreate={() => {
                const already = selectedId === s.id;
                selectStyle(already ? null : s);
                setToast(already ? `Reference removed: ${s.name}` : `Reference set: ${s.name}`);
              }}
              onToggleMute={() => setMuted((m) => !m)}
              onToggleInfo={() => setInfo(info === s.id ? null : s.id)}
            />
          ))}
        </ul>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-44 left-1/2 z-40 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm leading-[17px] font-medium whitespace-nowrap text-black shadow-[0_8px_32px_rgb(0_0_0/0.5)] transition-[opacity,transform] duration-300 motion-reduce:transition-none max-md:bottom-60 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {toast ?? ""}
      </div>
    </section>
  );
}
