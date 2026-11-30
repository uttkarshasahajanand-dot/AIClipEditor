import Link from "next/link";

type LogoMarkProps = { className?: string };

/** ClipForge mark: a rounded tile with a play wedge and a "forge" spark. */
export function LogoMark({ className = "size-8" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M12 9.5a1.2 1.2 0 0 1 1.83-1.02l9.1 5.9a1.2 1.2 0 0 1 0 2.02l-9.1 5.9A1.2 1.2 0 0 1 12 21.3V9.5Z"
        fill="#000"
      />
      <path
        d="M8 24.5l1.1-2.6 2.6-1.1-2.6-1.1L8 17.1l-1.1 2.6-2.6 1.1 2.6 1.1L8 24.5Z"
        fill="#D6C3A0"
        transform="translate(1 1)"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** Hide the wordmark and show only the mark. */
  markOnly?: boolean;
  /** Smaller mark and wordmark, as used in the navbar. */
  compact?: boolean;
};

export function Logo({ className = "", markOnly = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="ClipForge AI home"
      className={`inline-flex items-center gap-2 text-white ${className}`}
    >
      <LogoMark className={compact ? "size-7" : "size-8"} />
      {!markOnly && (
        <span
          className={`${compact ? "text-[17px]" : "text-[19px]"} font-semibold tracking-[-0.03em]`}
        >
          ClipForge
        </span>
      )}
    </Link>
  );
}
