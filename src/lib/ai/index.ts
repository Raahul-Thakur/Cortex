import type { AnalystProvider } from "./provider";
import { MockProvider } from "./mock";
import { AnthropicProvider } from "./anthropic";

export function getProvider(): AnalystProvider {
  const which = (process.env.AI_PROVIDER ?? "mock").toLowerCase();
  switch (which) {
    case "anthropic":
      return new AnthropicProvider();
    case "mock":
    default:
      return new MockProvider();
  }
}

export type { AnalystProvider };
