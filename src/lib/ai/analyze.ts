import type { DataType } from "@/lib/types";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts";

// ── Output schema ──────────────────────────────────────────────────

export interface Observation {
  text: string;
  evidence: string;
}

export interface Pattern {
  name: string;
  description: string;
  signal: string;
}

export interface AudienceSegment {
  name: string;
  share: number;
  description: string;
  traits: string[];
}

export interface Recommendation {
  action: string;
  rationale: string;
  priority: "high" | "medium" | "low";
  effort: "low" | "medium" | "high";
}

export interface NextExperiment {
  hypothesis: string;
  method: string;
  metric: string;
}

export interface GraphNode {
  id: string;
  kind: "Artist" | "Audience" | "Content" | "Behavior" | "Outcome";
  label: string;
  weight: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  kind: "influences" | "converts" | "engages" | "repeats" | "drops off";
  weight: number;
}

export interface AnalysisOutput {
  summary: string;
  observations: Observation[];
  patterns: Pattern[];
  audienceSegments: AudienceSegment[];
  recommendations: Recommendation[];
  confidenceScore: number;
  nextExperiment: NextExperiment;
  graphNodes: GraphNode[];
  graphEdges: GraphEdge[];
}

// ── Validation ─────────────────────────────────────────────────────

class ValidationError extends Error {
  constructor(field: string, reason: string) {
    super(`Invalid field "${field}": ${reason}`);
    this.name = "ValidationError";
  }
}

function assertString(val: unknown, field: string): string {
  if (typeof val !== "string" || val.trim() === "") {
    throw new ValidationError(field, "must be a non-empty string");
  }
  return val;
}

function assertNumber(val: unknown, field: string, min = 0, max = 100): number {
  if (typeof val !== "number" || isNaN(val) || val < min || val > max) {
    throw new ValidationError(field, `must be a number between ${min} and ${max}`);
  }
  return val;
}

function assertArray(val: unknown, field: string): unknown[] {
  if (!Array.isArray(val) || val.length === 0) {
    throw new ValidationError(field, "must be a non-empty array");
  }
  return val;
}

function assertEnum<T extends string>(val: unknown, field: string, options: T[]): T {
  if (!options.includes(val as T)) {
    throw new ValidationError(field, `must be one of: ${options.join(", ")}`);
  }
  return val as T;
}

function validateObservation(raw: unknown, i: number): Observation {
  const o = raw as Record<string, unknown>;
  return {
    text: assertString(o.text, `observations[${i}].text`),
    evidence: assertString(o.evidence, `observations[${i}].evidence`),
  };
}

function validatePattern(raw: unknown, i: number): Pattern {
  const p = raw as Record<string, unknown>;
  return {
    name: assertString(p.name, `patterns[${i}].name`),
    description: assertString(p.description, `patterns[${i}].description`),
    signal: assertString(p.signal, `patterns[${i}].signal`),
  };
}

function validateSegment(raw: unknown, i: number): AudienceSegment {
  const s = raw as Record<string, unknown>;
  return {
    name: assertString(s.name, `audienceSegments[${i}].name`),
    share: assertNumber(s.share, `audienceSegments[${i}].share`),
    description: assertString(s.description, `audienceSegments[${i}].description`),
    traits: assertArray(s.traits, `audienceSegments[${i}].traits`).map((t, j) =>
      assertString(t, `audienceSegments[${i}].traits[${j}]`)
    ),
  };
}

function validateRecommendation(raw: unknown, i: number): Recommendation {
  const r = raw as Record<string, unknown>;
  return {
    action: assertString(r.action, `recommendations[${i}].action`),
    rationale: assertString(r.rationale, `recommendations[${i}].rationale`),
    priority: assertEnum(r.priority, `recommendations[${i}].priority`, ["high", "medium", "low"]),
    effort: assertEnum(r.effort, `recommendations[${i}].effort`, ["low", "medium", "high"]),
  };
}

function validateNode(raw: unknown, i: number): GraphNode {
  const n = raw as Record<string, unknown>;
  return {
    id: assertString(n.id, `graphNodes[${i}].id`),
    kind: assertEnum(n.kind, `graphNodes[${i}].kind`, [
      "Artist", "Audience", "Content", "Behavior", "Outcome",
    ]),
    label: assertString(n.label, `graphNodes[${i}].label`),
    weight: typeof n.weight === "number" ? Math.max(0, Math.min(100, n.weight)) : 50,
  };
}

function validateEdge(raw: unknown, i: number, nodeIds: Set<string>): GraphEdge {
  const e = raw as Record<string, unknown>;
  const source = assertString(e.source, `graphEdges[${i}].source`);
  const target = assertString(e.target, `graphEdges[${i}].target`);
  if (!nodeIds.has(source)) {
    throw new ValidationError(`graphEdges[${i}].source`, `"${source}" is not a valid graphNode id`);
  }
  if (!nodeIds.has(target)) {
    throw new ValidationError(`graphEdges[${i}].target`, `"${target}" is not a valid graphNode id`);
  }
  return {
    source,
    target,
    kind: assertEnum(e.kind, `graphEdges[${i}].kind`, [
      "influences", "converts", "engages", "repeats", "drops off",
    ]),
    weight: typeof e.weight === "number" ? Math.max(0, Math.min(100, e.weight)) : 50,
  };
}

function validate(raw: unknown): AnalysisOutput {
  if (typeof raw !== "object" || raw === null) {
    throw new ValidationError("root", "must be a JSON object");
  }
  const obj = raw as Record<string, unknown>;

  const graphNodes = assertArray(obj.graphNodes, "graphNodes").map(validateNode);
  const nodeIds = new Set(graphNodes.map((n) => n.id));

  return {
    summary: assertString(obj.summary, "summary"),
    observations: assertArray(obj.observations, "observations").map(validateObservation),
    patterns: assertArray(obj.patterns, "patterns").map(validatePattern),
    audienceSegments: assertArray(obj.audienceSegments, "audienceSegments").map(validateSegment),
    recommendations: assertArray(obj.recommendations, "recommendations").map(validateRecommendation),
    confidenceScore: assertNumber(obj.confidenceScore, "confidenceScore"),
    nextExperiment: (() => {
      const nx = obj.nextExperiment as Record<string, unknown>;
      return {
        hypothesis: assertString(nx?.hypothesis, "nextExperiment.hypothesis"),
        method: assertString(nx?.method, "nextExperiment.method"),
        metric: assertString(nx?.metric, "nextExperiment.metric"),
      };
    })(),
    graphNodes,
    graphEdges: assertArray(obj.graphEdges, "graphEdges").map((e, i) =>
      validateEdge(e, i, nodeIds)
    ),
  };
}

// ── JSON extraction ────────────────────────────────────────────────

function extractJson(raw: string): unknown {
  let s = raw.trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) s = fence[1].trim();
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if (start !== -1 && end > start) s = s.slice(start, end + 1);
  return JSON.parse(s);
}

// ── Fallback ───────────────────────────────────────────────────────

function fallback(error: Error): AnalysisOutput {
  return {
    summary: "Analysis could not be completed. The AI response did not match the expected structure.",
    observations: [{ text: "Parsing failed.", evidence: error.message }],
    patterns: [{ name: "Parse failure", description: error.message, signal: "n/a" }],
    audienceSegments: [{ name: "Unknown", share: 100, description: "Could not determine segments.", traits: [] }],
    recommendations: [{ action: "Retry the analysis with cleaner input data.", rationale: error.message, priority: "high", effort: "low" }],
    confidenceScore: 0,
    nextExperiment: { hypothesis: "n/a", method: "n/a", metric: "n/a" },
    graphNodes: [{ id: "error", kind: "Outcome", label: "Parse Error", weight: 0 }],
    graphEdges: [],
  };
}

// ── Main entry point ───────────────────────────────────────────────

export async function analyze(params: {
  dataType: DataType;
  context: string;
  data: string;
}): Promise<{ output: AnalysisOutput; model: string; error?: string }> {
  const apiKey = process.env.ANTHROPIC_API_KEY ?? "";
  const model = process.env.ANTHROPIC_MODEL ?? "claude-opus-4-8";

  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set.");
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: buildUserPrompt(params.dataType, params.context, params.data),
        },
      ],
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Anthropic API ${res.status}: ${detail.slice(0, 300)}`);
  }

  const envelope = (await res.json()) as {
    content?: { type: string; text?: string }[];
  };
  const text = envelope.content?.map((b) => b.text ?? "").join("") ?? "";

  try {
    const parsed = extractJson(text);
    const output = validate(parsed);
    return { output, model };
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return { output: fallback(error), model, error: error.message };
  }
}
