import { PluginIcon } from "@/components/PluginIcon";
import { plugins, pluginAvailability } from "@/lib/plugins";
import { pageLinks } from "@/lib/page-head";
import { sitePages } from "@/lib/site-pages";
import { releaseAtBuild, useRelease } from "@/lib/use-release";
import { siteUrl, publicAsset } from "@/lib/site-url";
import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Usb,
  Globe,
  Server,
  Terminal,
  ArrowRight,
  Download,
  Github,
  PlayCircle,
  FileJson,
  ClipboardCopy,
  ShieldCheck,
} from "lucide-react";
import { ScriptMenuPreview } from "@/components/ScriptMenuPreview";
import { ScriptTabs } from "@/components/ScriptTabs";
import { CopyPromptButton } from "@/components/CopyPromptButton";
import { SiteFooter } from "@/components/SiteFooter";
import { TrayEmulator } from "@/components/TrayEmulator";
import { REPO_URL, LICENSE_URL, DEMO_VIDEO_ID, DEMO_WATCH_URL } from "@/lib/links";

const TITLE = "HyperTray — Automate your Mac menu bar";
const DESC =
  "HyperTray is a free, open-source macOS app that shows USB connections, website uptime, ping latency, and your own shell script output in the menu bar.";
const SHARE = siteUrl("images/hypertray-share.png");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SHARE },
      { property: "og:url", content: siteUrl(sitePages.home) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: SHARE },
    ],
    links: [
      ...pageLinks(sitePages.home),
      { rel: "related", href: siteUrl(sitePages.scripts) },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "HyperTray",
          operatingSystem: "macOS 13 or later (Apple silicon only)",
          applicationCategory: "UtilitiesApplication",
          softwareVersion: releaseAtBuild.version,
          license: LICENSE_URL,
          downloadUrl: releaseAtBuild.downloadUrl,
          codeRepository: REPO_URL,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: { "@type": "Person", name: "Alik Khilazhev", url: "https://alikhil.dev" },
        }),
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Usb,
    title: "USB",
    tag: "Devices",
    desc: "Shows whether the USB devices you select — camera, mic, dongle — are connected right now.",
  },
  {
    icon: Server,
    title: "Ping",
    tag: "ms",
    desc: "Shows the response and latency of any host, with a chart of recent history.",
  },
  {
    icon: Globe,
    title: "Website",
    tag: "Uptime",
    desc: "Monitors up to six HTTP(S) URLs and shows their recent availability.",
  },
  {
    icon: Terminal,
    title: "Script",
    tag: "Bash",
    desc: "Show a status from a local Bash script. Click it to see recent events with icons, details and timestamps.",
  },
];

const btnPrimary =
  "group inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90";
const btnSecondary =
  "inline-flex items-center gap-2 rounded-lg border border-border bg-[oklch(1_0_0_/_0.04)] px-5 py-2.5 text-sm font-medium transition hover:bg-[oklch(1_0_0_/_0.08)]";
const headerButton =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-[oklch(1_0_0_/_0.04)] px-2 text-sm font-medium transition hover:bg-[oklch(1_0_0_/_0.08)] sm:px-3.5";

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] font-semibold text-brand">
        {n}
      </span>
      <span className="text-muted-foreground">{children}</span>
    </li>
  );
}

function Landing() {
  const release = useRelease();
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden />
      <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden />

      <header className="relative z-10">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-1 px-3 py-5 sm:gap-2 sm:px-6">
          <Link to="/" className="group flex items-center gap-1.5 font-semibold tracking-tight sm:gap-2.5">
            <span className="relative h-7 w-7">
              <img
                src={publicAsset("logo.svg")}
                alt=""
                width="28"
                height="28"
                aria-hidden="true"
                className="absolute inset-0 h-7 w-7 rounded-md transition-opacity duration-300 group-hover:opacity-0"
              />
              <img
                src={publicAsset("logo-animated.svg")}
                alt=""
                width="28"
                height="28"
                aria-hidden="true"
                className="absolute inset-0 h-7 w-7 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </span>
            <span>HyperTray</span>
          </Link>
          <div className="hidden items-center gap-5 text-sm text-muted-foreground lg:flex">
            <a href="#features" className="transition hover:text-foreground">
              Features
            </a>
            <a href="#how" className="transition hover:text-foreground">
              How it works
            </a>
            <a href="#scripts" className="transition hover:text-foreground">
              Scripts
            </a>
            <a href="#demo" className="transition hover:text-foreground">Watch demo</a>
            <Link to="/plugins/" className="transition hover:text-foreground">Plugins</Link>
            <Link to="/docs/" className="transition hover:text-foreground">
              Docs
            </Link>
            <Link to="/guides/" className="transition hover:text-foreground">
              Guides
            </Link>
          </div>
          <Link to="/plugins/" className="text-sm text-brand lg:hidden">Plugins</Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className={headerButton} title="GitHub">
              <Github className="h-4 w-4" aria-hidden="true" />
              <span className="max-[24rem]:sr-only">GitHub</span>
            </a>
            <a href={release.downloadUrl} className={headerButton}>
              <Download className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              Download
            </a>
          </div>
        </nav>
      </header>

      <main>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16 text-center md:pt-24">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-[oklch(1_0_0_/_0.04)] px-3 py-1 text-xs text-muted-foreground backdrop-blur transition hover:text-foreground"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_8px_var(--brand)]" />
          v{release.version} · Free & open source · Apple silicon only · macOS 13+
        </a>

        <h1 className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          <span className="text-gradient">Automate your Mac menu bar.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
          HyperTray is a free, open-source macOS app that shows USB connections, website uptime,
          ping latency, and your own shell script output in the menu bar.
        </p>

        <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2 text-xs">
          {features.map((f) => (
            <li
              key={f.title}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[oklch(1_0_0_/_0.03)] px-3 py-1 text-muted-foreground"
            >
              <f.icon className="h-3.5 w-3.5 text-brand" strokeWidth={2} /> {f.title}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={release.downloadUrl} className={btnPrimary}>
            <Download className="h-4 w-4" /> Download
          </a>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={btnSecondary}>
            <Github className="h-4 w-4" /> View on GitHub
          </a>
          <a href="#demo" className={btnSecondary}>
            <PlayCircle className="h-4 w-4" /> Watch demo
          </a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Requires Apple silicon and macOS 13 or later. Intel Macs aren’t supported. ·{" "}
          <a
            href={LICENSE_URL}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-2 hover:text-foreground hover:underline"
          >
            MIT license
          </a>
        </p>

        <TrayEmulator />
        <p className="mt-3 text-xs text-muted-foreground">Interactive preview · sample data</p>
      </section>

      <section id="plugins" className="relative z-10 mx-auto max-w-6xl px-6 py-10">
        <div className="surface-card grid items-center gap-8 rounded-2xl p-7 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-medium text-brand">{pluginAvailability(release.version)}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Community plugins</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Pick a ready-made monitor for your menu bar. Already use xbar? HyperTray also supports
              single-file xbar scripts with read-only menus.
            </p>
            <Link to="/plugins/" className="mt-6 inline-flex items-center gap-2 font-medium text-brand hover:underline">
              Browse all {plugins.length} plugins <ArrowRight size={17} />
            </Link>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {plugins.slice(0, 6).map((plugin) => (
              <li key={plugin.id}>
                <Link to="/plugins/" hash={plugin.id} className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm hover:border-brand">
                  <PluginIcon id={plugin.id} size={16} />{plugin.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Monitors
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            <span className="text-gradient">Four monitors. One menu bar.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Each monitor is its own menu bar item with a Lucide icon and on / off colors.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {features.map((f) => (
            <article
              key={f.title}
              className="surface-card surface-card-hover group relative overflow-hidden rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-[oklch(1_0_0_/_0.04)] text-brand">
                  <f.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {f.tag}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              <span className="text-gradient">
                Configure in the app
                <br /> or in one JSON file.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Add monitors in the HyperTray settings window, or edit the config file directly. Valid
              changes reload automatically.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Step n={1}>Pick a monitor type: USB, Ping, Website or Script.</Step>
              <Step n={2}>Choose a Lucide icon, colors and a refresh interval.</Step>
              <Step n={3}>
                Or edit{" "}
                <code className="break-all rounded bg-[oklch(1_0_0_/_0.06)] px-1.5 py-0.5 font-mono text-xs text-foreground">
                  ~/Library/Application Support/HyperTray/automations.json
                </code>
              </Step>
            </ul>
          </div>
          <figure className="space-y-4">
            <img
              src={publicAsset("images/hypertray-settings.png")}
              width={1650}
              height={1030}
              loading="lazy"
              alt="HyperTray window with a sidebar of automations and the Create a new automation screen offering USB Device Monitor, Ping/Latency, Uptime Monitor and Custom Script"
              className="w-full rounded-xl border border-border shadow-[var(--shadow-soft)]"
            />
            <img
              src={publicAsset("images/hypertray-menu-bar.png")}
              width={418}
              height={60}
              loading="lazy"
              alt="macOS menu bar with HyperTray items: a 25 min timer, 21 °C weather and a USB webcam icon"
              className="mx-auto w-full max-w-sm rounded-lg border border-border"
            />
            <figcaption className="text-center text-xs text-muted-foreground">
              Screenshots of HyperTray 1.0 on macOS
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Custom scripts */}
      <section id="scripts" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Custom scripts
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              <span className="text-gradient">
                If Bash can print it,
                <br /> your menu bar can show it.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Choose a local Bash script and an interval of at least 30 seconds. The script has
              five seconds to print one JSON object with text, an icon or both.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <Step n={1}>Write a Bash script that prints JSON, like the UTC clock.</Step>
              <Step n={2}>Add a Script monitor and pick the file and interval.</Step>
              <Step n={3}>The text and icon appear in your menu bar.</Step>
            </ul>
            <CopyPromptButton />
            <div className="mt-6 text-sm text-muted-foreground">
              Want the full spec?{" "}
              <Link
                to="/docs/scripts/"
                className="inline-flex items-center gap-1 text-foreground transition hover:text-brand"
              >
                Read the Script API docs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <ScriptTabs />
        </div>
      </section>

      <ScriptMenuPreview />

      {/* Setup prompt workflow */}
      <section id="assistant" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="surface-card rounded-2xl p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Copy setup prompt
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                <span className="text-gradient">Let your coding assistant do the setup.</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                HyperTray has no built-in AI and doesn't launch any assistant. It gives you
                instructions you can use with the tool you already trust.
              </p>
            </div>
            <ol className="space-y-4 text-sm">
              {[
                {
                  icon: ClipboardCopy,
                  t: "Click “Copy setup prompt” in HyperTray. It copies instructions describing automations.json and the script format.",
                },
                {
                  icon: Terminal,
                  t: "Paste it into Codex, Claude Code or another coding assistant, and say what you want to monitor.",
                },
                {
                  icon: FileJson,
                  t: "Review the assistant's local file changes. HyperTray reloads valid edits automatically.",
                },
              ].map((s, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-border bg-[oklch(1_0_0_/_0.02)] p-4"
                >
                  <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2} />
                  <span className="text-muted-foreground">{s.t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Demo video */}
      <section id="demo" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            See it in action
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            <span className="text-gradient">Watch the demo.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            See the USB monitor and a Bash-powered UTC clock appear in the macOS menu bar.
          </p>
        </div>
        <div className="relative mx-auto mt-12 aspect-video max-w-5xl overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)]">
          <iframe
            className="absolute inset-0 h-full w-full bg-background"
            src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?playsinline=1&rel=0`}
            title="HyperTray demo: USB monitor and a Bash UTC clock in the macOS menu bar"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Video not loading?{" "}
          <a
            href={DEMO_WATCH_URL}
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline-offset-2 hover:underline"
          >
            Watch on YouTube
          </a>
        </p>
      </section>

      {/* Privacy */}
      <section id="privacy" className="relative z-10 mx-auto max-w-3xl px-6 py-16">
        <div className="flex items-start gap-4 rounded-xl border border-border bg-[oklch(1_0_0_/_0.03)] p-6">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={2} />
          <div className="text-sm text-muted-foreground">
            <h2 className="text-base font-semibold text-foreground">Privacy</h2>
            <p className="mt-2">
              Settings and monitoring history stay on your Mac. There is no HyperTray account and no
              analytics. HyperTray contacts GitHub for updates and when you browse plugins.
              Scripts run with your permissions and can access files and the network.
            </p>
          </div>
        </div>
      </section>

      {/* Install CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="surface-card relative overflow-hidden rounded-2xl p-10 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.78_0.18_155/0.18),transparent_60%)]" />
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
            <span className="text-gradient">Get HyperTray {release.version}.</span>
          </h2>
          <ol className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
            <Step n={1}>
              Download{" "}
              <code className="font-mono text-xs text-foreground">HyperTray DMG</code> from
              GitHub Releases.
            </Step>
            <Step n={2}>Open the DMG and drag HyperTray to Applications.</Step>
            <Step n={3}>Open HyperTray from Applications.</Step>
          </ol>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={release.downloadUrl} className={btnPrimary}>
              <Download className="h-4 w-4" /> Download
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className={btnSecondary}>
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Free · Apple silicon only · macOS 13+ ·{" "}
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:text-foreground hover:underline"
            >
              MIT license
            </a>
          </p>
        </div>
      </section>

      </main>

      <SiteFooter />
    </div>
  );
}
