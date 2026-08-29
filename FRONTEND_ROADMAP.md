# CodeTerm Frontend Build Order

Build the frontend in this order.

## 01 — Foundation

Implement:
- Tailwind theme
- fonts
- CSS variables
- global background
- typography
- responsive breakpoints
- base focus styles

Do not build pages yet.

---

## 02 — Application shell

Implement:
- sidebar
- top system bar
- terminal prompt
- user/session area
- responsive navigation
- command palette/terminal entry point
- global status area

The shell should already look like CodeTerm before feature work begins.

---

## 03 — Home dashboard

Implement:
- system status
- user stats
- recent submissions
- active contest
- college rank
- recent activity
- terminal welcome section

Use real-looking mock data, but isolate it.

---

## 04 — Problems

Implement:
- problem browser
- search
- difficulty filters
- topic filters
- solved state
- problem detail
- examples
- constraints
- editor
- run/submit controls
- test output

The problem workspace is the most important screen.

---

## 05 — Leaderboard

Implement:
- college leaderboard
- ranking filters
- current-user highlight
- rating
- solved count
- streak
- compact user stats

---

## 06 — Contests

Implement:
- upcoming contests
- active contest
- countdown
- contest problem list
- contest status
- contest leaderboard

---

## 07 — Profile

Implement:
- profile header
- rating
- rank
- solved count
- streak
- difficulty breakdown
- contribution activity
- contest history

---

## 08 — Submissions

Implement:
- submission list
- verdict
- language
- runtime
- memory
- timestamp
- submission detail
- source code view

---

## 09 — Terminal commands

Connect the terminal to application navigation.

Examples:

```text
$ problems
$ leaderboard
$ contests
$ submissions
$ profile
$ whoami
$ status
```

Command output should feel like an actual CLI.

---

## 10 — Polish

Only after all major screens work:

- spacing refinement
- typography refinement
- keyboard shortcuts
- hover states
- focus states
- responsive fixes
- accessibility
- performance
- empty/loading/error states

Do not polish a single page for three days while other routes don't exist.

---

## Final audit

Before declaring the frontend complete:

[ ] Every major route exists
[ ] Every route is responsive
[ ] No page exceeds 200 lines
[ ] No component exceeds 200 lines
[ ] No giant generic component exists
[ ] No duplicated visual system
[ ] Terminal interaction works
[ ] Loading states exist
[ ] Empty states exist
[ ] Error states exist
[ ] Keyboard focus is visible
[ ] Colors use tokens
[ ] Mock data is isolated
[ ] No unnecessary animations
[ ] No generic SaaS-dashboard appearance
