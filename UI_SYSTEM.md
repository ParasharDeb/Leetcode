# CodeTerm UI System

## Visual identity

CodeTerm should feel like a **real terminal interface adapted into a modern web application**.

The terminal metaphor is structural, not decorative.

Commands, paths, process states, system status, logs, rankings, and code execution should all feel like they belong to the same operating environment.

---

## Color tokens

Use CSS variables / Tailwind tokens rather than hardcoding colors everywhere.

Suggested foundation:

```text
background       #070908
surface          #0B0E0C
surface-muted    #101411
border           #202722
border-strong    #303A34

text-primary     #E7ECE8
text-secondary   #9AA59D
text-muted       #667169

terminal-green   #62E66D
terminal-dim     #2F8B3B
terminal-cyan    #76D9E8
terminal-amber   #D6B85A
terminal-red     #E05A5A
```

These are starting tokens, not mandatory exact values.

Keep saturation restrained.

---

## Typography

Use a monospace font for:
- terminal prompts
- commands
- code
- system logs
- process IDs
- rankings
- runtime/memory
- technical metadata

Use a readable sans-serif font for:
- longer descriptions
- explanatory copy
- settings
- accessibility-focused text

A good default pairing:

```text
UI: Geist / system sans
Terminal: Geist Mono / JetBrains Mono / system monospace
```

Do not use 4–5 different fonts.

---

## Spacing

Use a compact spacing scale.

Most interfaces should feel dense without being cramped.

Preferred rhythm:

```text
4px
8px
12px
16px
24px
32px
48px
```

Avoid enormous whitespace unless the page intentionally has a landing/intro section.

---

## Borders

Borders should be:
- thin
- subtle
- structural

Avoid glowing borders.

Use stronger borders only for:
- active selection
- focused editor
- important terminal output
- errors

---

## Panels

Panels should feel like terminal windows or workstation modules.

Example:

```text
┌──────────────────────────────────────────────┐
│ PROCESSES                                    │
├──────────────────────────────────────────────┤
│ PID       PROCESS          STATUS     TIME   │
│ 1337      code-runner      RUN        00:12  │
│ 8080      api-server       IDLE       12:10  │
└──────────────────────────────────────────────┘
```

Panel anatomy:

```text
Panel
├── PanelHeader
├── PanelContent
└── optional PanelFooter
```

Do not make every panel a rounded card.

---

## Terminal prompt

Use a consistent prompt:

```text
parashar@codeterm:~$
```

For feature context:

```text
parashar@codeterm:~/problems$
parashar@codeterm:~/contests$
parashar@codeterm:~/leaderboard$
```

Prompt colors should distinguish:
- user/host
- current path
- command
- output

---

## Navigation

Navigation should resemble a system sidebar rather than a SaaS dashboard.

Example:

```text
CODETERM_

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

The active route should be obvious but subtle.

---

## Dashboard

The home page should feel like a terminal session / system dashboard.

Possible sections:

```text
SYSTEM STATUS
CURRENT STREAK
RECENT SUBMISSIONS
ACTIVE CONTEST
COLLEGE RANK
PROBLEMS SOLVED
RECENT ACTIVITY
```

Do not make all of these giant cards.

Mix:
- terminal output
- tables
- compact stats
- logs
- small panels

---

## Problem page

Recommended layout:

```text
┌───────────────┬─────────────────────────────┐
│ PROBLEM       │ EDITOR                      │
│ DESCRIPTION   │                             │
│ EXAMPLES      │ source code                 │
│ CONSTRAINTS   │                             │
│               ├─────────────────────────────┤
│               │ TEST / RESULT               │
└───────────────┴─────────────────────────────┘
```

Desktop:
- problem panel approximately 35–40%
- editor/result approximately 60–65%

Do not make the editor visually subordinate.

---

## Leaderboard

Avoid giant profile cards.

Use a terminal-like table:

```text
RANK   USER             RATING   SOLVED   STREAK
--------------------------------------------------
01     rahul_22         2045     412      23d
02     ankit_d          1954     389      18d
03     priya_code       1887     356      16d
...
24     parashar_deb     1487     245      14d   ← YOU
```

The current user's row can use the primary accent.

---

## Status language

Use concise technical language:

```text
[ OK ]
[ RUN ]
[ IDLE ]
[ WAIT ]
[ FAIL ]
[ AC ]
[ WA ]
[ TLE ]
[ RE ]
```

Do not replace every status with colorful emoji.

---

## Motion

Motion should be rare.

Good:
- subtle terminal cursor blink
- tiny hover transitions
- editor/result state changes
- countdown changes

Bad:
- animated gradients
- floating cards
- excessive spring animations
- page-wide transitions
- particles

If animation doesn't communicate state, remove it.

---

## Responsive rules

At desktop:

```text
sidebar + content
```

At tablet:

```text
collapsed sidebar + content
```

At mobile:

```text
top navigation
stacked feature panels
```

For the problem editor on mobile:
- description first
- editor second
- results third

Do not attempt to show a desktop split-pane unchanged on a 390px screen.

---

## Accessibility

Terminal aesthetic does not justify poor accessibility.

Ensure:
- visible keyboard focus
- semantic buttons
- keyboard navigation
- sufficient contrast
- labels for icon-only controls
- reduced-motion support

Do not rely on color alone for verdicts.
