import { pageLinks } from "@/lib/page-head";
import { sitePages } from "@/lib/site-pages";
import { useRelease } from "@/lib/use-release";
import { siteUrl, publicAsset } from "@/lib/site-url";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Terminal, Clock, FileJson, Info, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { ScriptTabs } from "@/components/ScriptTabs";
import { CopyPromptButton } from "@/components/CopyPromptButton";

export const Route = createFileRoute("/docs/scripts")({
  head: () => ({
    meta: [
      { title: "Script API — HyperTray" },
      {
        name: "description",
        content:
          "Build a HyperTray script monitor on macOS. Learn the JSON output format, Lucide icons, click menus, refresh intervals, and five-second timeout.",
      },
      { property: "og:title", content: "Script API — HyperTray" },
      {
        property: "og:description",
        content:
          "Build a HyperTray script monitor on macOS. Learn the JSON output format, Lucide icons, click menus, refresh intervals, and five-second timeout.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: siteUrl("images/hypertray-share.png") },
      { property: "og:url", content: siteUrl(sitePages.scripts) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Script API — HyperTray" },
      {
        name: "twitter:description",
        content:
          "Build a HyperTray script monitor on macOS. Learn the JSON output format, Lucide icons, click menus, refresh intervals, and five-second timeout.",
      },
      { name: "twitter:image", content: siteUrl("images/hypertray-share.png") },
    ],
    links: pageLinks(sitePages.scripts),
  }),
  component: DocsScriptsPage,
});

function DocsScriptsPage() {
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
            <Link to="/docs/claude-codex-usage/" className="transition hover:text-foreground">
              Claude &amp; Codex usage
            </Link>
            <a
              href="https://lucide.dev/icons"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-foreground"
            >
              Icons <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <a
            href={release.downloadUrl}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-[oklch(1_0_0_/_0.04)] px-3.5 py-1.5 text-sm font-medium transition hover:bg-[oklch(1_0_0_/_0.08)]"
          >
            Download <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6 py-16 md:py-24">
        <Link
          to="/docs/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to docs
        </Link>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          <span className="text-gradient">Script API</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          A Script monitor runs a local Bash file on a schedule and shows its output in the menu
          bar. This page covers the output format, limits, icon names, and working examples.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <InfoCard
            icon={Terminal}
            title="Local Bash file"
            desc="Choose an absolute path to a Bash script on your Mac, e.g. in ~/HyperTrayScripts/. It runs with your user's permissions and can call curl, jq, gh, or any CLI you installed."
          />
          <InfoCard
            icon={FileJson}
            title="JSON output"
            desc="Print a single JSON object to stdout. Use icon, text, icon_color, and an optional menu object."
          />
          <InfoCard
            icon={Clock}
            title="30 s refresh, 5 s limit"
            desc="The interval is at least 30 seconds. Each run must finish within five seconds."
          />
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Expected output</h2>
          <p className="mt-3 text-muted-foreground">
            Your script must print exactly one JSON object to stdout. Include at least one nonempty{" "}
            <code className="rounded bg-[oklch(1_0_0_/_0.06)] px-1.5 py-0.5 font-mono text-xs">
              icon
            </code>{" "}
            or{" "}
            <code className="rounded bg-[oklch(1_0_0_/_0.06)] px-1.5 py-0.5 font-mono text-xs">
              text
            </code>{" "}
            field.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-border bg-[oklch(0.14_0.015_265_/_0.6)] p-5">
            <pre className="font-mono text-sm leading-relaxed">
              <code className="language-json">{`{
  "text": "UTC 14:05",
  "icon": "clock",
  "icon_color": "#34C759"
}`}</code>
            </pre>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] font-semibold text-brand">
                1
              </span>
              <span>
                <strong className="text-foreground">icon</strong> — a glyph name from the Lucide
                icon library (e.g. <code className="font-mono text-xs">sun</code>,{" "}
                <code className="font-mono text-xs">cloud-rain</code>,{" "}
                <code className="font-mono text-xs">bitcoin</code>). See{" "}
                <a
                  href="https://lucide.dev/icons"
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 text-foreground hover:underline"
                >
                  lucide.dev/icons
                </a>
                .
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] font-semibold text-brand">
                2
              </span>
              <span>
                <strong className="text-foreground">text</strong> — the label shown next to the
                icon. At most 10 characters; longer text is cut.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] font-semibold text-brand">
                3
              </span>
              <span>
                <strong className="text-foreground">icon_color</strong> — optional{" "}
                <code className="font-mono text-xs">#RRGGBB</code> or RGB (e.g.{" "}
                <code className="font-mono text-xs">52,199,89</code>). If omitted, HyperTray uses
                the automation's color.
              </span>
            </li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Show details on click</h2>
          <p className="mt-3 text-muted-foreground">
            In HyperTray 1.1.0 or later, include a <code>menu</code> object to show extra
            information when someone clicks the script monitor. The top-level <code>icon</code>
            {" "}and <code>text</code> still control what appears in the menu bar.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-border bg-muted p-5 text-sm">
            <code className="language-json">{`{
  "icon": "check",
  "text": "Ready",
  "menu": {
    "text": "The export completed.",
    "items": [
      {
        "title": "report.csv",
        "detail": "Available for review",
        "icon": "file",
        "timestamp": "2026-12-08T10:00:00Z"
      }
    ]
  }
}`}</code>
          </pre>
          <p className="mt-3 text-muted-foreground">
            Both <code>menu.text</code> and <code>menu.items</code> are optional. HyperTray
            shows up to 30 rows in the order supplied. Each row needs a <code>title</code> and
            can include a <code>detail</code>, a Lucide <code>icon</code>, and an ISO 8601{" "}
            <code>timestamp</code>. Recent timestamps display as relative time.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">About icons</h2>
          <p className="mt-3 text-muted-foreground">
            HyperTray uses the Lucide icon set. Any icon name you find on{" "}
            <a
              href="https://lucide.dev/icons"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 text-foreground hover:underline"
            >
              lucide.dev/icons
            </a>{" "}
            can be used as the <code className="font-mono text-xs">icon</code> value. Use the
            kebab-case name shown on the site — for example{" "}
            <code className="font-mono text-xs">git-pull-request</code>,{" "}
            <code className="font-mono text-xs">mail-plus</code>, or{" "}
            <code className="font-mono text-xs">cloud-rain</code>.
          </p>
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-border bg-[oklch(1_0_0_/_0.03)] p-4 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>
              If you do not pass an icon, only the text label is shown. Use exact kebab-case names
              so the icon resolves.
            </span>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Time limit & errors</h2>
          <p className="mt-3 text-muted-foreground">
            Each run is stopped after five seconds. If the script times out or prints invalid JSON,
            or neither text nor icon, HyperTray shows an error state so you know the monitor needs
            attention.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Quick start: UTC clock</h2>
          <p className="mt-3 text-muted-foreground">
            The script from the demo video. Save it as{" "}
            <code className="font-mono text-xs">~/HyperTrayScripts/utc.sh</code>, add a Script
            monitor, and pick the file.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-border bg-[oklch(0.14_0.015_265_/_0.6)] p-5">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
              <code>{`#!/bin/bash
time=$(date -u +%H:%M)
echo "{\\"text\\":\\"UTC $time\\",\\"icon\\":\\"clock\\"}"`}</code>
            </pre>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Examples</h2>
          <p className="mt-3 text-muted-foreground">
            Switch tabs to see real scripts. Click <strong>Copy</strong> to grab the source code for
            your own automation.
          </p>
          <div className="mt-6">
            <ScriptTabs />
          </div>
          <div className="mt-6 rounded-xl border border-border bg-[oklch(1_0_0_/_0.03)] p-5">
            <h3 className="text-sm font-semibold tracking-tight">Related guide</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Step-by-step instructions for showing Claude Code &amp; Codex token spend in your menu
              bar.
            </p>
            <Link
              to="/docs/claude-codex-usage/"
              className="mt-3 inline-flex items-center gap-1 text-sm text-brand transition hover:underline"
            >
              Claude &amp; Codex usage guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Write your own</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Copy the prompt below into Codex, Claude Code or another coding assistant. It contains
            the full output contract and asks what the script should show. To have an assistant also
            edit automations.json for you, use “Copy setup prompt” inside HyperTray.
          </p>
          <CopyPromptButton />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Terminal;
  title: string;
  desc: string;
}) {
  return (
    <div className="surface-card surface-card-hover rounded-xl p-5">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-[oklch(1_0_0_/_0.04)] text-brand">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}
