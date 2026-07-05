"use client";

import {
  Target,
  MessageSquare,
  Flame,
  Calendar,
  ExternalLink,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import type { AnalysisReport } from "@/lib/launch/types";
import { cn } from "@/lib/utils";

const platformColors: Record<string, string> = {
  Reddit: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Discord: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "Product Hunt": "bg-red-500/10 text-red-400 border-red-500/20",
  Forum: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "X/Twitter": "bg-sky-500/10 text-sky-400 border-sky-500/20",
  LinkedIn: "bg-blue-600/10 text-blue-500 border-blue-600/20",
  Facebook: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Other: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

const severityColors = {
  critical: "border-l-danger bg-danger/5",
  major: "border-l-warning bg-warning/5",
  minor: "border-l-muted bg-card",
};

interface ReportViewProps {
  report: AnalysisReport;
}

export function ReportView({ report }: ReportViewProps) {
  return (
    <div className="space-y-8">
      {/* Key Insight */}
      <div className="bg-accent-muted border border-accent/20 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold text-accent mb-1">Key Insight</h3>
            <p className="text-foreground/90">{report.keyInsight}</p>
            <p className="text-sm text-muted mt-2">
              Start with: <strong className="text-foreground">{report.firstCommunity}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Tabs sections */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold">Community Finder</h2>
          <span className="text-sm text-muted ml-auto">{report.communities.length} communities found</span>
        </div>
        <div className="grid gap-4">
          {report.communities.map((community, i) => (
            <div
              key={i}
              className="bg-card border border-card-border rounded-xl p-5 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-muted/30">#{i + 1}</span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{community.name}</h3>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full border",
                          platformColors[community.platform] ?? platformColors.Other
                        )}
                      >
                        {community.platform}
                      </span>
                    </div>
                    <a
                      href={community.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent hover:underline flex items-center gap-1 mt-0.5"
                    >
                      Visit <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <ScoreBadge score={community.relevanceScore} label="relevance" size="sm" />
              </div>
              <p className="text-sm text-foreground/80 mb-3">{community.whyRelevant}</p>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-background/50 rounded-lg p-3">
                  <span className="text-muted text-xs uppercase tracking-wide">Rules</span>
                  <p className="mt-1">{community.rules}</p>
                </div>
                <div className="bg-background/50 rounded-lg p-3">
                  <span className="text-muted text-xs uppercase tracking-wide">Content Tips</span>
                  <p className="mt-1">{community.contentTips}</p>
                </div>
              </div>
              {community.bestTimeToPost && (
                <p className="text-xs text-muted mt-3">
                  Best time: {community.bestTimeToPost}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Positioning */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold">Positioning Feedback</h2>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-6">
          <div className="flex flex-wrap gap-6 justify-center mb-6 pb-6 border-b border-card-border">
            <ScoreBadge score={report.positioning.overallScore} label="Overall" size="lg" />
            <ScoreBadge score={report.positioning.clarityScore} label="Clarity" />
            <ScoreBadge score={report.positioning.valueScore} label="Value" />
            <ScoreBadge score={report.positioning.audienceScore} label="Audience" />
            <ScoreBadge score={report.positioning.ctaScore} label="CTA" />
          </div>
          <p className="text-foreground/90 mb-6">{report.positioning.summary}</p>

          <h3 className="font-semibold mb-3">Improvements</h3>
          <div className="space-y-3 mb-6">
            {report.positioning.improvements.map((imp, i) => (
              <div key={i} className="bg-background/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium">{imp.area}</span>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      imp.priority === "high"
                        ? "bg-danger/10 text-danger"
                        : imp.priority === "medium"
                          ? "bg-warning/10 text-warning"
                          : "bg-muted/10 text-muted"
                    )}
                  >
                    {imp.priority}
                  </span>
                </div>
                <p className="text-sm text-muted mb-1">{imp.issue}</p>
                <p className="text-sm flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  {imp.suggestion}
                </p>
              </div>
            ))}
          </div>

          <h3 className="font-semibold mb-3">Better Positioning Messages</h3>
          <div className="space-y-2">
            {report.positioning.betterMessages.map((msg, i) => (
              <div
                key={i}
                className="bg-accent-muted border border-accent/10 rounded-lg px-4 py-3 text-sm italic"
              >
                &ldquo;{msg}&rdquo;
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Roast */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold">AI Roast</h2>
          <span className="text-sm text-muted ml-auto">Brace yourself</span>
        </div>
        <div className="space-y-3">
          {report.roasts.map((roast, i) => (
            <div
              key={i}
              className={cn(
                "border-l-4 rounded-r-xl p-4",
                severityColors[roast.severity]
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs uppercase tracking-wide text-muted">{roast.category}</span>
                <span
                  className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    roast.severity === "critical"
                      ? "bg-danger/20 text-danger"
                      : roast.severity === "major"
                        ? "bg-warning/20 text-warning"
                        : "bg-muted/20 text-muted"
                  )}
                >
                  {roast.severity}
                </span>
              </div>
              <p className="font-medium mb-2">{roast.roast}</p>
              <p className="text-sm text-muted flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span>
                  <strong className="text-success">Fix:</strong> {roast.fix}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Launch Plan */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold">First 100 Users Plan</h2>
          <span className="text-sm text-muted ml-auto">14-day roadmap</span>
        </div>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-card-border" />
          <div className="space-y-4">
            {report.launchPlan.map((action, i) => (
              <div key={i} className="relative pl-14">
                <div className="absolute left-4 w-5 h-5 rounded-full bg-accent border-4 border-background flex items-center justify-center">
                  <span className="text-[10px] font-bold text-white">{action.day}</span>
                </div>
                <div className="bg-card border border-card-border rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="font-semibold">{action.action}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent-muted text-accent border border-accent/20">
                      {action.platform}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-1">
                    <strong className="text-foreground/70">Where:</strong> {action.community}
                  </p>
                  <p className="text-sm text-foreground/80 mb-2">{action.contentIdea}</p>
                  <p className="text-xs text-accent">
                    Goal: {action.goal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
