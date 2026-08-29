import { CURRENT_USER } from "@/src/shell/data/session";
import type { SessionUser } from "@/src/shared/types/domain";

interface AuthUser {
  name: string;
  email: string;
}

/** Terminal prompts need a shell-safe handle, which Better Auth does not store. */
export function toUsername(email: string): string {
  const local = email.split("@")[0] ?? "";
  const handle = local.toLowerCase().replace(/[^a-z0-9_]+/g, "_");
  return handle.length > 0 ? handle : "user";
}

/**
 * Real identity over mocked ranking figures. Rating, rank, solved count and
 * streak still come from `CURRENT_USER` until those endpoints exist.
 */
export function toSessionUser(user: AuthUser): SessionUser {
  return {
    ...CURRENT_USER,
    username: toUsername(user.email),
    displayName: user.name || toUsername(user.email),
    email: user.email,
  };
}
