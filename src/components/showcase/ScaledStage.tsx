import type { ReactNode } from "react";

type ScaledStageProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Lays children out on a fixed 1000x600 canvas and scales the canvas to the
 * width of this box, so a demo keeps the same proportions at every size.
 */
export function ScaledStage({ children, className = "" }: ScaledStageProps) {
  return (
    <div className={`@container relative aspect-[5/3] w-full overflow-hidden ${className}`}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: 1000,
          height: 600,
          transform: "scale(tan(atan2(100cqw, 1000px)))",
        }}
      >
        {children}
      </div>
    </div>
  );
}
