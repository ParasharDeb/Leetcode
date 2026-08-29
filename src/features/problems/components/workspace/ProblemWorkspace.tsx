"use client";

import { useMemo, useState } from "react";
import { languageExtension } from "@/src/shared/lib/language";
import type { LanguageId } from "@/src/shared/types/domain";
import { CodeEditor } from "@/src/features/problems/components/workspace/CodeEditor";
import { EditorToolbar } from "@/src/features/problems/components/workspace/EditorToolbar";
import { ProblemPanel } from "@/src/features/problems/components/workspace/ProblemPanel";
import { ResultPanel, type ResultTab } from "@/src/features/problems/components/workspace/ResultPanel";
import { useSolutionRunner } from "@/src/features/problems/hooks/useSolutionRunner";
import { starterCode } from "@/src/features/problems/lib/starterCode";
import type { AttemptSummary, ProblemDetail, TestCase } from "@/src/features/problems/types/problem";

/** Hidden tests a submission would run, scaled off the published samples. */
const HIDDEN_TEST_MULTIPLIER = 14;

interface ProblemWorkspaceProps {
  problem: ProblemDetail;
  tests: TestCase[];
  attempts: AttemptSummary[];
}

export function ProblemWorkspace({ problem, tests, attempts }: ProblemWorkspaceProps) {
  const [language, setLanguage] = useState<LanguageId>("cpp");
  const [resultTab, setResultTab] = useState<ResultTab>("tests");
  const [code, setCode] = useState(() => starterCode(problem, "cpp"));

  const starter = useMemo(() => starterCode(problem, language), [problem, language]);
  const hiddenTests = Math.max(tests.length * HIDDEN_TEST_MULTIPLIER, 12);
  const fileName = `solution.${languageExtension(language)}`;

  const runner = useSolutionRunner({
    code,
    starter,
    tests,
    problemId: problem.id,
    hiddenTests,
  });

  function changeLanguage(next: LanguageId) {
    setLanguage(next);
    setCode(starterCode(problem, next));
    setResultTab("tests");
    runner.reset();
  }

  /** Running always brings the result view forward. */
  function dispatch(mode: "run" | "submit") {
    setResultTab("result");
    runner.execute(mode);
  }

  return (
    <div className="flex flex-col lg:h-full lg:grid lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] lg:overflow-hidden">
      <ProblemPanel problem={problem} attempts={attempts} />

      <section className="flex min-h-0 flex-col lg:h-full lg:overflow-hidden">
        <EditorToolbar
          language={language}
          fileName={fileName}
          isRunning={runner.phase === "running"}
          onLanguageChange={changeLanguage}
          onRun={() => dispatch("run")}
          onSubmit={() => dispatch("submit")}
          onReset={() => {
            setCode(starter);
            setResultTab("tests");
            runner.reset();
          }}
        />

        <CodeEditor value={code} onChange={setCode} fileName={fileName} />

        <ResultPanel
          tests={tests}
          phase={runner.phase}
          outcome={runner.outcome}
          tab={resultTab}
          onTabChange={setResultTab}
        />
      </section>
    </div>
  );
}
