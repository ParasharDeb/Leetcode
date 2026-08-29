import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { JudgeLog } from "@/src/features/submissions/components/JudgeLog";
import { SubmissionSource } from "@/src/features/submissions/components/SubmissionSource";
import { SubmissionSummary } from "@/src/features/submissions/components/SubmissionSummary";
import { findSubmission } from "@/src/features/submissions/lib/history";

interface SubmissionPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: SubmissionPageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Submission ${id}` };
}

export default async function SubmissionPage({ params }: SubmissionPageProps) {
  const { id } = await params;
  const submission = findSubmission(id);

  if (!submission) {
    notFound();
  }

  return (
    <PageShell>
      <PageHeader title={`Submission ${submission.id}`} description={`~/submissions/${submission.id}`} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <SubmissionSummary submission={submission} />
          <JudgeLog lines={submission.judgeLog} />
        </div>
        <SubmissionSource source={submission.source} language={submission.language} />
      </div>
    </PageShell>
  );
}
