import { NextRequest, NextResponse } from "next/server";
import { repo } from "@/lib/store";

export const runtime = "nodejs";

// GET /api/reports/:id
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = await repo.get(id);
  if (!report) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(report);
}

// DELETE /api/reports/:id
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await repo.remove(id);
  return NextResponse.json({ ok: true });
}
