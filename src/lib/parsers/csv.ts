import Papa from "papaparse";

export interface ParsedCSV {
  headers: string[];
  rows: string[][];
  rowCount: number;
}

export function parseCSV(text: string): ParsedCSV {
  const result = Papa.parse<string[]>(text.trim(), {
    skipEmptyLines: true,
    header: false,
  });

  const rows = result.data as string[][];
  if (rows.length === 0) return { headers: [], rows: [], rowCount: 0 };

  const headers = rows[0].map((h) => String(h).trim());
  const data = rows.slice(1);

  return { headers, rows: data, rowCount: data.length };
}

export function csvToText(text: string): string {
  const { headers, rows } = parseCSV(text);
  if (headers.length === 0) return text;

  const lines = [headers.join(" | ")];
  for (const row of rows) {
    lines.push(row.map((c) => String(c).trim()).join(" | "));
  }
  return lines.join("\n");
}

export function csvToObjects(text: string): Record<string, string>[] {
  const { headers, rows } = parseCSV(text);
  return rows.map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] ?? "";
    });
    return obj;
  });
}
