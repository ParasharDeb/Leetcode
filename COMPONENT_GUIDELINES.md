# Component Guidelines

## Principle

Every component should answer one clear question:

> "What piece of the product does this component own?"

If the answer is unclear, the component is probably too generic.

---

## Component hierarchy

Use three levels.

### Level 1 — primitives

Tiny reusable UI building blocks.

Examples:

```text
Button
Input
Badge
Divider
Tooltip
Panel
Tabs
```

These can live in `packages/ui`.

### Level 2 — domain components

Components that understand CodeTerm.

Examples:

```text
TerminalPrompt
ProblemRow
VerdictBadge
LeaderboardRow
ContestCard
ProfileStats
SubmissionRow
SystemStatus
```

These belong to their feature.

### Level 3 — compositions

Sections that combine domain components.

Examples:

```text
ProblemsTable
LeaderboardTable
ProblemWorkspace
ProfileOverview
ContestOverview
DashboardActivity
```

These should usually remain inside their feature.

---

## Avoid component soup

Do not create:

```text
components/
  Card.tsx
  CardHeader.tsx
  CardTitle.tsx
  CardContent.tsx
  CardFooter.tsx
  Text.tsx
  TextSmall.tsx
  TextMuted.tsx
  GreenText.tsx
```

just because a design system normally does this.

The product should determine abstraction.

---

## Page composition

A page should look approximately like:

```tsx
export default function LeaderboardPage() {
  return (
    <PageShell>
      <LeaderboardHeader />
      <LeaderboardFilters />
      <LeaderboardTable />
    </PageShell>
  );
}
```

A page should coordinate.

It should not contain:
- large table row markup
- formatting functions
- data transformation
- giant conditional trees
- reusable visual sections

---

## 200-line rule

Hard maximum: **200 lines per page/component file.**

Recommended target:

```text
page:       40–100 lines
section:    40–120 lines
component:  20–100 lines
primitive:  10–60 lines
```

If a component is naturally 190 lines, that is acceptable.

If it reaches 201, refactor it.

---

## Props

Prefer explicit props:

```tsx
<ProblemRow
  title="Two Sum"
  difficulty="easy"
  solved
/>
```

Avoid giant universal props:

```tsx
<Widget
  type="problem"
  variant="compact"
  mode="dashboard"
  config={...}
/>
```

---

## Data formatting

Keep formatting outside JSX.

Bad:

```tsx
<span>
  {submission.runtime ? `${submission.runtime.toFixed(2)}ms` : "--"}
</span>
```

Prefer:

```tsx
<span>{formatRuntime(submission.runtime)}</span>
```

Put domain formatting helpers in the feature's `lib/` directory.

---

## Conditional UI

Prefer readable conditions:

```tsx
if (status === "accepted") {
  return <AcceptedResult />;
}

return <FailedResult status={status} />;
```

over huge nested ternaries.

---

## Tables

For dense technical tables:
- use semantic table markup where appropriate
- align numbers consistently
- use monospace
- avoid unnecessary rounded cards around every row
- preserve scanability

Create a dedicated row component when row markup becomes complex.

---

## Forms

Every form should have:
- labels
- useful error messages
- loading/disabled state
- keyboard support
- clear success state

Do not hide errors inside toast notifications only.

---

## Terminal component

The terminal is a first-class product component.

It should support:

```text
prompt
command input
history
output
clear
help
navigation commands
```

Potential commands:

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

Commands should map to actual application actions where possible.

Do not create fake commands that imply functionality the application doesn't have.

---

## Empty states

Empty states should fit the terminal aesthetic.

Example:

```text
parashar@codeterm:~/submissions$ ls

No submissions found.

Start solving a problem:
> cd ~/problems
```

Avoid generic illustrations unless they add real value.

---

## Error states

Example:

```text
[ ERROR ]

Unable to load leaderboard.

process: leaderboard-service
status: CONNECTION_FAILED

[ RETRY ]
```

Keep errors useful, not theatrical.

---

## Loading states

Prefer skeleton rows or terminal output.

Example:

```text
$ loading leaderboard...
$ fetching rankings...
$ ready
```

Do not animate fake progress percentages.

---

## Testing

Prioritize tests for:
- formatting functions
- command parsing
- feature logic
- interactive components with meaningful behavior

Do not write snapshot tests for every tiny visual primitive.
