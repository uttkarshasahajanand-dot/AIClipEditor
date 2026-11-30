import type { ComponentPropsWithoutRef, ReactNode } from "react";

type PillProps = ComponentPropsWithoutRef<"span"> & {
  /** Render as an uppercase, tracked eyebrow label. */
  eyebrow?: boolean;
  children: ReactNode;
};

/** Small rounded label: used for eyebrows, chips and tags. */
export function Pill({
  eyebrow = false,
  className = "",
  children,
  ...rest
}: PillProps) {
  const style = eyebrow
    ? "text-[13px] font-medium uppercase tracking-[0.08em] text-white/55"
    : "rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/90";
  return (
    <span className={`inline-flex items-center gap-1.5 ${style} ${className}`} {...rest}>
      {children}
    </span>
  );
}
