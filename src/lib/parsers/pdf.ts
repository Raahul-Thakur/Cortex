// PDF text extraction. Requires the `pdf-parse` package:
//   npm install pdf-parse
//   npm install --save-dev @types/pdf-parse
//
// Falls back gracefully if the package is absent so the app boots
// without it — PDF uploads will return an actionable error instead of crashing.

export interface PDFParseResult {
  text: string;
  pageCount: number;
}

export async function parsePDF(buffer: ArrayBuffer): Promise<PDFParseResult> {
  let pdfParse: (buf: Buffer, opts?: object) => Promise<{ text: string; numpages: number }>;

  try {
    const mod = await import("pdf-parse");
    pdfParse = mod.default ?? mod;
  } catch {
    throw new Error(
      "PDF parsing is unavailable. Run `npm install pdf-parse` to enable it."
    );
  }

  const nodeBuffer = Buffer.from(buffer);
  const result = await pdfParse(nodeBuffer, { max: 0 });

  return {
    text: result.text.trim(),
    pageCount: result.numpages,
  };
}

export async function pdfFileToText(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const { text } = await parsePDF(buffer);
  if (!text) throw new Error("No readable text found in PDF. It may be a scanned image.");
  return text;
}
