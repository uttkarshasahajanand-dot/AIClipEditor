import type { ReactNode } from "react";

type ScaledCanvasProps = {
  /** Design width and height in pixels. Children are laid out at this size. */
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
};

/**
 * Lays children out on a fixed canvas and scales it to the width of this box,
 * keeping the canvas proportions at every screen size.
 */
export function ScaledCanvas({ width, height, children, className = "" }: ScaledCanvasProps) {
  return (
    <div
      className={`@container relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(tan(atan2(100cqw, ${width}px)))`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
