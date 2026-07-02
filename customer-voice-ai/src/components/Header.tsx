import Link from "next/link";
import { Ear, LayoutGrid } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-card-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <Ear className="w-6 h-6 text-accent" />
          <span>Customer<span className="text-accent">Voice</span> AI</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href="/canvas"
            className="text-sm text-muted hover:text-foreground flex items-center gap-1.5 transition-colors"
          >
            <LayoutGrid className="w-4 h-4" />
            Business Model
          </Link>
          <Link
            href="/projects"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/onboarding"
            className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            New Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
