import type { ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Tailwind gap/padding class applied to each repeated list, e.g. "gap-10 pr-10". */
  listClassName?: string;
  /** Scroll the other way. */
  reverse?: boolean;
  label: string;
};

/**
 * Infinite horizontal scroller. The children are rendered twice and the track
 * slides by half its width, so the loop is seamless. Pauses on hover and fades
 * out at both edges.
 */
export function Marquee({
  children,
  className = "",
  listClassName = "gap-10 pr-10",
  reverse = false,
  label,
}: MarqueeProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] ${className}`}
    >
      <div
        className={`flex w-max group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {/* Each half repeats the items twice so it is wider than any screen
            up to about 3600px; otherwise a gap would show at the loop point. */}
        <ul className={`flex shrink-0 ${listClassName}`}>
          {children}
          {children}
        </ul>
        <ul aria-hidden="true" className={`flex shrink-0 ${listClassName}`}>
          {children}
          {children}
        </ul>
      </div>
    </div>
  );
}
