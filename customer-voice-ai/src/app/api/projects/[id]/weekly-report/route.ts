import { NextResponse } from "next/server";
import { generateWeeklyReport } from "@/lib/ai/analysis";
import { getClusters, getFeedback, getProject } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const [feedback, clusters] = await Promise.all([
    getFeedback(id),
    getClusters(id),
  ]);

  const report = await generateWeeklyReport(project.name, feedback, clusters);

  return NextResponse.json({ report });
}
