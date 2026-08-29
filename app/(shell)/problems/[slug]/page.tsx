import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProblemWorkspace } from "@/src/features/problems/components/workspace/ProblemWorkspace";
import { sampleTests } from "@/src/features/problems/data/testCases";
import { findProblemDetail } from "@/src/features/problems/lib/archive";
import type { AttemptSummary } from "@/src/features/problems/types/problem";
import { submissionsForProblem } from "@/src/features/submissions";

interface ProblemPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProblemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = findProblemDetail(slug);
  return { title: problem ? problem.title : "Problem not found" };
}

export default async function ProblemPage({ params }: ProblemPageProps) {
  const { slug } = await params;
  const problem = findProblemDetail(slug);

  if (!problem) {
    notFound();
  }

  const attempts: AttemptSummary[] = submissionsForProblem(slug).map((submission) => ({
    id: submission.id,
    verdict: submission.verdict,
    language: submission.language,
    runtimeMs: submission.runtimeMs,
    submittedAt: submission.submittedAt,
  }));

  return (
    <ProblemWorkspace problem={problem} tests={sampleTests(slug)} attempts={attempts} />
  );
}
