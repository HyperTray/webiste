export interface PluginSummary {
  id: string;
  name: string;
  description: string;
  version: string;
  interval: number;
  settings: string[];
}

// Only public display metadata belongs in the site bundle.
export function summarizeCatalog(data: unknown): PluginSummary[] {
  const catalog = data as { schema?: number; plugins?: unknown[] };
  if (catalog?.schema !== 1 || !Array.isArray(catalog.plugins) || !catalog.plugins.length) {
    throw new Error("Missing or unsupported HyperTray plugin catalog");
  }
  const ids = new Set<string>();
  return catalog.plugins.map((entry) => {
    const { id, name, description, version, interval, parameters } = entry as Record<string, unknown>;
    if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id) || ids.has(id) ||
        typeof name !== "string" || !name || typeof description !== "string" ||
        typeof version !== "string" || typeof interval !== "number" || interval <= 0 ||
        !Array.isArray(parameters)) throw new Error("Invalid plugin metadata");
    ids.add(id);
    const settings = parameters.map((field) => {
      if (typeof field?.label !== "string") throw new Error("Invalid plugin parameter");
      return field.label as string;
    });
    return { id, name, description, version, interval, settings };
  }).sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export async function fetchPlugins() {
  const response = await fetch("https://raw.githubusercontent.com/HyperTray/plugins/main/catalog.json", {
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Plugin catalog returned HTTP " + response.status);
  return summarizeCatalog(await response.json());
}
