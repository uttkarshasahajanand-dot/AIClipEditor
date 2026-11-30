import type { ReactNode } from "react";
import { SparklesIcon } from "./icons";
import { Pill } from "./Pill";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  className?: string;
  /** "large" uses the roomier 800px headline and 20px supporting text. */
  size?: "default" | "large";
};

/** Centered section intro: eyebrow, large headline and a muted paragraph. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className = "",
  size = "default",
}: SectionHeadingProps) {
  const large = size === "large";
  return (
    <div className={`mx-auto text-center ${large ? "max-w-[800px]" : "max-w-[760px]"} ${className}`}>
      <Pill eyebrow>
        <SparklesIcon width={14} height={14} />
        {eyebrow}
      </Pill>
      <h2
        id={id}
        className={`mt-4 text-[32px] leading-[1.1] font-semibold text-balance text-white sm:text-[40px] lg:text-[48px] lg:leading-[1.08] ${
          large ? "tracking-[-0.031em]" : "tracking-[-0.035em]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mx-auto mt-5 text-pretty ${
          large
            ? "max-w-[680px] text-[17px] leading-[1.6] text-white/50 sm:text-[20px] sm:leading-[30px]"
            : "max-w-[640px] text-base leading-relaxed text-muted sm:text-[18px]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
