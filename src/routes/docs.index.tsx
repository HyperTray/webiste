import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ResourcePage } from "@/components/ResourcePage";
import { pageHead } from "@/lib/page-head";
import { sitePages } from "@/lib/site-pages";

const description = "Learn how to install HyperTray, set up macOS menu bar monitors, and write scripts that display your own data.";

export const Route = createFileRoute("/docs/")({
  head: () => pageHead(sitePages.docs, "HyperTray Documentation", description),
  component: DocsIndex,
});

function DocsIndex() {
  return (
    <ResourcePage>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">HyperTray documentation</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Start with a monitor</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          <Link to="/" hash="how" className="underline underline-offset-4 hover:text-foreground">Set up a monitor in HyperTray</Link>
          {" "}for USB devices, host latency, website availability, or the output of a local Bash script.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Custom scripts</h2>
        <ul className="mt-4 space-y-3">
          <li className="surface-card rounded-xl p-5">
            <Link to="/docs/scripts/" className="inline-flex items-center gap-2 font-semibold hover:underline">
              Script API <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">JSON output, Lucide icons, refresh intervals, timeouts and copyable Bash examples.</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand">
              <Link to="/docs/scripts/" hash="history" className="hover:underline">Log recent events</Link>
              <Link to="/docs/scripts/" hash="actions" className="hover:underline">Menu actions (preview)</Link>
            </div>
          </li>
          <li className="surface-card rounded-xl p-5">
            <Link to="/docs/claude-codex-usage/" className="inline-flex items-center gap-2 font-semibold hover:underline">
              Claude Code and Codex usage <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">Use local token history to display usage and estimated costs in your menu bar.</p>
          </li>
        </ul>
      </section>

      <p className="mt-10 text-muted-foreground">
        <Link to="/guides/" className="underline underline-offset-4 hover:text-foreground">Browse Mac menu bar guides</Link>
      </p>
    </ResourcePage>
  );
}
