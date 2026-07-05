"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Radar } from "lucide-react";
import { LaunchHeader } from "@/components/ProductRadarHeader";
import { ReportView } from "@/components/launch/ReportView";
import { getReport } from "@/lib/launch/storage";
import type { AnalysisReport } from "@/lib/launch/types";

export default function LaunchReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(({ id }) => {
      setReport(getReport(id));
      setLoading(false);
    });
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-hero">
        <LaunchHeader />
        <div className="flex items-center justify-center py-32">
          <Radar className="w-8 h-8 text-launch animate-spin" style={{ animationDuration: "2s" }} />
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen gradient-hero">
        <LaunchHeader />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Report not found</h1>
          <p className="text-muted mb-8">This report may have been cleared from your browser storage.</p>
          <Link
            href="/launch/analyze"
            className="bg-launch hover:opacity-90 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2"
          >
            <Radar className="w-4 h-4" />
            Start New Analysis
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <LaunchHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link
            href="/launch/analyze"
            className="text-sm text-muted hover:text-foreground flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            New Analysis
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold">{report.input.productName}</h1>
          <p className="text-muted text-sm mt-1">
            BuilderRadar report · {new Date(report.createdAt).toLocaleDateString()}
          </p>
        </div>
        <ReportView report={report} />
      </main>
    </div>
  );
}
