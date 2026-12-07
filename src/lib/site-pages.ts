export const sitePages = {
  home: "/",
  docs: "/docs/",
  scripts: "/docs/scripts/",
  claudeCodexUsage: "/docs/claude-codex-usage/",
  guides: "/guides/",
} as const;

export function guidePath(slug: string) {
  return `${sitePages.guides}${slug}/`;
}
