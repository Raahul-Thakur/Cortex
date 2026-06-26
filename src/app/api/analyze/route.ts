import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@/lib/ai";
import { repo, newId } from "@/lib/store";
import type { AnalyzeRequest, Report } from "@/lib/types";

export const runtime = "nodejs";

// POST /api/analyze → run the analyst, persist a Report, return it.
export async function POST(req: NextRequest) {
  let body: AnalyzeRequest;
  try {
    body = (await req.json()) as AnalyzeRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.data?.trim()) {
    return NextResponse.json({ error: "No data to analyze." }, { status: 400 });
  }
  if (!body.dataType) {
    return NextResponse.json({ error: "Missing dataType." }, { status: 400 });
  }

  try {
    const provider = getProvider();
    const result = await provider.analyze(body);

    const report: Report = {
      id: newId(),
      title: body.title?.trim() || "Untitled Analysis",
      dataType: body.dataType,
      context: body.context ?? "",
      createdAt: new Date().toISOString(),
      inputPreview: body.data.slice(0, 1000),
      model: provider.model,
      result,
    };

    await repo.create(report);
    return NextResponse.json(report, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Analysis failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
