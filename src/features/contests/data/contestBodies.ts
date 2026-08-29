import type { Contest, ContestDetail } from "@/src/features/contests/types/contest";

/** The round-specific half of a contest, merged with its calendar entry. */
export type ContestBody = Omit<ContestDetail, keyof Contest>;

export const CONTEST_BODIES: Record<string, ContestBody> = {
  "weekly-41": {
    summary: [
      "The regular Saturday round. Five problems, partial scoring, open to every registered college.",
      "Scores decay by 0.4% per minute from the start of the round. Wrong submissions cost 50 points each.",
    ],
    rules: [
      "Rated for all participants with at least one prior contest.",
      "Any language available in the editor is permitted.",
      "Discussion of problems is locked until the round ends.",
    ],
    problems: [
      { label: "A", slug: "valid-parentheses", title: "Valid Parentheses", difficulty: "easy", points: 500, solvedCount: 201, solvedByUser: true },
      { label: "B", slug: "merge-intervals", title: "Merge Intervals", difficulty: "medium", points: 1000, solvedCount: 154, solvedByUser: true },
      { label: "C", slug: "course-schedule", title: "Course Schedule", difficulty: "medium", points: 1500, solvedCount: 88, solvedByUser: true },
      { label: "D", slug: "coin-change", title: "Coin Change", difficulty: "medium", points: 2000, solvedCount: 37, solvedByUser: false },
      { label: "E", slug: "trapping-rain-water", title: "Trapping Rain Water", difficulty: "hard", points: 2500, solvedCount: 9, solvedByUser: false },
    ],
    standings: [
      { rank: 1, username: "rahul_22", solved: 5, penaltyMinutes: 112, score: 6820 },
      { rank: 2, username: "kaushik_nits", solved: 5, penaltyMinutes: 131, score: 6604 },
      { rank: 3, username: "ankit_d", solved: 4, penaltyMinutes: 88, score: 5240 },
      { rank: 4, username: "priya_code", solved: 4, penaltyMinutes: 97, score: 5115 },
      { rank: 5, username: "meghna_iitg", solved: 4, penaltyMinutes: 104, score: 5002 },
      { rank: 6, username: "nikhil_ops", solved: 3, penaltyMinutes: 71, score: 3860 },
      { rank: 7, username: "parashar_deb", solved: 3, penaltyMinutes: 79, score: 3744 },
      { rank: 8, username: "ishita_b", solved: 3, penaltyMinutes: 92, score: 3610 },
    ],
  },
  "campus-sprint-12": {
    summary: [
      "A short ICPC-style round run inside the campus lab. Four problems, no partial credit.",
      "Teams of one. Standings break ties on total penalty time, counted from the start of the round.",
    ],
    rules: [
      "Registration closes 15 minutes before the start.",
      "Each wrong submission on a solved problem adds 20 penalty minutes.",
      "Editorials are published immediately after the round.",
    ],
    problems: [
      { label: "A", slug: "binary-search", title: "Binary Search", difficulty: "easy", points: 1, solvedCount: 0, solvedByUser: false },
      { label: "B", slug: "number-of-islands", title: "Number of Islands", difficulty: "medium", points: 1, solvedCount: 0, solvedByUser: false },
      { label: "C", slug: "longest-unique-substring", title: "Longest Substring Without Repeating Characters", difficulty: "medium", points: 1, solvedCount: 0, solvedByUser: false },
      { label: "D", slug: "edit-distance", title: "Edit Distance", difficulty: "hard", points: 1, solvedCount: 0, solvedByUser: false },
    ],
    standings: [],
  },
  "graph-lab-03": {
    summary: [
      "An unrated practice lab on graph traversal and shortest paths, run alongside the algorithms course.",
      "Six problems with editorial access unlocked as soon as you submit a correct solution.",
    ],
    rules: [
      "Unrated. Solutions count towards your solved total but not your rating.",
      "Hints unlock 30 minutes into the round.",
      "Open to all years.",
    ],
    problems: [
      { label: "A", slug: "number-of-islands", title: "Number of Islands", difficulty: "medium", points: 100, solvedCount: 0, solvedByUser: false },
      { label: "B", slug: "course-schedule", title: "Course Schedule", difficulty: "medium", points: 150, solvedCount: 0, solvedByUser: false },
      { label: "C", slug: "word-ladder", title: "Word Ladder", difficulty: "hard", points: 250, solvedCount: 0, solvedByUser: false },
      { label: "D", slug: "coin-change", title: "Coin Change", difficulty: "medium", points: 150, solvedCount: 0, solvedByUser: false },
      { label: "E", slug: "edit-distance", title: "Edit Distance", difficulty: "hard", points: 250, solvedCount: 0, solvedByUser: false },
      { label: "F", slug: "minimum-window-substring", title: "Minimum Window Substring", difficulty: "hard", points: 300, solvedCount: 0, solvedByUser: false },
    ],
    standings: [],
  },
  "weekly-40": {
    summary: [
      "Last Saturday's round. Editorials and standings are final.",
      "The hard problem went unsolved by 96% of the field, which pulled the rating curve down across the board.",
    ],
    rules: [
      "Rated for all participants.",
      "Standings are final; the appeal window has closed.",
    ],
    problems: [
      { label: "A", slug: "two-sum", title: "Two Sum", difficulty: "easy", points: 500, solvedCount: 238, solvedByUser: true },
      { label: "B", slug: "reverse-linked-list", title: "Reverse Linked List", difficulty: "easy", points: 750, solvedCount: 221, solvedByUser: true },
      { label: "C", slug: "lru-cache", title: "LRU Cache", difficulty: "medium", points: 1500, solvedCount: 112, solvedByUser: false },
      { label: "D", slug: "word-ladder", title: "Word Ladder", difficulty: "hard", points: 2250, solvedCount: 24, solvedByUser: false },
      { label: "E", slug: "median-two-sorted", title: "Median of Two Sorted Arrays", difficulty: "hard", points: 2500, solvedCount: 10, solvedByUser: false },
    ],
    standings: [
      { rank: 1, username: "kaushik_nits", solved: 5, penaltyMinutes: 121, score: 6710 },
      { rank: 2, username: "rahul_22", solved: 4, penaltyMinutes: 84, score: 5288 },
      { rank: 3, username: "meghna_iitg", solved: 4, penaltyMinutes: 99, score: 5140 },
      { rank: 4, username: "ankit_d", solved: 3, penaltyMinutes: 62, score: 3990 },
      { rank: 5, username: "raghav_tez", solved: 3, penaltyMinutes: 77, score: 3812 },
      { rank: 6, username: "s_mehta", solved: 2, penaltyMinutes: 41, score: 2410 },
      { rank: 7, username: "parashar_deb", solved: 2, penaltyMinutes: 55, score: 2288 },
      { rank: 8, username: "aarav_k", solved: 2, penaltyMinutes: 68, score: 2170 },
    ],
  },
  "freshers-open": {
    summary: [
      "The intake round for first-year students, with an open division for everyone else.",
      "Seven problems over four hours. The first three were designed to be solvable with a single loop.",
    ],
    rules: [
      "Rated for the open division only.",
      "First-year participants receive a provisional rating after two rounds.",
    ],
    problems: [
      { label: "A", slug: "two-sum", title: "Two Sum", difficulty: "easy", points: 1, solvedCount: 305, solvedByUser: true },
      { label: "B", slug: "valid-parentheses", title: "Valid Parentheses", difficulty: "easy", points: 1, solvedCount: 288, solvedByUser: true },
      { label: "C", slug: "binary-search", title: "Binary Search", difficulty: "easy", points: 1, solvedCount: 264, solvedByUser: true },
      { label: "D", slug: "merge-intervals", title: "Merge Intervals", difficulty: "medium", points: 1, solvedCount: 171, solvedByUser: true },
      { label: "E", slug: "number-of-islands", title: "Number of Islands", difficulty: "medium", points: 1, solvedCount: 143, solvedByUser: true },
      { label: "F", slug: "coin-change", title: "Coin Change", difficulty: "medium", points: 1, solvedCount: 66, solvedByUser: false },
      { label: "G", slug: "trapping-rain-water", title: "Trapping Rain Water", difficulty: "hard", points: 1, solvedCount: 18, solvedByUser: false },
    ],
    standings: [
      { rank: 1, username: "zoya_k", solved: 6, penaltyMinutes: 402, score: 6 },
      { rank: 2, username: "rahul_22", solved: 6, penaltyMinutes: 431, score: 6 },
      { rank: 3, username: "sara_nits", solved: 5, penaltyMinutes: 355, score: 5 },
      { rank: 4, username: "parashar_deb", solved: 5, penaltyMinutes: 388, score: 5 },
      { rank: 5, username: "dhruv_s", solved: 4, penaltyMinutes: 291, score: 4 },
      { rank: 6, username: "ritu_bh", solved: 4, penaltyMinutes: 318, score: 4 },
    ],
  },
  "weekly-39": {
    summary: [
      "A dynamic-programming heavy round. The editorial for problem D is the most-read page on the platform this month.",
      "You did not register for this round; solving its problems now counts as practice.",
    ],
    rules: ["Rated for all participants.", "Practice submissions after the round are unrated."],
    problems: [
      { label: "A", slug: "binary-search", title: "Binary Search", difficulty: "easy", points: 500, solvedCount: 194, solvedByUser: false },
      { label: "B", slug: "longest-unique-substring", title: "Longest Substring Without Repeating Characters", difficulty: "medium", points: 1000, solvedCount: 141, solvedByUser: false },
      { label: "C", slug: "coin-change", title: "Coin Change", difficulty: "medium", points: 1500, solvedCount: 78, solvedByUser: false },
      { label: "D", slug: "edit-distance", title: "Edit Distance", difficulty: "hard", points: 2250, solvedCount: 21, solvedByUser: false },
      { label: "E", slug: "minimum-window-substring", title: "Minimum Window Substring", difficulty: "hard", points: 2500, solvedCount: 6, solvedByUser: false },
    ],
    standings: [
      { rank: 1, username: "meghna_iitg", solved: 5, penaltyMinutes: 118, score: 6902 },
      { rank: 2, username: "kaushik_nits", solved: 4, penaltyMinutes: 76, score: 5410 },
      { rank: 3, username: "ankit_d", solved: 4, penaltyMinutes: 91, score: 5188 },
      { rank: 4, username: "priya_code", solved: 3, penaltyMinutes: 64, score: 3902 },
      { rank: 5, username: "nikhil_ops", solved: 3, penaltyMinutes: 82, score: 3744 },
    ],
  },
};
