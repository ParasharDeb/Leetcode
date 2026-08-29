import type { ProblemExample } from "@/src/features/problems/types/problem";

interface ProblemExamplesProps {
  examples: ProblemExample[];
}

export function ProblemExamples({ examples }: ProblemExamplesProps) {
  return (
    <section>
      <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Examples</h2>
      <div className="mt-2 flex flex-col gap-3">
        {examples.map((example, index) => (
          <article key={example.input} className="border border-line bg-panel">
            <p className="border-b border-line px-3 py-1 text-[11px] text-ink-faint">
              example {index + 1}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 px-3 py-2 text-[12px]">
              <dt className="text-ink-faint">in</dt>
              <dd className="break-words text-ink">{example.input}</dd>
              <dt className="text-ink-faint">out</dt>
              <dd className="break-words text-term">{example.output}</dd>
              {example.explanation ? (
                <>
                  <dt className="text-ink-faint">note</dt>
                  <dd className="font-sans text-ink-dim">{example.explanation}</dd>
                </>
              ) : null}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
