import { SERVICES } from "@/src/shell/data/session";
import type { CommandContext, CommandResult, TerminalLine } from "@/src/shell/terminal/types";

type Line = Omit<TerminalLine, "id">;

interface CommandSpec {
  name: string;
  usage: string;
  summary: string;
  run: (args: string[], context: CommandContext) => Line[];
}

/** Routes reachable by name from the terminal. */
const ROUTE_COMMANDS: Record<string, string> = {
  home: "/",
  problems: "/problems",
  contests: "/contests",
  leaderboard: "/leaderboard",
  submissions: "/submissions",
  settings: "/settings",
};

function navigateTo(name: string, href: string, context: CommandContext): Line[] {
  context.navigate(href);
  return [{ kind: "muted", text: `cd ${href} — opening ${name}` }];
}

const COMMANDS: CommandSpec[] = [
  {
    name: "help",
    usage: "help",
    summary: "list available commands (cd ~/help for the full reference)",
    run: () => [
      { kind: "output", text: "COMMAND      DESCRIPTION" },
      ...COMMANDS.map((command) => ({
        kind: "muted" as const,
        text: `${command.usage.padEnd(12)} ${command.summary}`,
      })),
    ],
  },
  {
    name: "clear",
    usage: "clear",
    summary: "clear the terminal buffer",
    run: (_args, context) => {
      context.clear();
      return [];
    },
  },
  {
    name: "whoami",
    usage: "whoami",
    summary: "print the active session identity",
    run: (_args, context) => [
      { kind: "output", text: `${context.user.username} — ${context.user.displayName}` },
      { kind: "muted", text: `email     ${context.user.email}` },
      { kind: "muted", text: `college   ${context.user.college}` },
      { kind: "muted", text: `rating    ${context.user.rating}` },
      { kind: "muted", text: `rank      #${context.user.collegeRank} (college)` },
    ],
  },
  {
    name: "status",
    usage: "status",
    summary: "show service and session status",
    run: (_args, context) => [
      { kind: "output", text: "SERVICE         STATE   DETAIL" },
      ...SERVICES.map((service) => ({
        kind: "muted" as const,
        text: `${service.name.padEnd(16)}${service.state.padEnd(8)}${service.detail}`,
      })),
      {
        kind: "success",
        text: `solved ${context.user.solved} · streak ${context.user.streakDays}d`,
      },
    ],
  },
  {
    name: "profile",
    usage: "profile [user]",
    summary: "open a profile",
    run: (args, context) =>
      navigateTo("profile", `/profile/${args[0] ?? context.user.username}`, context),
  },
  {
    name: "open",
    usage: "open <slug>",
    summary: "open a problem by slug",
    run: (args, context) => {
      const slug = args[0];
      if (!slug) {
        return [{ kind: "error", text: "open: missing problem slug (try: open two-sum)" }];
      }
      return navigateTo(slug, `/problems/${slug}`, context);
    },
  },
  {
    name: "cd",
    usage: "cd <path>",
    summary: "change directory, e.g. cd ~/contests",
    run: (args, context) => {
      const target = args[0] ?? "~";
      const href = target === "~" ? "/" : `/${target.replace(/^~\/?/, "")}`;
      return navigateTo(target, href, context);
    },
  },
  ...Object.entries(ROUTE_COMMANDS).map(([name, href]) => ({
    name,
    usage: name,
    summary: `open ${href}`,
    run: (_args: string[], context: CommandContext) => navigateTo(name, href, context),
  })),
];

export function commandNames(): string[] {
  return COMMANDS.map((command) => command.name);
}

export interface CommandDoc {
  usage: string;
  summary: string;
}

/** Command list for the help page, so docs and behaviour cannot drift apart. */
export function commandReference(): CommandDoc[] {
  return COMMANDS.map((command) => ({ usage: command.usage, summary: command.summary }));
}

export function runCommand(input: string, context: CommandContext): CommandResult {
  const [name, ...args] = input.trim().split(/\s+/);
  if (!name) {
    return { lines: [] };
  }

  const command = COMMANDS.find((entry) => entry.name === name);
  if (!command) {
    return {
      lines: [
        { kind: "error", text: `${name}: command not found` },
        { kind: "muted", text: "type `help` for the command list" },
      ],
    };
  }

  return { lines: command.run(args, context) };
}
