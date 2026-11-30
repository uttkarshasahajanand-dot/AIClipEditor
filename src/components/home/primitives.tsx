import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { poster, vid } from "@/data/home";

/** ClipForge mark for the homepage: a lime tile, a play wedge and a forged notch. */
export function HomeMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#D6C3A0" />
      <path d="M11.5 8.6a1.3 1.3 0 0 1 2-1.1l9.3 6.3a1.3 1.3 0 0 1 0 2.2l-9.3 6.3a1.3 1.3 0 0 1-2-1.1V8.6Z" fill="#0b0c0a" />
      <path d="M6 25.5h13" stroke="#0b0c0a" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function HomeLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="ClipForge AI home" className={`inline-flex items-center gap-2 text-hm-ink ${className}`}>
      <HomeMark className="size-7" />
      <span className="text-[18px] font-semibold tracking-[-0.03em]">ClipForge</span>
    </Link>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3 8h9.2M8.6 4.2 12.4 8l-3.8 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlayGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M5 3.2a.9.9 0 0 1 1.4-.76l6.2 4.3a.9.9 0 0 1 0 1.5L6.4 12.5A.9.9 0 0 1 5 11.8V3.2Z" fill="currentColor" />
    </svg>
  );
}

export function CheckGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="m3.5 8.4 3 3 6-6.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PLATFORM_PATHS: Record<string, string> = {
  youtube: "M20.936 6.027c.31.312.533.7.646 1.126C22 8.723 22 12 22 12s0 3.275-.418 4.845a2.52 2.52 0 0 1-1.768 1.78c-1.564.42-7.814.42-7.814.42s-6.25 0-7.814-.42a2.51 2.51 0 0 1-1.768-1.78C2 15.274 2 11.999 2 11.999s0-3.275.418-4.846a2.51 2.51 0 0 1 1.768-1.78C5.75 4.954 12 4.954 12 4.954s6.25 0 7.814.42c.424.116.811.342 1.122.654m-5.754 5.972L9.955 9.025v5.948z",
  tiktok: "M16.227 2h-3.37v13.623c0 1.623-1.296 2.957-2.91 2.957-1.613 0-2.91-1.334-2.91-2.957 0-1.594 1.268-2.898 2.824-2.956v-3.42c-3.428.057-6.194 2.869-6.194 6.376C3.667 19.16 6.49 22 9.976 22s6.309-2.87 6.309-6.377V8.638a7.8 7.8 0 0 0 4.465 1.507v-3.42C18.215 6.638 16.227 4.55 16.227 2",
  linkedin: "M20.52 2H3.477C2.66 2 2 2.645 2 3.441v17.114C2 21.352 2.66 22 3.477 22H20.52c.816 0 1.48-.648 1.48-1.441V3.44C22 2.645 21.336 2 20.52 2M7.934 19.043h-2.97V9.496h2.97zM6.449 8.195a1.72 1.72 0 1 1-.006-3.439 1.72 1.72 0 0 1 .006 3.44m12.594 10.848h-2.965v-4.64c0-1.106-.02-2.532-1.543-2.532-1.543 0-1.777 1.207-1.777 2.453v4.719H9.797V9.496h2.844v1.305h.039c.394-.75 1.363-1.543 2.804-1.543 3.004 0 3.559 1.976 3.559 4.547z",
  facebook: "M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.02 3.657 9.18 8.438 9.94v-7.03H7.898v-2.91h2.54V9.85c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.196 2.238.196v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.888h2.773l-.443 2.91h-2.33V22C18.343 21.24 22 17.08 22 12.06",
  x: "M17.53 3h3.05l-6.66 7.62L21.75 21h-6.12l-4.8-6.27L5.33 21H2.28l7.12-8.15L1.9 3h6.28l4.34 5.73L17.53 3Zm-1.07 16.2h1.69L7.27 4.7H5.45L16.46 19.2Z",
  instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88",
};

export function PlatformIcon({ id, className = "size-5" }: { id: string; className?: string }) {
  const d = PLATFORM_PATHS[id];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** A looping, muted, lazily-played clip from public/homepage. */
export function HVideo({ name, className = "", pos = "50%", active = true, seek }: { name: string; className?: string; pos?: string; active?: boolean; seek?: { fraction: number; token: number } }) {
  return (
    <div className={className}>
      <ClipVideo name={name} srcUrl={vid(name)} posterUrl={poster(name)} className="size-full" active={active} seek={seek} objectPosition={pos} />
    </div>
  );
}

type BtnProps = { href: string; children: ReactNode; className?: string; onClick?: (e: MouseEvent) => void };

export function LimeButton({ href, children, className = "", onClick }: BtnProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-hm-lime px-6 text-[15px] font-semibold whitespace-nowrap text-hm-bg shadow-[0_0_0_0_rgb(214_195_160/0)] transition-[transform,box-shadow,background-color] duration-300 hover:shadow-[0_8px_40px_-6px_rgb(214_195_160/0.55)] active:scale-[0.97] ${className}`}
    >
      {children}
      <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function GhostButton({ href, children, className = "", onClick }: BtnProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-hm-ink/20 px-5 text-[15px] font-medium whitespace-nowrap text-hm-ink transition-[background-color,border-color,transform] duration-300 hover:border-hm-ink/40 hover:bg-hm-ink/[0.07] active:scale-[0.97] ${className}`}
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`m-0 mb-5 flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] uppercase ${dark ? "text-hm-lime" : "text-hm-paper-ink/60"}`}>
      <span className={`size-1.5 rounded-full ${dark ? "bg-hm-lime" : "bg-hm-paper-ink"}`} />
      {children}
    </p>
  );
}

/** Serif italic emphasis used inside headlines. */
export function Em({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <em className={`font-display font-normal tracking-[-0.01em] italic ${className}`}>{children}</em>;
}
