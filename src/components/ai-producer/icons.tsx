import type { ReactNode } from "react";

export const Glyph = ({ children, size = 18 }: { children: ReactNode; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    {children}
  </svg>
);
type P = { size?: number };
export const HomeGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <path d="M4 11 12 4l8 7M6 9.500V19a1 1 0 0 0 1 1h3.500v-5.500h3V20H17a1 1 0 0 0 1-1V9.500" />
  </Glyph>
);
export const VideoGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <rect x="8" y="8" width="12" height="12" rx="2.500" />
    <path d="M16 8V6.500A2.500 2.500 0 0 0 13.500 4h-7A2.500 2.500 0 0 0 4 6.500v7A2.500 2.500 0 0 0 6.500 16H8M12 12.500v3l2.500-1.500Z" />
  </Glyph>
);
export const SearchGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-4.500-4.500" />
  </Glyph>
);
export const UserGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <circle cx="12" cy="8.500" r="3.500" />
    <path d="M5 20c.5-3.500 3.200-5.500 7-5.500s6.500 2 7 5.500" />
  </Glyph>
);
export const FolderGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <path d="M4 7.500A2.500 2.500 0 0 1 6.500 5h3l2 2.500h6A2.500 2.500 0 0 1 20 10v6.500a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 16.500Z" />
  </Glyph>
);
export const PlusGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <path d="M12 5v14M5 12h14" />
  </Glyph>
);
export const ChevronGlyph = ({ size = 14, className = "" }: P & { className?: string }) => (
  <svg viewBox="0 0 14 14" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="m3.500 5.500 3.500 3.500 3.500-3.500" />
  </svg>
);
export const SparkGlyph = ({ size }: P) => (
  <Glyph size={size}>
    <path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2" />
  </Glyph>
);
