import type { DataType } from "@/lib/types";
import { SYSTEM_PROMPT, buildUserPrompt as buildRequestPrompt } from "./prompt";

export { SYSTEM_PROMPT };

export function buildUserPrompt(dataType: DataType, context: string, data: string): string {
  return buildRequestPrompt({ title: "Artist profile", dataType, context, data });
}
