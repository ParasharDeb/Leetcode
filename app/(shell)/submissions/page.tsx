import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { SubmissionHistory } from "@/src/features/submissions/components/SubmissionHistory";
import { acceptanceRate, listSubmissions } from "@/src/features/submissions/lib/history";
import { formatPercent } from "@/src/shared/lib/format";

export const metadata: Metadata = {
  title: "Submissions",
};

export default function SubmissionsPage() {
  const submissions = listSubmissions();

  return (
    <PageShell>
      <PageHeader
        title="Submissions"
        description={`Every run the judge has recorded for you · ${formatPercent(acceptanceRate())} accepted`}
      />
      <SubmissionHistory submissions={submissions} />
    </PageShell>
  );
}
