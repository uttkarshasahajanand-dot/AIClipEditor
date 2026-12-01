"use client";

import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { Glyph } from "../Chrome";

export const ring =
  "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";

/** Text inputs, selects and textareas inside Settings. */
export const field =
  "h-11 w-full rounded-xl border border-lp-line bg-hm-bg px-3.5 text-[14px] text-hm-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-lp-muted hover:border-hm-ink/25 focus:border-lp-blue2/70 focus:ring-2 focus:ring-lp-blue2/30 disabled:opacity-60";

/** The shared card surface: graphite, a hairline border and a soft, low shadow. */
export const card = "overflow-hidden rounded-2xl border border-lp-line bg-hm-card shadow-[0_24px_48px_-36px_rgb(0_0_0/0.9)]";

/** A settings card with an anchor id (so the section menu can link to it), an icon tile, a title and an optional action. */
export function Section({ id, icon, title, hint, action, children, tone }: { id: string; icon?: string; title: string; hint?: ReactNode; action?: ReactNode; children: ReactNode; tone?: "danger" }) {
  const danger = tone === "danger";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 min-[1100px]:scroll-mt-24">
      <div className={`${card} ${danger ? "!border-[#ff5b5b]/25 !bg-[#ff5b5b]/[0.035]" : ""}`}>
        <header className={`flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b px-5 py-4 min-[640px]:px-6 ${danger ? "border-[#ff5b5b]/20" : "border-lp-line"}`}>
          <div className="flex min-w-0 items-center gap-3.5">
            {icon && (
              <span className={`grid size-10 flex-none place-items-center rounded-xl ring-1 ${danger ? "bg-[#ff5b5b]/10 text-[#ff8e8e] ring-[#ff5b5b]/25" : "bg-hm-ink/[0.05] text-lp-sky ring-lp-line"}`}>
                <Glyph name={icon} className="size-[18px]" />
              </span>
            )}
            <div className="min-w-0">
              <h2 id={`${id}-heading`} className="m-0 text-[16px] leading-tight font-semibold tracking-tight">{title}</h2>
              {hint && <p className="m-0 mt-1 text-[13px] leading-snug text-lp-muted">{hint}</p>}
            </div>
          </div>
          {action && <div className="flex-none">{action}</div>}
        </header>
        <div className="px-5 py-5 min-[640px]:px-6">{children}</div>
      </div>
    </section>
  );
}

/** A label and its value. Side by side on wider screens, stacked on phones so long values never get squeezed. */
export function Row({ k, v, children, icon }: { k: string; v?: ReactNode; children?: ReactNode; icon?: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-lp-line/70 py-3.5 first:pt-0 last:border-0 last:pb-0 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
      <dt className="flex flex-none items-center gap-2.5 text-[13.5px] text-lp-muted">
        {icon && <Glyph name={icon} className="size-4 text-lp-muted/80" />}
        {k}
      </dt>
      <dd className="m-0 min-w-0 text-[14px] font-medium break-words min-[560px]:text-right">{children ?? v}</dd>
    </div>
  );
}

/** A quiet inset box that groups related controls inside a card. */
export function Inset({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-lp-line bg-hm-ink/[0.03] p-4 ${className}`}>{children}</div>;
}

/** A small uppercase caption above a group. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="m-0 mb-3 font-mono text-[10.5px] tracking-[0.12em] text-lp-muted uppercase">{children}</p>;
}

/** An on/off switch with a visible label, for notification preferences. */
export function Toggle({ checked, onChange, label, description, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-lp-line/70 py-3.5 first:pt-0 last:border-0 last:pb-0">
      <div className="min-w-0">
        <p className="m-0 text-[14px] font-medium">{label}</p>
        {description && <p className="m-0 mt-0.5 text-[12.5px] leading-snug text-lp-muted">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-7 w-12 flex-none cursor-pointer rounded-full transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${ring} ${checked ? "bg-lp-blue" : "bg-hm-ink/25 hover:bg-hm-ink/35"}`}
      >
        <span className={`absolute top-1 left-1 size-5 rounded-full bg-hm-bg shadow-sm transition-transform duration-300 motion-reduce:transition-none ${checked ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

/** A labelled meter, used for the placeholder usage figures. */
export function Meter({ label, value, max, hint }: { label: string; value: number; max: number; hint?: string }) {
  const { t } = useT();
  const pct = Math.min(100, Math.round((value / Math.max(1, max)) * 100));
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-medium">{label}</span>
        <span className="font-mono text-[12px] text-lp-text2">{hint ?? t("settings.meter.of", { value, max })}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-hm-ink/10" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}>
        <div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** A big number with a caption, for the plan summary. */
export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="rounded-xl border border-lp-line bg-hm-ink/[0.03] p-4">
      <p className="m-0 font-mono text-[10.5px] tracking-[0.1em] text-lp-muted uppercase">{label}</p>
      <p className="m-0 mt-2 text-[26px] leading-none font-semibold tracking-tight">{value}</p>
      {sub && <p className="m-0 mt-1.5 text-[12px] text-lp-muted">{sub}</p>}
    </div>
  );
}

export function Message({ error, message }: { error?: string; message?: string }) {
  return (
    <>
      {error && <p role="alert" className="m-0 mt-3 text-[13px] text-red-500">{error}</p>}
      {message && <p role="status" className="m-0 mt-3 text-[13px] text-green-600">{message}</p>}
    </>
  );
}
