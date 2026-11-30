type AvatarProps = {
  name: string;
  /** Hue (0-360) used to generate a unique gradient. */
  hue: number;
  className?: string;
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Gradient initials avatar for fictional placeholder people. */
export function Avatar({ name, hue, className = "size-14" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-base font-semibold text-white/95 ring-2 ring-white/10 ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${(hue + 50) % 360} 65% 32%))`,
      }}
    >
      {initials(name)}
    </span>
  );
}
