"use client";

type SegmentedProps<T extends string> = {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Small pill-style single-choice control (radio group semantics). */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: SegmentedProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex rounded-full bg-white/[0.07] p-1 ring-1 ring-white/10 ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`h-8 rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
              active ? "bg-white text-black" : "text-white/65 hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
