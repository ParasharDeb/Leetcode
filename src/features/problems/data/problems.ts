import type { Problem } from "@/src/features/problems/types/problem";

/** The problem archive. Replaced by the problems service when it lands. */
export const PROBLEMS: Problem[] = [
  { id: "0001", slug: "two-sum", title: "Two Sum", difficulty: "easy", tags: ["array", "hash-map"], acceptance: 54.2, progress: "solved" },
  { id: "0002", slug: "reverse-linked-list", title: "Reverse Linked List", difficulty: "easy", tags: ["linked-list", "recursion"], acceptance: 71.4, progress: "solved" },
  { id: "0003", slug: "valid-parentheses", title: "Valid Parentheses", difficulty: "easy", tags: ["stack", "string"], acceptance: 40.8, progress: "solved" },
  { id: "0004", slug: "binary-search", title: "Binary Search", difficulty: "easy", tags: ["binary-search", "array"], acceptance: 58.1, progress: "attempted" },
  { id: "0005", slug: "merge-intervals", title: "Merge Intervals", difficulty: "medium", tags: ["array", "sorting"], acceptance: 46.9, progress: "solved" },
  { id: "0006", slug: "lru-cache", title: "LRU Cache", difficulty: "medium", tags: ["design", "hash-map", "linked-list"], acceptance: 41.3, progress: "attempted" },
  { id: "0007", slug: "course-schedule", title: "Course Schedule", difficulty: "medium", tags: ["graph", "topological-sort"], acceptance: 47.0, progress: "solved" },
  { id: "0008", slug: "number-of-islands", title: "Number of Islands", difficulty: "medium", tags: ["graph", "dfs", "matrix"], acceptance: 57.6, progress: "solved" },
  { id: "0009", slug: "longest-unique-substring", title: "Longest Substring Without Repeating Characters", difficulty: "medium", tags: ["string", "sliding-window"], acceptance: 34.5, progress: "attempted" },
  { id: "0010", slug: "coin-change", title: "Coin Change", difficulty: "medium", tags: ["dynamic-programming"], acceptance: 43.2, progress: "todo" },
  { id: "0011", slug: "word-ladder", title: "Word Ladder", difficulty: "hard", tags: ["graph", "bfs", "string"], acceptance: 38.4, progress: "todo" },
  { id: "0012", slug: "median-two-sorted", title: "Median of Two Sorted Arrays", difficulty: "hard", tags: ["binary-search", "array"], acceptance: 41.1, progress: "todo" },
  { id: "0013", slug: "edit-distance", title: "Edit Distance", difficulty: "hard", tags: ["dynamic-programming", "string"], acceptance: 54.7, progress: "todo" },
  { id: "0014", slug: "trapping-rain-water", title: "Trapping Rain Water", difficulty: "hard", tags: ["two-pointers", "stack"], acceptance: 61.2, progress: "attempted" },
  { id: "0015", slug: "minimum-window-substring", title: "Minimum Window Substring", difficulty: "hard", tags: ["sliding-window", "string"], acceptance: 42.0, progress: "todo" },
];

/** Every tag in the archive, sorted for the filter row. */
export const PROBLEM_TAGS: string[] = Array.from(
  new Set(PROBLEMS.flatMap((problem) => problem.tags)),
).sort();

/**
 * Size of the full archive per difficulty. `PROBLEMS` above is the page the
 * archive service currently returns; totals come from the same service.
 */
export const ARCHIVE_SIZE: Record<"easy" | "medium" | "hard", number> = {
  easy: 168,
  medium: 214,
  hard: 96,
};

export const ARCHIVE_TOTAL = ARCHIVE_SIZE.easy + ARCHIVE_SIZE.medium + ARCHIVE_SIZE.hard;
