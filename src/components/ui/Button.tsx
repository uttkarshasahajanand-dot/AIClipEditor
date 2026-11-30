import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "subtle";
type Size = "sm" | "md" | "lg";
type Shape = "pill" | "rounded";

const variants: Record<Variant, string> = {
  primary: "bg-white text-black hover:bg-white/85",
  outline: "border border-white/20 text-white hover:bg-white/10",
  ghost: "text-white/80 hover:text-white",
  subtle: "bg-white/10 text-white hover:bg-white/15",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-10 px-4 text-[15px]",
  lg: "h-12 px-6 text-base",
};

const shapes: Record<Shape, string> = {
  pill: "rounded-full",
  rounded: "rounded-lg",
};

type OwnProps = {
  variant?: Variant;
  size?: Size;
  shape?: Shape;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & { href?: undefined };
type ButtonAsLink = OwnProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof OwnProps | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    shape = "pill",
    className = "",
    children,
    ...rest
  } = props;

  const classes = [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-[background-color,color,transform,border-color] duration-200 ease-out",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    shapes[shape],
    className,
  ].join(" ");

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<ButtonAsLink, keyof OwnProps>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof OwnProps>;
  return (
    <button type="button" className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
