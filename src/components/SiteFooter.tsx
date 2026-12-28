import { Link } from "@tanstack/react-router";
import { REPO_URL, LICENSE_URL } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground md:flex-row">
        <p>
          © {new Date().getFullYear()} HyperTray. Made by{" "}
          <a
            href="https://alikhil.dev"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-2 transition hover:text-foreground hover:underline"
          >
            Alik Khilazhev
          </a>{" "}
          for macOS. Logo by{" "}
          <a
            href="https://www.behance.net/lucyskyce"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-2 transition hover:text-foreground hover:underline"
          >
            Lucy Skyce
          </a>
          .
        </p>
        <nav className="flex flex-wrap justify-center gap-4 font-mono" aria-label="Footer">
          <Link to="/plugins/" className="hover:text-foreground">Plugins</Link>
          <Link to="/docs/" className="hover:text-foreground">Docs</Link>
          <Link to="/guides/" className="hover:text-foreground">Guides</Link>
          <Link to="/search/" className="hover:text-foreground">Search</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">
            GitHub
          </a>
          <a href={LICENSE_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">
            MIT license
          </a>
        </nav>
      </div>
    </footer>
  );
}
