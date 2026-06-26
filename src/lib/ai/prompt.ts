import type { AnalyzeRequest } from "@/lib/types";

export const SYSTEM_PROMPT = `You are Cortex, an artist-profile intelligence analyst.

You have one job: diagnose how an artist converts discovery into durable fandom.
Read streaming, profile, catalog, save, follow, and audience signals as one conversion path.
Do not produce generic music advice or restate metrics. Tie every claim to evidence,
identify where listeners deepen or drop off, and recommend profile-level interventions.
Quantify confidence honestly. Respond with one valid JSON object and no markdown.`;

export function buildUserPrompt(req: AnalyzeRequest): string {
  return `ARTIST: ${req.title || "Unnamed artist"}
DECISION CONTEXT: ${req.context || "Diagnose discovery-to-fan conversion."}

ARTIST PROFILE DATA:
"""
${req.data.slice(0, 12000)}
"""

Return a JSON object with exactly these keys:
{
  "summary": "2-3 sentence diagnosis of discovery-to-fan conversion",
  "observations": [{ "text": "...", "evidence": "specific supporting data" }],
  "patterns": [{ "name": "...", "description": "...", "signal": "..." }],
  "segments": [{ "name": "...", "share": 0-100, "description": "...", "traits": ["..."] }],
  "recommendations": [{ "action": "profile-level intervention", "rationale": "...", "priority": "high|medium|low", "effort": "low|medium|high" }],
  "confidence": { "score": 0-100, "rationale": "...", "factors": { "dataVolume": 0-100, "recency": 0-100, "coverage": 0-100 } },
  "nextExperiment": { "hypothesis": "...", "method": "...", "metric": "..." },
  "entities": [{ "id": "kebab-id", "kind": "Artist|Audience|Content|Behavior|Outcome", "label": "...", "weight": 0-100 }],
  "relationships": [{ "source": "entity-id", "target": "entity-id", "kind": "influences|converts|engages|repeats|drops off", "weight": 0-100 }]
}

Use 3-5 observations, 2-4 patterns, 3 audience segments, and 3-5 recommendations.
The graph must tell one story from artist/content through audience behavior to durable fandom.
Never invent unsupported precision.`;
}
