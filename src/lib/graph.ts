import type { Edge, Node } from "reactflow";
import type { AnalysisResult, NodeKind } from "@/lib/types";

// Maps the AI's extracted entities/relationships into React Flow nodes/edges,
// laid out in behavioral "lanes" so the graph reads as a story
// (Artist/Content → Audience → Behavior → Outcome), not a hairball.

export const NODE_COLORS: Record<NodeKind, string> = {
  Artist: "#C8FF3D",
  Content: "#A6D5FF",
  Audience: "#F3F5ED",
  Behavior: "#FFCB66",
  Outcome: "#FF6B6B",
};

const LANES: NodeKind[] = ["Artist", "Content", "Audience", "Behavior", "Outcome"];
// Collapse the 6 kinds into 4 visual columns for a clean left→right flow.
const COLUMN_OF: Record<NodeKind, number> = {
  Artist: 0,
  Content: 1,
  Audience: 2,
  Behavior: 3,
  Outcome: 4,
};

export function toFlow(result: AnalysisResult): { nodes: Node[]; edges: Edge[] } {
  const colCount: Record<number, number> = {};
  const COL_W = 240;
  const ROW_H = 110;

  const nodes: Node[] = result.entities.map((e) => {
    const col = COLUMN_OF[e.kind] ?? 2;
    const row = colCount[col] ?? 0;
    colCount[col] = row + 1;
    const color = NODE_COLORS[e.kind];

    return {
      id: e.id,
      position: { x: col * COL_W, y: row * ROW_H },
      data: { label: e.label, kind: e.kind, weight: e.weight ?? 50 },
      type: "default",
      style: {
        background: "#10120F",
        color: "#F3F5ED",
        border: `1px solid ${color}`,
        borderLeft: `4px solid ${color}`,
        borderRadius: 10,
        padding: "8px 12px",
        fontSize: 12,
        fontWeight: 600,
        minWidth: 140,
        boxShadow: `0 0 ${Math.round((e.weight ?? 50) / 4)}px -2px ${color}`,
      },
    };
  });

  const edges: Edge[] = result.relationships.map((r, i) => {
    const danger = r.kind === "drops off";
    const color = danger ? "#FF6B6B" : "#3A3E36";
    return {
      id: `e${i}`,
      source: r.source,
      target: r.target,
      label: r.kind,
      animated: r.kind === "converts" || r.kind === "engages",
      style: {
        stroke: color,
        strokeWidth: 1 + ((r.weight ?? 50) / 100) * 2.5,
        strokeDasharray: danger ? "5 4" : undefined,
      },
      labelStyle: { fill: "#92998C", fontSize: 10, fontWeight: 600 },
      labelBgStyle: { fill: "#080908" },
    };
  });

  return { nodes, edges };
}

export const LEGEND = LANES.map((k) => ({ kind: k, color: NODE_COLORS[k] }));
