import { promises as fs } from "fs";
import path from "path";
import type { Report } from "@/lib/types";

const DATA_FILE = path.join(process.cwd(), "data", "reports.json");

async function read(): Promise<Report[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as { reports: Report[] };
    return Array.isArray(parsed.reports) ? parsed.reports : [];
  } catch {
    return [];
  }
}

async function write(reports: Report[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify({ reports }, null, 2), "utf-8");
}

export async function listReports(): Promise<Report[]> {
  const all = await read();
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getReport(id: string): Promise<Report | null> {
  return (await read()).find((r) => r.id === id) ?? null;
}

export async function saveReport(report: Report): Promise<Report> {
  const all = await read();
  const existingIndex = all.findIndex((r) => r.id === report.id);
  if (existingIndex >= 0) {
    all[existingIndex] = report;
  } else {
    all.push(report);
  }
  await write(all);
  return report;
}

export async function deleteReport(id: string): Promise<void> {
  await write((await read()).filter((r) => r.id !== id));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
