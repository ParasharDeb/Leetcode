import Link from "next/link";
import { SignOutButton } from "@/src/shell/session/SignOutButton";
import type { SessionUser } from "@/src/shared/types/domain";

interface SessionCardProps {
  user: SessionUser;
}

/** Sidebar footer: who is logged in and where they stand. */
export function SessionCard({ user }: SessionCardProps) {
  return (
    <div className="shrink-0 border-t border-line px-3 py-3">
      <p className="text-[10px] tracking-[0.2em] text-ink-faint uppercase">Session</p>
      <Link
        href={`/profile/${user.username}`}
        className="mt-1 block text-[12px] text-term hover:underline"
      >
        {user.username}
      </Link>
      <p className="truncate text-[11px] text-ink-faint" title={user.email}>
        {user.email}
      </p>
      <dl className="mt-2 grid grid-cols-2 gap-y-1 text-[11px]">
        <dt className="text-ink-faint">rating</dt>
        <dd className="text-right text-ink">{user.rating}</dd>
        <dt className="text-ink-faint">rank</dt>
        <dd className="text-right text-ink">#{user.collegeRank}</dd>
        <dt className="text-ink-faint">streak</dt>
        <dd className="text-right text-term-amber">{user.streakDays}d</dd>
      </dl>
      <SignOutButton />
    </div>
  );
}
