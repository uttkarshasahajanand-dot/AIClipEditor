"use client";

import { useEffect, useId, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useT } from "@/lib/i18n";

const PATHS: Record<string, ReactNode> = {
  upload: <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />,
  play: <path d="M7 4.8a1 1 0 0 1 1.5-.86l10.4 6.7a1 1 0 0 1 0 1.72L8.5 19.06A1 1 0 0 1 7 18.2V4.8Z" fill="currentColor" stroke="none" />,
  pause: <path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor" stroke="none" />,
  scissors: <path d="M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.1 7.9 20 18M8.1 16.1 20 6" />,
  edit: <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Zm9-13 3 3" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />,
  download: <path d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5M4 19h16" />,
  check: <path d="m4.5 12.5 5 5L19.5 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  calendar: <path d="M4 8h16M7 3v4M17 3v4M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />,
  clock: <path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  history: <path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4M12 8v4l3 2" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  sparkles: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />,
  sound: <path d="M4 9v6h4l5 4V5L8 9H4Zm13 0a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12" />,
  mute: <path d="M4 9v6h4l5 4V5L8 9H4Zm13 1 5 5m0-5-5 5" />,
  chevL: <path d="m15 5-7 7 7 7" />,
  chevR: <path d="m9 5 7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  undo: <path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" />,
  film: <path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M16 9h4M4 15h4M16 15h4" />,
  info: <path d="M12 11v6m0-10h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  drag: <path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01" strokeWidth="3" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0" />,
  alert: <path d="M12 9v5m0 3h.01M10.3 4.1 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0Z" />,
  retry: <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

export function Icon({ name, className = "size-[18px]" }: { name: keyof typeof PATHS | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`} aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "lime" | "ghost" | "soft" | "danger"; size?: "sm" | "md" | "lg"; icon?: string };

const V = {
  lime: "bg-lp-blue text-hm-bg hover:bg-lp-blue2 hover:shadow-[0_8px_26px_-8px_rgb(255_255_255/0.05)]",
  ghost: "ring-1 ring-hm-ink/20 text-hm-ink hover:bg-hm-ink/[0.08]",
  soft: "bg-hm-ink/[0.08] text-hm-ink hover:bg-hm-ink/[0.14]",
  danger: "bg-[#ff5b5b]/15 text-[#ff8e8e] hover:bg-[#ff5b5b]/25",
};
const S = { sm: "h-9 px-3.5 text-[13px]", md: "h-11 px-5 text-[14px]", lg: "h-12 px-6 text-[15px]" };

export function Btn({ variant = "soft", size = "md", icon, className = "", children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex flex-none cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform,opacity] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 ${V[variant]} ${S[size]} ${className}`}
    >
      {icon && <Icon name={icon} className="size-4" />}
      {children}
    </button>
  );
}

export function Segmented<T extends string>({ value, onChange, options, label, className = "" }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode; title?: string }[]; label: string; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`inline-flex max-w-full overflow-x-auto rounded-xl bg-hm-ink/[0.08] p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          title={o.title}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`h-9 flex-none cursor-pointer rounded-lg px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${value === o.value ? "bg-hm-ink text-hm-bg" : "text-hm-ink/70 hover:text-hm-ink"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Panel({ title, hint, children, className = "", action }: { title?: ReactNode; hint?: ReactNode; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={`rounded-xl bg-hm-card p-4 ring-1 ring-hm-ink/10 md:p-5 ${className}`}>
      {(title || action) && (
        <header className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="m-0 text-[15px] font-semibold tracking-tight">{title}</h2>}
            {hint && <p className="m-0 mt-0.5 text-[12.5px] leading-snug text-hm-ink/50">{hint}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export const inputCls = "h-11 w-full rounded-xl bg-hm-ink/[0.06] px-3.5 text-[14px] text-hm-ink ring-1 ring-hm-ink/10 outline-none transition-[box-shadow,background-color] duration-200 placeholder:text-hm-ink/55 focus:bg-hm-ink/[0.09] focus:ring-hm-lime/60";

export function Field({ label, children, hint, right }: { label: string; children: ReactNode; hint?: ReactNode; right?: ReactNode }) {
  const id = useId();
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="font-mono text-[11px] tracking-wide text-hm-ink/50 uppercase">{label}</label>
        {right}
      </div>
      <div id={id}>{children}</div>
      {hint && <p className="m-0 mt-1.5 text-[12px] text-hm-ink/55">{hint}</p>}
    </div>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "lime" | "blue" | "red" | "amber" }) {
  const t = { neutral: "bg-hm-ink/10 text-hm-ink/75", lime: "bg-hm-lime/15 text-hm-lime", blue: "bg-hm-blue/15 text-hm-blue", red: "bg-[#ff5b5b]/15 text-[#ff8e8e]", amber: "bg-lp-blue/15 text-lp-sky" }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] leading-none tracking-wide whitespace-nowrap uppercase ${t}`}>{children}</span>;
}

/** Slide-over panel with a dimmed backdrop. Closes on Escape or backdrop click. */
export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode }) {
  const { t } = useT();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  return (
    <div className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-modal="true" aria-label={typeof title === "string" ? title : t("ui.details")} className={`absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-hm-bg2 shadow-[-30px_0_80px_-20px_rgb(0_0_0/0.7)] ring-1 ring-hm-ink/10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
        <header className="flex items-center justify-between gap-3 border-b border-hm-ink/10 px-5 py-4">
          <h2 className="m-0 min-w-0 truncate text-[16px] font-semibold">{title}</h2>
          <button type="button" onClick={onClose} aria-label={t("common.close")} className="grid size-10 flex-none cursor-pointer place-items-center rounded-full text-hm-ink/70 transition-colors hover:bg-hm-ink/10 hover:text-hm-ink">
            <Icon name="x" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{open && children}</div>
      </aside>
    </div>
  );
}

export function Empty({ icon, title, text, children, as: Heading = "h2" }: { icon: string; title: string; text: string; children?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="mx-auto flex max-w-[420px] flex-col items-center py-16 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-hm-ink/[0.07] text-hm-lime"><Icon name={icon} className="size-7" /></span>
      <Heading className="m-0 mt-5 text-[20px] font-semibold tracking-tight">{title}</Heading>
      <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-hm-ink/55">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("cf-toast", { detail: message }));
}
