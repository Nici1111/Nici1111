import { NextResponse } from "next/server";
import { getProject } from "@/lib/store";
import { syncProject } from "@/lib/sync";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const result = await syncProject(project);
  return NextResponse.json(result);
}
