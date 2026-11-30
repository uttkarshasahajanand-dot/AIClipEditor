import type { ReactNode } from "react";

type ShowcaseCardProps = {
  children: ReactNode;
  className?: string;
};

/** Flat near-black card (#191919, 20px radius) that holds a large demo. */
export function ShowcaseCard({ children, className = "" }: ShowcaseCardProps) {
  return (
    <div className={`overflow-hidden rounded-[20px] bg-[#191919] ${className}`}>
      {children}
    </div>
  );
}
