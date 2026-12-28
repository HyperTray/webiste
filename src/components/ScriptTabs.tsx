import { useEffect, useState } from "react";
import { Terminal, Copy, ClipboardCheck } from "lucide-react";
import { scriptExamples } from "@/lib/scripts-data";
import { plugins } from "@/lib/plugins";
import { publicAsset } from "@/lib/site-url";
import { highlightShell } from "@/lib/highlight-shell";

export function ScriptTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % scriptExamples.length);
    }, 30000);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    setCopied(false);
  }, [active]);

  const current = scriptExamples[active];
  const Icon = current.icon;
  const plugin = plugins.find(({ id }) => id === current.plugin);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="surface-card flex h-[460px] flex-col rounded-xl p-1 shadow-[var(--shadow-soft)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-1 px-2 py-2">
        <Terminal className="ml-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={2} />
        <div className="ml-1 flex flex-1 flex-wrap gap-1">
          {scriptExamples.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
              className={`rounded-md px-2 py-1 text-[11px] transition ${
                i === active
                  ? "bg-[oklch(1_0_0_/_0.08)] text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy source code"
          className="mr-1 inline-flex items-center gap-1 rounded-md border border-border bg-[oklch(1_0_0_/_0.03)] px-2 py-1 text-[11px] text-muted-foreground transition hover:text-foreground"
        >
          {copied ? (
            <>
              <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={2} />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={2} />
              Copy
            </>
          )}
        </button>
      </div>
      <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-border bg-[oklch(0.14_0.015_265_/_0.6)] p-4">
        <pre className="min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words pr-2 font-mono text-[11px] leading-relaxed">
          <code>{highlightShell(current.code)}</code>
        </pre>
        {plugin && (
          <p className="mt-3 text-xs text-muted-foreground">
            Skip the script in HyperTray 1.3+. Open Community Plugins and choose{" "}
            <a className="text-brand hover:underline" href={publicAsset("plugins/#" + plugin.id)}>{plugin.name}</a>.
          </p>
        )}
        <div className="mt-4 flex shrink-0 items-center gap-3 rounded-md border border-border bg-[oklch(1_0_0_/_0.02)] px-3 py-2">
          <Icon className="h-4 w-4 shrink-0" style={{ color: current.iconColor }} strokeWidth={2} />
          <span className="text-sm font-medium">{current.result}</span>
          <span className="ml-auto text-[10px] text-muted-foreground">{current.interval}</span>
        </div>
      </div>
    </div>
  );
}
