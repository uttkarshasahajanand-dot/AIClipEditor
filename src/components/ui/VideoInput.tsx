"use client";

import Link from "next/link";
import { useId, useRef, useState, type DragEvent, type FormEvent } from "react";

type Notice = { tone: "error" | "info"; text: string } | null;

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const submitClass =
  "flex flex-none items-center justify-center rounded-full bg-[#fafafa] text-black transition-colors duration-200 ease-[ease] hover:bg-[#e0e0e0]";

/**
 * Hero link / file bar, measured on the reference:
 * - 768px and up: a see-through pill (50% grey with a 40px backdrop blur,
 *   479x64) holding the link field and a 141x52 white button, then "or" and an
 *   outlined button 12px away.
 * - Below 768px: a solid #2d2d2d pill, 48px tall and full width, with the white
 *   button and the outlined button side by side underneath (8px gap).
 * Focusing the field fades in a guide panel above the bar (0.3s). Front-end
 * only: it validates the link and shows a notice. Nothing is uploaded.
 */
export function VideoInput({ className = "" }: { className?: string }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const noticeId = useId();
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const acceptFile = (file: File | undefined) => {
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
    const hasFile = !!fileRef.current?.files?.length;
    if (!v) setNotice({ tone: "error", text: "Paste a video link or choose a file" });
    else if (!hasFile && !isHttpUrl(v)) setNotice({ tone: "error", text: "Invalid URL" });
    else setNotice({ tone: "info", text: "Looks good. Clip generation isn't connected in this preview yet." });
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    acceptFile(e.dataTransfer.files[0]);
  };

  return (
    <form
      onSubmit={onSubmit}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      noValidate
      className={`relative flex w-full flex-col items-center gap-2 min-[768px]:flex-row min-[768px]:justify-center min-[768px]:gap-3 ${className}`}
    >
      <div className="relative w-full min-[768px]:w-auto">
        {/* Guide panel, shown while the field has focus */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 bottom-full left-0 z-10 mb-2 flex flex-col gap-[0.63rem] rounded-[20px] bg-[#444]/50 p-4 text-left text-[14.08px] leading-[18.1px] text-white backdrop-blur-[40px] transition-opacity duration-300 ${
            focused ? "opacity-100" : "opacity-0"
          }`}
        >
          <p>Paste a link to a long video, or drop a video file here.</p>
          <p>Link import, uploads and the list of supported sources will be announced at launch.</p>
        </div>

        <div
          className={`relative z-0 flex h-12 items-center rounded-full bg-[#2d2d2d] min-[768px]:h-16 min-[768px]:min-w-[29rem] min-[768px]:bg-transparent min-[768px]:pr-1.5 ${
            dragging ? "ring-1 ring-white/40" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden rounded-[inherit] bg-[#444]/50 backdrop-blur-[40px] min-[768px]:block"
          />
          <div className="relative flex h-full min-w-0 flex-1 items-center min-[768px]:min-w-[20rem]">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Choose a video file"
              className="absolute top-1/2 left-4 z-[2] flex size-4 -translate-y-1/2 items-center justify-center rounded-full text-white/50 transition-colors hover:text-white min-[768px]:left-5 min-[768px]:size-5"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-full" aria-hidden="true">
                <circle cx="10" cy="10" r="8" />
                <path d="M10 6.5v7M6.5 10h7" />
              </svg>
            </button>
            <label htmlFor="video-link" className="sr-only">
              Video link
            </label>
            <input
              id="video-link"
              name="video-link"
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
              aria-describedby={notice ? noticeId : undefined}
              className="h-full w-full min-w-0 rounded-full bg-transparent py-3 pr-4 pl-[42px] text-base text-[#e2e3e7] focus:outline-none min-[768px]:pl-12"
            />
            {value === "" && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[42px] flex items-center truncate text-sm leading-5 whitespace-nowrap text-white/50 min-[768px]:left-12 min-[768px]:text-base"
              >
                Paste a video link
              </span>
            )}
            <input ref={fileRef} type="file" accept="video/*" hidden onChange={(e) => acceptFile(e.target.files?.[0])} />
          </div>
          <button
            type="submit"
            className={`${submitClass} h-[52px] px-5 text-base leading-5 font-medium whitespace-nowrap max-[767px]:hidden`}
          >
            Get free clips
          </button>
        </div>

        {notice && (
          <p
            id={noticeId}
            role={notice.tone === "error" ? "alert" : "status"}
            className="absolute top-[104%] left-4 z-20 max-w-full rounded bg-[#e2e3e7] px-2 py-1 text-left text-xs text-[#0e1015] min-[768px]:left-[4.625rem]"
          >
            {notice.text}
          </p>
        )}
      </div>

      <div className="grid w-full grid-cols-2 gap-2 min-[768px]:flex min-[768px]:w-auto min-[768px]:items-center min-[768px]:gap-3">
        <button
          type="submit"
          className={`${submitClass} h-12 p-3 text-[14px] leading-[17.5px] font-medium min-[768px]:hidden`}
        >
          Get free clips
        </button>
        <span aria-hidden="true" className="hidden text-base leading-5 font-medium text-white/50 min-[768px]:block">
          or
        </span>
        <Link
          href="/features/ai-producer"
          className="flex h-12 items-center justify-center rounded-full border border-white/[0.18] px-5 text-[14px] leading-5 font-medium whitespace-nowrap text-white transition-[background-color,border-color] duration-200 ease-[ease] hover:border-transparent hover:bg-white/[0.18] min-[768px]:h-16 min-[768px]:text-base"
        >
          Auto-edit
        </Link>
      </div>
    </form>
  );
}
