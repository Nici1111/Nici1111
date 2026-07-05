"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Brain,
  ExternalLink,
  FileText,
  Loader2,
  RefreshCw,
  Sparkles,
  Upload,
} from "lucide-react";
import { Header } from "@/components/Header";
import { CategoryBadge, PriorityBadge, SentimentBadge, SourceBadge, StatCard } from "@/components/Badges";
import { CsvImportModal } from "@/components/CsvImportModal";
import { SentimentPie, SentimentTrend, TopFeaturesChart, TopProblemsChart } from "@/components/Charts";
import type {
  DashboardStats,
  FeedbackCluster,
  FeedbackItem,
  FeedbackSource,
  Insight,
  Project,
  SyncJob,
} from "@/lib/types";
import { formatRelativeDate } from "@/lib/utils";

interface DashboardData {
  project: Project;
  stats: DashboardStats;
  sourceBreakdown: Record<string, number>;
  feedback: FeedbackItem[];
  clusters: FeedbackCluster[];
  insights: Insight[];
  syncJob: SyncJob | null;
}

export default function ProjectDashboard({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [weeklyReport, setWeeklyReport] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [loadingReport, setLoadingReport] = useState(false);

  useEffect(() => {
    params.then(({ id }) => setProjectId(id));
  }, [params]);

  const loadDashboard = useCallback(async () => {
    if (!projectId) return;
    const res = await fetch(`/api/projects/${projectId}/dashboard`);
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, [projectId]);

  useEffect(() => {
    loadDashboard();
    const interval = setInterval(loadDashboard, 5000);
    return () => clearInterval(interval);
  }, [loadDashboard]);

  const handleSync = async () => {
    if (!projectId) return;
    setSyncing(true);
    await fetch(`/api/projects/${projectId}/sync`, { method: "POST" });
    await loadDashboard();
    setSyncing(false);
  };

  const handleWeeklyReport = async () => {
    if (!projectId) return;
    setLoadingReport(true);
    setShowReport(true);
    const res = await fetch(`/api/projects/${projectId}/weekly-report`);
    const json = await res.json();
    setWeeklyReport(json.report);
    setLoadingReport(false);
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen gradient-hero">
        <Header />
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <p className="text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const { project, stats, feedback, insights, syncJob, sourceBreakdown = {} } = data;
  const recommendation = insights.find((i) => i.type === "recommendation");

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link
              href="/projects"
              className="text-sm text-muted hover:text-foreground flex items-center gap-1 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              All Projects
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold">{project.name}</h1>
            <p className="text-sm text-muted mt-1">
              {stats.totalFeedback} feedback items analyzed
              {syncJob?.status === "running" && " · Syncing..."}
              {syncJob?.status === "completed" && syncJob.completedAt &&
                ` · Last sync ${formatRelativeDate(syncJob.completedAt)}`}
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setShowImport(true)}
              className="bg-card border border-card-border hover:border-accent/50 px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Import CSV
            </button>
            <button
              onClick={handleWeeklyReport}
              className="bg-card border border-card-border hover:border-accent/50 px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Weekly Report
            </button>
            <button
              onClick={handleSync}
              disabled={syncing}
              className="bg-accent hover:bg-accent-hover disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
              {syncing ? "Syncing..." : "Sync Now"}
            </button>
          </div>
        </div>

        {recommendation && (
          <div className="bg-accent-muted border border-accent/20 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <Brain className="w-6 h-6 text-accent mt-0.5 shrink-0" />
              <div>
                <h2 className="font-semibold text-accent mb-1">What to Build Next</h2>
                <p className="text-foreground/90 text-lg">{recommendation.content}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <StatCard label="Total Feedback" value={stats.totalFeedback} />
          <StatCard label="Positive" value={stats.positiveCount} color="text-positive" />
          <StatCard label="Neutral" value={stats.neutralCount} color="text-neutral" />
          <StatCard label="Negative" value={stats.negativeCount} color="text-negative" />
        </div>

        {Object.keys(sourceBreakdown).length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.entries(sourceBreakdown).map(([source, count]) => (
              <span
                key={source}
                className="text-sm bg-card border border-card-border rounded-full px-3 py-1 flex items-center gap-2"
              >
                <SourceBadge source={source as FeedbackSource} />
                <span className="text-muted">{count}</span>
              </span>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-semibold mb-4">Customer Sentiment</h3>
            <SentimentPie stats={stats} />
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-positive" /> Positive
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-neutral" /> Neutral
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-negative" /> Negative
              </span>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-semibold mb-4">Sentiment Trend</h3>
            <SentimentTrend stats={stats} />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-semibold mb-4">Top Requested Features</h3>
            <TopFeaturesChart features={stats.topFeatures} />
          </div>

          <div className="bg-card border border-card-border rounded-xl p-6">
            <h3 className="font-semibold mb-4">Top Problems</h3>
            <TopProblemsChart problems={stats.topProblems} />
          </div>
        </div>

        {insights.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-semibold">Product Insights</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {insights
                .filter((i) => i.type !== "recommendation")
                .map((insight) => (
                  <div
                    key={insight.id}
                    className="bg-card border border-card-border rounded-xl p-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">{insight.title}</h3>
                      <PriorityBadge priority={insight.priority} />
                    </div>
                    <p className="text-sm text-muted">{insight.content}</p>
                  </div>
                ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold mb-4">Recent Feedback</h2>
          {feedback.length === 0 ? (
            <div className="bg-card border border-card-border rounded-xl p-12 text-center">
              <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
              <p className="text-muted">Syncing feedback from your sources...</p>
              <p className="text-sm text-muted mt-1">This may take a minute</p>
            </div>
          ) : (
            <div className="space-y-3">
              {feedback.map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-card-border rounded-xl p-4"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <SourceBadge source={item.source} />
                      <CategoryBadge category={item.category} />
                      <SentimentBadge sentiment={item.sentiment} />
                      {item.rating && (
                        <span className="text-xs text-muted">{"★".repeat(item.rating)}</span>
                      )}
                    </div>
                    <span className="text-xs text-muted shrink-0">
                      {formatRelativeDate(item.publishedAt)}
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-1">{item.summary}</p>
                  {item.extractedThemes.length > 0 && (
                    <div className="flex gap-1.5 flex-wrap mt-2">
                      {item.extractedThemes.map((theme) => (
                        <span
                          key={theme}
                          className="text-xs bg-background px-2 py-0.5 rounded border border-card-border"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-accent hover:underline flex items-center gap-1 mt-2"
                    >
                      View source <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {showReport && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-card-border rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Weekly Report</h2>
                <button
                  onClick={() => setShowReport(false)}
                  className="text-muted hover:text-foreground"
                >
                  ✕
                </button>
              </div>
              {loadingReport ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-6 h-6 text-accent animate-spin" />
                </div>
              ) : (
                <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-sm leading-relaxed">
                  {weeklyReport}
                </div>
              )}
            </div>
          </div>
        )}
        {showImport && projectId && (
          <CsvImportModal
            projectId={projectId}
            onClose={() => setShowImport(false)}
            onImported={loadDashboard}
          />
        )}
      </main>
    </div>
  );
}
