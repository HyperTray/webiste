import { publicAsset } from "@/lib/site-url";
import { useState } from "react";
import { Copy } from "lucide-react";
import { MenuImage } from "./ScriptMenuPreview";
import { REPO_URL } from "@/lib/links";
import diskHistory from "@/examples/disk-history.sh?raw";
import checkDisk from "@/examples/disk.sh?raw";

const status = `#!/bin/bash
cat <<'JSON'
{
  "text": "Storage",
  "menu": {
    "actions": [
      {"id": "disk", "title": "Check free space"}
    ]
  }
}
JSON`;

function ScriptFile({ name, code }: { name: string; code: string }) {
  const [label, setLabel] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("Copied");
    } catch {
      setLabel("Select code to copy");
    }
    setTimeout(() => setLabel("Copy"), 2500);
  }
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border bg-muted">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <code className="text-sm">{name}</code>
        <button type="button" onClick={copy} aria-label={`${label} ${name}`}
          className="flex items-center gap-2 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-white/5 hover:text-foreground">
          <Copy className="size-3.5" aria-hidden /><span aria-live="polite">{label}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed"><code className="language-bash">{code}</code></pre>
    </div>
  );
}

export function ScriptMenuDocs() {
  return (
    <>
      <section id="history" className="mt-16 scroll-mt-8">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_336px]">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-brand">HyperTray 1.1.0 and later</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Show a history of recent events</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Any Script monitor can show a summary in <code>menu.text</code> and up to 30 rows
              in <code>menu.items</code>. Use either field on its own or combine them. Each check
              replaces the list with the rows your script returns, in the order you supply.
            </p>
          </div>
          <figure className="flex flex-col items-center gap-3">
            <MenuImage view="history" />
            <figcaption className="text-sm text-muted-foreground">Example · GitHub Actions for astral-sh/uv</figcaption>
          </figure>
        </div>
        <h3 className="mt-8 text-xl font-semibold">Example · GitHub Actions</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          This script gets the latest three builds from GitHub. You can use the same fields for
          a local backup log, with the folder name as the title and the backup size as the detail.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted p-5 text-sm">
          <code className="language-json">{`{
  "menu": {
    "items": [
      {
        "detail": "main",
        "icon": "clock",
        "timestamp": "2026-12-19T20:07:01Z",
        "title": "#57802 · Running"
      },
      {
        "detail": "charlie/pep440-max-order",
        "icon": "circle-check",
        "timestamp": "2026-12-19T20:01:44Z",
        "title": "#57801 · Passed"
      },
      {
        "detail": "charlie/wsl1-cache-hardlinks",
        "icon": "circle-check",
        "timestamp": "2026-12-19T20:00:50Z",
        "title": "#57800 · Passed"
      }
    ],
    "text": "Latest workflow runs"
  },
  "text": "Running"
}`}</code>
        </pre>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Every row needs a <code>title</code>. Add a second line with <code>detail</code>, a Lucide{" "}
          <code>icon</code> or an ISO 8601 <code>timestamp</code> with a time zone. HyperTray shows
          relative times for the past seven days and calendar dates for older entries. An invalid
          timestamp leaves the time label blank.
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The screenshots show real CI runs from <code>astral-sh/uv</code>. Install GitHub CLI,
          sign in with <code>gh auth login</code> and download the{" "}
          <a className="text-brand hover:underline" href={`${REPO_URL}/tree/v1.2.0/examples/github-actions`}>three CI scripts</a>.
          Choose <code>status.sh</code> as the monitor and set a 60-second interval.
          GitHub supplies the history. To track your own project, find the workflow ID with{" "}
          <code>gh workflow list -R OWNER/REPO</code> and change <code>repo</code> and <code>workflow</code> in all three files.
        </p>
        <h3 className="mt-8 text-xl font-semibold">Keep the last five disk readings</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          If your data source only gives you the current value, save a few readings locally.
          In HyperTray 1.3+, install <a className="text-brand" href={publicAsset("plugins/#history")}>Disk history</a> from Community Plugins to skip the file setup.
          For the manual version, use the script below. Save it in a private, writable folder and select it in Custom Script.
          It keeps five samples in <code>disk-history.tsv</code> beside the script, newest first. Set a
          30-second interval and reopen the menu after the second check. Delete the TSV file to reset the log.
        </p>
        <ScriptFile name="disk-history.sh" code={diskHistory} />
      </section>

      <section id="actions" className="mt-16 scroll-mt-8">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_336px]">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-brand">HyperTray 1.2.0 and later</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Run a script from a menu button</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Add <code>menu.actions</code> to put buttons above the history or use them on their own.
              Each button starts a separate Bash file when clicked. The monitor keeps its usual schedule.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Choose a trusted script for each button in <strong className="text-foreground">Custom Script → Menu actions</strong>{" "}
              or map its ID to a file in <code>automations.json</code>.
            </p>
          </div>
          <figure className="flex flex-col items-center gap-3">
            <MenuImage view="actions" />
            <figcaption className="text-sm text-muted-foreground">Example · GitHub Actions for astral-sh/uv</figcaption>
          </figure>
        </div>
        <h3 className="mt-8 text-xl font-semibold">Open a failed build or share a run</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          For both buttons without copying files, open Community Plugins and choose{" "}
          <a className="text-brand" href={publicAsset("plugins/#ci")}>GitHub Actions</a>. For a custom setup, follow the steps below.{" "}
          For the <a href="#history" className="text-brand hover:underline">GitHub Actions monitor</a>,
          bind <code>failed</code> to <code>failed.sh</code> and <code>copy</code> to <code>copy.sh</code>.
          The first button opens the most recent failure, even if it has dropped out of the list.
          The second copies the newest run’s URL to your clipboard. Both check GitHub again when clicked.
        </p>
        <h3 className="mt-8 text-xl font-semibold">Check free space on demand</h3>
        <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-muted-foreground">
          <li>Save both files below. Choose <code>status.sh</code> as the scheduled monitor.</li>
          <li>Under <strong>Menu actions</strong>, enter <code>disk</code>, click <strong>Choose script…</strong> and select <code>disk.sh</code>.</li>
          <li>Save, click <strong>Storage</strong> in your menu bar, then click <strong>Check free space</strong>.</li>
        </ol>
        <ScriptFile name="status.sh" code={status} />
        <ScriptFile name="disk.sh" code={checkDisk} />
        <h3 className="mt-8 text-xl font-semibold">Bind IDs to trusted files</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          For file-based setup, add this field to the existing monitor in <code>automations.json</code>.
          Use your own absolute path. Only the saved configuration decides which file runs.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
          <code>{'"scriptActions": {"disk": "/Users/you/HyperTrayScripts/disk.sh"}'}</code>
        </pre>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Use up to eight distinct IDs. Each ID is case-sensitive and accepts 1–64 ASCII letters, digits,
          hyphens or underscores. Supply a nonempty <code>title</code> of up to 60 characters.
          HyperTray takes the first eight valid distinct entries and hides IDs without a binding.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Scripts run with your permissions. Choose regular files in a folder you control.
          Edits to those files take effect on the next click. Action files cannot be symlinks.
          Monitor output can change labels and select configured IDs, but cannot supply shell commands,
          arguments or paths.
        </p>
        <h3 className="mt-8 text-xl font-semibold">Read the result on the button</h3>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
          <li>While a button is running, repeat clicks are ignored. Other actions stay available.</li>
          <li>Exit 0 shows success. Start the first stdout line with <code>status:</code> to show up to 80 characters from the first 1 KiB. Other stdout is ignored.</li>
          <li>A nonzero exit shows its code and a short stderr excerpt. Keep secrets out of both streams. HyperTray stops the process group after five seconds.</li>
          <li>Reopen the menu to see the last result for that ID. A retry replaces it. The next monitor check refreshes history.</li>
        </ul>
      </section>
    </>
  );
}
