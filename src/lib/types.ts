export type DataType = "artist";

export type NodeKind = "Artist" | "Audience" | "Content" | "Behavior" | "Outcome";
export type EdgeKind = "influences" | "converts" | "engages" | "repeats" | "drops off";

export interface GraphEntity { id: string; kind: NodeKind; label: string; weight?: number; }
export interface GraphRelationship { source: string; target: string; kind: EdgeKind; weight?: number; }
export type Priority = "high" | "medium" | "low";
export interface Observation { text: string; evidence: string; }
export interface Pattern { name: string; description: string; signal: string; }
export interface AudienceSegment { name: string; share: number; description: string; traits: string[]; }
export interface Recommendation { action: string; rationale: string; priority: Priority; effort: "low" | "medium" | "high"; }
export interface Confidence {
  score: number;
  rationale: string;
  factors: { dataVolume: number; recency: number; coverage: number; };
}
export interface NextExperiment { hypothesis: string; method: string; metric: string; }
export interface AnalysisResult {
  summary: string;
  observations: Observation[];
  patterns: Pattern[];
  segments: AudienceSegment[];
  recommendations: Recommendation[];
  confidence: Confidence;
  nextExperiment: NextExperiment;
  entities: GraphEntity[];
  relationships: GraphRelationship[];
}
export interface Report {
  id: string;
  title: string;
  dataType: DataType;
  context: string;
  createdAt: string;
  inputPreview: string;
  model: string;
  result: AnalysisResult;
}
export interface AnalyzeRequest { title: string; dataType: DataType; context: string; data: string; }
