import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Webcam, Cloud, CheckCircle2, Wifi, BatteryFull, Search, LayoutGrid, GitPullRequest, Bitcoin, Sun } from "lucide-react";

type TrayId = "talk" | "weather" | "uptime" | "ping" | "prs" | "btc" | null;
type ActiveTrayId = Exclude<TrayId, null>;
const trayIds: ActiveTrayId[] = ["talk", "weather", "uptime", "ping", "prs", "btc"];

type TrayItem = {
  id: ActiveTrayId;
  label: string;
  render: () => React.ReactNode;
  popover: React.ReactNode;
};

function AppleLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={className} fill="currentColor" aria-hidden>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM256 84.5c22.7-27 20.7-51.5 20-60.5-20 1.2-43.2 13.7-56.5 29-14.6 16.6-23.2 37.1-21.4 60.1 21.7 1.6 41.5-9.5 57.9-28.6z" />
    </svg>
  );
}

function TalkPopover() {
  const devices = [
    { name: "HD Pro Webcam C920", on: true },
    { name: "fifine Microphone", on: true },
    { name: "Arctis GameBuds", on: true },
  ];
  return (
    <div
      className="w-[min(320px,calc(100vw-32px))] rounded-2xl p-3 text-left shadow-2xl border border-white/5"
      style={{ background: "oklch(0.17 0.01 260)" }}
    >
      <div className="flex items-center gap-3 rounded-xl px-2 py-2">
        <div
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
          style={{ background: "oklch(0.22 0.015 260)", color: "oklch(0.82 0.18 155)" }}
        >
          <Webcam className="h-6 w-6" strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-white leading-tight">Talk toolkit</p>
          <p className="text-[12px] text-white/45 mt-0.5">3 of 3 devices connected</p>
        </div>
      </div>
      <div className="mt-2 space-y-1.5">
        {devices.map((d) => (
          <div
            key={d.name}
            className="flex h-8 items-center gap-3 rounded-full px-4 border"
            style={{ background: "oklch(0.19 0.01 260)", borderColor: "oklch(1 0 0 / 0.06)" }}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: "oklch(0.82 0.18 155)", boxShadow: "0 0 10px oklch(0.82 0.18 155 / 0.7)" }}
            />
            <span className="truncate text-[13px] text-white/90">{d.name}</span>
            <span className="ml-auto text-[13px] font-medium" style={{ color: "oklch(0.82 0.18 155)" }}>
              on
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OutputPopover({ title, output, width }: { title: string; output: string; width: number }) {
  return (
    <div
      className="box-border rounded-[14px] px-[15px] pb-[10px] pt-[11px] text-left shadow-2xl"
      style={{
        width,
        background: "linear-gradient(180deg, oklch(0.255 0.004 260), oklch(0.235 0.004 260))",
        border: "1px solid oklch(1 0 0 / 0.22)",
        boxShadow:
          "0 18px 42px oklch(0 0 0 / 0.55), inset 0 1px 0 oklch(1 0 0 / 0.07), inset 0 0 0 1px oklch(0 0 0 / 0.24)",
      }}
    >
      <p className="whitespace-nowrap text-[13px] font-bold leading-none text-white/30">{title}</p>
      <p className="mt-[7px] whitespace-nowrap text-[11.5px] font-bold leading-none text-white/30">
        Output: {output}
      </p>
    </div>
  );
}

function WeatherPopover() {
  return <OutputPopover title="Weather" output="27 °C" width={116} />;
}

function PRsPopover() {
  return <OutputPopover title="GitHub PRs" output="3 new PRs" width={145} />;
}

function BTCPopover() {
  return <OutputPopover title="Bitcoin" output="$64.8K" width={120} />;
}

function PingPopover() {
  // 40 sample sparkline points normalized to a 396x80 chart area
  const values = [12, 11.5, 11.2, 11.8, 11, 10.9, 11.3, 11.6, 11.1, 10.8, 11.4, 12.1, 11.7, 11, 10.7, 10.5, 11, 11.4, 11.9, 11.6, 11.2, 10.9, 11.1, 11.5, 11.8, 11.3, 11, 10.8, 11.2, 11.6, 11.9, 11.4, 11, 10.6, 10.9, 11.3, 11.5, 11.2, 11, 11.264];
  const min = 10.4;
  const max = 12.2;
  const w = 396;
  const h = 80;
  const points: [number, number][] = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / (max - min)) * h;
    return [x, y];
  });
  const pathLine = points.map(([x, y]) => `${x + 2},${y + 28}`).join(" ");
  const pathFill = `M ${points[0][0] + 2},${h + 28} L ${pathLine} L ${points[points.length - 1][0] + 2},${h + 28} Z`;

  return (
    <div
      className="w-[400px] rounded-2xl p-4 text-left shadow-2xl border border-white/5"
      style={{ background: "oklch(0.17 0.01 260)" }}
    >
      <p className="text-[15px] font-semibold text-white leading-tight">Ping</p>
      <p className="text-[12px] text-white/45 mt-1">8.8.8.8: 11 ms</p>
      <div className="relative mt-3 h-[108px] w-full">
        <svg viewBox={`0 0 ${w + 4} ${h + 32}`} className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="pingGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.18 155)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="oklch(0.82 0.18 155)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={pathFill} fill="url(#pingGrad)" />
          <polyline
            points={pathLine}
            fill="none"
            stroke="oklch(0.82 0.18 155)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-[11px]">
        {[
          ["Now", "11.264 ms"],
          ["Min", "10.461 ms"],
          ["Avg", "11 ms"],
          ["Max", "11 ms"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-white/40">{k}</p>
            <p className="mt-0.5 tabular-nums text-white/90">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SiteMonitorPopover() {
  const sites = [
    { host: "alikhil.dev", pct: "100.0%" },
    { host: "hypertray.app", pct: "100.0%" },
  ];
  return (
    <div
      className="w-[min(320px,calc(100vw-32px))] rounded-2xl p-4 text-left shadow-2xl border border-white/5"
      style={{ background: "oklch(0.17 0.01 260)" }}
    >
      <p className="text-[15px] font-semibold text-white leading-tight">Site Monitor</p>
      <p className="text-[12px] text-white/45 mt-1">{sites.length}/{sites.length} up · last 24h</p>
      <div className="mt-4 space-y-2.5">
        {sites.map((s) => (
          <div key={s.host} className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: "oklch(0.82 0.18 155)", boxShadow: "0 0 10px oklch(0.82 0.18 155 / 0.7)" }}
            />
            <span className="text-[14px] text-white/90">{s.host}</span>
            <span className="ml-auto tabular-nums text-[14px] text-white/55">{s.pct}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrayEmulator() {
  const [open, setOpen] = useState<TrayId>("talk");
  const [now, setNow] = useState<string>("");
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<ActiveTrayId, HTMLButtonElement | null>>>({});
  const popoverRefs = useRef<Partial<Record<ActiveTrayId, HTMLDivElement | null>>>({});
  const [popoverLefts, setPopoverLefts] = useState<Partial<Record<ActiveTrayId, number>>>({});

  useEffect(() => {
    const tray = new URLSearchParams(window.location.search).get("tray");
    if (
      tray === "talk" ||
      tray === "weather" ||
      tray === "uptime" ||
      tray === "ping" ||
      tray === "prs" ||
      tray === "btc"
    ) {
      setOpen(tray);
    }
  }, []);

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const hh = d.getHours().toString().padStart(2, "0");
      const mm = d.getMinutes().toString().padStart(2, "0");
      return `${days[d.getDay()]} ${months[d.getMonth()]} ${d.getDate()} ${hh}:${mm}`;
    };
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useLayoutEffect(() => {
    const positionPopovers = () => {
      const desktop = desktopRef.current;
      if (!desktop) return;

      const desktopRect = desktop.getBoundingClientRect();
      const next: Partial<Record<ActiveTrayId, number>> = {};

      trayIds.forEach((id) => {
        const button = buttonRefs.current[id];
        const popover = popoverRefs.current[id];
        if (!button || !popover) return;

        const buttonRect = button.getBoundingClientRect();
        const width = popover.offsetWidth;
        const center = buttonRect.left + buttonRect.width / 2 - desktopRect.left;
        next[id] = Math.min(Math.max(center - width / 2, 8), desktopRect.width - width - 8);
      });

      setPopoverLefts(next);
    };

    positionPopovers();
    window.addEventListener("resize", positionPopovers);
    return () => window.removeEventListener("resize", positionPopovers);
  }, [open]);

  const items: TrayItem[] = [
    {
      id: "talk",
      label: "Talk toolkit",
      render: () => <Webcam className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.78 0.18 155)" }} />,
      popover: <TalkPopover />,
    },
    {
      id: "weather",
      label: "Weather",
      render: () => (
        <span className="inline-flex items-center gap-1">
          <Sun className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.78 0.17 55)" }} />
          <span className="text-[11px] font-medium tabular-nums">27 °C</span>
        </span>
      ),
      popover: <WeatherPopover />,
    },
    {
      id: "uptime",
      label: "Site Monitor",
      render: () => <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.78 0.18 155)" }} />,
      popover: <SiteMonitorPopover />,
    },
    {
      id: "ping",
      label: "Ping",
      render: () => (
        <span className="inline-flex items-center gap-1">
          <Cloud className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.78 0.18 155)" }} />
          <span className="text-[11px] font-medium tabular-nums">11 ms</span>
        </span>
      ),
      popover: <PingPopover />,
    },
    {
      id: "prs",
      label: "Pull requests",
      render: () => (
        <span className="inline-flex items-center gap-1">
          <GitPullRequest className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.78 0.18 155)" }} />
          <span className="text-[11px] font-medium tabular-nums">3 new PRs</span>
        </span>
      ),
      popover: <PRsPopover />,
    },
    {
      id: "btc",
      label: "Bitcoin",
      render: () => (
        <span className="inline-flex items-center gap-1">
          <Bitcoin className="h-3.5 w-3.5" strokeWidth={2.25} style={{ color: "oklch(0.7 0.2 300)" }} />
          <span className="text-[11px] font-medium tabular-nums">$64.8K</span>
        </span>
      ),
      popover: <BTCPopover />,
    },
  ];


  const menuLeft = ["Finder", "File", "Edit", "View", "Go", "Window", "Help"];

  return (
    <div ref={rootRef} className="relative mx-auto mt-20 max-w-5xl">
      <div
        className="relative overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)]"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, oklch(0.32 0.12 275 / 0.9), transparent 55%), radial-gradient(ellipse at 85% 90%, oklch(0.38 0.14 160 / 0.85), transparent 60%), linear-gradient(180deg, oklch(0.14 0.015 265), oklch(0.11 0.02 260))",
        }}
      >
        <div className="relative z-20 flex h-7 items-center justify-between border-b border-white/10 bg-[oklch(0.1_0.02_260_/_0.7)] px-3 text-[12px] text-white/90 backdrop-blur">
          <div className="flex items-center gap-4">
            <AppleLogo />
            <span className="font-semibold">Finder</span>
            {menuLeft.slice(1).map((m) => (
              <span key={m} className="hidden sm:inline text-white/85">
                {m}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {items.map((it) => {
              const isOpen = open === it.id;
              return (
                <button
                  key={it.id}
                  ref={(node) => {
                    buttonRefs.current[it.id] = node;
                  }}
                  type="button"
                  aria-label={it.label}
                  onClick={() => setOpen(isOpen ? null : it.id)}
                  className={`inline-flex items-center rounded px-1 py-0.5 transition ${
                    isOpen ? "bg-white/15" : "hover:bg-white/10"
                  }`}
                >
                  {it.render()}
                </button>
              );
            })}
            <span className="mx-0.5 h-3 w-px bg-white/15" aria-hidden />
            <Wifi className="h-3.5 w-3.5 opacity-80" strokeWidth={2.25} />
            <BatteryFull className="h-3.5 w-3.5 opacity-80" strokeWidth={2.25} />
            <Search className="h-3.5 w-3.5 opacity-80" strokeWidth={2.25} />
            <LayoutGrid className="h-3.5 w-3.5 opacity-80" strokeWidth={2.25} />
            <span className="hidden md:inline text-[11px] tabular-nums text-white/85">{now || "\u00A0"}</span>
          </div>
        </div>

        <div ref={desktopRef} className="relative h-[380px] md:h-[440px]">
          <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center">
            <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-white/75 backdrop-blur">
              Click a tray icon above to preview its popover
            </span>
          </div>

          {items.map((it) => {
            const isOpen = open === it.id;
            return (
              <div
                key={it.id}
                ref={(node) => {
                  popoverRefs.current[it.id] = node;
                }}
                className={`absolute top-3 transition duration-200 ease-out ${
                  isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                }`}
                style={{ left: `${popoverLefts[it.id] ?? 8}px` }}
              >
                {it.popover}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
