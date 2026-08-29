import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { ArchiveSummary } from "@/src/features/problems/components/ArchiveSummary";
import { ProblemBrowser } from "@/src/features/problems/components/ProblemBrowser";
import { PROBLEMS, PROBLEM_TAGS } from "@/src/features/problems/data/problems";
import { solvedCountByDifficulty } from "@/src/features/problems/lib/archive";

export const metadata: Metadata = {
  title: "Problems",
};

export default function ProblemsPage() {
  return (
    <PageShell>
      <PageHeader
        title="Problems / Archive"
        description="Every indexed problem on the judge. Filter by difficulty, topic or your own progress."
      />
      <ArchiveSummary solved={solvedCountByDifficulty()} />
      <ProblemBrowser problems={PROBLEMS} tags={PROBLEM_TAGS} />
    </PageShell>
  );
}
