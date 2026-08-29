import Link from "next/link";
import { formatRuntime, formatTimestamp } from "@/src/shared/lib/format";
import { languageLabel } from "@/src/shared/lib/language";
import { verdictCode, verdictTone } from "@/src/shared/lib/verdict";
import { StatusTag } from "@/src/ui/StatusTag";
import type { AttemptSummary } from "@/src/features/problems/types/problem";

interface AttemptHistoryProps {
  attempts: AttemptSummary[];
}

export function AttemptHistory({ attempts }: AttemptHistoryProps) {
  if (attempts.length === 0) {
    return (
      <section>
        <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Your attempts</h2>
        <p className="mt-2 text-[12px] text-ink-faint">
          No submissions yet. Run the samples first, then submit.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Your attempts</h2>
      <ul className="mt-2 flex flex-col divide-y divide-line border border-line">
        {attempts.map((attempt) => (
          <li key={attempt.id} className="flex flex-wrap items-center gap-3 px-3 py-1.5 text-[12px]">
            <StatusTag label={verdictCode(attempt.verdict)} tone={verdictTone(attempt.verdict)} />
            <Link href={`/submissions/${attempt.id}`} className="text-ink hover:text-term">
              {attempt.id}
            </Link>
            <span className="text-ink-faint">{languageLabel(attempt.language)}</span>
            <span className="text-ink-faint">{formatRuntime(attempt.runtimeMs)}</span>
            <span className="ml-auto text-ink-faint">{formatTimestamp(attempt.submittedAt)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
