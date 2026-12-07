import { createFileRoute, Link } from "@tanstack/react-router";
import { ResourcePage } from "@/components/ResourcePage";
import { formatGuideDate, guideDatePrefix, guides } from "@/lib/guides";
import { pageHead } from "@/lib/page-head";
import { sitePages } from "@/lib/site-pages";

const description = "Practical guides for the Mac menu bar, from building custom status icons to showing the information you need at a glance.";

export const Route = createFileRoute("/guides/")({
  head: () => pageHead(sitePages.guides, "Mac Menu Bar Guides | HyperTray", description),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <ResourcePage>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Mac menu bar guides</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>
      <ul className="mt-8 space-y-4">
        {guides.map((guide) => (
          <li key={guide.slug} className="surface-card rounded-xl p-5">
            <h2 className="text-xl font-semibold">
              <Link to="/guides/$slug/" params={{ slug: guide.slug }} className="hover:underline">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-2 text-muted-foreground">{guide.description}</p>
            <time dateTime={guide.publishedAt} className="mt-3 block text-sm text-muted-foreground">
              {guideDatePrefix(guide.status)}{formatGuideDate(guide.publishedAt)}
            </time>
          </li>
        ))}
        <li className="surface-card rounded-xl p-5">
          <h2 className="text-xl font-semibold">
            <Link to="/docs/claude-codex-usage/" className="hover:underline">
              Show Claude Code and Codex usage in the menu bar
            </Link>
          </h2>
          <p className="mt-2 text-muted-foreground">Turn local token history and estimated costs into a custom HyperTray indicator.</p>
        </li>
      </ul>
      <p className="mt-8 text-muted-foreground">
        <Link to="/docs/" className="underline underline-offset-4 hover:text-foreground">HyperTray documentation</Link>
      </p>
    </ResourcePage>
  );
}
