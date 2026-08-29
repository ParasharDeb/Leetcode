import type { ProblemBodyMap } from "@/src/features/problems/data/details/types";

export const EASY_BODIES: ProblemBodyMap = {
  "two-sum": {
    statement: [
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",
      "Each input has exactly one solution, and the same element may not be used twice. The answer may be returned in any order.",
    ],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] == 9." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Exactly one valid answer exists."],
    hints: ["A brute-force pass is O(n^2). What would let you find the complement in O(1)?", "Store each value's index as you scan."],
    timeLimitMs: 1000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "vector<int> twoSum(vector<int>& nums, int target)",
      python: "def two_sum(self, nums: list[int], target: int) -> list[int]:",
      javascript: "function twoSum(nums, target)",
      java: "public int[] twoSum(int[] nums, int target)",
    },
  },
  "reverse-linked-list": {
    statement: [
      "Given the head of a singly linked list, reverse the list and return the new head.",
      "Solve it iteratively in O(n) time and O(1) extra space. A recursive solution is also accepted.",
    ],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "head = []", output: "[]", explanation: "An empty list reverses to an empty list." },
    ],
    constraints: ["0 <= list length <= 5000", "-5000 <= Node.val <= 5000"],
    hints: ["Track three pointers: previous, current, next.", "Reassign current.next before advancing."],
    timeLimitMs: 1000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "ListNode* reverseList(ListNode* head)",
      python: "def reverse_list(self, head: Optional[ListNode]) -> Optional[ListNode]:",
      javascript: "function reverseList(head)",
      java: "public ListNode reverseList(ListNode head)",
    },
  },
  "valid-parentheses": {
    statement: [
      "Given a string s containing only the characters '(', ')', '{', '}', '[' and ']', decide whether the input is valid.",
      "Brackets must close in the correct order, and every closing bracket must match the most recent unclosed opening bracket.",
    ],
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false", explanation: "']' does not match the open '('." },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of bracket characters only."],
    hints: ["A stack matches the last-opened-first-closed rule exactly.", "Reject early when the stack is empty on a closing bracket."],
    timeLimitMs: 1000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "bool isValid(string s)",
      python: "def is_valid(self, s: str) -> bool:",
      javascript: "function isValid(s)",
      java: "public boolean isValid(String s)",
    },
  },
  "binary-search": {
    statement: [
      "Given a sorted array of distinct integers nums and an integer target, return the index of target, or -1 if it is absent.",
      "The solution must run in O(log n) time.",
    ],
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" },
    ],
    constraints: ["1 <= nums.length <= 10^4", "nums is sorted in strictly increasing order."],
    hints: ["Keep the invariant that the answer lies inside [low, high].", "Compute the midpoint as low + (high - low) / 2 to avoid overflow."],
    timeLimitMs: 1000,
    memoryLimitKb: 65536,
    signatures: {
      cpp: "int search(vector<int>& nums, int target)",
      python: "def search(self, nums: list[int], target: int) -> int:",
      javascript: "function search(nums, target)",
      java: "public int search(int[] nums, int target)",
    },
  },
};
