interface ProblemDescriptionProps {
  statement: string[];
}

export function ProblemDescription({ statement }: ProblemDescriptionProps) {
  return (
    <section>
      <h2 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Description</h2>
      <div className="mt-2 flex flex-col gap-3 font-sans text-[13px] leading-relaxed text-ink-dim">
        {statement.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
