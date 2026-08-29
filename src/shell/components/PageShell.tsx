import type { ReactNode } from "react";
import { cn } from "@/src/shared/lib/cn";

interface PageShellProps {
  children: ReactNode;
  /** Wide layouts (the problem workspace) opt out of the reading width. */
  bleed?: boolean;
}

export function PageShell({ children, bleed = false }: PageShellProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col gap-4 px-3 py-4 sm:px-5 sm:py-6",
        bleed ? "max-w-none" : "max-w-[1400px]",
      )}
    >
      {children}
    </div>
  );
}

interface PageHeaderProps {
  /** Uppercase route title, e.g. `PROBLEMS / ARCHIVE`. */
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-line pb-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[15px] tracking-[0.16em] text-ink uppercase">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl font-sans text-[12px] text-ink-dim">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </header>
  );
}
