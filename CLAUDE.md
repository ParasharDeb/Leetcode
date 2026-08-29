# CodeTerm Frontend — Claude Code Instructions

## Mission

Build the complete frontend for **CodeTerm**, a college-focused competitive-programming platform.

The visual direction is a **serious terminal / Unix workstation interface**, not a generic "AI cyberpunk dashboard". It should feel like a real developer tool that happens to be a coding platform.

Use the attached visual references as inspiration:
- terminal/system dashboard UI
- minimalist information-dense web interface
- dark coding-platform/editor UI
- leaderboard/profile concepts

Do not copy any reference literally. Extract the design language and build an original system.

---

## Non-negotiable stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- React
- Handwritten components
- CSS/Tailwind for styling
- Use a small icon library only when genuinely useful; do not fill the UI with decorative icons
- No component-library dependency for the core visual system
- No generated UI kits
- No giant component files
- No inline SVG monstrosities
- No unnecessary animations

---

## Code quality rules

### 1. Readability over cleverness

Write code a good human developer would want to maintain.

Prefer:

```tsx
const isActive = pathname === item.href;
```

over dense expressions that hide behavior.

Prefer small named components over clever abstractions.

Avoid:
- one-line component explosions
- deeply nested ternaries
- magic numbers
- generic `data.map()` rendering for visually different sections
- huge configuration objects that replace obvious JSX
- excessive prop drilling
- premature abstraction

### 2. 200-line hard limit

**No page or component file may exceed 200 lines.**

This is a hard architectural constraint.

If a file approaches 160–180 lines:
- stop
- identify a logical section
- extract it into a focused component

A page should mostly compose sections:

```tsx
export default function ProblemsPage() {
  return (
    <PageShell>
      <ProblemsHeader />
      <ProblemFilters />
      <ProblemTable />
    </PageShell>
  );
}
```

Do not split tiny fragments merely to game the line count. Components should represent meaningful UI concepts.

### 3. Handwritten components

Components must be intentionally designed and handwritten.

Do not generate a generic component factory for every UI element.

Good:

- `TerminalPrompt`
- `SystemStatus`
- `ProblemRow`
- `ProblemFilters`
- `LeaderboardTable`
- `ProfileStats`
- `CodeEditor`
- `SubmissionResult`
- `ContestCard`

Bad:

- `UniversalCard`
- `GenericDashboardWidget`
- `DynamicSectionRenderer`
- `MegaTable`
- `EverythingPanel`

Build components around the product's domain.

---

## Design philosophy

The UI should feel:

- terminal-native
- technical
- restrained
- dense but readable
- intentional
- slightly nostalgic
- professional
- built by developers

It should NOT feel:

- crypto
- gamer RGB
- "hacker movie"
- purple-gradient SaaS
- generic shadcn dashboard
- AI-generated landing page
- overloaded with glassmorphism
- covered in glowing borders

### Visual language

Primary direction:
- near-black backgrounds
- subtle off-black panels
- thin borders
- monospace typography for terminal/data surfaces
- restrained sans-serif typography where readability benefits
- one primary terminal accent, preferably green
- optional cyan/blue accent for system information
- amber/red only for statuses and warnings
- subtle hover states
- almost no gradients

Think **Unix terminal + old admin console + modern code editor**, not cyberpunk.

---

## Interaction principles

Every interaction should have a reason.

Use:
- terminal commands
- keyboard shortcuts
- command palette
- compact navigation
- hover states
- selected states
- clear success/error states
- progressive disclosure

Do not add:
- floating blobs
- unnecessary particle effects
- excessive page transitions
- cursor-following effects
- animated backgrounds
- fake loading animations

---

## Responsive behavior

Desktop is the primary experience because coding/editor interfaces need space.

Still support:
- laptop
- tablet
- mobile

On small screens:
- collapse navigation
- stack editor/problem panels
- convert dense tables into readable rows
- preserve terminal interaction
- never simply shrink everything until it becomes unusable

---

## Data

Until real APIs exist, use clearly isolated mock data.

Keep mock data out of visual components where possible:

```text
src/
  features/
    problems/
      data/
      components/
      hooks/
      types/
```

Do not scatter fake data across 20 components.

---

## Before implementing

1. Inspect the existing repository.
2. Reuse existing infrastructure if it is clean.
3. Do not rewrite working configuration without a reason.
4. Identify the current Next.js version.
5. Establish the architecture from `ARCHITECTURE.md`.
6. Establish visual tokens from `UI_SYSTEM.md`.
7. Follow component boundaries from `COMPONENT_GUIDELINES.md`.
8. Build the shell before individual pages.

---

## Definition of done

A feature is not complete merely because it renders.

It should have:
- correct visual hierarchy
- usable empty/loading/error states
- keyboard/focus behavior where relevant
- responsive behavior
- no unnecessary duplication
- readable TypeScript
- no page over 200 lines
- components with clear ownership
- no obvious placeholder-looking UI

If a design decision is ambiguous, choose the simpler, more terminal-native option.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
