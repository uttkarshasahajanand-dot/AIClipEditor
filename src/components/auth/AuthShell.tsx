"use client";

import Link from "next/link";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { HVideo, HomeLogo } from "@/components/home/primitives";

/** Split layout shared by Log in and Sign up: the form on one side, a cinematic clip stack on the other. */
export function AuthShell({ children, back = true }: { children: ReactNode; back?: boolean }) {
  return (
    <div className="grid min-h-dvh bg-hm-bg text-hm-ink min-[1024px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="relative flex flex-col px-5 py-6 min-[640px]:px-10 min-[1024px]:px-14">
        <div className="flex items-center justify-between">
          <HomeLogo />
          {back && <Link href="/" className="text-[13.5px] text-hm-ink/55 transition-colors hover:text-hm-ink">Back to website</Link>}
        </div>
        <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">{children}</main>
        <p className="m-0 text-center font-mono text-[11px] text-hm-ink/55 min-[1024px]:text-left">Demo sign-in: accounts live only in this browser. No server, no email, no real login.</p>
      </div>
      <AuthVisual />
    </div>
  );
}

function AuthVisual() {
  const cards = [
    { name: "ed-interview", pos: "40%", cls: "left-[4%] top-[18%] w-[34%] -rotate-6", seek: 0.2, cap: "THE ONE QUESTION", score: 94 },
    { name: "scene-vlogger", pos: "50%", cls: "left-[33%] top-[8%] w-[38%] rotate-2 z-10", seek: 0.3, cap: "STOP SCROLLING", score: 97 },
    { name: "podcast", pos: "30%", cls: "right-[3%] top-[24%] w-[32%] rotate-6", seek: 0.5, cap: "HERE IS WHY", score: 91 },
  ];
  return (
    <div aria-hidden="true" className="relative hidden overflow-hidden bg-hm-bg2 min-[1024px]:block">
      <div className="hm-glow absolute -top-24 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_195_160/0.16),transparent)]" />
      <div className="hm-grain absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]" />
      <div className="relative mx-auto mt-[9vh] h-[56vh] max-h-[560px] w-[min(88%,560px)]">
        {cards.map((c, i) => (
          <div key={c.name} className={`hm-float absolute aspect-[9/16] overflow-hidden rounded-[22px] bg-black shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] ring-1 ring-hm-ink/15 ${c.cls}`} style={{ animationDelay: `${i * 0.8}s` }}>
            <HVideo name={c.name} pos={c.pos} seek={{ fraction: c.seek, token: 1 }} className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <span className="absolute top-2.5 left-2.5 rounded-md bg-black/60 px-1.5 py-1 font-mono text-[10px] text-hm-lime">{c.score}</span>
            <p className="absolute inset-x-2 bottom-4 m-0 text-center text-[13px] leading-tight font-extrabold text-white">{c.cap}</p>
          </div>
        ))}
      </div>
      <div className="relative mx-auto mt-6 w-[min(88%,560px)]">
        <div className="flex h-12 items-center gap-[3px] rounded-2xl bg-hm-ink/[0.06] px-3 ring-1 ring-hm-ink/10">
          {Array.from({ length: 56 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-hm-ink/25" style={{ height: `${Math.round(22 + Math.abs(Math.sin(i * 0.5) * 40 + Math.sin(i * 1.3) * 22))}%` }} />)}
        </div>
        <h2 className="m-0 mt-8 text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.035em]">One recording. <em className="font-display font-normal italic text-hm-lime">A week of posts.</em></h2>
        <p className="m-0 mt-3 max-w-[30rem] text-[15px] leading-relaxed text-hm-ink/55">Find the moments, trim them, caption them and line them up for every platform, all in one studio.</p>
      </div>
    </div>
  );
}

/** Label, input, error and hint wired together for screen readers. */
export function TextField({ label, error, hint, right, ...props }: { label: string; error?: string | null; hint?: ReactNode; right?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const msg = `${id}-m`;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-[13.5px] font-medium text-hm-ink/80">{label}</label>
        {right}
      </div>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? msg : undefined}
        {...props}
        className={`h-12 w-full rounded-xl bg-hm-ink/[0.06] px-4 text-[15px] text-hm-ink ring-1 transition-[box-shadow,background-color] duration-200 outline-none placeholder:text-hm-ink/30 focus:bg-hm-ink/[0.09] ${error ? "ring-[#ff6b6b]/70" : "ring-hm-ink/12 focus:ring-hm-lime/70"} ${props.className ?? ""}`}
      />
      {(error || hint) && <p id={msg} role={error ? "alert" : undefined} className={`m-0 mt-1.5 text-[12.5px] leading-snug ${error ? "text-[#ff8e8e]" : "text-hm-ink/55"}`}>{error ?? hint}</p>}
    </div>
  );
}

export function PasswordField({ label = "Password", error, hint, labelRight, ...props }: { label?: string; error?: string | null; hint?: ReactNode; labelRight?: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [show, setShow] = useState(false);
  return (
    <TextField
      {...props}
      label={label}
      error={error}
      hint={hint}
      type={show ? "text" : "password"}
      className="pr-20"
      right={
        <span className="flex items-center gap-3">
          {labelRight}
          <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show} className="cursor-pointer text-[12.5px] font-medium text-hm-ink/55 transition-colors hover:text-hm-ink">{show ? "Hide" : "Show"}</button>
        </span>
      }
    />
  );
}

export function Spinner() {
  return <span className="size-4 animate-spin rounded-full border-2 border-hm-bg/30 border-t-hm-bg" aria-hidden="true" />;
}

export function GoogleButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className="flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-hm-ink/[0.07] text-[14.5px] font-medium ring-1 ring-hm-ink/15 transition-colors duration-200 hover:bg-hm-ink/[0.12]">
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8Z" />
        <path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1a6.5 6.5 0 0 1-6.1-4.5H2.3v2.8A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.9 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.3a11 11 0 0 0 0 9.8l3.6-2.8Z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.3 7.1l3.6 2.8A6.5 6.5 0 0 1 12 5.4Z" />
      </svg>
      {label}
    </button>
  );
}

export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 flex items-center gap-3 font-mono text-[11px] tracking-wide text-hm-ink/55 uppercase">
      <span className="h-px flex-1 bg-hm-ink/12" />
      {children}
      <span className="h-px flex-1 bg-hm-ink/12" />
    </div>
  );
}

export function SuccessCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="hm-rise flex flex-col items-center py-10 text-center" role="status">
      <span className="grid size-20 place-items-center rounded-full bg-hm-lime text-hm-bg">
        <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
      </span>
      <h1 className="m-0 mt-6 text-[28px] font-semibold tracking-tight">{title}</h1>
      <p className="m-0 mt-2 text-[15px] text-hm-ink/55">{text}</p>
    </div>
  );
}
