import type { TestCase } from "@/src/features/problems/types/problem";

interface TestCaseListProps {
  tests: TestCase[];
}

export function TestCaseList({ tests }: TestCaseListProps) {
  if (tests.length === 0) {
    return <p className="px-3 py-3 text-[12px] text-ink-faint">No sample tests published.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-line">
      {tests.map((test) => (
        <li key={test.name} className="px-3 py-2 text-[12px]">
          <p className="text-[11px] text-ink-faint">{test.name}</p>
          <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3">
            <dt className="text-ink-faint">in</dt>
            <dd className="break-words text-ink-dim">{test.input}</dd>
            <dt className="text-ink-faint">exp</dt>
            <dd className="break-words text-ink-dim">{test.expected}</dd>
          </dl>
        </li>
      ))}
    </ul>
  );
}
