import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { publicAsset } from "@/lib/site-url";
import { SiteFooter } from "./SiteFooter";

export function ResourcePage({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden />
      <header className="relative z-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-5" aria-label="Main">
          <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <img src={publicAsset("logo.svg")} alt="" width="28" height="28" className="rounded-md" />
            HyperTray
          </Link>
          <div className="flex gap-5 text-sm text-muted-foreground">
            <Link to="/docs/" className="hover:text-foreground">Docs</Link>
            <Link to="/guides/" className="hover:text-foreground">Guides</Link>
          </div>
        </nav>
      </header>
      <main className="relative z-10 mx-auto max-w-4xl px-6 py-14 md:py-20">{children}</main>
      <SiteFooter />
    </div>
  );
}
