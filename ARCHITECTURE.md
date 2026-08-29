# CodeTerm Frontend Architecture

## Goal

CodeTerm is structured as a **microfrontend-oriented Next.js monorepo**.

The important idea is that each product area owns its UI, state, data contracts, and feature components.

The shell owns global navigation and application chrome.

Feature areas must not reach into another feature's internals.

---

## High-level structure

```text
codeterm/
├── apps/
│   ├── web/
│   │   └── Next.js host application
│   │
│   └── admin/
│       └── Next.js admin application (if required)
│
├── packages/
│   ├── ui/
│   │   └── tiny shared primitives only
│   │
│   ├── theme/
│   │   └── design tokens / Tailwind configuration
│   │
│   ├── types/
│   │   └── shared domain contracts
│   │
│   └── config/
│       └── shared tooling configuration
│
└── docs/
```

Inside `apps/web`:

```text
app/
├── (shell)/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── problems/
│   ├── contests/
│   ├── leaderboard/
│   ├── profile/
│   └── submissions/
│
src/
├── shell/
│   ├── components/
│   ├── navigation/
│   └── terminal/
│
├── features/
│   ├── problems/
│   ├── contests/
│   ├── leaderboard/
│   ├── profile/
│   └── submissions/
│
└── shared/
    ├── hooks/
    ├── lib/
    └── types/
```

---

## Microfrontend boundaries

Treat these as independent vertical slices:

### Shell
Owns:
- application frame
- sidebar/topbar
- global command terminal
- route transitions
- global notifications
- authenticated user context

Does NOT own:
- problem-specific UI
- leaderboard calculations
- contest-specific components

### Problems
Owns:
- problem browser
- filters
- problem detail
- examples
- constraints
- code editor integration
- run/submit controls
- test results
- problem discussions

### Contests
Owns:
- contest listing
- contest detail
- countdown
- contest problem list
- contest submission state
- contest leaderboard

### Leaderboard
Owns:
- college rankings
- global rankings if supported
- ranking filters
- user rank highlighting
- rating presentation

### Profile
Owns:
- profile header
- statistics
- solved breakdown
- streak
- contribution heatmap
- contest history

### Submissions
Owns:
- submission history
- submission details
- verdict
- runtime/memory
- source preview

---

## Dependency direction

Allowed:

```text
app route
   ↓
feature
   ↓
shared
```

Also:

```text
feature
   ↓
packages/ui
```

Not allowed:

```text
problems → leaderboard internals
leaderboard → problems internals
profile → contest internals
```

If two features need the same thing, move the genuinely shared contract into `shared` or a package.

Do not solve dependency problems by importing private files from another feature.

---

## Shared UI package

Keep this deliberately small.

Good shared primitives:

- `Button`
- `Input`
- `Badge`
- `Divider`
- `Tooltip`
- `Modal`
- `Tabs`
- `TerminalText`
- `Panel`
- `Skeleton`

Domain components do NOT belong here.

For example:

`LeaderboardTable` belongs to leaderboard.

`ProblemCard` belongs to problems.

`ContestCountdown` belongs to contests.

---

## Runtime microfrontend strategy

Prefer **feature isolation and independently owned packages** first.

Do not introduce Module Federation simply because the term "microfrontend" appears in this document.

If the repository genuinely requires independently deployed runtime frontends, use a proven Next.js-compatible Module Federation setup and isolate it behind the shell.

Otherwise, keep one deployable Next.js application with strict vertical feature boundaries.

The architecture should remain migration-friendly without adding unnecessary infrastructure.

---

## Routing

Use Next.js App Router.

Suggested routes:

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

Use route groups to keep layout concerns separate from URL structure.

---

## State ownership

Use the smallest appropriate scope.

Local UI state:
- React state

Feature state:
- feature-level hooks/context

Server state:
- the project's chosen server-state strategy

Global state:
- only for genuinely global concerns

Do not create one global store for everything.

---

## Server vs client components

Default to Server Components.

Use `"use client"` only when required by:
- browser APIs
- interactive state
- event handlers
- editors
- command terminal
- live timers

Do not turn an entire route into a client component just because one child is interactive.

---

## Performance

Avoid:
- importing heavy packages globally
- rendering every leaderboard row when virtualization is unnecessary
- client-side fetching for static data
- huge icon bundles
- unnecessary effects

Code editor packages should be loaded only where needed.

---

## File naming

Use:

```text
PascalCase.tsx
camelCase.ts
kebab-case routes
```

Examples:

```text
ProblemHeader.tsx
LeaderboardTable.tsx
useTerminal.ts
formatRuntime.ts
```

---

## Architectural test

Before creating a new shared abstraction, ask:

> "Would another feature genuinely need this?"

If no, keep it inside the feature.

Before creating a new package, ask:

> "Does this need an independent ownership/deployment boundary?"

If no, do not create a package.
