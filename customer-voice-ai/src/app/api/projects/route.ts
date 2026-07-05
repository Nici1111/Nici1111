import { NextResponse } from "next/server";
import { createProjectSchema } from "@/lib/types";
import { createProject, getProjects, DEMO_USER_ID } from "@/lib/store";
import { extractAppStoreId, extractGooglePlayPackageId, normalizeTwitterHandle } from "@/lib/utils";
import { syncProject } from "@/lib/sync";

export async function GET() {
  const projects = await getProjects(DEMO_USER_ID);
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createProjectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, website, appStoreUrl, googlePlayUrl, twitterHandle, subreddits } =
      parsed.data;

    const project = await createProject({
      userId: DEMO_USER_ID,
      name,
      website: website || undefined,
      appStoreUrl: appStoreUrl || undefined,
      appStoreId: appStoreUrl ? extractAppStoreId(appStoreUrl) ?? undefined : undefined,
      googlePlayUrl: googlePlayUrl || undefined,
      googlePlayPackageId: googlePlayUrl
        ? extractGooglePlayPackageId(googlePlayUrl) ?? undefined
        : undefined,
      twitterHandle: twitterHandle ? normalizeTwitterHandle(twitterHandle) : undefined,
      subreddits,
      plan: "free",
    });

    syncProject(project).catch(console.error);

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
