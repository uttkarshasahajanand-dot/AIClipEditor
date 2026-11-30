"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { poster } from "@/data/home";
import { FOOTER_COLS } from "@/data/home";
import { useAuth } from "@/lib/auth";
import { Cta, Glow, Logo, useStartHref } from "./shared";

const STRIP_A = ["scene-vlogger", "podcast", "ed-interview", "scene-speaker", "gaming", "wall-teacher", "scene-presenter", "scene-lifestyle"];
const STRIP_B = ["scene-sofa-trio", "auto-edit", "wall-webinar", "scene-island", "soccer", "scene-dunes", "clipanything-card", "reframe-card"];

function Strip({ names, reverse }: { names: string[]; reverse?: boolean }) {
  const loop = [...names, ...names];
  return (
    <div className="overflow-hidden">
      <div className="lp-marquee flex w-max gap-3" style={{ animationDirection: reverse ? "reverse" : "normal", animationDuration: reverse ? "80s" : "65s" }}>
        {loop.map((n, i) => (
          <div key={i} aria-hidden="true" className="h-[120px] w-[200px] flex-none overflow-hidden rounded-xl bg-lp-card ring-1 ring-lp-ink/10 min-[768px]:h-[150px] min-[768px]:w-[260px]">
            <img src={poster(n)} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-80" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FinalCta() {
  const start = useStartHref();
  const { user } = useAuth();
  return (
    <section className="relative isolate overflow-hidden bg-lp-bg py-24 text-lp-ink md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-3 opacity-50 [mask-image:radial-gradient(60%_70%_at_50%_50%,transparent,#000_80%)]">
        <Strip names={STRIP_A} />
        <Strip names={STRIP_B} reverse />
        <Strip names={[...STRIP_A].reverse()} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_50%,rgb(20_20_20/0.92),rgb(20_20_20/0.5)_60%,transparent)]" />
      <div className="mx-auto max-w-[900px] px-4 text-center">
        <h2 className="m-0 font-lp text-[clamp(2.6rem,8vw,6.4rem)] leading-[0.92] font-semibold tracking-[-0.055em] text-balance">Your next clips are already <Glow>in your footage.</Glow></h2>
        <p className="mx-auto m-0 mt-6 max-w-[32rem] text-[18px] leading-relaxed text-lp-ink/65">Upload one long video and see what ClipForge finds. It takes a minute to look around.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row">
          <Cta href={start} size="lg">{user ? "Open your studio" : "Start creating free"}</Cta>
          {!user && <Link href="/login" className="inline-flex h-14 items-center justify-center rounded-full px-7 text-[16px] font-medium ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.08]">Log in</Link>}
        </div>
        <p className="m-0 mt-5 font-mono text-[11.5px] text-lp-ink/55">Demo account stays in your browser. No card, no server.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-lp-ink/[0.08] bg-lp-bg text-lp-ink">
      <div className="mx-auto w-full max-w-[1320px] px-4 pt-16 min-[1024px]:px-8 min-[1024px]:pt-20">
        <div className="grid gap-12 min-[1024px]:grid-cols-[1.1fr_3fr]">
          <div>
            <Logo />
            <p className="m-0 mt-4 max-w-[19rem] text-[15px] leading-relaxed text-lp-ink/55">Turn one long video into a feed of short clips, then line them up for every platform.</p>
            <div className="mt-6 flex gap-2">
              <Link href="/login" className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium ring-1 ring-lp-ink/20 hover:bg-lp-ink/[0.08]">Log in</Link>
              <Link href="/register" className="inline-flex h-10 items-center rounded-full bg-lp-blue hover:bg-lp-blue2 px-4 text-[14px] font-semibold text-lp-bg">Sign up</Link>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 min-[640px]:grid-cols-3 min-[1024px]:grid-cols-5">
            {FOOTER_COLS.map((c) => (
              <div key={c.title}>
                <h2 className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-ink/55 uppercase">{c.title}</h2>
                <ul className="m-0 mt-4 flex list-none flex-col gap-1 p-0">
                  {c.links.map((l) => <li key={l.label}><Link href={l.href} className="inline-flex min-h-8 items-center text-[14.5px] text-lp-ink/70 transition-colors duration-200 hover:text-lp-sky">{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-lp-ink/10 py-6 font-mono text-[11.5px] text-lp-ink/55 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between">
          <p className="m-0">&copy; {new Date().getFullYear()} ClipForge AI</p>
          <p className="m-0">Product preview. Footage is licensed stock. No social accounts are connected.</p>
        </div>
      </div>
      <p aria-hidden="true" className="pointer-events-none m-0 -mb-[0.18em] text-center font-lp text-[clamp(4.5rem,21vw,19rem)] leading-[0.85] font-semibold tracking-[-0.07em] text-lp-ink/[0.04] select-none">ClipForge</p>
    </footer>
  );
}
