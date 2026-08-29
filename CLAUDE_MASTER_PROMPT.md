# Claude Code Master Prompt — CodeTerm Frontend

You are building the frontend for **CodeTerm**, a college-specific competitive programming platform.

I have provided visual references in the conversation. Study them carefully before writing UI. They are inspiration, not templates to copy.

The product should feel like:

> **A real Unix/developer terminal became a competitive-programming platform.**

It should NOT feel like:
- a generic SaaS dashboard
- a shadcn template
- an AI-generated "cyberpunk" website
- a crypto product
- a gaming website
- a collection of glowing cards

## Read these files first

Before changing code, read:

```text
CLAUDE.md
ARCHITECTURE.md
UI_SYSTEM.md
COMPONENT_GUIDELINES.md
FRONTEND_ROADMAP.md
```

Treat them as project-level constraints.

---

# Core requirements

## Stack

Use:

- Next.js
- App Router
- TypeScript
- Tailwind CSS
- React

Use Server Components by default.

Use Client Components only when interaction genuinely requires them.

---

# Architecture

Implement the frontend using the microfrontend-oriented architecture defined in `ARCHITECTURE.md`.

Feature boundaries:

```text
shell
problems
contests
leaderboard
profile
submissions
```

Each feature owns its components, data, types, hooks, and utilities.

Do not create cross-feature imports into private implementation files.

Keep shared UI deliberately small.

Do NOT introduce Module Federation unless the repository actually requires independently deployed runtime frontends. Do not add infrastructure just to satisfy the word "microfrontend".

---

# The most important code rule

## NO FILE OVER 200 LINES

This is a hard limit.

That includes:
- pages
- components
- hooks where practical
- feature files

If a file reaches approximately 160–180 lines, look for a meaningful extraction.

Do NOT solve this by splitting arbitrary chunks into files.

Extract by domain responsibility.

For example:

```text
ProblemPage
├── ProblemHeader
├── ProblemDescription
├── ProblemExamples
├── ProblemConstraints
├── CodeEditor
├── EditorToolbar
└── SubmissionResult
```

This is good.

This is bad:

```text
ProblemPage
├── Section1
├── Section2
├── Box1
├── Box2
├── TextBlock1
└── GenericThing
```

---

# Handwritten UI

I specifically want **human-readable, handwritten components**.

Do not create an abstraction-heavy design system just because it is convenient.

Do not generate:

```text
UniversalCard
MegaTable
DynamicRenderer
GenericDashboard
UniversalModal
WidgetFactory
```

unless there is an extremely strong reason.

A developer should be able to open a feature folder and understand it quickly.

Prefer:

```text
LeaderboardTable
LeaderboardRow
LeaderboardFilters
CurrentUserRank
```

over:

```text
DataTable
DataTableRow
FilterSystem
Widget
```

---

# Visual direction

Use the references as a visual vocabulary.

The main visual language:

- near-black background
- subtle dark surfaces
- thin borders
- terminal-style typography
- monospace data
- restrained green accent
- optional cyan technical accent
- amber/red for statuses
- dense information layouts
- small labels
- uppercase technical headings where appropriate
- minimal decoration
- almost no gradients

The interface should look like an operating console.

Think:

```text
CODETERM_

parashar@codeterm:~/problems$ ls

ID     TITLE                    DIFFICULTY    STATUS
001    Two Sum                  EASY          [AC]
002    Reverse Linked List      EASY          [--]
003    Binary Tree Traversal    MEDIUM        [AC]

parashar@codeterm:~/problems$
```

The terminal metaphor should be useful, not cosplay.

---

# Landing/home experience

The first impression should immediately establish the concept.

Something around:

```text
CODETERM_

Your college's competitive programming terminal.

> solve
> compete
> climb

parashar@codeterm:~$
```

But don't blindly use that exact copy.

Create an original, polished version.

---

# Application shell

Build a persistent shell containing:

- CodeTerm identity
- terminal-inspired navigation
- current route/path
- user identity
- system status
- responsive navigation

Navigation should feel like:

```text
~/home
~/problems
~/contests
~/leaderboard
~/submissions
~/profile

SYSTEM
~/settings
~/help
```

Avoid the typical SaaS sidebar with oversized icons and huge rounded cards.

---

# Terminal

Make the terminal a real interactive feature.

Support commands such as:

```text
help
clear
problems
contests
leaderboard
submissions
profile
whoami
status
```

Where possible, commands should trigger real application navigation/actions.

Use command history and keyboard-friendly behavior.

Do not implement fake functionality merely for visual effect.

---

# Pages

Build these major experiences:

```text
/
 /problems
 /problems/[slug]
 /contests
 /contests/[slug]
 /leaderboard
 /profile/[username]
 /submissions
 /submissions/[id]
 /settings
```

Prioritize visual quality in this order:

1. application shell
2. problem workspace
3. leaderboard
4. dashboard
5. profile
6. contests
7. submissions
8. settings

---

# Problem workspace

This is the centerpiece of the platform.

Desktop should resemble a professional coding workstation:

```text
┌───────────────────┬──────────────────────────────┐
│ PROBLEM           │ CODE                          │
│                   │                               │
│ description       │ C++ / Python / JS             │
│ examples          │                               │
│ constraints       │ editor                        │
│                   │                               │
│                   ├───────────────────────────────┤
│                   │ TESTS / RESULT                │
└───────────────────┴───────────────────────────────┘
```

Make the editor feel important.

Include:
- language selector
- run
- submit
- test results
- runtime
- memory
- accepted/wrong-answer/TLE states

The editor itself can be mocked if backend execution is not yet connected, but the interaction architecture should be ready for a real editor.

---

# Leaderboard

Make it information-dense.

Example direction:

```text
LEADERBOARD / COLLEGE

RANK   USER             RATING   SOLVED   STREAK
-------------------------------------------------
01     rahul_22         2045     412      23d
02     ankit_d          1954     389      18d
03     priya_code       1887     356      16d
...
24     parashar_deb     1487     245      14d  ← YOU
```

Include:
- college/global tabs if appropriate
- rating
- solved
- streak
- current-user highlight
- filtering

Do not turn every user into a profile card.

---

# Dashboard

The dashboard should feel like a system console.

Mix:
- stats
- process-like activity
- logs
- tables
- terminal output
- active contest information

Do not make 10 identical cards.

---

# Responsive design

Desktop is the primary target.

But mobile must be intentionally designed.

On mobile:

```text
navigation
↓
problem description
↓
editor
↓
test results
```

Do not simply squeeze the desktop layout.

---

# Styling rules

Use Tailwind.

Create theme tokens so colors are centralized.

Do not scatter arbitrary values everywhere.

Avoid:

```tsx
className="bg-[#071109] text-[#62e66d] border-[#29332c] ..."
```

repeated throughout the codebase.

Prefer semantic Tailwind tokens/classes.

Use rounded corners sparingly.

Do not use gradients unless there is a compelling visual reason.

---

# Icons

Use icons sparingly.

The interface should work without icons everywhere.

Do not put an icon next to every navigation item simply because a dashboard template normally does.

Text, symbols, terminal prompts, and typography can carry the interface.

---

# Animation

Keep motion subtle.

Allowed:
- hover transition
- terminal cursor blink
- editor state changes
- countdown
- small panel transitions

Avoid:
- particles
- animated gradients
- glowing backgrounds
- excessive page transitions
- floating blobs
- fake "AI" animations

---

# Data architecture

Use mock data until the real backend is connected.

Keep it inside the feature that owns it:

```text
features/
  leaderboard/
    data/
    components/
    types/
```

Do not hardcode fake users inside JSX.

---

# Implementation process

Do NOT attempt to create the whole frontend in one enormous pass.

Work in vertical slices.

### Step 1

Inspect the repository and existing configuration.

### Step 2

Create/verify architecture and theme.

### Step 3

Build the application shell.

### Step 4

Build the dashboard.

### Step 5

Build the problem workspace.

### Step 6

Build leaderboard.

### Step 7

Build contests.

### Step 8

Build profile.

### Step 9

Build submissions.

### Step 10

Add terminal commands.

### Step 11

Perform responsive/accessibility cleanup.

After each major feature:
- run typecheck
- run lint
- inspect the result
- fix structural issues
- ensure the 200-line rule remains satisfied

---

# Important

Do not stop at a visually impressive first screen.

The goal is a **coherent entire frontend** where every page feels like the same operating environment.

Every screen should share:
- typography
- spacing
- borders
- terminal vocabulary
- navigation
- status language
- interaction principles

But don't make every page look identical.

The problem page should feel like an IDE.

The leaderboard should feel like a ranking console.

The profile should feel like a system identity/status screen.

The contests page should feel like an event scheduler.

The submissions page should feel like process history/logs.

That variation is important.

---

# Final quality bar

Before saying the work is complete, verify:

- [ ] Next.js App Router
- [ ] TypeScript
- [ ] Tailwind
- [ ] microfrontend-oriented feature boundaries
- [ ] handwritten components
- [ ] no page over 200 lines
- [ ] no component over 200 lines
- [ ] readable code
- [ ] no generic AI-slop abstractions
- [ ] no generic SaaS-dashboard styling
- [ ] responsive layouts
- [ ] accessible interactions
- [ ] terminal commands
- [ ] problem workspace
- [ ] leaderboard
- [ ] contests
- [ ] profile
- [ ] submissions
- [ ] dashboard
- [ ] loading states
- [ ] empty states
- [ ] error states
- [ ] coherent visual language

When you have a choice between "more abstraction" and "clearer code", choose clearer code.

When you have a choice between "more decoration" and "better information hierarchy", choose information hierarchy.

When you have a choice between "AI-looking polish" and "something a developer would actually build", choose the latter.
