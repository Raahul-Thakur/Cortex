"use client";

import { useMemo } from "react";
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  type Edge,
  type Node,
} from "reactflow";
import "reactflow/dist/style.css";
import type { AnalysisResult } from "@/lib/types";
import { toFlow, LEGEND } from "@/lib/graph";

// The behavior graph is derived from THIS report's extracted entities — a
// story (Artist/Content → Audience → Behavior → Outcome), not a random mesh.
export function BehaviorGraph({ result, height = 520 }: { result: AnalysisResult; height?: number }) {
  const { nodes, edges } = useMemo<{ nodes: Node[]; edges: Edge[] }>(
    () => toFlow(result),
    [result]
  );

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink" style={{ height }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        proOptions={{ hideAttribution: true }}
        nodesDraggable
        nodesConnectable={false}
        minZoom={0.3}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#282C25" />
        <Controls showInteractive={false} />
      </ReactFlow>

      <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-x-3 gap-y-1 rounded-full border border-white/10 bg-panel/90 px-4 py-2 backdrop-blur">
        {LEGEND.map((l) => (
          <span key={l.kind} className="flex items-center gap-1.5 text-[10px] text-fog">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: l.color }} />
            {l.kind}
          </span>
        ))}
      </div>
    </div>
  );
}
