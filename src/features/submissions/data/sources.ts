/** Submitted source, keyed by submission id. */
export const SUBMISSION_SOURCES: Record<string, string> = {
  "s-8421": `class Solution:
    def trap(self, height: list[int]) -> int:
        total = 0
        for i in range(len(height)):
            left = max(height[:i + 1])
            right = max(height[i:])
            total += min(left, right) - height[i]
        return total`,
  "s-8418": `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int r = 0; r < grid.size(); ++r)
            for (int c = 0; c < grid[0].size(); ++c)
                if (grid[r][c] == '1') { flood(grid, r, c); ++count; }
        return count;
    }
private:
    void flood(vector<vector<char>>& grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.size() || c >= grid[0].size()) return;
        if (grid[r][c] != '1') return;
        grid[r][c] = '0';
        flood(grid, r + 1, c); flood(grid, r - 1, c);
        flood(grid, r, c + 1); flood(grid, r, c - 1);
    }
};`,
  "s-8410": `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> last;
        int best = 0, start = 0;
        for (int i = 0; i < s.size(); ++i) {
            if (last.count(s[i])) start = last[s[i]] + 1;
            last[s[i]] = i;
            best = max(best, i - start + 1);
        }
        return best;
    }
};`,
  "s-8402": `class Solution {
public:
    bool canFinish(int n, vector<vector<int>>& prereqs) {
        vector<vector<int>> next(n);
        vector<int> indegree(n, 0);
        for (auto& p : prereqs) { next[p[1]].push_back(p[0]); ++indegree[p[0]]; }
        queue<int> ready;
        for (int i = 0; i < n; ++i) if (!indegree[i]) ready.push(i);
        int done = 0;
        while (!ready.empty()) {
            int course = ready.front(); ready.pop(); ++done;
            for (int nxt : next[course]) if (--indegree[nxt] == 0) ready.push(nxt);
        }
        return done == n;
    }
};`,
  "s-8397": `class LRUCache {
    private final Map<Integer, Integer> map = new LinkedHashMap<>();
    private final int capacity;

    public LRUCache(int capacity) { this.capacity = capacity; }

    public int get(int key) {
        Integer value = map.remove(key);
        map.put(key, value);
        return value;
    }

    public void put(int key, int value) {
        if (map.size() == capacity) map.remove(map.keySet().iterator().next());
        map.put(key, value);
    }
}`,
  "s-8390": `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        intervals.sort()
        merged = []
        for start, end in intervals:
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged`,
  "s-8381": `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = nums.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid
            if (nums[mid] < target) low = mid + 1; else high = mid - 1;
        }
        return -1;
    }
};`,
  "s-8375": `function isValid(s) {
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (const char of s) {
        if (char in pairs) {
            if (stack.pop() !== pairs[char]) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`,
  "s-8362": `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        while (head) {
            ListNode* next = head->next;
            head->next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }
};`,
  "s-8350": `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            auto it = seen.find(target - nums[i]);
            if (it != seen.end()) return {it->second, i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
};
