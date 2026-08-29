import type { ProblemBodyMap } from "@/src/features/problems/data/details/types";

export const HARD_BODIES: ProblemBodyMap = {
  "word-ladder": {
    statement: [
      "Given beginWord, endWord and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord.",
      "Each step changes exactly one letter, and every intermediate word must exist in wordList. Return 0 when no sequence exists.",
    ],
    examples: [
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: "5", explanation: 'hit -> hot -> dot -> dog -> cog.' },
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog"]', output: "0" },
    ],
    constraints: ["1 <= beginWord.length <= 10", "1 <= wordList.length <= 5000", "All words have the same length."],
    hints: ["Shortest path on an unweighted graph means BFS.", "Bucket words by wildcard patterns such as h*t to find neighbours quickly."],
    timeLimitMs: 3000,
    memoryLimitKb: 131072,
    signatures: {
      cpp: "int ladderLength(string beginWord, string endWord, vector<string>& wordList)",
      python: "def ladder_length(self, begin_word: str, end_word: str, word_list: list[str]) -> int:",
      javascript: "function ladderLength(beginWord, endWord, wordList)",
      java: "public int ladderLength(String beginWord, String endWord, List<String> wordList)",
    },
  },
  "median-two-sorted": {
    statement: [
      "Given two sorted arrays nums1 and nums2 of sizes m and n, return the median of the combined sorted array.",
      "The overall run time complexity must be O(log(m + n)).",
    ],
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000", explanation: "The merged array is [1,2,3]." },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000" },
    ],
    constraints: ["0 <= m, n <= 1000", "1 <= m + n <= 2000", "-10^6 <= nums[i] <= 10^6"],
    hints: ["Binary search the partition point of the shorter array.", "A valid partition has maxLeft1 <= minRight2 and maxLeft2 <= minRight1."],
    timeLimitMs: 2000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2)",
      python: "def find_median_sorted_arrays(self, nums1: list[int], nums2: list[int]) -> float:",
      javascript: "function findMedianSortedArrays(nums1, nums2)",
      java: "public double findMedianSortedArrays(int[] nums1, int[] nums2)",
    },
  },
  "edit-distance": {
    statement: [
      "Given two strings word1 and word2, return the minimum number of operations required to convert word1 into word2.",
      "The permitted operations are insert a character, delete a character, and replace a character.",
    ],
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "horse -> rorse -> rose -> ros." },
      { input: 'word1 = "", word2 = "abc"', output: "3" },
    ],
    constraints: ["0 <= word1.length, word2.length <= 500", "Both strings consist of lowercase English letters."],
    hints: ["dp[i][j] is the distance between the first i and first j characters.", "Only the previous row is needed, so the table can collapse to O(n) memory."],
    timeLimitMs: 2000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "int minDistance(string word1, string word2)",
      python: "def min_distance(self, word1: str, word2: str) -> int:",
      javascript: "function minDistance(word1, word2)",
      java: "public int minDistance(String word1, String word2)",
    },
  },
  "trapping-rain-water": {
    statement: [
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
      "Water above a position is bounded by the tallest bar to its left and the tallest bar to its right.",
    ],
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
      { input: "height = [4,2,0,3,2,5]", output: "9" },
    ],
    constraints: ["1 <= height.length <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    hints: ["Water at i is min(maxLeft, maxRight) - height[i].", "Two pointers remove the need for prefix arrays."],
    timeLimitMs: 1500,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "int trap(vector<int>& height)",
      python: "def trap(self, height: list[int]) -> int:",
      javascript: "function trap(height)",
      java: "public int trap(int[] height)",
    },
  },
  "minimum-window-substring": {
    statement: [
      "Given strings s and t, return the shortest substring of s that contains every character of t, including duplicates.",
      "If no such window exists, return the empty string. The answer is guaranteed to be unique.",
    ],
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "aa"', output: '""', explanation: "s has only one 'a', so no window covers t." },
    ],
    constraints: ["1 <= s.length, t.length <= 10^5", "s and t consist of uppercase and lowercase English letters."],
    hints: ["Expand the right edge until the window is valid, then shrink from the left.", "Track how many required characters are still missing instead of rescanning counts."],
    timeLimitMs: 2500,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "string minWindow(string s, string t)",
      python: "def min_window(self, s: str, t: str) -> str:",
      javascript: "function minWindow(s, t)",
      java: "public String minWindow(String s, String t)",
    },
  },
};
