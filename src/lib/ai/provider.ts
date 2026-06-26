import type { AnalysisResult, AnalyzeRequest } from "@/lib/types";

export interface AnalystProvider {
  readonly model: string;
  analyze(req: AnalyzeRequest): Promise<AnalysisResult>;
}
