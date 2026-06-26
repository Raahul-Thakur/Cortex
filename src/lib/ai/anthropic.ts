import type { AnalysisResult, AnalyzeRequest } from "@/lib/types";
import type { AnalystProvider } from "./provider";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt";

export class AnthropicProvider implements AnalystProvider {
  readonly model: string;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.ANTHROPIC_API_KEY ?? "";
    this.model = process.env.ANTHROPIC_MODEL ?? "claude-opus-4-8";
    if (!this.apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set (AI_PROVIDER=anthropic).");
    }
  }

  async analyze(req: AnalyzeRequest): Promise<AnalysisResult> {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: this.model,
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: buildUserPrompt(req) }],
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Anthropic API ${res.status}: ${detail.slice(0, 300)}`);
    }

    const json = (await res.json()) as { content?: { type: string; text?: string }[] };
    const text = json.content?.map((b) => b.text ?? "").join("") ?? "";
    return parseResult(text);
  }
}

function parseResult(raw: string): AnalysisResult {
  let s = raw.trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) s = fence[1].trim();
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if (start !== -1 && end !== -1) s = s.slice(start, end + 1);
  try {
    return JSON.parse(s) as AnalysisResult;
  } catch {
    throw new Error("Model did not return valid JSON.");
  }
}
