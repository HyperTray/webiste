export const sitePages = {
  home: "/",
  plugins: "/plugins/",
  docs: "/docs/",
  scripts: "/docs/scripts/",
  claudeCodexUsage: "/docs/claude-codex-usage/",
  guides: "/guides/",
} as const;

export const sitePageLastModified: Partial<Record<string, string>> = {
  [sitePages.home]: "2026-12-28",
  [sitePages.docs]: "2026-12-19",
  [sitePages.scripts]: "2026-12-19",
  [sitePages.claudeCodexUsage]: "2026-12-08",
};

export function guidePath(slug: string) {
  return `${sitePages.guides}${slug}/`;
}
