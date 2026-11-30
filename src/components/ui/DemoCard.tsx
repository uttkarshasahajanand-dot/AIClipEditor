import type { ReactNode } from "react";

type DemoCardProps = {
  children: ReactNode;
  className?: string;
  /** Adds a soft violet glow behind the card. */
  glow?: boolean;
};

/** Large dark rounded card that holds a product demonstration. */
export function DemoCard({ children, className = "", glow = true }: DemoCardProps) {
  return (
    <div className="relative">
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-10 -bottom-6 -z-10 bg-[radial-gradient(60%_60%_at_50%_30%,rgb(103_35_255/0.22),transparent_70%)]"
        />
      )}
      <div
        className={`relative overflow-hidden rounded-[24px] bg-surface ring-1 ring-white/10 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
