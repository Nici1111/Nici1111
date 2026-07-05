import { NextResponse } from "next/server";
import {
  computeDashboardStats,
  getClusters,
  getFeedback,
  getInsights,
  getLatestSyncJob,
  getProject,
} from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const [feedback, clusters, insights, syncJob] = await Promise.all([
    getFeedback(id),
    getClusters(id),
    getInsights(id),
    getLatestSyncJob(id),
  ]);

  const recommendation = insights.find((i) => i.type === "recommendation")?.content;
  const stats = computeDashboardStats(feedback, clusters, recommendation);

  const sourceBreakdown = feedback.reduce<Record<string, number>>((acc, item) => {
    acc[item.source] = (acc[item.source] ?? 0) + 1;
    return acc;
  }, {});

  return NextResponse.json({
    project,
    stats,
    sourceBreakdown,
    feedback: feedback.slice(0, 50),
    clusters,
    insights,
    syncJob,
  });
}
