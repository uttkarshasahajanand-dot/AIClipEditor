import type { ReactNode } from "react";

export type PlatformId = "youtube" | "shorts" | "instagram" | "tiktok" | "facebook" | "linkedin" | "x";

export const PLATFORMS: { id: PlatformId; name: string }[] = [
  { id: "youtube", name: "YouTube" },
  { id: "shorts", name: "YouTube Shorts" },
  { id: "instagram", name: "Instagram" },
  { id: "tiktok", name: "TikTok" },
  { id: "facebook", name: "Facebook" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "x", name: "X" },
];

/**
 * Simplified drawings of the platforms' well-known marks, so each one is
 * recognisable at 16 to 48px. They are not the platforms' official artwork.
 */
export function PlatformIcon({ id, size = 20, className = "" }: { id: PlatformId; size?: number; className?: string }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, className: `flex-none ${className}` } as const;
  const art: Record<PlatformId, ReactNode> = {
    youtube: (
      <>
        <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#ff0000" />
        <path d="m10 9 5.200 3-5.200 3Z" fill="#fff" />
      </>
    ),
    shorts: (
      <>
        <rect x="5.500" y="1.500" width="13" height="21" rx="6" fill="#ff0000" />
        <path d="m10.200 8.700 4.300 3.300-4.300 3.300Z" fill="#fff" />
      </>
    ),
    instagram: (
      <>
        <defs>
          <linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#fdc830" />
            <stop offset="0.45" stopColor="#f5365c" />
            <stop offset="1" stopColor="#7b2ff7" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-g)" />
        <rect x="6.200" y="6.200" width="11.600" height="11.600" rx="3.600" fill="none" stroke="#fff" strokeWidth="1.700" />
        <circle cx="12" cy="12" r="2.700" fill="none" stroke="#fff" strokeWidth="1.700" />
        <circle cx="16.200" cy="7.800" r="1" fill="#fff" />
      </>
    ),
    tiktok: (
      <>
        <g fill="none" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.800 4.200v9.600a3.700 3.700 0 1 1-3.700-3.700M14.800 4.200c.3 2.300 1.800 3.900 4.200 4.100" stroke="#25f4ee" transform="translate(-0.9 0.7)" />
          <path d="M14.800 4.200v9.600a3.700 3.700 0 1 1-3.700-3.700M14.800 4.200c.3 2.300 1.800 3.900 4.200 4.100" stroke="#fe2c55" transform="translate(0.9 -0.7)" />
          <path d="M14.800 4.200v9.600a3.700 3.700 0 1 1-3.700-3.700M14.800 4.200c.3 2.300 1.800 3.900 4.200 4.100" stroke="#fff" />
        </g>
      </>
    ),
    facebook: (
      <>
        <circle cx="12" cy="12" r="10.500" fill="#1877f2" />
        <path d="M13.300 21.500v-7.700h2.500l.4-3h-2.900V9c0-.9.300-1.500 1.500-1.500h1.600V4.800c-.3 0-1.200-.1-2.300-.1-2.300 0-3.800 1.400-3.800 3.900v2.200H7.800v3h2.500v7.700Z" fill="#fff" />
      </>
    ),
    linkedin: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" />
        <circle cx="7.500" cy="7.600" r="1.600" fill="#fff" />
        <rect x="6" y="10" width="3" height="8" fill="#fff" />
        <path d="M11 10h2.800v1.100c.5-.8 1.500-1.300 2.700-1.300 2.500 0 3.500 1.600 3.500 3.800V18h-3v-3.900c0-1-.4-1.600-1.400-1.600s-1.600.7-1.600 1.700V18h-3Z" fill="#fff" />
      </>
    ),
    x: <path d="M17.800 3.500h3L14.200 11l7.800 9.500h-6l-4.600-5.800L6 20.500H3l7-8.100L2.600 3.500h6.100l4.200 5.400Zm-1 15.300h1.700L7.700 5.200H5.900Z" fill="#fff" />,
  };
  return <svg {...common}>{art[id]}</svg>;
}

export const platformName = (id: PlatformId) => PLATFORMS.find((p) => p.id === id)?.name ?? id;
