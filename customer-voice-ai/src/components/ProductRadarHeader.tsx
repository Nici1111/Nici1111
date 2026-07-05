import Link from "next/link";
import { Ear, LayoutGrid, Radar } from "lucide-react";

function Brand({ subtitle }: { subtitle?: string }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="flex flex-col">
        <span className="font-bold text-lg leading-tight">
          Product<span className="text-accent">Radar</span>
        </span>
        {subtitle && (
          <span className="text-xs text-muted font-normal">{subtitle}</span>
        )}
      </div>
    </Link>
  );
}

export function HubHeader() {
  return (
    <header className="border-b border-card-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Brand />
        <nav className="flex items-center gap-3">
          <Link href="/canvas" className="text-sm text-muted hover:text-foreground hidden sm:inline">
            Business Model
          </Link>
          <a href="#apps" className="text-sm text-muted hover:text-foreground">
            Apps
          </a>
          <a href="#pricing" className="text-sm text-muted hover:text-foreground">
            Pricing
          </a>
        </nav>
      </div>
    </header>
  );
}

export function VoiceHeader() {
  return (
    <header className="border-b border-card-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Brand subtitle="Customer's Voice" />
        <nav className="flex items-center gap-3">
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            ProductRadar
          </Link>
          <Link href="/canvas" className="text-sm text-muted hover:text-foreground hidden sm:inline-flex items-center gap-1">
            <LayoutGrid className="w-4 h-4" />
            BMC
          </Link>
          <Link href="/projects" className="text-sm text-muted hover:text-foreground">
            Projects
          </Link>
          <Link
            href="/onboarding"
            className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            New Project
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function LaunchHeader() {
  return (
    <header className="border-b border-card-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Brand subtitle="BuilderRadar" />
        <nav className="flex items-center gap-3">
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            ProductRadar
          </Link>
          <Link
            href="/launch/analyze"
            className="bg-launch hover:opacity-90 text-white px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2"
          >
            <Radar className="w-4 h-4" />
            New Analysis
          </Link>
        </nav>
      </div>
    </header>
  );
}

// Legacy export for voice pages
export function Header() {
  return <VoiceHeader />;
}
