import type { LanguageId } from "@/src/shared/types/domain";
import type { ProblemDetail } from "@/src/features/problems/types/problem";

/** Builds an empty solution skeleton from the problem's signature. */
export function starterCode(problem: ProblemDetail, language: LanguageId): string {
  const signature = problem.signatures[language];

  switch (language) {
    case "cpp":
      return `class Solution {\npublic:\n    ${signature} {\n        \n    }\n};\n`;
    case "python":
      return `class Solution:\n    ${signature}\n        pass\n`;
    case "javascript":
      return `${signature} {\n    \n}\n`;
    case "java":
      return `class Solution {\n    ${signature} {\n        \n    }\n}\n`;
  }
}
