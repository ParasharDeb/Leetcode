import { PROBLEM_BODIES } from "@/src/features/problems/data/details";
import type { TestCase } from "@/src/features/problems/types/problem";

/**
 * Sample tests shown in the workspace. They mirror the statement examples,
 * which is what a real judge exposes before submission.
 */
export function sampleTests(slug: string): TestCase[] {
  const body = PROBLEM_BODIES[slug];
  if (!body) {
    return [];
  }
  return body.examples.map((example, index) => ({
    name: `case ${index + 1}`,
    input: example.input,
    expected: example.output,
  }));
}
