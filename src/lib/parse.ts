import Papa from "papaparse";

export async function fileToText(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  const text = await file.text();

  if (name.endsWith(".csv")) {
    const parsed = Papa.parse<string[]>(text.trim(), { skipEmptyLines: true });
    const rows = parsed.data as unknown as string[][];
    return rows.map((r) => r.join(" | ")).join("\n");
  }

  return text;
}

export const ACCEPTED = ".csv,.txt,.md,.json,.tsv";
