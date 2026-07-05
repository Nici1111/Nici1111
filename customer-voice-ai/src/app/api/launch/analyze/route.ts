import { NextResponse } from "next/server";
import { runAnalysis } from "@/lib/launch/analysis";
import { productInputSchema } from "@/lib/launch/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = productInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const report = await runAnalysis(parsed.data);
    return NextResponse.json(report);
  } catch (error) {
    console.error("Launch analysis error:", error);
    return NextResponse.json({ error: "Analysis failed. Please try again." }, { status: 500 });
  }
}
