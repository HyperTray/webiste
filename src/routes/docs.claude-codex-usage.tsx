import { pageLinks } from "@/lib/page-head";
import { sitePages, sitePageLastModified } from "@/lib/site-pages";
import { useRelease } from "@/lib/use-release";
import { siteUrl, publicAsset } from "@/lib/site-url";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Copy, ClipboardCheck, Coins, Percent } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { highlightShell } from "@/lib/highlight-shell";

const POST_URL = siteUrl(sitePages.claudeCodexUsage);
const UPDATED = sitePageLastModified[sitePages.claudeCodexUsage];
const POST_TITLE = "Show Claude Code & Codex token usage in your macOS menu bar — HyperTray";
const POST_DESC =
  "Step-by-step guide to building HyperTray custom scripts that show local Claude Code and Codex token usage and estimated costs in the Mac menu bar.";

const CLAUDE_COST_SCRIPT = `# Today's Claude Code spend via ccusage
# https://ccusage.com/guide/
cost=$(npx ccusage@latest daily --json \\
  | jq -r '.daily[-1].totalCost' \\
  | awk '{printf "$%.2f", $1}')

echo "{\\"text\\": \\"$cost\\", \\"icon\\": \\"coins\\"}"`;

const CLAUDE_PERCENT_SCRIPT = `# Claude Code usage as % of a local token target
# ccusage reports logged tokens for the active block
LIMIT=19000000  # your own token target for comparison

pct=$(npx ccusage@latest blocks --active --json \\
  | jq -r --argjson limit "$LIMIT" \\
    '.blocks[0].totalTokens / $limit * 100' \\
  | awk '{printf "%.0f%%", $1}')

echo "{\\"text\\": \\"$pct\\", \\"icon\\": \\"percent\\"}"`;

const CLAUDE_COLOR_SCRIPT = `# Same, but the icon turns amber at 70% and red at 90%
LIMIT=19000000

raw=$(npx ccusage@latest blocks --active --json \\
  | jq -r --argjson limit "$LIMIT" \\
    '.blocks[0].totalTokens / $limit * 100')

pct=$(echo "$raw" | awk '{printf "%.0f%%", $1}')

color="#22c55e"  # green
if (( $(echo "$raw >= 90" | bc -l) )); then
  color="#ef4444"  # red
elif (( $(echo "$raw >= 70" | bc -l) )); then
  color="#f59e0b"  # amber
fi

echo "{\\"text\\": \\"$pct\\", \\"icon\\": \\"percent\\", \\"icon_color\\": \\"$color\\"}"`;

const CODEX_SCRIPT = `# Today's Codex token spend via @ccusage/codex
# https://ccusage.com/guide/codex.html
cost=$(npx @ccusage/codex@latest daily --json \\
  | jq -r '.daily[-1].totalCost' \\
  | awk '{printf "$%.2f", $1}')

echo "{\\"text\\": \\"$cost\\", \\"icon\\": \\"brain\\"}"`;

export const Route = createFileRoute("/docs/claude-codex-usage")({
  head: () => ({
    meta: [
      { title: POST_TITLE },
      { name: "description", content: POST_DESC },
      { property: "og:title", content: POST_TITLE },
      { property: "og:description", content: POST_DESC },
      { property: "og:type", content: "article" },
      { property: "og:image", content: siteUrl("images/hypertray-share.png") },
      { property: "og:url", content: POST_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: POST_TITLE },
      { name: "twitter:description", content: POST_DESC },
      { name: "twitter:image", content: siteUrl("images/hypertray-share.png") },
    ],
    links: pageLinks(sitePages.claudeCodexUsage),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: POST_TITLE,
          description: POST_DESC,
          url: POST_URL,
          datePublished: "2026-09-06",
          dateModified: UPDATED,
          author: { "@type": "Person", name: "Alik Khilazhev", url: "https://alikhil.dev" },
          publisher: { "@type": "Organization", name: "HyperTray", url: siteUrl(sitePages.home) },
          proficiencyLevel: "Beginner",
        }),
      },
    ],
  }),
  component: ClaudeCodexGuidePage,
});

function CodeBlock({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="surface-card mt-4 overflow-hidden rounded-xl shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-[11px] text-muted-foreground">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-muted-foreground transition hover:bg-[oklch(1_0_0_/_0.06)] hover:text-foreground"
        >
          {copied ? (
            <>
              <ClipboardCheck className="h-3.5 w-3.5" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto bg-[oklch(0.14_0.015_265_/_0.6)] p-4">
        <pre className="font-mono text-[13px] leading-relaxed">
          <code>{highlightShell(code)}</code>
        </pre>
      </div>
    </div>
  );
}

function TrayResult({
  icon: Icon,
  text,
  color,
}: {
  icon: typeof Coins;
  text: string;
  color: string;
}) {
  return (
    <span className="inline-flex translate-y-[3px] items-center gap-1 rounded-md border border-border bg-[oklch(0.18_0.02_265)] px-2 py-0.5">
      <Icon className="h-3.5 w-3.5" style={{ color }} strokeWidth={2} />
      <span className="font-mono text-xs text-foreground/90">{text}</span>
    </span>
  );
}

function ClaudeCodexGuidePage() {
  const release = useRelease();
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden />
      <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden />

      <header className="relative z-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="group flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="relative h-7 w-7">
              <img
                src={publicAsset("logo.svg")}
                alt=""
                width="28"
                height="28"
                className="absolute inset-0 h-7 w-7 rounded-md transition-opacity duration-300 group-hover:opacity-0"
                aria-hidden="true"
              />
              <img
                src={publicAsset("logo-animated.svg")}
                alt=""
                width="28"
                height="28"
                className="absolute inset-0 h-7 w-7 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
            </span>
            <span>HyperTray</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <Link to="/docs/" className="transition hover:text-foreground">
              Docs
            </Link>
            <Link to="/docs/scripts/" className="transition hover:text-foreground">
              Script API
            </Link>
          </div>
          <a
            href={release.downloadUrl}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-[oklch(1_0_0_/_0.04)] px-3.5 py-1.5 text-sm font-medium transition hover:bg-[oklch(1_0_0_/_0.08)]"
          >
            DMG · Apple silicon <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-3xl px-6 py-16 md:py-24">
        <Link
          to="/docs/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to docs
        </Link>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          By Alik Khilazhev · Updated <time dateTime={UPDATED}>{UPDATED}</time>
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          <span className="text-gradient">
            Show Claude Code &amp; Codex token usage in your menu bar
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Show local Claude Code or Codex token usage in your Mac menu bar with a HyperTray custom
          script. The examples display estimated costs or compare logged tokens with a threshold
          you choose.
        </p>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">The idea</h2>
          <p className="mt-3 text-muted-foreground">
            HyperTray runs any shell command on a schedule and renders its stdout as a menu bar
            icon. The script prints one small JSON object —{" "}
            <code className="rounded bg-[oklch(1_0_0_/_0.06)] px-1.5 py-0.5 font-mono text-xs">
              {'{"text": "...", "icon": "..."}'}
            </code>{" "}
            — and HyperTray does the rest. Both Claude Code and Codex usage can be read locally with
            the excellent{" "}
            <a
              href="https://ccusage.com/guide/"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 text-foreground hover:underline"
            >
              ccusage
            </a>{" "}
            tools, which read session logs from disk. The reported costs are estimates based on
            model pricing. Running a package with <code>npx</code> can contact the npm registry,
            and ccusage can fetch pricing data.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            1. Claude Code — today&rsquo;s spend
          </h2>
          <p className="mt-3 text-muted-foreground">
            The simplest version: show today&rsquo;s estimated Claude Code cost next to a coins icon.
            The result renders as{" "}
            <TrayResult icon={Coins} text="$4.21" color="oklch(0.82 0.16 85)" /> in your menu bar.
          </p>
          <CodeBlock code={CLAUDE_COST_SCRIPT} label="claude-cost.sh" />
          <p className="mt-3 text-sm text-muted-foreground">
            Start with a five-minute refresh interval. Run the command in Terminal before adding it
            to HyperTray, since package downloads or large logs can exceed the five-second limit.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            2. Claude Code — percent of a local token target
          </h2>
          <p className="mt-3 text-muted-foreground">
            Divide the active block&rsquo;s logged tokens by a target you set. This gives you a
            reference point for your own activity. The result renders as{" "}
            <TrayResult icon={Percent} text="63%" color="oklch(0.75 0.15 280)" />.
          </p>
          <CodeBlock code={CLAUDE_PERCENT_SCRIPT} label="claude-percent.sh" />
          <div className="mt-4 rounded-lg border border-border bg-[oklch(1_0_0_/_0.03)] p-4 text-sm text-muted-foreground">
            Set <code>LIMIT</code> to your chosen token target. The percentage is an estimate based
            on local logs. For your actual subscription usage, check the provider&rsquo;s usage
            interface. <a className="underline" href="https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work">Claude usage limits</a> vary with factors like
            model, context, and features.
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            3. Bonus — color-code the warning level
          </h2>
          <p className="mt-3 text-muted-foreground">
            The JSON output supports an optional{" "}
            <code className="rounded bg-[oklch(1_0_0_/_0.06)] px-1.5 py-0.5 font-mono text-xs">
              icon_color
            </code>{" "}
            field. Use it to turn the icon amber at 70% and red at 90% of your own target.
          </p>
          <CodeBlock code={CLAUDE_COLOR_SCRIPT} label="claude-percent-color.sh" />
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">4. Codex — today&rsquo;s spend</h2>
          <p className="mt-3 text-muted-foreground">
            The same project ships a Codex variant that reads OpenAI Codex CLI session logs. The
            script is nearly identical:
          </p>
          <CodeBlock code={CODEX_SCRIPT} label="codex-cost.sh" />
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">Install the plugin or use a custom script</h2>
          <p className="mt-3 text-muted-foreground">
            In HyperTray 1.3+, open Community Plugins and select{" "}
            <a className="text-brand hover:underline" href={publicAsset("plugins/#usage")}>Claude Code and Codex usage</a>.
            Choose <code>claude</code> or <code>codex</code> for estimated daily cost, or <code>tokens</code> for
            the active Claude block as a percentage of your personal target. Install <code>jq</code> and
            make <code>ccusage</code> or <code>ccusage-codex</code> available on HyperTray’s PATH first.
            Review the files before choosing Install &amp; Run.
          </p>
          <h3 className="mt-6 font-semibold">Manual setup</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            <li>On an Apple silicon Mac running macOS 13 or later, open the DMG and drag HyperTray to Applications.</li>
            <li>
              Save one of the scripts above as a Bash file, e.g.{" "}
              <code className="font-mono text-xs">~/HyperTrayScripts/claude.sh</code>, starting with{" "}
              <code className="font-mono text-xs">#!/bin/bash</code>.
            </li>
            <li>
              Add a Custom Script monitor, choose the file, and set the interval to 300 seconds.
            </li>
            <li>
              The icon appears in your menu bar. If <code>npx</code> is too slow, install a tested
              ccusage version first and call its executable from the script. Check that the script
              can find Node.js and <code>jq</code> when run by HyperTray.
            </li>
          </ol>
          <p className="mt-4 text-muted-foreground">
            Prefer an assistant? Click &ldquo;Copy Setup Prompt&rdquo; in HyperTray, paste it into
            Codex or Claude Code with &ldquo;show my Claude Code usage as a percentage of my
            plan&rdquo;, and review the file changes it makes. For the full output contract — JSON
            fields, the 5-second limit, icon names — see the{" "}
            <Link to="/docs/scripts/" className="underline-offset-2 text-foreground hover:underline">
              Script API docs
            </Link>
            .
          </p>
          <a
            href={release.downloadUrl}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Download DMG for Apple silicon <ArrowRight className="h-4 w-4" />
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
