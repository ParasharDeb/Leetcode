interface ProblemConstraintsProps {
  constraints: string[];
  hints: string[];
}

export function ProblemConstraints({ constraints, hints }: ProblemConstraintsProps) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Constraints</h2>
        <ul className="mt-2 flex flex-col gap-1 text-[12px] text-ink-dim">
          {constraints.map((constraint) => (
            <li key={constraint}>
              <span className="text-ink-faint">· </span>
              {constraint}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Hints</h2>
        <div className="mt-2 flex flex-col gap-1">
          {hints.map((hint, index) => (
            <details key={hint} className="border border-line bg-panel px-3 py-1.5 text-[12px]">
              <summary className="cursor-pointer text-ink-dim marker:text-ink-faint">
                hint {index + 1}
              </summary>
              <p className="mt-1 font-sans text-ink-dim">{hint}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
