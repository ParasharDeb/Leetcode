import { SubmissionRow } from "@/src/features/submissions/components/SubmissionRow";
import type { Submission } from "@/src/features/submissions/types/submission";

interface SubmissionTableProps {
  submissions: Submission[];
}

export function SubmissionTable({ submissions }: SubmissionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-[12px]">
        <caption className="sr-only">Submission history</caption>
        <thead>
          <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Pid</th>
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Problem</th>
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Verdict</th>
            <th scope="col" className="hidden px-3 py-1.5 text-left font-normal sm:table-cell">Lang</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal md:table-cell">Time</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal md:table-cell">Memory</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal sm:table-cell">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((submission) => (
            <SubmissionRow key={submission.id} submission={submission} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
