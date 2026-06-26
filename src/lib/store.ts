import { promises as fs } from "fs";
import path from "path";
import type { Report } from "@/lib/types";

export interface Repository {
  list(): Promise<Report[]>;
  get(id: string): Promise<Report | null>;
  create(report: Report): Promise<Report>;
  remove(id: string): Promise<void>;
  clear(): Promise<void>;
}

const DATA_FILE = path.join(process.cwd(), "data", "reports.json");

async function readAll(): Promise<Report[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as { reports: Report[] };
    return parsed.reports ?? [];
  } catch {
    return [];
  }
}

async function writeAll(reports: Report[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify({ reports }, null, 2), "utf-8");
}

export const repo: Repository = {
  async list() {
    const all = await readAll();
    return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async get(id) {
    return (await readAll()).find((r) => r.id === id) ?? null;
  },
  async create(report) {
    const all = await readAll();
    all.push(report);
    await writeAll(all);
    return report;
  },
  async remove(id) {
    await writeAll((await readAll()).filter((r) => r.id !== id));
  },
  async clear() {
    await writeAll([]);
  },
};

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
