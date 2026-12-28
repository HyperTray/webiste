import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, History, MousePointerClick } from "lucide-react";
import { publicAsset } from "@/lib/site-url";

const views = {
  history: {
    title: "History",
    icon: History,
    height: 196,
    alt: "Three recent GitHub Actions runs for uv with branch names and start times",
  },
  actions: {
    title: "Actions",
    icon: MousePointerClick,
    height: 291,
    alt: "GitHub Actions menu showing a button to copy the latest run link and a button to open the latest failure",
  },
};

export function MenuImage({ view }: { view: keyof typeof views }) {
  return (
    <img
      src={publicAsset(`images/script-${view}.png`)}
      alt={views[view].alt}
      width={336}
      height={views[view].height}
      loading="lazy"
      className="w-full max-w-[336px] rounded-[13px] shadow-[var(--shadow-soft)] ring-1 ring-white/10"
    />
  );
}

export function ScriptMenuPreview() {
  const [view, setView] = useState<keyof typeof views>("history");
  return (
    <section id="script-menu" className="relative z-10 mx-auto max-w-6xl px-6 pb-16">
      <div className="surface-card grid items-center gap-8 overflow-hidden rounded-2xl p-6 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">Script menus</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Give your script a menu</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Your Bash script chooses what appears when you click its menu bar icon.
            Show the last five backups, recent downloads or a log of changes in free disk space.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            <strong className="font-medium text-brand">New in 1.2.0</strong> · Add buttons that run
            local scripts you choose. Open the backup folder in Finder or check disk space on demand.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <Link to="/docs/scripts/" hash="history" className="inline-flex items-center gap-1 hover:text-brand">
              Add a history list <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/docs/scripts/" hash="actions" className="inline-flex items-center gap-1 hover:text-brand">
              Set up menu actions <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-5">
          <div role="group" aria-label="Script menu screenshot" className="flex gap-1 rounded-full border border-border bg-black/20 p-1">
            {(["history", "actions"] as const).map((id) => {
              const { icon: Icon, title } = views[id];
              return (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground aria-pressed:bg-brand/15 aria-pressed:text-brand">
                  <Icon className="size-4" aria-hidden />{title}
                </button>
              );
            })}
          </div>
          <figure className="w-full max-w-[336px]" aria-live="polite">
            <div className="grid aspect-[336/291] place-items-center">
              <MenuImage view={view} />
            </div>
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Example · GitHub Actions for astral-sh/uv
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
