import { NextResponse } from "next/server";
import { repo } from "@/lib/store";

export const runtime = "nodejs";

// GET /api/reports → all reports, newest first.
export async function GET() {
  const reports = await repo.list();
  return NextResponse.json({ reports });
}

// DELETE /api/reports → clear saved artist-analysis history.
export async function DELETE() {
  await repo.clear();
  return NextResponse.json({ ok: true });
}
