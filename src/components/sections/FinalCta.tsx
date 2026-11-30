"use client";

import { useEffect, useId, useRef, useState, type DragEvent, type FormEvent } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";

type Notice = { tone: "error" | "info"; text: string } | null;

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Final call to action, built from the reference measured at 1440px:
 * - A section with 80px top and 160px bottom padding holding a 378px card
 *   slot (120px padding) with a 36px headline, a 40px gap and a 450x58 slot
 *   for the input.
 * - A second block after it holds the input bar (467x64 pill, 141x52 white
 *   button) and the card backdrop. From 992px up it is sticky 16px from the
 *   bottom of the screen and appears once the hero input has scrolled away.
 *   When the slot reaches the bottom of the screen the backdrop grows from a
 *   450px pill to the full 1200x384 card (0.25s ease-out after a 0.3s delay,
 *   radius 100px to 20px), the headline drops in (0.1s) and the looping
 *   background starts at 0.5s. Focusing the input hides the headline and
 *   shows a panel above the bar.
 * - Below 992px nothing moves: the card is static. Below 768px the bar is
 *   311x44 with a 112x36 button and a 24px headline.
 * The background is a muted, looping stock clip (see public/homepage/SOURCES.md).
 * The input only validates: nothing is uploaded or processed.
 */
export function FinalCta() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  /* Show the bar once the hero input has scrolled out of view. */
  useEffect(() => {
    const hero = document.getElementById("video-link")?.closest("form");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  /* Grow the bar into the card once the slot reaches 16px above the bottom of the screen. */
  useEffect(() => {
    const slot = triggerRef.current;
    if (!slot) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const bottom = entry.rootBounds?.bottom ?? window.innerHeight - 16;
        setAnimated(entry.boundingClientRect.bottom <= bottom);
      },
      { rootMargin: "0px 0px -16px 0px", threshold: [0, 1] },
    );
    io.observe(slot);
    return () => io.disconnect();
  }, []);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setNotice({ tone: "error", text: "Please choose a video file" });
      return;
    }
    setValue(file.name);
    setNotice({ tone: "info", text: "File selected. Uploads aren't connected in this preview yet." });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) {
      setNotice({ tone: "error", text: "Paste a link or choose a file" });
    } else if (!isHttpUrl(v) && !fileRef.current?.files?.length) {
      setNotice({ tone: "error", text: "Invalid URL" });
    } else {
      setNotice({ tone: "info", text: "Looks good. Clip generation isn't connected in this preview yet." });
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    onFile(e.dataTransfer.files[0]);
  };

  return (
    <>
      <section
        id="get-started"
        aria-labelledby="cta-title"
        data-animated={animated}
        data-hide-heading={focused}
        className="group/cta relative scroll-mt-24 pt-[30.08px] min-[768px]:pt-20 min-[768px]:pb-40"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
          <div className="flex flex-col items-center rounded-[20px] py-12 text-center min-[768px]:py-[120px]">
            <div className="flex w-full flex-col items-center gap-6 px-4 min-[768px]:gap-10 min-[768px]:px-10">
              <h2
                id="cta-title"
                className="relative z-[1] max-w-[248px] text-[24px] leading-[26.88px] font-semibold text-white min-[768px]:max-w-none min-[768px]:text-[36px] min-[768px]:leading-[39.6px] min-[992px]:-translate-y-[200%] min-[992px]:opacity-0 min-[992px]:transition-[opacity,transform] min-[992px]:duration-100 min-[992px]:ease-out min-[992px]:group-data-[animated=true]/cta:translate-y-0 min-[992px]:group-data-[animated=true]/cta:opacity-100 min-[992px]:group-data-[hide-heading=true]/cta:invisible"
              >
                Get started with ClipForge
              </h2>
              <div ref={triggerRef} aria-hidden="true" className="h-11 w-full max-w-[450.08px] min-[768px]:h-[58px]" />
            </div>
          </div>
        </div>
      </section>

      <section data-visible={visible} data-animated={animated} aria-label="Start with a video" className="cta-input">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
          <div className="relative">
            <div className="cta-bg" aria-hidden="true">
              <div className="cta-art cta-art-video">
                <ClipVideo name="cta-bg" srcUrl="/homepage/videos/cta-bg.mp4" posterUrl="/homepage/posters/cta-bg.jpg" className="size-full brightness-[0.6]" />
              </div>
            </div>

            <div className="mx-auto w-full max-w-[450.08px] max-[767px]:px-4">
              <form
                onSubmit={onSubmit}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                noValidate
                className="relative min-[768px]:-mx-2"
              >
                {/* Panel shown above the bar while the input has focus */}
                <div
                  className={`pointer-events-none absolute right-0 bottom-full left-0 mb-2 flex flex-col gap-[10px] rounded-[20px] bg-[#444]/50 p-4 text-left text-[14.08px] leading-[18.1px] text-white backdrop-blur-[40px] transition-opacity duration-300 ${
                    focused ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden="true"
                >
                  <p>Paste a link to a long video or drop a video file here.</p>
                  <p>Link import, uploads and the list of supported sources will be announced at launch.</p>
                </div>

                <div
                  className={`cta-wrapper relative flex h-11 items-center rounded-full p-1 pl-0 min-[768px]:h-16 min-[768px]:py-0 min-[768px]:pr-[6.08px] ${
                    dragging ? "ring-1 ring-white/40" : ""
                  }`}
                >
                  <div className="relative flex min-w-0 flex-1 items-center">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      aria-label="Choose a video file"
                      className="absolute top-1/2 left-3 z-[2] flex size-4 -translate-y-1/2 items-center justify-center rounded-full text-white/50 transition-colors hover:text-white min-[768px]:left-5 min-[768px]:size-5"
                    >
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-full" aria-hidden="true">
                        <circle cx="10" cy="10" r="8" />
                        <path d="M10 6.5v7M6.5 10h7" />
                      </svg>
                    </button>
                    <label htmlFor="cta-link" className="sr-only">
                      Video link
                    </label>
                    <input
                      id="cta-link"
                      name="yt-link"
                      type="text"
                      inputMode="url"
                      autoComplete="off"
                      value={value}
                      onChange={(e) => {
                        setValue(e.target.value);
                        if (notice) setNotice(null);
                      }}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      aria-invalid={notice?.tone === "error"}
                      aria-describedby={notice ? errorId : undefined}
                      className="h-9 w-full min-w-0 rounded-full bg-transparent py-3 pr-4 pl-8 text-base text-[#e2e3e7] focus:outline-none min-[768px]:h-16 min-[768px]:pl-12"
                    />
                    {value === "" && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-8 flex items-center truncate text-[14.08px] leading-5 whitespace-nowrap text-white/50 min-[768px]:left-12 min-[768px]:text-base min-[768px]:tracking-[-0.03125em]"
                      >
                        Drop a video link or upload a file
                      </span>
                    )}
                    <input ref={fileRef} type="file" accept="video/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
                  </div>
                  <button
                    type="submit"
                    className="flex h-9 flex-none items-center justify-center rounded-full bg-[#fafafa] p-3 text-[14px] leading-[17.5px] font-medium whitespace-nowrap text-black transition-colors duration-200 hover:bg-[#e0e0e0] min-[768px]:h-[52px] min-[768px]:px-5 min-[768px]:text-base min-[768px]:leading-5"
                  >
                    Get free clips
                  </button>
                </div>

                {notice && (
                  <p
                    id={errorId}
                    role={notice.tone === "error" ? "alert" : "status"}
                    className="absolute top-[104%] left-4 z-[2] max-w-full rounded bg-[#e2e3e7] px-2 py-1 text-left text-xs text-[#0e1015] min-[768px]:left-[4.625rem]"
                  >
                    {notice.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
