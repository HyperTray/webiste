import { Cpu, GitCommitHorizontal, HardDrive, History, Monitor, Network,
  Puzzle, Shield, Timer, Workflow, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  ci: Workflow, cpu: Cpu, disk: HardDrive, history: History, focus: Timer,
  git: GitCommitHorizontal, ip: Network, preview: Monitor, vpn: Shield,
};

export function PluginIcon({ id, size = 20 }: { id: string; size?: number }) {
  const Icon = Object.hasOwn(icons, id) ? icons[id] : Puzzle;
  return <Icon size={size} className="shrink-0 text-brand" aria-hidden />;
}
