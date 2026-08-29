"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/src/shared/lib/cn";

type Variant = "primary" | "ghost" | "danger";

const VARIANT_CLASS: Record<Variant, string> = {
  primary:
    "border-term/50 bg-term/10 text-term hover:bg-term/20 disabled:hover:bg-term/10",
  ghost:
    "border-line-strong bg-transparent text-ink-dim hover:border-ink-faint hover:text-ink",
  danger:
    "border-term-red/50 bg-term-red/10 text-term-red hover:bg-term-red/20",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({
  variant = "ghost",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "border px-3 py-1 text-[12px] tracking-[0.04em] transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-45",
        VARIANT_CLASS[variant],
        className,
      )}
      {...props}
    />
  );
}
