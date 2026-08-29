import Link from "next/link";
import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import type { SessionUser } from "@/src/shared/types/domain";

interface SessionBannerProps {
  user: SessionUser;
  /** Lines printed under the banner, like a message of the day. */
  motd: string[];
}

/** The first thing you see: a login banner that states what CodeTerm is. */
export function SessionBanner({ user, motd }: SessionBannerProps) {
  return (
    <section className="border border-line bg-surface px-4 py-5">
      <p className="text-[20px] tracking-[0.24em] text-ink sm:text-[26px]">
        CODETERM<span className="caret text-term">_</span>
      </p>
      <p className="mt-1 max-w-xl font-sans text-[13px] text-ink-dim">
        Your college&apos;s competitive programming terminal. Solve, compete, climb.
      </p>

      <div className="mt-4 flex flex-col gap-0.5 text-[12px] text-ink-faint">
        {motd.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px]">
        <TerminalPrompt user={user.username} host={user.host} path="~" />
        <Link href="/problems" className="text-term hover:underline">
          solve
        </Link>
        <span className="text-ink-faint">·</span>
        <Link href="/contests" className="text-term hover:underline">
          compete
        </Link>
        <span className="text-ink-faint">·</span>
        <Link href="/leaderboard" className="text-term hover:underline">
          climb
        </Link>
      </div>
    </section>
  );
}
