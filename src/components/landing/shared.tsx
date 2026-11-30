"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ArrowIcon } from "@/components/home/primitives";

/** Start buttons go to the Studio when someone is signed in, and to sign-up otherwise. */
export const useStartHref = () => (useAuth().user ? "/app" : "/register");

export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#ECE8E0" />
      <path d="M11.5 8.6a1.3 1.3 0 0 1 2-1.1l9.3 6.3a1.3 1.3 0 0 1 0 2.2l-9.3 6.3a1.3 1.3 0 0 1-2-1.1V8.6Z" fill="#141414" />
      <path d="M6 25.5h6M16 25.5h10" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="ClipForge AI home" className={`inline-flex items-center gap-2 text-lp-ink ${className}`}>
      <Mark className="size-8" />
      <span className="font-lp text-[19px] font-semibold tracking-[-0.03em]">ClipForge</span>
    </Link>
  );
}

/** Primary call to action: warm gradient, a soft glow and a slight magnetic pull towards the pointer on desktop. */
export function Cta({ href, children, className = "", size = "md" }: { href: string; children: ReactNode; className?: string; size?: "md" | "lg" }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const pull = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 8}px, ${((e.clientY - r.top) / r.height - 0.5) * 6}px)`;
  };
  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={pull}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full bg-lp-blue hover:bg-lp-blue2 font-semibold whitespace-nowrap text-lp-bg shadow-[0_8px_28px_-10px_rgb(0_0_0/0.5)] transition-[box-shadow,transform] duration-300 ease-out hover:shadow-[0_12px_36px_-8px_rgb(0_0_0/0.5)] active:scale-[0.97] ${size === "lg" ? "h-14 px-8 text-[16px]" : "h-12 px-6 text-[15px]"} ${className}`}
    >
      {children}
      <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function GhostLink({ href, children, className = "", onClick }: { href: string; children: ReactNode; className?: string; onClick?: (e: React.MouseEvent) => void }) {
  return (
    <a href={href} onClick={onClick} className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium whitespace-nowrap text-lp-ink ring-1 ring-lp-ink/20 transition-[background-color,box-shadow] duration-300 hover:bg-lp-ink/[0.07] hover:ring-lp-ink/40 ${className}`}>
      {children}
    </a>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`m-0 mb-5 flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.16em] uppercase ${light ? "text-lp-paper-ink/60" : "text-lp-ink/55"}`}>
      <span className="size-1.5 rounded-full bg-lp-sky" />
      {children}
    </p>
  );
}

/** Champagne gradient for the key word in a headline. */
export function Glow({ children }: { children: ReactNode }) {
  return <span className="lp-shine bg-[linear-gradient(100deg,#F1EBDD,#D6C3A0,#B9A57F,#D6C3A0)] bg-clip-text text-transparent">{children}</span>;
}

export const H2 = "m-0 font-lp text-[clamp(2.2rem,5.6vw,4.8rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance";
