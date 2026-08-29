"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import { SegmentedTabs } from "@/src/ui/SegmentedTabs";
import { SubmissionTable } from "@/src/features/submissions/components/SubmissionTable";
import type { Submission } from "@/src/features/submissions/types/submission";

type VerdictFilter = "all" | "accepted" | "failed";

interface SubmissionHistoryProps {
  submissions: Submission[];
}

/** Process history for the signed-in user, filtered by outcome. */
export function SubmissionHistory({ submissions }: SubmissionHistoryProps) {
  const [filter, setFilter] = useState<VerdictFilter>("all");

  const visible = useMemo(() => {
    if (filter === "all") {
      return submissions;
    }
    if (filter === "accepted") {
      return submissions.filter((entry) => entry.verdict === "accepted");
    }
    return submissions.filter((entry) => entry.verdict !== "accepted");
  }, [submissions, filter]);

  const acceptedCount = submissions.filter((entry) => entry.verdict === "accepted").length;

  return (
    <Panel>
      <PanelHeader
        title="Process history"
        meta={
          <SegmentedTabs
            label="Verdict filter"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "all", count: submissions.length },
              { value: "accepted", label: "accepted", count: acceptedCount },
              { value: "failed", label: "failed", count: submissions.length - acceptedCount },
            ]}
          />
        }
      />
      {visible.length > 0 ? (
        <SubmissionTable submissions={visible} />
      ) : (
        <EmptyState
          command="ls ~/submissions"
          message="No submissions match this filter."
          hint="Solve a problem to add one: cd ~/problems"
        />
      )}
      <PanelFooter>timestamps in UTC · judge retains source for 90 days</PanelFooter>
    </Panel>
  );
}
