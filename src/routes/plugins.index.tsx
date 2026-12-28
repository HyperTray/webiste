import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { PluginIcon } from "@/components/PluginIcon";
import { ResourcePage } from "@/components/ResourcePage";
import { pageHead } from "@/lib/page-head";
import { sitePages } from "@/lib/site-pages";
import { pluginAvailability, pluginRepo, plugins } from "@/lib/plugins";
import { useRelease } from "@/lib/use-release";

export const Route = createFileRoute("/plugins/")({
  head: () => pageHead(sitePages.plugins, "Community plugins for the Mac menu bar | HyperTray",
    "Browse HyperTray monitors for CPU, disk space, GitHub Actions and more. See plugin settings, source code and xbar compatibility."),
  component: Plugins,
});

function Plugins() {
  const { version } = useRelease();
  const [query, setQuery] = useState("");
  const matches = plugins.filter(({ name, description, settings }) =>
    [name, description, ...settings].join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <ResourcePage>
      <p className="text-sm font-medium text-brand">{pluginAvailability(version)}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Community plugins</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        In HyperTray 1.3 or later, open <strong className="text-foreground">Community Plugins</strong> in
        the sidebar. Choose a monitor, fill in its settings and review the scripts before selecting{" "}
        <strong className="text-foreground">Install &amp; Run</strong>.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        Plugins run with your Mac account’s permissions. Settings are stored in plain text.
      </p>
      <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-brand">
        <a href="#xbar" className="hover:underline">Using xbar plugins?</a>
        <a href={pluginRepo + "#contribute-a-monitor"} className="inline-flex items-center gap-1 hover:underline">
          Contribute a plugin <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="mt-10 flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 focus-within:border-brand" data-agent-ignore>
        <Search size={18} className="text-muted-foreground" />
        <input type="search" aria-label="Search plugins" placeholder="Search plugins" value={query}
          onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 bg-transparent outline-none" />
        <span role="status" className="text-sm text-muted-foreground">{matches.length} of {plugins.length}</span>
      </div>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {matches.map((p) => {
          return (
            <li id={p.id} key={p.id} className="surface-card flex scroll-mt-6 flex-col rounded-xl p-5 target:ring-1 target:ring-brand">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-brand/10 p-2 text-brand"><PluginIcon id={p.id} /></span>
                <h2 className="text-lg font-semibold">{p.name}</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{p.description}</p>
              {p.settings.length > 0 && <p className="mt-3 text-sm"><strong>Settings</strong> · {p.settings.join(" · ")}</p>}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5 text-xs text-muted-foreground">
                <span>v{p.version} · Every {p.interval % 60 === 0 ? p.interval / 60 + " min" : p.interval + " s"}</span>
                <a href={pluginRepo + "/tree/main/plugins/" + p.id} aria-label={"View source for " + p.name}
                  className="inline-flex items-center gap-1 text-sm text-brand hover:underline">View source <ArrowUpRight size={15} /></a>
              </div>
            </li>
          );
        })}
      </ul>
      {!matches.length && <p className="py-6">No matches. <button className="text-brand underline" onClick={() => setQuery("")}>Clear search</button></p>}
      <section id="xbar" className="mt-12 scroll-mt-6 border-t border-border pt-10">
        <h2 className="text-3xl font-semibold tracking-tight">xbar compatibility</h2>
        <p className="mt-4 text-muted-foreground">
          Choose the xbar tab in Community Plugins to search the{" "}
          <a className="text-brand hover:underline" href="https://github.com/matryer/xbar-plugins">xbar library</a> by
          filename or category. You can also choose <strong>Import xbar File…</strong> to use a local script.
        </p>
        <p className="mt-4 text-muted-foreground">
          HyperTray reads the first status line, basic colors and up to 30 read-only menu rows.
          It supports single-file scripts and editable variables. Install any required tools separately.
          Menu commands, clickable links and images are unsupported. Scripts run at most once every 30 seconds
          and have five seconds to finish.
        </p>
      </section>
    </ResourcePage>
  );
}
