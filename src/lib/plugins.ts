import type { PluginSummary } from "../../scripts/plugin-catalog";

declare const __PLUGINS__: PluginSummary[];
export const plugins = __PLUGINS__;
export const pluginRepo = "https://github.com/HyperTray/plugins";

export function pluginAvailability(version: string) {
  const [major, minor] = version.split(".").map(Number);
  return major > 1 || (major === 1 && minor >= 3) ? "HyperTray 1.3+" : "Coming in HyperTray 1.3";
}
