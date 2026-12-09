import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "bg-accent text-ink hover:bg-accent-hover",
  secondary: "bg-surface text-ink border-line hover:bg-tint",
  success: "bg-good text-white hover:opacity-90",
  danger: "bg-bad text-white hover:opacity-90",
  outlineDanger: "bg-surface text-bad border-bad/30 hover:bg-bad/5",
} as const;

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: "sm" | "md" | "lg";
}

const sizes = { sm: "px-2.5 py-1 text-xs", md: "px-3.5 py-2 text-sm", lg: "px-6 py-3 text-base" };

/** Disabled buttons look the same whatever the variant (flat grey), so only usable actions carry colour. */
export function Button({ variant = "primary", size = "md", className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`rounded-sd border border-transparent font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:border-line disabled:bg-tint disabled:text-muted/60 disabled:hover:bg-tint ${variants[variant]} ${sizes[size]} ${className}`}
    />
  );
}
