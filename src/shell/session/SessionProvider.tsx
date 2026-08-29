"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useSession } from "@/src/features/auth/lib/authClient";
import { toSessionUser } from "@/src/shell/session/toSessionUser";
import { CURRENT_USER } from "@/src/shell/data/session";
import type { SessionUser } from "@/src/shared/types/domain";

interface SessionValue {
  user: SessionUser;
  isPending: boolean;
}

const SessionContext = createContext<SessionValue | null>(null);

/**
 * Holds the signed-in user for the whole shell. Identity comes from Better
 * Auth; ranking figures stay mocked until the stats service exists.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const { data, isPending } = useSession();
  const user = data?.user ? toSessionUser(data.user) : CURRENT_USER;

  return (
    <SessionContext.Provider value={{ user, isPending }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSessionUser(): SessionValue {
  const value = useContext(SessionContext);

  if (!value) {
    throw new Error("useSessionUser must be used inside <SessionProvider>.");
  }
  return value;
}
