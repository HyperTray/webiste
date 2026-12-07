export function highlightShell(code: string) {
  const tokens: Array<{ type: string; value: string }> = [];
  const regex =
    /(?<comment>#.*$)|(?<dqstr>"(?:\\"|[^"])*")|(?<sqstr>'(?:\\'|[^'])*')|(?<var>\$\w+|\$\{[^}]*\})|(?<operator>[|&;<>(){}\[\]])|(?<word>\S+)|(?<space>\s+)/gm;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(code)) !== null) {
    const groups = match.groups || {};
    if (groups.comment) tokens.push({ type: "comment", value: groups.comment });
    else if (groups.dqstr) tokens.push({ type: "string", value: groups.dqstr });
    else if (groups.sqstr) tokens.push({ type: "string", value: groups.sqstr });
    else if (groups.var) tokens.push({ type: "variable", value: groups.var });
    else if (groups.operator) tokens.push({ type: "operator", value: groups.operator });
    else if (groups.word) tokens.push({ type: "word", value: groups.word });
    else if (groups.space) tokens.push({ type: "space", value: groups.space });
  }

  const commonCommands = new Set([
    "echo",
    "curl",
    "sed",
    "tr",
    "jq",
    "awk",
    "printf",
    "cat",
    "grep",
    "cut",
    "sort",
    "uniq",
    "head",
    "tail",
    "wc",
    "date",
    "xargs",
    "find",
    "mkdir",
    "rm",
    "cp",
    "mv",
    "chmod",
    "chown",
    "ls",
    "pwd",
    "cd",
    "env",
    "export",
    "source",
    "bash",
    "sh",
    "zsh",
    "python",
    "python3",
    "node",
    "npm",
    "yarn",
    "git",
  ]);

  return (
    <>
      {tokens.map((t, i) => {
        let className = "text-foreground/90";
        if (t.type === "comment") className = "italic text-muted-foreground";
        else if (t.type === "string") className = "text-[oklch(0.76_0.18_155)]";
        else if (t.type === "variable") className = "text-brand";
        else if (t.type === "operator") className = "text-muted-foreground";
        else if (t.type === "word" && commonCommands.has(t.value)) className = "font-medium text-[oklch(0.72_0.12 210)]";
        return (
          <span key={i} className={className}>
            {t.value}
          </span>
        );
      })}
    </>
  );
}
