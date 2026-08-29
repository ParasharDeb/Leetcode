"use client";

import { useMemo } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

const LINE_HEIGHT = 20;

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  /** File name shown by the toolbar; used for the textarea label. */
  fileName: string;
}

/**
 * A plain textarea with a line gutter. Deliberately dependency-free: the
 * surrounding layout is what a real editor would drop into.
 */
export function CodeEditor({ value, onChange, fileName }: CodeEditorProps) {
  const lineCount = useMemo(() => Math.max(value.split("\n").length, 18), [value]);

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Tab") {
      return;
    }
    event.preventDefault();
    const target = event.currentTarget;
    const { selectionStart, selectionEnd } = target;
    const next = `${value.slice(0, selectionStart)}    ${value.slice(selectionEnd)}`;
    onChange(next);
    window.requestAnimationFrame(() => {
      target.selectionStart = selectionStart + 4;
      target.selectionEnd = selectionStart + 4;
    });
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(event.target.value);
  }

  return (
    <div className="flex min-h-0 flex-1 overflow-auto bg-bg">
      <div
        aria-hidden
        className="shrink-0 border-r border-line px-2 py-2 text-right text-[12px] text-ink-faint select-none"
        style={{ lineHeight: `${LINE_HEIGHT}px` }}
      >
        {Array.from({ length: lineCount }, (_, index) => (
          <div key={index}>{index + 1}</div>
        ))}
      </div>

      <textarea
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        aria-label={`Source code, ${fileName}`}
        className="w-full resize-none bg-transparent px-3 py-2 text-[12px] text-ink outline-none"
        style={{ lineHeight: `${LINE_HEIGHT}px`, height: lineCount * LINE_HEIGHT + 16 }}
      />
    </div>
  );
}
