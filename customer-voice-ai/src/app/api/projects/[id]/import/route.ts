import { NextResponse } from "next/server";
import { parseCsvFeedback, csvRowsToRawFeedback } from "@/lib/sources/csv";
import { getProject } from "@/lib/store";
import { importCsvFeedback } from "@/lib/sync";
import type { RawFeedbackInput } from "@/lib/process-feedback";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  try {
    const contentType = request.headers.get("content-type") ?? "";
    let rawItems: RawFeedbackInput[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") as File | null;
      const text = formData.get("csv") as string | null;

      const csvText = file ? await file.text() : text;
      if (!csvText) {
        return NextResponse.json({ error: "No CSV data provided" }, { status: 400 });
      }

      const rows = parseCsvFeedback(csvText);
      rawItems = csvRowsToRawFeedback(rows).map((item) => ({
        source: "csv" as const,
        sourceId: item.id,
        author: item.author,
        title: item.title,
        content: item.content,
        rating: item.rating,
        publishedAt: item.publishedAt,
      }));
    } else {
      const body = await request.json();
      const csvText = body.csv as string;
      if (!csvText) {
        return NextResponse.json({ error: "No CSV data provided" }, { status: 400 });
      }

      const rows = parseCsvFeedback(csvText);
      rawItems = csvRowsToRawFeedback(rows).map((item) => ({
        source: "csv" as const,
        sourceId: item.id,
        author: item.author,
        title: item.title,
        content: item.content,
        rating: item.rating,
        publishedAt: item.publishedAt,
      }));
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "No valid rows found in CSV. Ensure a 'content' column exists." },
        { status: 400 }
      );
    }

    const { itemsNew } = await importCsvFeedback(project, rawItems);

    return NextResponse.json({
      success: true,
      rowsParsed: rawItems.length,
      itemsNew,
    });
  } catch (error) {
    console.error("CSV import error:", error);
    return NextResponse.json({ error: "Import failed" }, { status: 500 });
  }
}
