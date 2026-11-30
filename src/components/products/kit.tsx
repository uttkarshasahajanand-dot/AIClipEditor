"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { Cta, Eyebrow, useStartHref } from "@/components/landing/shared";
import { useSeen } from "@/components/landing/hooks";
import { Icon } from "@/components/studio/ui";
import { poster } from "@/data/home";
import { useAuth } from "@/lib/auth";
import { CARD, LEAD, SH } from "./styles";

/** True once the page has hydrated. Lets a demo read the clock or the window without a hydration mismatch. */
export const useMounted = () => useSyncExternalStore(() => () => {}, () => true, () => false);

/** Fades and lifts its content in once it scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.1);
  return (
    <div ref={ref} style={{ transitionDelay: seen ? `${delay}ms` : "0ms" }} className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

export function Section({ children, tone = "base", id, className = "" }: { children: ReactNode; tone?: "base" | "alt"; id?: string; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-16 md:py-24 ${tone === "alt" ? "bg-lp-bg2" : "bg-lp-bg"} ${className}`}>
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">{children}</div>
    </section>
  );
}

export function Head({ eyebrow, title, text, center = false }: { eyebrow: string; title: ReactNode; text?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-[46rem] md:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      <div className={center ? "flex justify-center" : ""}><Eyebrow>{eyebrow}</Eyebrow></div>
      <h2 className={SH}>{title}</h2>
      {text && <p className={`${LEAD} mt-4`}>{text}</p>}
    </div>
  );
}

/** Primary call to action: the Studio when signed in, sign-up otherwise. */
export function StartCta({ children, size = "lg" }: { children: ReactNode; size?: "md" | "lg" }) {
  const start = useStartHref();
  const { user } = useAuth();
  return <Cta href={start} size={size}>{user ? "Open the studio" : children}</Cta>;
}

export function Ghost({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex h-14 items-center justify-center gap-2 rounded-full px-7 text-[16px] font-medium whitespace-nowrap text-lp-ink ring-1 ring-lp-ink/20 transition-[background-color,box-shadow] duration-300 hover:bg-lp-ink/[0.07] hover:ring-lp-ink/40">{children}</Link>;
}

export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`m-0 font-mono text-[11.5px] leading-relaxed text-lp-muted ${className}`}>{children}</p>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex h-8 items-center rounded-full bg-lp-ink/[0.07] px-3 font-mono text-[11.5px] text-lp-text2 ring-1 ring-lp-line">{children}</span>;
}

export type Feature = { icon: string; title: string; text: string };

export function FeatureGrid({ items, cols = 3 }: { items: Feature[]; cols?: 2 | 3 | 4 }) {
  const c = cols === 4 ? "min-[1024px]:grid-cols-4" : cols === 2 ? "" : "min-[1024px]:grid-cols-3";
  return (
    <div className={`grid gap-3 min-[640px]:grid-cols-2 ${c}`}>
      {items.map((f, i) => (
        <Reveal key={f.title} delay={(i % 3) * 70}>
          <div className={`${CARD} group h-full p-6 transition-[background-color,box-shadow] duration-300 hover:bg-lp-card2`}>
            <span className="grid size-10 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line transition-colors duration-300 group-hover:bg-lp-blue group-hover:text-lp-bg"><Icon name={f.icon} className="size-5" /></span>
            <h3 className="m-0 mt-5 text-[17px] font-semibold tracking-tight">{f.title}</h3>
            <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{f.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export type Step = { title: string; text: string };

/** Numbered steps. "rail" is a vertical timeline, "row" is a row of connected cards. */
export function Steps({ items, variant = "rail" }: { items: Step[]; variant?: "rail" | "row" }) {
  if (variant === "row")
    return (
      <ol className="m-0 grid list-none gap-3 p-0 min-[768px]:grid-cols-2 min-[1100px]:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ ["--n" as string]: items.length }}>
        {items.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 80} className="h-full">
              <div className={`${CARD} relative h-full p-6`}>
                <span className="font-mono text-[12px] tracking-[0.14em] text-lp-sky">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="m-0 mt-3 text-[17px] font-semibold tracking-tight">{s.title}</h3>
                <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{s.text}</p>
                {i < items.length - 1 && <span aria-hidden="true" className="absolute top-1/2 -right-[11px] z-10 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-lp-bg text-lp-muted ring-1 ring-lp-line min-[1100px]:grid"><Icon name="chevR" className="size-3" /></span>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    );
  return (
    <ol className="relative m-0 list-none p-0">
      <span aria-hidden="true" className="absolute top-3 bottom-3 left-[19px] w-px bg-lp-line" />
      {items.map((s, i) => (
        <li key={s.title} className="relative pb-8 pl-14 last:pb-0">
          <Reveal delay={i * 70}>
            <span className="absolute top-0 -left-14 grid size-10 place-items-center rounded-full bg-lp-bg2 font-mono text-[12px] text-lp-sky ring-1 ring-lp-line">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="m-0 text-[18px] font-semibold tracking-tight">{s.title}</h3>
            <p className="m-0 mt-1.5 max-w-[34rem] text-[15px] leading-relaxed text-lp-muted">{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export type UseCase = { title: string; text: string; img: string };

export function UseCases({ items }: { items: UseCase[] }) {
  return (
    <div className="grid gap-3 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {items.map((u, i) => (
        <Reveal key={u.title} delay={(i % 3) * 70}>
          <article className={`${CARD} group h-full overflow-hidden`}>
            <div className="relative aspect-[16/9] overflow-hidden bg-black">
              <img src={poster(u.img)} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-80 transition-[transform,opacity] duration-700 group-hover:scale-[1.04] group-hover:opacity-100" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-lp-card via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="m-0 text-[17px] font-semibold tracking-tight">{u.title}</h3>
              <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-lp-muted">{u.text}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();
  return (
    <div className={`${CARD} divide-y divide-lp-line overflow-hidden`}>
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q}>
            <h3 className="m-0">
              <button type="button" aria-expanded={on} aria-controls={`${uid}-${i}`} id={`${uid}-b${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left text-[16px] font-medium outline-none transition-colors duration-200 hover:bg-lp-ink/[0.03] focus-visible:bg-lp-ink/[0.05] focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-inset min-[768px]:px-7">
                {f.q}
                <span aria-hidden="true" className={`grid size-7 flex-none place-items-center rounded-full ring-1 ring-lp-line transition-transform duration-300 motion-reduce:transition-none ${on ? "rotate-45" : ""}`}><Icon name="plus" className="size-3.5" /></span>
              </button>
            </h3>
            <div id={`${uid}-${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden" inert={!on}>
                <p className="m-0 max-w-[48rem] px-5 pb-6 text-[15px] leading-relaxed text-lp-muted min-[768px]:px-7">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Closing band: a product-specific call to action over a small stack of sample frames. */
export function CtaBand({ title, text, label, second, posters }: { title: ReactNode; text: string; label: string; second?: { label: string; href: string }; posters: [string, string, string] }) {
  return (
    <section className="relative overflow-hidden bg-lp-bg py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
        <div className={`${CARD} relative isolate overflow-hidden px-6 py-14 min-[768px]:px-12 min-[1024px]:py-20`}>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_85%_50%,rgb(255_255_255/0.05),transparent)]" />
          <div className="grid items-center gap-10 min-[1024px]:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className={SH}>{title}</h2>
              <p className={`${LEAD} mt-4 max-w-[34rem]`}>{text}</p>
              <div className="mt-8 flex flex-col gap-3 min-[520px]:flex-row">
                <StartCta>{label}</StartCta>
                {second && <Ghost href={second.href}>{second.label}</Ghost>}
              </div>
              <Note className="mt-5">Demo account stays in your browser. No card, no server.</Note>
            </div>
            <div aria-hidden="true" className="relative mx-auto hidden h-[260px] w-full max-w-[420px] min-[1024px]:block">
              {posters.map((p, i) => (
                <img key={p} src={poster(p)} alt="" loading="lazy" decoding="async" className="absolute top-0 aspect-[3/4] h-[230px] rounded-xl object-cover ring-1 ring-lp-line shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8)]" style={{ left: `${i * 31}%`, transform: `translateY(${i === 1 ? 24 : 0}px) rotate(${(i - 1) * 4}deg)` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dark phone-shaped frame used by several demos. */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative mx-auto overflow-hidden rounded-[26px] bg-black p-1.5 ring-1 ring-lp-line shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ${className}`}><div className="overflow-hidden rounded-[20px]">{children}</div></div>;
}
