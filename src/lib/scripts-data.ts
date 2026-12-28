import { Clock, Cloud, Bitcoin, Sun, MailPlus, GitPullRequest, Coins } from "lucide-react";

export type ScriptExample = {
  id: string;
  label: string;
  plugin: string;
  code: string;
  icon: typeof Cloud;
  result: string;
  iconColor: string;
  interval: string;
};

export const scriptExamples: ScriptExample[] = [
  {
    id: "utc",
    plugin: "clock",
    label: "UTC clock",
    icon: Clock,
    iconColor: "oklch(0.78 0.18 155)",
    result: "UTC 14:05",
    interval: "every 30 s",
    code: `#!/bin/bash
# UTC clock — the example from the demo video
time=$(date -u +%H:%M)

echo "{\\"text\\": \\"UTC $time\\", \\"icon\\": \\"clock\\"}"`,
  },
  {
    id: "btc",
    plugin: "btc",
    label: "Bitcoin",
    icon: Bitcoin,
    iconColor: "oklch(0.82 0.16 70)",
    result: "$67.4k",
    interval: "every 1 min",
    code: `# Bitcoin price (max 10 chars)
price=$(curl -s "https://api.coinbase.com/v2/prices/BTC-USD/spot" \\
  | jq -r '.data.amount' | awk '{printf "$%.1fk", $1/1000}')

echo "{\\"text\\": \\"$price\\", \\"icon\\": \\"bitcoin\\"}"`,
  },
  {
    id: "mail",
    plugin: "gmail",
    label: "Unread mail",
    icon: MailPlus,
    iconColor: "oklch(0.78 0.15 25)",
    result: "12",
    interval: "every 2 min",
    code: `# Unread Gmail count via Google Workspace CLI
# https://github.com/googleworkspace/cli
count=$(gws gmail users labels get \\
  --params '{"userId":"me","id":"INBOX"}' \\
  | jq -er '.messagesUnread | numbers')

echo "{\\"text\\": \\"$count\\", \\"icon\\": \\"mail-plus\\"}"`,
  },
  {
    id: "prs",
    plugin: "reviews",
    label: "Open PRs",
    icon: GitPullRequest,
    iconColor: "oklch(0.78 0.15 145)",
    result: "3",
    interval: "every 5 min",
    code: `# PRs awaiting your review via gh CLI
count=$(gh search prs \\
  --review-requested=@me \\
  --state=open \\
  --json number | jq 'length')

echo "{\\"text\\": \\"$count\\", \\"icon\\": \\"git-pull-request\\"}"`,
  },
  {
    id: "ccusage",
    plugin: "usage",
    label: "Claude spend",
    icon: Coins,
    iconColor: "oklch(0.82 0.16 85)",
    result: "$4.21",
    interval: "every 5 min",
    code: `# Today's Claude Code token spend via ccusage
# https://ccusage.com/guide/
cost=$(npx ccusage@latest daily --json \\
  | jq -r '.daily[-1].totalCost' \\
  | awk '{printf "$%.2f", $1}')

echo "{\\"text\\": \\"$cost\\", \\"icon\\": \\"coins\\"}"`,
  },
  {
    id: "weather",
    plugin: "weather",
    label: "Weather",
    icon: Sun,
    iconColor: "oklch(0.78 0.17 55)",
    result: "30°",
    interval: "every 10 min",
    code: `LOCATION="Barcelona"

weather=$(curl -s "https://wttr.in/\${LOCATION}?m&format=%t|%C")
temp=$(echo "$weather" | cut -d'|' -f1)
condition=$(echo "$weather" | cut -d'|' -f2)

# Map condition to a Lucide icon
case "$condition" in
  *Sunny*|*Clear*) icon="sun" ;;
  *Rain*) icon="cloud-rain" ;;
  *Snow*) icon="snowflake" ;;
  *) icon="cloud" ;;
esac

echo "{\\"text\\": \\"$temp\\", \\"icon\\": \\"$icon\\"}"`,
  },
];

export const LLM_PROMPT = `Write a Bash script for HyperTray, a macOS menu bar app.

HyperTray runs a local Bash script on a schedule (interval in seconds, at least 30) and shows its output as a menu bar item.

Rules:
- The script must finish within five seconds.
- It must print exactly one JSON object to stdout.
- Optional string fields: "text" (at most 10 characters, longer text is cut), "icon" (a Lucide icon name in kebab-case, see https://lucide.dev/icons), "icon_color" (#RRGGBB or RGB, e.g. "#34C759" or "52,199,89").
- At least "text" or "icon" is required. Keep monitor stdout within 1 MiB.
- Since HyperTray 1.1.0, use optional menu.text and menu.items for click details. Each item requires title and can include detail, a Lucide icon and an ISO 8601 timestamp. Return up to 30 items in display order. Each run replaces the list. For history, read a log or retain a bounded set of samples.
- Only if I request buttons and use HyperTray 1.2.0 or later, add menu.actions with up to 8 objects such as {"id":"disk","title":"Check free space"}. Use distinct case-sensitive IDs of 1–64 ASCII letters, digits, hyphens or underscores and titles up to 60 characters. Tell me how to bind each ID to a separate trusted Bash file in Custom Script → Menu actions. Never put commands, arguments or paths in the monitor output.
- Actions have five seconds. Exit 0 means success. Optionally print status: followed by a short safe message on the first stdout line. On failure exit nonzero and write a brief diagnostic to stderr. Keep secrets out of the menu.
- Use only tools available on macOS or installed by me (curl, jq, gh, etc.). Escape values so the JSON stays valid.

Save the script in ~/HyperTrayScripts/ and tell me the absolute path, so I can choose it in HyperTray (Custom Script automation).

Example:
#!/bin/bash
time=$(date -u +%H:%M)
echo "{\\"text\\":\\"UTC $time\\",\\"icon\\":\\"clock\\"}"

What should the script show? <describe it here>`;
