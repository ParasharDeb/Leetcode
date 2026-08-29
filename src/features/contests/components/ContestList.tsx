import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { ContestRow } from "@/src/features/contests/components/ContestRow";
import type { Contest } from "@/src/features/contests/types/contest";

interface ContestListProps {
  title: string;
  contests: Contest[];
  emptyMessage: string;
}

export function ContestList({ title, contests, emptyMessage }: ContestListProps) {
  return (
    <Panel>
      <PanelHeader title={title} meta={`${contests.length} rounds`} />
      {contests.length > 0 ? (
        <ul className="divide-y divide-line">
          {contests.map((contest) => (
            <ContestRow key={contest.id} contest={contest} />
          ))}
        </ul>
      ) : (
        <EmptyState command="ls ~/contests" message={emptyMessage} />
      )}
    </Panel>
  );
}
