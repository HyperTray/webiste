import { useState } from "react";
import { Copy, ClipboardCheck } from "lucide-react";
import { LLM_PROMPT } from "@/lib/scripts-data";

export function CopyPromptButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LLM_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-8 inline-flex items-center gap-2 rounded-lg border border-border bg-[oklch(1_0_0_/_0.04)] px-4 py-2.5 text-sm font-medium transition hover:bg-[oklch(1_0_0_/_0.08)]"
    >
      {copied ? (
        <>
          <ClipboardCheck className="h-4 w-4" strokeWidth={2} />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" strokeWidth={2} />
          Copy prompt
        </>
      )}
    </button>
  );
}
