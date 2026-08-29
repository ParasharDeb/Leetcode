interface KeyHintProps {
  /** Keys to show, e.g. ["Ctrl", "`"]. */
  keys: string[];
}

export function KeyHint({ keys }: KeyHintProps) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((key) => (
        <kbd
          key={key}
          className="border border-line-strong px-1 text-[10px] text-ink-faint"
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}
