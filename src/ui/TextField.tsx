"use client";

import type { InputHTMLAttributes } from "react";
import { useId } from "react";
import { cn } from "@/src/shared/lib/cn";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Hide the label visually but keep it for screen readers. */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
}

export function TextField({
  label,
  hideLabel = false,
  hint,
  error,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className={cn(
          "text-[11px] uppercase tracking-[0.14em] text-ink-faint",
          hideLabel && "sr-only",
        )}
      >
        {label}
      </label>
      <input
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={cn(
          "border bg-bg px-2 py-1 text-ink placeholder:text-ink-faint",
          error ? "border-term-red/60" : "border-line focus:border-line-strong",
          className,
        )}
        {...props}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-[11px] text-ink-faint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-[11px] text-term-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}
