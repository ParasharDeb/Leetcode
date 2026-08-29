import type { ReactNode } from "react";
import { cn } from "@/src/shared/lib/cn";

interface PanelProps {
  children: ReactNode;
  className?: string;
}

/** A workstation module: square corners, thin border, dark surface. */
export function Panel({ children, className }: PanelProps) {
  return (
    <section className={cn("border border-line bg-surface", className)}>
      {children}
    </section>
  );
}

interface PanelHeaderProps {
  title: string;
  /** Small technical annotation shown on the right of the header bar. */
  meta?: ReactNode;
  className?: string;
}

export function PanelHeader({ title, meta, className }: PanelHeaderProps) {
  return (
    <header
      className={cn(
        "flex items-center justify-between gap-3 border-b border-line px-3 py-1.5",
        className,
      )}
    >
      <h2 className="text-[11px] uppercase tracking-[0.14em] text-ink-dim">
        {title}
      </h2>
      {meta ? (
        <div className="text-[11px] text-ink-faint">{meta}</div>
      ) : null}
    </header>
  );
}

export function PanelBody({ children, className }: PanelProps) {
  return <div className={cn("p-3", className)}>{children}</div>;
}

export function PanelFooter({ children, className }: PanelProps) {
  return (
    <footer
      className={cn(
        "border-t border-line px-3 py-1.5 text-[11px] text-ink-faint",
        className,
      )}
    >
      {children}
    </footer>
  );
}
