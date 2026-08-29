import type { ReactNode } from "react";
import { BrandMark } from "@/src/shell/components/BrandMark";

interface AuthPanelProps {
  /** Command-style caption, e.g. `auth --login`. */
  command: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

/** The framed terminal window both auth routes are rendered inside. */
export function AuthPanel({
  command,
  title,
  description,
  children,
  footer,
}: AuthPanelProps) {
  return (
    <div className="w-full max-w-md">
      <div className="mb-4 flex items-baseline justify-between">
        <BrandMark />
        <span className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">
          college judge
        </span>
      </div>

      <section className="border border-line bg-surface">
        <header className="flex items-center justify-between gap-3 border-b border-line px-3 py-1.5">
          <h1 className="text-[11px] tracking-[0.14em] text-ink-dim uppercase">
            {title}
          </h1>
          <span className="text-[11px] text-ink-faint">{command}</span>
        </header>

        <div className="p-4">
          <p className="mb-4 font-sans text-[12px] text-ink-dim">{description}</p>
          {children}
        </div>

        <footer className="border-t border-line px-3 py-2 text-[11px] text-ink-faint">
          {footer}
        </footer>
      </section>
    </div>
  );
}
