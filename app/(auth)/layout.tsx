import type { ReactNode } from "react";

/** Auth routes render outside the app shell — no sidebar, no terminal dock. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="frame-grid flex min-h-dvh items-center justify-center px-4 py-10">
      {children}
    </div>
  );
}
