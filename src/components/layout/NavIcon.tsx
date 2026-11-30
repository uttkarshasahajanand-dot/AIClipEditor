import type { ReactNode } from "react";
import type { NavIconKey } from "@/data/nav";

const paths: Record<NavIconKey, ReactNode> = {
  clipAnything: <path d="M12 3.5 14 9l5.500 2-5.500 2-2 5.500-2-5.500-5.500-2L10 9l2-5.500Z" />,
  reframeAnything: (
    <>
      <path d="M4 8V5.500A1.500 1.500 0 0 1 5.500 4H8M16 4h2.500A1.500 1.500 0 0 1 20 5.500V8M20 16v2.500a1.500 1.500 0 0 1-1.500 1.500H16M8 20H5.500A1.500 1.500 0 0 1 4 18.500V16" />
      <circle cx="12" cy="12" r="2.500" />
    </>
  ),
  schedule: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2.500" />
      <path d="M4 10h16M9 3v4m6-4v4" />
    </>
  ),
  integration: <path d="M9 7 4 12l5 5M15 7l5 5-5 5M13.500 5l-3 14" />,
  clipping: <path d="M6 4.5v15M18 4.5v15M6 9h3m6 0h3M6 15h3m6 0h3M9 7l6 10" />,
  captions: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="3" />
      <path d="M8 10.5h2.5M13.5 10.5H16M8 14h4M14.5 14H16" />
    </>
  ),
  reframe: <path d="M7 3.5v13.5h13.5M3.5 7H17v13.5" />,
  broll: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="M4 9.5h16M4 14.5h16M9 5v14M15 5v14" />
    </>
  ),
  audio: <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />,
  voiceover: (
    <>
      <rect x="9" y="3.5" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
    </>
  ),
  editor: <rect x="4" y="4" width="16" height="16" rx="3.5" />,
  xml: <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13.500 5l-3 14" />,
  thumbnail: (
    <>
      <rect x="3.500" y="5" width="17" height="14" rx="3" />
      <circle cx="9" cy="10" r="1.800" />
      <path d="m4 17 5-4 4 3 3-2.500 4 3" />
    </>
  ),
  dubbing: <path d="M4 6h8M8 4v2M5.500 6c.5 3 2.500 5.500 5.500 7M10.500 6c-.5 3-3 6-6.500 7.500M13 20l3.500-9 3.500 9M14 17.500h5" />,
  api: <path d="M8 7 3.500 12 8 17M16 7l4.500 5-4.500 5" />,
  mcp: (
    <>
      <circle cx="6" cy="12" r="2.200" />
      <circle cx="18" cy="6" r="2.200" />
      <circle cx="18" cy="18" r="2.200" />
      <path d="m8 11 8-4M8 13l8 4" />
    </>
  ),
  gallery: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.500" />
      <rect x="13" y="4" width="7" height="7" rx="1.500" />
      <rect x="4" y="13" width="7" height="7" rx="1.500" />
      <rect x="13" y="13" width="7" height="7" rx="1.500" />
    </>
  ),
  brand: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="9" cy="10" r="1" />
      <circle cx="13" cy="8.5" r="1" />
      <circle cx="15.5" cy="12" r="1" />
      <path d="M12 20.5c-1.5 0-1.8-1.6-.8-2.6.7-.7.3-1.9-.9-1.9H9" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="9" r="3" />
      <path d="M3.5 19c.4-3 2.6-4.5 5.5-4.5s5.100 1.500 5.500 4.500M16 6.500a3 3 0 0 1 0 5.500M17.500 14.800c1.800.600 2.800 2 3 4.200" />
    </>
  ),
  workflow: <path d="M20 12a8 8 0 0 0-14-5.300L4 9M4 4v5h5M4 12a8 8 0 0 0 14 5.300L20 15M20 20v-5h-5" />,
};

/** 24px outline glyphs for the navigation menus. */
export function NavIcon({ name }: { name: NavIconKey }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-full"
    >
      {paths[name]}
    </svg>
  );
}
