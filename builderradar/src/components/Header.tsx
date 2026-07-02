import Link from "next/link";
import { Radar } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-card-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <Radar className="w-6 h-6 text-accent" />
          <span>Builder<span className="text-accent">Radar</span></span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/analyze"
            className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Start Analysis
          </Link>
        </nav>
      </div>
    </header>
  );
}
