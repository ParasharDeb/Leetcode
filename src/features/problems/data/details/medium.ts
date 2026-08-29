import type { ProblemBodyMap } from "@/src/features/problems/data/details/types";

export const MEDIUM_BODIES: ProblemBodyMap = {
  "merge-intervals": {
    statement: [
      "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals.",
      "Return an array of the non-overlapping intervals that cover all the intervals in the input.",
    ],
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "[1,3] and [2,6] overlap and merge into [1,6]." },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]" },
    ],
    constraints: ["1 <= intervals.length <= 10^4", "0 <= start_i <= end_i <= 10^4"],
    hints: ["Sort by start time first.", "Extend the last merged interval when the next start is inside it."],
    timeLimitMs: 1500,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "vector<vector<int>> merge(vector<vector<int>>& intervals)",
      python: "def merge(self, intervals: list[list[int]]) -> list[list[int]]:",
      javascript: "function merge(intervals)",
      java: "public int[][] merge(int[][] intervals)",
    },
  },
  "lru-cache": {
    statement: [
      "Design a cache with a fixed capacity that evicts the least recently used key when it overflows.",
      "Both get and put must run in O(1) average time. A get or put counts as a use.",
    ],
    examples: [
      { input: 'LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2)', output: "[null,null,null,1,null,-1]", explanation: "Inserting key 3 evicts key 2, the least recently used." },
      { input: "LRUCache(1); put(1,1); put(2,2); get(1)", output: "[null,null,null,-1]" },
    ],
    constraints: ["1 <= capacity <= 3000", "0 <= key, value <= 10^6", "At most 2 * 10^5 calls to get and put."],
    hints: ["Combine a hash map with a doubly linked list.", "Move a node to the head on every access."],
    timeLimitMs: 2000,
    memoryLimitKb: 131072,
    signatures: {
      cpp: "class LRUCache { public: LRUCache(int capacity); int get(int key); void put(int key, int value); }",
      python: "class LRUCache:\n    def __init__(self, capacity: int):",
      javascript: "class LRUCache { constructor(capacity) {} }",
      java: "class LRUCache { public LRUCache(int capacity) {} }",
    },
  },
  "course-schedule": {
    statement: [
      "There are numCourses courses labelled 0 to numCourses - 1 and a list of prerequisite pairs [a, b], meaning b must be taken before a.",
      "Return true if every course can be finished, that is, if the prerequisite graph has no cycle.",
    ],
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "false", explanation: "The two courses depend on each other." },
    ],
    constraints: ["1 <= numCourses <= 2000", "0 <= prerequisites.length <= 5000", "All pairs are distinct."],
    hints: ["This is cycle detection on a directed graph.", "Kahn's algorithm finishes when every node leaves the queue."],
    timeLimitMs: 2000,
    memoryLimitKb: 131072,
    signatures: {
      cpp: "bool canFinish(int numCourses, vector<vector<int>>& prerequisites)",
      python: "def can_finish(self, num_courses: int, prerequisites: list[list[int]]) -> bool:",
      javascript: "function canFinish(numCourses, prerequisites)",
      java: "public boolean canFinish(int numCourses, int[][] prerequisites)",
    },
  },
  "number-of-islands": {
    statement: [
      "Given an m x n grid of '1' (land) and '0' (water), count the number of islands.",
      "An island is surrounded by water and formed by connecting adjacent land cells horizontally or vertically. All four edges of the grid are water.",
    ],
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: "2" },
      { input: 'grid = [["0","0"],["0","0"]]', output: "0" },
    ],
    constraints: ["1 <= m, n <= 300", "grid[i][j] is '0' or '1'."],
    hints: ["Flood-fill each unvisited land cell and count how many fills you start.", "Mutating the grid avoids a separate visited array."],
    timeLimitMs: 2000,
    memoryLimitKb: 131072,
    signatures: {
      cpp: "int numIslands(vector<vector<char>>& grid)",
      python: "def num_islands(self, grid: list[list[str]]) -> int:",
      javascript: "function numIslands(grid)",
      java: "public int numIslands(char[][] grid)",
    },
  },
  "longest-unique-substring": {
    statement: [
      "Given a string s, return the length of the longest substring that contains no repeated characters.",
      "The substring must be contiguous.",
    ],
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc".' },
      { input: 's = "bbbbb"', output: "1" },
    ],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
    hints: ["Slide a window and remember the last index of each character.", "Move the left edge past the previous occurrence, never backwards."],
    timeLimitMs: 1500,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "int lengthOfLongestSubstring(string s)",
      python: "def length_of_longest_substring(self, s: str) -> int:",
      javascript: "function lengthOfLongestSubstring(s)",
      java: "public int lengthOfLongestSubstring(String s)",
    },
  },
  "coin-change": {
    statement: [
      "Given an array of coin denominations and an integer amount, return the fewest coins needed to make up that amount.",
      "If the amount cannot be made up by any combination, return -1. You may use each coin an unlimited number of times.",
    ],
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1." },
      { input: "coins = [2], amount = 3", output: "-1" },
    ],
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    hints: ["Define dp[x] as the fewest coins summing to x.", "Greedy fails: [1,3,4] with amount 6 needs two coins, not three."],
    timeLimitMs: 2000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "int coinChange(vector<int>& coins, int amount)",
      python: "def coin_change(self, coins: list[int], amount: int) -> int:",
      javascript: "function coinChange(coins, amount)",
      java: "public int coinChange(int[] coins, int amount)",
    },
  },
};
