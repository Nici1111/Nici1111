"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Radar } from "lucide-react";
import { Header } from "@/components/Header";
import { ReportView } from "@/components/ReportView";
import { getReport } from "@/lib/storage";
import type { AnalysisReport } from "@/lib/types";

export default function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(({ id }) => {
      const found = getReport(id);
      setReport(found);
      setLoading(false);
    });
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-radar">
        <Header />
        <div className="flex items-center justify-center py-32">
          <Radar className="w-8 h-8 text-accent animate-spin" style={{ animationDuration: "2s" }} />
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen gradient-radar">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Report not found</h1>
          <p className="text-muted mb-8">
            This report may have been cleared from your browser storage.
          </p>
          <Link
            href="/analyze"
            className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2"
          >
            <Radar className="w-4 h-4" />
            Start New Analysis
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-radar">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              href="/analyze"
              className="text-sm text-muted hover:text-foreground flex items-center gap-1 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              New Analysis
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold">{report.input.productName}</h1>
            <p className="text-muted text-sm mt-1">
              Report generated {new Date(report.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
        <ReportView report={report} />
        <div className="mt-12 text-center border-t border-card-border pt-8">
          <p className="text-muted mb-4">Ready to find your users?</p>
          <Link
            href="/analyze"
            className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2"
          >
            <Radar className="w-4 h-4" />
            Analyze Another Product
          </Link>
        </div>
      </main>
    </div>
  );
}
