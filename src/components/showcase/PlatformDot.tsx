import type { ReactNode } from "react";

export type PlatformKind = "play" | "camera" | "share" | "note" | "like" | "cross";

const paths: Record<PlatformKind, ReactNode> = {
  play: <path d="M9 7.5v9l7.5-4.5z" fill="currentColor" stroke="none" />,
  camera: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="3.5" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  share: (
    <>
      <circle cx="8" cy="12" r="1.8" />
      <circle cx="16" cy="7.5" r="1.8" />
      <circle cx="16" cy="16.5" r="1.8" />
      <path d="m9.6 11 4.8-2.5M9.6 13l4.8 2.5" />
    </>
  ),
  note: (
    <>
      <path d="M10 16.5V7l6-1.5v9.5" />
      <circle cx="8.3" cy="16.5" r="1.8" />
      <circle cx="14.3" cy="15" r="1.8" />
    </>
  ),
  like: (
    <path d="M9 11v7M9 11l3-6c1.3 0 2 .9 2 2v3h3.3a1.4 1.4 0 0 1 1.4 1.6l-.8 5a1.4 1.4 0 0 1-1.4 1.2H9" />
  ),
  cross: <path d="M7 7l10 10M17 7 7 17" />,
};

/** Generic (non-branded) glyph in a dark circle, standing in for a publishing destination. */
export function PlatformDot({ kind, className = "" }: { kind: PlatformKind; className?: string }) {
  return (
    <span
      className={`inline-flex size-9 items-center justify-center rounded-full bg-[#1d1d20] text-white ring-1 ring-white/15 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths[kind]}
      </svg>
    </span>
  );
}
