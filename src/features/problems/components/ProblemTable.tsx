import { ProblemRow } from "@/src/features/problems/components/ProblemRow";
import type { Problem } from "@/src/features/problems/types/problem";

interface ProblemTableProps {
  problems: Problem[];
}

export function ProblemTable({ problems }: ProblemTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-[12px]">
        <caption className="sr-only">Problem archive</caption>
        <thead>
          <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Id</th>
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Title</th>
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Level</th>
            <th scope="col" className="hidden px-3 py-1.5 text-left font-normal md:table-cell">Tags</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal sm:table-cell">Acc</th>
            <th scope="col" className="px-3 py-1.5 text-right font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((problem) => (
            <ProblemRow key={problem.id} problem={problem} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
